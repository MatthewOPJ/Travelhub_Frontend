
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { Destination, Trip } from "../types";

type DestinationFormProps = {
  trips: Trip[];
  destination?: Destination;
  onSuccess: () => void;
};

export default function DestinationForm({
  trips,
  destination,
  onSuccess,
}: DestinationFormProps) {
  const [tripId, setTripId] = useState(
    destination?.trip.toString() ?? ""
  );
  const [city, setCity] = useState(destination?.city ?? "");
  const [country, setCountry] = useState(destination?.country ?? "");
  const [arrivalDate, setArrivalDate] = useState(
    destination?.arrival_date ?? ""
  );
  const [departureDate, setDepartureDate] = useState(
    destination?.departure_date ?? ""
  );
  const [image, setImage] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedTrip = trips.find(
    (trip) => trip.id === Number(tripId)
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      //Créer ou modifier la destination dans Django
      const response = await fetch(
        destination
          ? `/api/destinations/${destination.id}/`
          : "/api/destinations/",
        {
          method: destination ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            trip: Number(tripId),
            city,
            country,
            arrival_date: arrivalDate,
            departure_date: departureDate,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(
          data.error || "Impossible d'enregistrer la destination."
        );
        return;
      }

      //Récupérer l'identifiant de la destination
      const destinationId = data.id ?? destination?.id;

      if (!destinationId) {
        setErrorMessage(
          "La destination a été enregistrée, mais son identifiant est introuvable."
        );
        return;
      }

      //Téléverser l'image si une image a été sélectionnée
      if (image) {
        const imageFormData = new FormData();

        imageFormData.append("image", image);
        imageFormData.append("resourceType", "destination");
        imageFormData.append("resourceId", String(destinationId));

        const imageResponse = await fetch("/api/images/upload", {
          method: "POST",
          body: imageFormData,
        });

        const imageData = await imageResponse.json();

        if (!imageResponse.ok) {
          setErrorMessage(
            imageData.error ||
              "La destination est enregistrée, mais le téléversement de l'image a échoué."
          );
          return;
        }
      }

      onSuccess();
    } catch {
      setErrorMessage("Impossible de contacter le serveur.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputStyle =
    "mt-1 w-full rounded-lg border border-gray-500 bg-gray-800 px-3 py-2 text-white focus:border-blue-500 focus:outline-none";

      //Le formulaire fait la même chose pour tripForm.tsx, nous retournes les champs possible à écrire dedans ET la possibilité d'ajouter un image.
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="trip" className="block text-white">
          Voyage associé
        </label>

        <select
          id="trip"
          required
          value={tripId}
          onChange={(e) => {
            setTripId(e.target.value);
            setArrivalDate("");
            setDepartureDate("");
          }}
          className={inputStyle}
        >
          <option value="">Sélectionner un voyage</option>

          {trips.map((trip) => (
            <option key={trip.id} value={trip.id}>
              {trip.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="city" className="block text-white">
          Ville
        </label>
        <input
          id="city"
          type="text"
          maxLength={100}
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="country" className="block text-white">
          Pays
        </label>
        <input
          id="country"
          type="text"
          maxLength={100}
          required
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="arrivalDate" className="block text-white">
          Date d'arrivée
        </label>
        <input
          id="arrivalDate"
          type="date"
          required
          min={selectedTrip?.start_date}
          max={selectedTrip?.end_date}
          value={arrivalDate}
          onChange={(e) => setArrivalDate(e.target.value)}
          className={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="departureDate" className="block text-white">
          Date de départ
        </label>
        <input
          id="departureDate"
          type="date"
          required
          min={arrivalDate || selectedTrip?.start_date}
          max={selectedTrip?.end_date}
          value={departureDate}
          onChange={(e) => setDepartureDate(e.target.value)}
          className={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="image" className="block text-white">
          Image de la destination (facultatif)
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
        disabled={!trips.length || isSubmitting}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting
          ? "Enregistrement..."
          : destination
            ? "Enregistrer les modifications"
            : "Créer la destination"}
      </button>
    </form>
  );
}
