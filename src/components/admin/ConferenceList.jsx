import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ConferenceListItem from "@/components/admin/ConferenceListItem";

export default function ConferenceList({
  conferences,
  loading,
  onEdit,
  onDelete,
}) {
  return (
    <section className="space-y-4">
      <h2 className="font-heading text-xl font-semibold text-foreground">
        Conférences existantes ({conferences.length})
      </h2>

      <Card>
        <CardHeader className="sr-only">
          <CardTitle>Liste des conférences</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <p className="p-4 text-muted-foreground">Chargement...</p>
          ) : conferences.length === 0 ? (
            <p className="p-4 text-muted-foreground">
              Aucune conférence pour le moment.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {conferences.map((conference, index) => (
                <ConferenceListItem
                  key={conference.id ?? conference._id ?? index}
                  conference={conference}
                  onEdit={() => onEdit(conference)}
                  onDelete={onDelete}
                />
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
