import { useEffect, useState } from "react";
import {
  createConf,
  deleteConf,
  getAllConf,
  updateConf,
} from "@/servicies/confApi";
import ConferenceForm from "@/components/admin/ConferenceForm";
import ConferenceList from "@/components/admin/ConferenceList";

const EMPTY_FORM = {
  id: "",
  title: "",
  date: "",
  description: "",
  content: "",
  img: "",
  duration: "",
  speakers: "",
  stakeholders: "",
  addressl1: "",
  addressl2: "",
  postalCode: "",
  city: "",
};

async function loadConferences() {
  const { data, error } = await getAllConf();
  if (error) throw new Error(error);

  if (Array.isArray(data)) return data;
  return data?.conferences ?? data?.data ?? [];
}

// Le formulaire saisit des noms simples ; l’API attend des objets prénom/nom.
function namesToPeople(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((name) => {
      const words = name.split(/\s+/);
      return {
        firstname: words[0],
        lastname: words.slice(1).join(" "),
      };
    });
}

// Format de saisie : « Prénom Nom | Fonction | URL image ».
function namesToStakeholders(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [fullName = "", job = "", img = ""] = line
        .split("|")
        .map((part) => part.trim());
      const words = fullName.split(/\s+/);

      return {
        firstname: words[0] ?? "",
        lastname: words.slice(1).join(" "),
        job,
        img,
      };
    });
}

// Reformate les objets de l’API pour les afficher dans le textarea.
function getStakeholderLines(people = []) {
  return people
    .map((person) =>
      [
        [person.firstname, person.lastname].filter(Boolean).join(" "),
        person.job,
        person.img,
      ]
        .filter(Boolean)
        .join(" | "),
    )
    .join("\n");
}

export default function AdminPage() {
  const [conferences, setConferences] = useState([]);
  const [formData, setFormData] = useState({ ...EMPTY_FORM });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadConferences()
      .then(setConferences)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function clearForm() {
    setFormData({ ...EMPTY_FORM });
    setEditingId(null);
    setError("");
  }

  function handleEdit(conference) {
    setEditingId(conference.id);
    setFormData({
      id: conference.id ?? "",
      title: conference.title ?? "",
      date: conference.date?.slice(0, 16) ?? "",
      description: conference.description ?? "",
      content: conference.content ?? "",
      img: conference.img ?? "",
      duration: conference.duration ?? "",
      speakers: Array.isArray(conference.speakers)
        ? conference.speakers
            .map((person) =>
              [person.firstname, person.lastname].filter(Boolean).join(" "),
            )
            .join("\n")
        : "",
      stakeholders: getStakeholderLines(conference.stakeholders),
      addressl1: conference.osMap?.addressl1 ?? "",
      addressl2: conference.osMap?.addressl2 ?? "",
      postalCode: conference.osMap?.postalCode ?? "",
      city: conference.osMap?.city ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const payload = {
      id: formData.id.trim(),
      title: formData.title,
      // Le champ datetime-local devient une date ISO pour l’API.
      date: new Date(formData.date).toISOString(),
      description: formData.description,
      content: formData.content,
      img: formData.img,
      duration: String(formData.duration || "1"),
      osMap: {
        addressl1: formData.addressl1,
        addressl2: formData.addressl2,
        postalCode: formData.postalCode,
        city: formData.city,
      },
      speakers: namesToPeople(formData.speakers),
      stakeholders: namesToStakeholders(formData.stakeholders),
    };

    const result = editingId
      ? await updateConf(editingId, payload)
      : await createConf(payload);

    if (result.error) {
      setError(result.error);
      return;
    }

    clearForm();
    try {
      setConferences(await loadConferences());
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Supprimer cette conférence ?")) return;

    const { error } = await deleteConf(id);
    if (error) {
      setError(error);
      return;
    }

    setConferences((current) =>
      current.filter((conference) => (conference.id ?? conference._id) !== id),
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="font-heading text-3xl font-bold text-foreground">
        Administration des conférences
      </h1>

      {error && (
        <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <ConferenceForm
        formData={formData}
        isEditing={Boolean(editingId)}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={clearForm}
      />

      <ConferenceList
        conferences={conferences}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
