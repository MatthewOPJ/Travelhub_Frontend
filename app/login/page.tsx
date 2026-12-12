
"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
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

            const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
            window.location.href = "/";
            } else {
            alert(data.error);
            }
        }}
        >
          <div>
            <label className="mb-2 block text-white">
              Adresse courriel
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} //Set email pour obliger le charactère "@"
              className="w-full rounded-lg bg-gray-500 p-3 text-white"
              placeholder="exemple@email.com"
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
              onChange={(e) => setPassword(e.target.value)} //setPassword pour le rendre actuellement comme un mot de passe.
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

