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
//Attention au singulier on va chercher un id en particulier
export async function getConfById(id) {
  const URL = `${BASE}/conference/${id}`;
  try {
    const res = await fetch(URL);
    if (res.status === 404) {
      return { data: null, error: null, status: 404 };
    }
    if (!res.ok) {
      throw new Error("Erreur HTTP : " + res.status);
    }
    const data = await res.json();
    return { data, error: null, status: res.status };
  } catch (error) {
    console.error(error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "Impossible de charger la conférence",
      status: null,
    };
  }
}
