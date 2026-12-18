
"use client";

import { useState } from "react";

//Notre page de login qui vérifie qu'on utilise bien le bon utilisateur, nous laisses pas rentrer en cas de mauvais Username OU Password
export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-700 p-8">
      <div className="w-full max-w-md rounded-lg bg-gray-600 p-8">
        <h1 className="mb-6 text-center text-2xl font-bold text-white">
          Connexion à TravelHub
        </h1>

        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            //Gestion d'erreurs potentielles pouvant empêcher une connexion
            try {
              const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, password }),
              });

              const data = await response.json();

              if (response.ok) {
                window.location.href = "/";
              } else {
                alert(data.error || "Erreur de connexion.");
              }
            } catch {
              alert("Impossible de contacter le serveur.");
            }
          }}
        >
          <div>
            <label className="mb-2 block text-white">
              Nom d'utilisateur
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg bg-gray-500 p-3 text-white"
              placeholder="Votre nom d'utilisateur"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-white">
              Mot de passe
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg bg-gray-500 p-3 text-white"
              placeholder="Votre mot de passe"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 p-3 font-bold text-white hover:bg-blue-700"
          >
            Se connecter
          </button>
        </form>
      </div>
    </main>
  );
}
