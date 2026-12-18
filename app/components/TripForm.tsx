
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { Trip } from "../types";

type TripFormProps = {
  trip?: Trip;
  onSuccess: () => void;
};

//Voici la fonction qui permet l'ajout d'un formulaire qui pop-up après l'appui sur le bouton d'ajouter un voyage
export default function TripForm({ trip, onSuccess }: TripFormProps) {
  const [title, setTitle] = useState(trip?.title ?? "");
  const [description, setDescription] = useState(trip?.description ?? "");
  const [startDate, setStartDate] = useState(trip?.start_date ?? "");
  const [endDate, setEndDate] = useState(trip?.end_date ?? "");
  const [status, setStatus] = useState(trip?.status ?? "draft");
  const [image, setImage] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      //Créer ou modifier le voyage dans Django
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

      //Récupérer l'identifiant du voyage enregistré
      const tripId = data.id ?? trip?.id;

      if (!tripId) {
        setErrorMessage(
          "Le voyage a été enregistré, mais son identifiant est introuvable."
        );
        return;
      }

      //Téléverser l'image si une image a été sélectionnée
      if (image) {
        const imageFormData = new FormData();

        imageFormData.append("image", image);
        imageFormData.append("resourceType", "trip");
        imageFormData.append("resourceId", String(tripId));

        const imageResponse = await fetch("/api/images/upload", {
          method: "POST",
          body: imageFormData,
        });

        const imageData = await imageResponse.json();

        if (!imageResponse.ok) {
          setErrorMessage(
            imageData.error ||
              "Le voyage est enregistré, mais le téléversement de l'image a échoué."
          );
          return;
        }
      }

      console.log("Voyage enregistré :", data);
      onSuccess();
    } catch {
      setErrorMessage("Impossible de contacter le serveur.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputStyle =
    "mt-1 w-full rounded-lg border border-gray-500 bg-gray-800 px-3 py-2 text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none";

    //Le formulaire nous donnes les champs avec leurs placeholders ainsi que leurs options par exemple pour le "Statut du voyage"
    //Également nous avons les dates prévu d'un voyage
    //Nous avons également un option pour ajouter un image qui prend les png, jpg et webp.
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

        <div>
          <label htmlFor="image" className="block text-white">
            Image du voyage (facultatif)
          </label>
          <input
            id="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setImage(e.target.files?.[0] ?? null)}
            className="mt-1 w-full text-sm text-white file:mr-3 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white hover:file:bg-blue-700"
          />
          <p className="mt-1 text-sm text-gray-400">
            Formats acceptés : JPG, PNG et WEBP. Maximum : 5 Mo.
          </p>
        </div>

        {errorMessage && (
          <p className="text-red-400">{errorMessage}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? "Enregistrement..."
            : trip
              ? "Enregistrer les modifications"
              : "Créer le voyage"}
        </button>
      </form>
    </div>
  );
}
