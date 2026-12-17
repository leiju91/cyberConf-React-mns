import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  required,
  disabled,
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
      />
    </div>
  );
}

function TextArea({ label, name, value, onChange, hint }) {
  return (
    <div className="space-y-2 sm:col-span-2">
      <Label htmlFor={name}>{label}</Label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="min-h-24 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export default function ConferenceForm({
  formData,
  isEditing,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {isEditing ? "Modifier la conférence" : "Ajouter une conférence"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
          <Field
            label="ID de la conférence"
            name="id"
            value={formData.id}
            onChange={onChange}
            required
            disabled={isEditing}
          />
          <Field
            label="Titre"
            name="title"
            value={formData.title}
            onChange={onChange}
            required
          />
          <Field
            label="Date et heure"
            name="date"
            type="datetime-local"
            value={formData.date}
            onChange={onChange}
            required
          />
          <Field
            label="Durée (heures)"
            name="duration"
            type="number"
            value={formData.duration}
            onChange={onChange}
          />
          <Field
            label="Description courte"
            name="description"
            value={formData.description}
            onChange={onChange}
            required
          />
          <Field
            label="Image (URL)"
            name="img"
            value={formData.img}
            onChange={onChange}
          />
          <TextArea
            label="Contenu détaillé"
            name="content"
            value={formData.content}
            onChange={onChange}
          />
          <TextArea
            label="Intervenants"
            name="speakers"
            value={formData.speakers}
            onChange={onChange}
            hint="Un nom par ligne. Exemple : Alice Martin"
          />
          <TextArea
            label="Parties prenantes"
            name="stakeholders"
            value={formData.stakeholders}
            onChange={onChange}
            hint="Une personne par ligne : Prénom Nom | Fonction | URL image"
          />
          <Field
            label="Adresse"
            name="addressl1"
            value={formData.addressl1}
            onChange={onChange}
          />
          <Field
            label="Complément d’adresse"
            name="addressl2"
            value={formData.addressl2}
            onChange={onChange}
          />
          <Field
            label="Code postal"
            name="postalCode"
            value={formData.postalCode}
            onChange={onChange}
          />
          <Field
            label="Ville"
            name="city"
            value={formData.city}
            onChange={onChange}
          />

          <div className="flex gap-2 sm:col-span-2">
            <Button type="submit">
              {isEditing ? "Enregistrer" : "Créer la conférence"}
            </Button>
            {isEditing && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Annuler
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
