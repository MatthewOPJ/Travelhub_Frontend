
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Trip } from "../types";
import TripForm from "./TripForm";

type TripsSectionProps = {
  trips: Trip[];
};

export default function TripsSection({ trips }: TripsSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<Trip | undefined>();
  const router = useRouter();

  function handleSuccess() {
    setShowForm(false);
    setSelectedTrip(undefined);
    router.refresh();
  }

  //Fonction qui permet de présenter le formulaire afin d'ajouter un voyage
  function handleAddTrip() {
    setSelectedTrip(undefined);
    setShowForm(true);
  }

  //Fonction qui permet de modifier un voyage en affichant le formulaire avec les données de se voyage
  function handleEditTrip(trip: Trip) {
    setSelectedTrip(trip);
    setShowForm(true);
  }

  //Fonction pour supprimer un voyage avec l'assurance qui demande la certitude de l'utilisateur pour cette action
  async function handleDeleteTrip(tripId: number) {
    const confirmed = window.confirm(
      "Es-tu certain de vouloir supprimer ce voyage ?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`/api/trips/${tripId}/`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Impossible de supprimer le voyage.");
        return;
      }

      router.refresh();
    } catch {
      alert("Impossible de contacter le serveur.");
    }
  }

  return (
    <section className="rounded-lg bg-gray-600 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Mes voyages</h2>
      
        <button
          onClick={handleAddTrip}
          className="rounded-lg bg-blue-700 px-4 py-2 hover:bg-blue-900"
        >
          + Ajouter un voyage
        </button>
      </div>

      {trips.length === 0 ? (
        <p>Aucun voyage pour le moment.</p> //S'il n'y a aucun voyage afficher ce message
      ) : (
        <div className="space-y-4">
          {trips.map((trip) => (
            <div key={trip.id} className="rounded-lg bg-gray-500 p-4">
              {trip.imageUrl ? (
                <img
                  src={trip.imageUrl}
                  alt={`Image du voyage ${trip.title}`}
                  className="mb-3 h-48 w-full rounded-lg object-contain bg-gray-700"
                />
              ) : (
                <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-gray-400 text-gray-800"> 
                  Aucune image disponible {/* Afficher se message s'il n'y a aucun image */}
                </div>
              )}

              <h3 className="font-semibold">{trip.title}</h3>
              <p>{trip.description}</p>
              <p>
                Du {trip.start_date} au {trip.end_date}
              </p>
              <p>Statut : {trip.status}</p>

              <button
                onClick={() => handleEditTrip(trip)}
                className="mt-3 rounded-lg bg-gray-700 px-4 py-2 hover:bg-gray-900"
              >
                Modifier
              </button>

              <button
                onClick={() => handleDeleteTrip(trip.id)}
                className="mt-3 ml-2 rounded-lg bg-red-700 px-4 py-2 hover:bg-red-900"
              >
                Supprimer
              </button>
            </div>
          ))}
        </div>
      )}

      {showForm && ( //ShowForm qui nous permet d'afficher le formulaire via TripForm
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl bg-gray-700 p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {selectedTrip ? "Modifier le voyage" : "Nouveau voyage"}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="text-xl"
              >
                ✕
              </button>
            </div>

            <TripForm
              key={selectedTrip?.id ?? "new"}
              trip={selectedTrip}
              onSuccess={handleSuccess}
            />

            <button
              onClick={() => setShowForm(false)}
              className="mt-4 rounded-lg bg-gray-500 px-4 py-2 hover:bg-gray-400"
            >
              Annuler
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
