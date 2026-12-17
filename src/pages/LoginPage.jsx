import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "../servicies/authApi";
import AuthForm from "@/components/AuthForm";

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
    <AuthForm
      title="Connexion"
      fields={[
        {
          id: "id",
          label: "Identifiant",
          placeholder: "Votre identifiant",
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
          autoComplete: "current-password",
        },
      ]}
      error={error}
      loading={loading}
      onSubmit={handleSubmit}
      submitLabel="Se connecter"
      loadingLabel="Connexion en cours..."
    />
  );
}
