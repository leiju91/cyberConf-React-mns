import { useEffect, useState } from "react";
import { getAllConf } from "../servicies/confApi";
import ConferenceCard from "../components/ConferenceCard";
import { Input } from "@/components/ui/input";

export default function HomePage() {
  const [conferences, setConferences] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // active : annule la mise à jour de l'écran si l'utilisateur change de page avant que l'API reponded.
    let active = true;

    async function loadConferences() {
      const { data, error } = await getAllConf();
      if (!active) return;

      if (error) {
        setError(error);
      } else {
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.conferences)
            ? data.conferences
            : Array.isArray(data?.data)
              ? data.data
              : null;

        if (list) {
          setConferences(list);
        } else {
          setError("L'API n'a pas renvoyé une liste de conférences.");
        }
      }

      setLoading(false);
    }

    loadConferences();
    return () => {
      active = false;
    };
  }, []);

  const filteredConferences = conferences.filter((conf) =>
    String(conf.title ?? "")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  if (loading)
    return (
      <p className="text-center text-muted-foreground">
        Chargement des conférences...
      </p>
    );
  if (error)
    return <p className="text-center text-destructive">Erreur : {error}</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="font-heading text-3xl font-bold text-foreground">
          Prochaines Conférences
        </h1>
        <Input
          placeholder="Rechercher une conférence..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs bg-card"
        />
      </div>

      {filteredConferences.length === 0 ? (
        <p className="text-muted-foreground">Aucune conférence trouvée.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredConferences.map((conf, index) => (
            // On prend l'index si pas id
            <ConferenceCard
              key={conf.id ?? `conference-${index}`}
              conference={conf}
            />
          ))}
        </div>
      )}
    </div>
  );
}
