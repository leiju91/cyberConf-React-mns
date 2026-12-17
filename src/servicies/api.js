const BASE = import.meta.env.VITE_API_BASE_URL;

export async function getAllConf() {
  const URL = `${BASE}/conferences`;
  try {
    const res = await fetch(URL);
    if (!res.ok) {
      throw new Error("Erreur HTTP : " + res.status);
    }
    const data = await res.json();
    return { data, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: "Impossible de charger les conférences" };
  }
}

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
