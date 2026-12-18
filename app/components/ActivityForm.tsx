
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type {
  Activity,
  ActivityCategory,
  Destination,
} from "../types";

type ActivityFormProps = {
  destinations: Destination[];
  activity?: Activity;
  onSuccess: () => void;
};

export default function ActivityForm({
  destinations,
  activity,
  onSuccess,
}: ActivityFormProps) {
  const [destinationId, setDestinationId] = useState(
    activity?.destination.toString() ?? ""
  );

  const [name, setName] = useState(activity?.name ?? "");

  const [description, setDescription] = useState(
    activity?.description ?? ""
  );

  const [category, setCategory] = useState<ActivityCategory>(
    activity?.category ?? "culture"
  );

  const [date, setDate] = useState(activity?.date ?? "");

  const [cost, setCost] = useState(
    activity?.cost.toString() ?? "0"
  );

  const [errorMessage, setErrorMessage] = useState("");

  const selectedDestination = destinations.find(
    (destination) => destination.id === Number(destinationId)
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    try {
      const response = await fetch(
        activity
          ? `/api/activities/${activity.id}/`
          : "/api/activities/",
        {
          method: activity ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            destination: Number(destinationId),
            name,
            description,
            category,
            date,
            cost: Number(cost),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(
          data.error || "Impossible d'enregistrer l'activité."
        );
        return;
      }

      onSuccess();
    } catch {
      setErrorMessage("Impossible de contacter le serveur.");
    }
  }

  const inputStyle =
    "mt-1 w-full rounded-lg border border-gray-500 bg-gray-800 px-3 py-2 text-white focus:border-blue-500 focus:outline-none";

    //Bien sûre on a le formulaire pour les activités qui fait c'est 3 choses :
    // 1. Impossible de créer s'il n'y a aucun voyage ou destination
    // 2. Il prend SEULEMENT les dates d'une destination, il ne peut ni dépasser ni aller avant celà, c'est géré à l'aide arrival et departure dates
    // 3. Il y a un coût également à chaque activité
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="destination" className="block text-white">
          Destination associée
        </label>

        <select
          id="destination"
          required
          value={destinationId}
          onChange={(e) => setDestinationId(e.target.value)}
          className={inputStyle}
        >
          <option value="">Sélectionner une destination</option>

          {destinations.map((destination) => (
            <option key={destination.id} value={destination.id}>
              {destination.city}, {destination.country}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="name" className="block text-white">
          Nom de l'activité
        </label>

        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-white">
          Description
        </label>

        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={inputStyle}
          rows={3}
        />
      </div>

      <div>
        <label htmlFor="category" className="block text-white">
          Catégorie
        </label>

        <select
          id="category"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value as ActivityCategory)
          }
          className={inputStyle}
        >
          <option value="culture">Culture</option>
          <option value="food">Nourriture</option>
          <option value="sport">Sport</option>
          <option value="nature">Nature</option>
          <option value="transport">Transport</option>
          <option value="leisure">Loisirs</option>
          <option value="other">Autre</option>
        </select>
      </div>

      <div>
        <label htmlFor="date" className="block text-white">
          Date
        </label>

        <input
          id="date"
          type="date"
          required
          min={selectedDestination?.arrival_date}
          max={selectedDestination?.departure_date}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="cost" className="block text-white">
          Coût ($)
        </label>

        <input
          id="cost"
          type="number"
          min="0"
          step="0.01"
          required
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          className={inputStyle}
        />
      </div>

      {errorMessage && (
        <p className="text-red-400">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={!destinations.length}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {activity ? "Enregistrer les modifications" : "Créer l'activité"}
      </button>
    </form>
  );
}
