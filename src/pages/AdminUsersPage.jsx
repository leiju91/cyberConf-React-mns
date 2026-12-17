import { useEffect, useState } from "react";
import { ShieldCheck, Shield, Trash2, Users, UserRound } from "lucide-react";
import { getAllUsers, updateUserType, deleteUser } from "@/servicies/authApi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AdminUsersPage({ currentUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadUsers() {
      const { data, error } = await getAllUsers();
      if (!active) return;

      if (error) {
        setError(error);
      } else {
        setUsers(Array.isArray(data) ? data : data?.users || []);
      }
      setLoading(false);
    }

    loadUsers();
    return () => {
      active = false;
    };
  }, []);

  const handleToggleRole = async (targetUser) => {
    const nextType = targetUser.type === "admin" ? "user" : "admin";
    const { error } = await updateUserType(targetUser._id, nextType);

    if (error) {
      setError(error);
      return;
    }

    setUsers((prev) =>
      prev.map((user) =>
        user._id === targetUser._id ? { ...user, type: nextType } : user,
      ),
    );
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Voulez-vous vraiment supprimer « ${id} » ?`)) return;

    const { error } = await deleteUser(id);
    if (error) {
      setError(error);
    } else {
      setUsers((prev) => prev.filter((user) => user._id !== id));
    }
  };

  const adminCount = users.filter((user) => user.type === "admin").length;

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Espace administration
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Gestion des utilisateurs
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
            Gérez les accès et les rôles des personnes inscrites.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="flex min-w-32 items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Users className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-heading text-xl font-semibold leading-none text-foreground">
                {users.length}
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                utilisateurs
              </span>
            </span>
          </div>
          <div className="flex min-w-32 items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-amber-400/10 text-amber-300">
              <Shield className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-heading text-xl font-semibold leading-none text-foreground">
                {adminCount}
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                admins
              </span>
            </span>
          </div>
        </div>
      </header>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}

      <Card className="gap-0 py-0">
        <CardHeader className="border-b border-border py-5">
          <CardTitle className="font-heading text-lg">Comptes inscrits</CardTitle>
          <CardDescription>
            Les changements de rôle sont appliqués immédiatement.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          {loading ? (
            <div className="space-y-3 p-5" aria-label="Chargement des utilisateurs">
              {[0, 1, 2].map((item) => (
                <div key={item} className="h-16 animate-pulse rounded-lg bg-muted" />
              ))}
            </div>
          ) : users.length === 0 ? (
            <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Users className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-medium text-foreground">Aucun utilisateur</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Les comptes inscrits apparaîtront ici.
                </p>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {users.map((user) => {
                const isSelf = currentUser?._id === user._id;
                const isAdmin = user.type === "admin";
                const initials = String(user._id || "?")
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <li
                    key={user._id}
                    className="flex flex-col gap-4 px-5 py-4 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-sm font-semibold text-secondary-foreground">
                        {initials || <UserRound className="size-4" aria-hidden="true" />}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate font-medium text-foreground">
                            {user._id}
                          </p>
                          {isSelf && (
                            <span className="text-xs text-muted-foreground">Vous</span>
                          )}
                        </div>
                        <Badge
                          variant={isAdmin ? "default" : "secondary"}
                          className="mt-1"
                        >
                          {isAdmin ? (
                            <ShieldCheck aria-hidden="true" />
                          ) : (
                            <UserRound aria-hidden="true" />
                          )}
                          {isAdmin ? "Administrateur" : "Utilisateur"}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isSelf}
                        onClick={() => handleToggleRole(user)}
                      >
                        {isAdmin ? "Retirer le rôle admin" : "Promouvoir admin"}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        disabled={isSelf}
                        onClick={() => handleDelete(user._id)}
                      >
                        <Trash2 aria-hidden="true" />
                        Supprimer
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
