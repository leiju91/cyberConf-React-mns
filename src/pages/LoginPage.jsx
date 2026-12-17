import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "../servicies/authApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function LoginPage({ onLogin }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { data, error } = await login(id, password);

    if (error) {
      setError(error);
      setLoading(false);
      return;
    }

    const token = data;
    // On récup la partie 2 les infos users
    const tokenUserInfo = token.split(".")[1];

    // atob() décode ce texte qui est en base64 et JSON.parse() le transforme en objet JavaScript
    // Le token est en 3 parties l'entete (sécurité) puis en second les infos de user et enfin la signature
    const user = JSON.parse(atob(tokenUserInfo));
    // { _id: "Julie", type: "user" }

    onLogin(user, token);
    navigate("/");
  };

  return (
    <div className="flex justify-center pt-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Connexion</CardTitle>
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
                placeholder="Votre identifiant"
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
              {loading ? "Connexion en cours..." : "Se connecter"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
