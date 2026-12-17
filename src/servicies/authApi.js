import { API_BASE_URL, getAuthHeaders } from "./apiHelpers";

const BASE = API_BASE_URL;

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

export async function getAllUsers() {
  try {
    const res = await fetch(`${BASE}/users`, {
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok)
      throw new Error(data.message || "Impossible de charger les utilisateurs");
    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}
// Changer le rôle d'un utilisateur (user <-> admin)
export async function updateUserType(id, newType) {
  try {
    const res = await fetch(`${BASE}/usertype/${id}`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify({ newType, type: newType }),
    });
    const data = await res.json();
    if (!res.ok)
      throw new Error(data.message || "Erreur lors du changement de rôle");
    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

export async function deleteUser(id) {
  try {
    const res = await fetch(`${BASE}/user/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!res.ok)
      throw new Error("Erreur lors de la suppression de l'utilisateur");
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}
