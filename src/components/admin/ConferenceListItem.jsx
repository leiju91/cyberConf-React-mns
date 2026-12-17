import { formatConferenceDate } from "@/lib/formatDate";
import { Button } from "@/components/ui/button";

export default function ConferenceListItem({ conference, onEdit, onDelete }) {
  const id = conference.id ?? conference._id;

  return (
    <li className="flex flex-wrap items-center justify-between gap-4 p-4">
      <div className="min-w-0">
        <p className="truncate font-semibold text-foreground">
          {conference.title || "Conférence sans titre"}
        </p>
        <p className="text-sm text-muted-foreground">
          {formatConferenceDate(conference.date)}
        </p>
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="outline" size="sm" onClick={onEdit}>
          Modifier
        </Button>
        <Button
          type="button"
          variant="destructive"
          size="sm"
          onClick={() => onDelete(id)}
        >
          Supprimer
        </Button>
      </div>
    </li>
  );
}
