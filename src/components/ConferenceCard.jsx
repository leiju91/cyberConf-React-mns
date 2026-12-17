import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { formatConferenceDate } from "@/lib/formatDate";

export default function ConferenceCard({ conference }) {
  const title = conference.title ?? "Conférence sans titre";

  const speakers = Array.isArray(conference.speakers)
    ? conference.speakers
        .map((speaker) =>
          [speaker?.firstname, speaker?.lastname].filter(Boolean).join(" "),
        )
        .filter(Boolean)
        .join(", ")
    : typeof conference.speakers === "string"
      ? conference.speakers
      : "";

  const locationData = conference.osMap;
  const location =
    typeof locationData === "string"
      ? locationData
      : [
          locationData?.addressl1,
          locationData?.addressl2,
          [locationData?.postalCode, locationData?.city]
            .filter(Boolean)
            .join(" "),
        ]
          .filter(Boolean)
          .join(", ") || "En ligne";

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader>
        <div className="flex flex-col items-center justify-between gap-2">
          <div className="overflow-hidden">
            <img
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              src={conference.img}
              alt={conference.description}
            />
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
          <span className="px-2.5 py-1 text-xs text-secondary-foreground">
            {formatConferenceDate(conference.date)}
          </span>
        </div>
        {speakers && <CardDescription>Par {speakers}</CardDescription>}
      </CardHeader>

      <CardContent>
        <p className="line-clamp-3 text-sm text-muted-foreground">
          {conference.description || "Aucune description disponible."}
        </p>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 text-xs text-muted-foreground">
        <span>Lieu : {location}</span>
        <Link to={`/conferences/${conference.id}`}>
          <Button className="cursor-pointer" variant="outline">
            Voir le détail
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
