
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { Trip } from "../types";

type TripFormProps = {
  trip?: Trip;
  onSuccess: () => void;
};

export default function TripForm({ trip, onSuccess }: TripFormProps) {
  const [title, setTitle] = useState(trip?.title ?? "");
  const [description, setDescription] = useState(trip?.description ?? "");
  const [startDate, setStartDate] = useState(trip?.start_date ?? "");
  const [endDate, setEndDate] = useState(trip?.end_date ?? "");
  const [status, setStatus] = useState(trip?.status ?? "draft");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    try {
      const response = await fetch(
        trip ? `/api/trips/${trip.id}/` : "/api/trips/",
        {
          method: trip ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            description,
            start_date: startDate,
            end_date: endDate,
            status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(
          data.error || "Impossible d'enregistrer le voyage."
        );
        return;
      }

      console.log("Voyage enregistré :", data);
      onSuccess();
    } catch {
      setErrorMessage("Impossible de contacter le serveur.");
    }
  }

  const inputStyle =
    "mt-1 w-full rounded-lg border border-gray-500 bg-gray-800 px-3 py-2 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none";

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-white">
            Titre du voyage
          </label>
          <input
            id="title"
            type="text"
            maxLength={150}
            required
            placeholder="Ex. Voyage à Montréal"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-white">
            Description
          </label>
          <textarea
            id="description"
            placeholder="Décris ton voyage..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={inputStyle}
            rows={3}
          />
        </div>

        <div>
          <label htmlFor="startDate" className="block text-white">
            Date de début
          </label>
          <input
            id="startDate"
            type="date"
            required
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="endDate" className="block text-white">
            Date de fin
          </label>
          <input
            id="endDate"
            type="date"
            min={startDate || undefined}
            required
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="status" className="block text-white">
            Statut du voyage
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as Trip["status"])}
            className={inputStyle}
          >
            <option value="draft">Brouillon</option>
            <option value="planned">Planifié</option>
            <option value="ongoing">En cours</option>
            <option value="completed">Terminé</option>
            <option value="cancelled">Annulé</option>
          </select>
        </div>

        {errorMessage && (
          <p className="text-red-400">{errorMessage}</p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          {trip ? "Enregistrer les modifications" : "Créer le voyage"}
        </button>
      </form>
    </div>
  );
}
