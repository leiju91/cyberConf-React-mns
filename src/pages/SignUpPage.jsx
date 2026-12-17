import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { signup } from "../servicies/authApi";
import AuthForm from "@/components/AuthForm";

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
    <AuthForm
      title="Créer un compte"
      fields={[
        {
          id: "id",
          label: "Identifiant",
          placeholder: "Choisissez un identifiant",
          value: id,
          onChange: (event) => setId(event.target.value),
          autoComplete: "username",
        },
        {
          id: "password",
          label: "Mot de passe",
          type: "password",
          value: password,
          onChange: (event) => setPassword(event.target.value),
          autoComplete: "new-password",
        },
      ]}
      error={error}
      loading={loading}
      onSubmit={handleSubmit}
      submitLabel="S'inscrire"
      loadingLabel="Création..."
      footer={
        <p className="text-center text-sm text-muted-foreground">
          Déjà un compte ?{" "}
          <Link to="/login" className="font-medium underline">
            Se connecter
          </Link>
        </p>
      }
    />
  );
}
