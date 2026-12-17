import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router";
import { getConfById } from "@/servicies/confApi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatConferenceDate } from "@/lib/formatDate";

export default function ConferenceDetailPage() {
  const { id } = useParams();
  const [conference, setConference] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadConference() {
      const { data, error, status } = await getConfById(id);
      if (!active) return;

      if (status === 404) {
        setNotFound(true);
      } else if (error) {
        setError(error);
      } else {
        const result = data?.conference ?? data?.data ?? data;
        if (result) {
          setConference(result);
        } else {
          setNotFound(true);
        }
      }
      setLoading(false);
    }

    loadConference();
    return () => {
      active = false;
    };
  }, [id]);

  if (notFound) return <Navigate to="/404" replace />;
  if (loading) return <p className="text-center">Chargement des détails...</p>;
  if (error)
    return <p className="text-center text-red-500">Erreur : {error}</p>;
  if (!conference) return <Navigate to="/404" replace />;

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

  // Main color pour la bordure et second pour le badge
  const mainColor = conference.design?.mainColor || "#e9c260";
  const secondColor = conference.design?.secondColor || "#007482";

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div>
        <Link to="/">
          <Button variant="outline">← Retour aux conférences</Button>
        </Link>
      </div>

      {/* Bordure supérieure colorée avec mainColor */}
      <Card
        className="overflow-hidden border-2 transition-shadow duration-300"
        style={{
          borderColor: mainColor,
          boxShadow: `0 10px 30px -10px ${mainColor}40`,
        }}
      >
        <CardHeader className="space-y-4">
          {conference.img && (
            <div className="overflow-hidden rounded-lg">
              <img
                className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105"
                src={conference.img}
                alt={conference.description || conference.title}
              />
            </div>
          )}

          <div className="space-y-2">
            <CardTitle className="text-3xl leading-tight">
              {conference.title}
            </CardTitle>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
              <span>{formatConferenceDate(conference.date)}</span>

              {conference.duration && (
                <Badge
                  className="border-transparent text-white"
                  style={{ backgroundColor: secondColor }}
                >
                  {conference.duration}h
                </Badge>
              )}

              {speakers && (
                <>
                  <span aria-hidden="true">•</span>
                  <p className="text-foreground">
                    <span className="text-muted-foreground">
                      Intervenant(s) :{" "}
                    </span>
                    {speakers}
                  </p>
                </>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="leading-relaxed text-foreground">
            {conference.content}
          </p>
          <p>Lieu : {location}</p>

          {conference.stakeholders?.length > 0 && (
            <div className="border-t pt-4">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Intervenants & Parties prenantes
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {conference.stakeholders.map((person) => (
                  <li
                    key={person._id}
                    className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-slate-900"
                      style={{ backgroundColor: mainColor }}
                    >
                      {person.firstname?.[0]}
                      {person.lastname?.[0]}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">
                        {person.firstname} {person.lastname}
                      </span>
                      {person.job && (
                        <span className="text-xs text-muted-foreground">
                          {person.job}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
