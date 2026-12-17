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
      error:
        error instanceof Error
          ? error.message
          : "Impossible de charger la conférence",
      status: null,
    };
  }
}
// On recupere l'authentification
function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}
// Creation d'un conf en tant qu admin
export async function createConf(confData) {
  try {
    const res = await fetch(`${BASE}/conference`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(confData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Erreur lors de la création");
    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}
// Modifier
export async function updateConf(id, confData) {
  try {
    const res = await fetch(`${BASE}/conference/${id}`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(confData),
    });
    const data = await res.json();
    if (!res.ok)
      throw new Error(data.message || "Erreur lors de la modification");
    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}
//Supprimer
export async function deleteConf(id) {
  try {
    const res = await fetch(`${BASE}/conference/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!res.ok) throw new Error("Erreur lors de la suppression");
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}
