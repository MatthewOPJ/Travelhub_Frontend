
"use client";

import { useRouter } from "next/navigation";

//Le header handle maintenant le logout donc on peut se déconnecter sans souci
export default function Header() {
  const router = useRouter();

  async function handleLogout() {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        alert("Impossible de vous déconnecter.");
        return;
      }

      router.replace("/login");
      router.refresh();
    } catch {
      alert("Erreur de connexion au serveur.");
    }
  }

  return (
    <header className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-white">
          TravelHub
        </h1>

        <p className="mt-2 text-gray-300">
          Bienvenue sur votre espace de voyage.
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="rounded-lg bg-red-700 px-4 py-2 text-white hover:bg-red-900"
      >
        Déconnexion
      </button>
    </header>
  );
}

