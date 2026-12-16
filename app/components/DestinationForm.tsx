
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
  const [errorMessage, setErrorMessage] = useState("");

  const selectedTrip = trips.find(
    (trip) => trip.id === Number(tripId)
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    try {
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

      onSuccess();
    } catch {
      setErrorMessage("Impossible de contacter le serveur.");
    }
  }

  const inputStyle =
    "mt-1 w-full rounded-lg border border-gray-500 bg-gray-800 px-3 py-2 text-white focus:border-blue-500 focus:outline-none";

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

      {errorMessage && (
        <p className="text-red-400">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={!trips.length}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {destination ? "Enregistrer les modifications" : "Créer la destination"}
      </button>
    </form>
  );
}
