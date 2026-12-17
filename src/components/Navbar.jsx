import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";

export default function Navbar({ user, isAdmin, onLogout }) {
  // Hook qui permet de rediriger l'utilisateur vers une autre page
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate("/");
  };

  return (
    <nav className="border-b border-border bg-background px-6 py-4 shadow-sm">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className="font-heading text-xl font-bold text-foreground">
          Conférences
        </Link>

        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Conférences
          </Link>

          {isAdmin && (
            <Link to="/admin">
              <Button variant="outline">Espace Admin</Button>
            </Link>
          )}

          {user ? (
            <Button variant="destructive" onClick={handleLogoutClick}>
              Déconnexion
            </Button>
          ) : (
            <Link to="/login">
              <Button>Connexion</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
