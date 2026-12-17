const BASE = import.meta.env.VITE_API_BASE_URL;

// Connexion login
export async function login(id, password) {
  const URL = `${BASE}/login`;

  try {
    const res = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Erreur lors de la connexion");
    }

    return { data, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: error.message || "Impossible de se connecter" };
  }
}

// Creation de compte sign up
export async function signup(id, password) {
  const URL = `${BASE}/signup`;

  try {
    const res = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Erreur lors de l'inscription");
    }

    return { data, error: null };
  } catch (error) {
    console.error(error);
    return {
      data: null,
      error: error.message || "Impossible de créer le compte",
    };
  }
}
