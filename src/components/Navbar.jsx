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
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="font-heading text-xl font-bold text-foreground"
          >
            Conférences
          </Link>
          {user && (
            <span className="text-sm text-muted-foreground">
              Bienvenue {user._id} !
            </span>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Conférences
          </Link>

          {isAdmin && (
            <div className="flex items-center gap-2">
              <Link to="/admin">
                <Button variant="outline">Admin Conférences</Button>
              </Link>
              <Link to="/admin/users">
                <Button variant="outline">Admin Utilisateurs</Button>
              </Link>
            </div>
          )}

          {user ? (
            <Button variant="destructive" onClick={handleLogoutClick}>
              Déconnexion
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/signup">
                <Button variant="outline">Créer un compte</Button>
              </Link>
              <Link to="/login">
                <Button>Connexion</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
