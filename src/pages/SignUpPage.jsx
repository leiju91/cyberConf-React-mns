import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { signup } from "../servicies/authApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function SignupPage() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error } = await signup(id, password);

    if (error) {
      setError(error);
      setLoading(false);
      return;
    }

    // Compte créé -> direction la page de connexion
    navigate("/login");
  };

  return (
    <div className="flex justify-center pt-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Créer un compte
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <p className="rounded bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="space-y-2">
              <Label htmlFor="id">Identifiant</Label>
              <Input
                id="id"
                type="text"
                placeholder="Choisissez un identifiant"
                value={id}
                onChange={(e) => setId(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Création..." : "S'inscrire"}
            </Button>

            <p className="text-center text-sm text-slate-600">
              Déjà un compte ?{" "}
              <Link to="/login" className="font-medium underline">
                Se connecter
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
