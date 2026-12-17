import { Link } from "react-router";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 text-foreground">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-xl">Oups, cette page ou conférence n'existe pas.</p>
      <Link to="/">
        <Button>Retour à l'accueil</Button>
      </Link>
    </div>
  );
}
