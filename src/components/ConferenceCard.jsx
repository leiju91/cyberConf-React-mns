import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ConferenceCard({ conference }) {
  const title = conference.title ?? "Conférence sans titre";
  const rawDate = conference.date;
  const timestamp = Date.parse(rawDate);
  // Formate la date en français, ou affiche "Date à venir" si invalide
  const date = !Number.isNaN(timestamp)
    ? new Date(timestamp).toLocaleDateString("fr-FR", {
        timeZone: "Europe/Paris",
        dateStyle: "long",
      })
    : rawDate || "Date à venir";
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
  const description = conference.description ?? conference.descriptionCourte;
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
          <CardTitle className="text-xl">{title}</CardTitle>
          <span className="px-2.5 py-1 text-xs text-secondary-foreground">
            {date}
          </span>
        </div>
        {speakers && <CardDescription>Par {speakers}</CardDescription>}
      </CardHeader>

      <CardContent>
        <p className="line-clamp-3 text-sm text-muted-foreground">
          {description || "Aucune description disponible."}
        </p>
      </CardContent>

      <CardFooter className="text-xs text-muted-foreground">
        Lieu : {location}
      </CardFooter>
    </Card>
  );
}
