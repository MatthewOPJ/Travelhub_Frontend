
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Destination, Trip } from "../types";
import DestinationForm from "./DestinationForm";

type DestinationsSectionProps = {
  destinations: Destination[];
  trips: Trip[];
};

export default function DestinationsSection({
  destinations,
  trips,
}: DestinationsSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | undefined>();
  const router = useRouter();

  function handleSuccess() {
    setShowForm(false);
    setSelectedDestination(undefined);
    router.refresh();
  }

  //Fonction qui permet de présenter le formulaire d'ajout de destination pour en créer une
  function handleAddDestination() {
    setSelectedDestination(undefined);
    setShowForm(true);
  }

  //Fontion qui nous afficher le formulaire avec les données d'une destination existante afin de pouvoir la modifier
  function handleEditDestination(destination: Destination) {
    setSelectedDestination(destination);
    setShowForm(true);
  }

  //Fonction qui permet de supprimer une destination
  async function handleDeleteDestination(destinationId: number) {
    const confirmed = window.confirm(
      "Es-tu certain de vouloir supprimer cette destination ?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `/api/destinations/${destinationId}/`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Impossible de supprimer la destination.");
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
        <h2 className="text-xl font-bold">Mes destinations</h2>

        <button
          onClick={handleAddDestination}
          className="rounded-lg bg-blue-700 px-4 py-2 hover:bg-blue-900"
        >
          + Ajouter une destination
        </button>
      </div>

      {destinations.length === 0 ? (
        <p>Aucune destination pour le moment.</p> //Message affiché s'il n'y a aucune destination 
      ) : (
        <div className="space-y-4">
          {destinations.map((destination) => {
            const trip = trips.find(
              (item) => item.id === destination.trip
            );

            return (
              <div
                key={destination.id}
                className="rounded-lg bg-gray-500 p-4"
              >
                {destination.imageUrl ? (
                  <img
                    src={destination.imageUrl}
                    alt={`Image de ${destination.city}`}
                    className="mb-3 h-48 w-full rounded-lg object-contain bg-gray-700"
                  />
                ) : (
                  <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-gray-400 text-gray-800">
                    Aucune image disponible
                  </div>
                )}

                <h3 className="font-semibold">
                  {destination.city}, {destination.country}
                </h3>

                <p>
                  Du {destination.arrival_date} au{" "} {/* Très important le arrival et departure date ne peut PAS dépasser la date ni aller avant celle du voyage prévue */}
                  {destination.departure_date}
                </p>

                <p>
                  Voyage associé : {trip?.title ?? "Introuvable"}
                </p>

                <button
                  onClick={() => handleEditDestination(destination)}
                  className="mt-3 rounded-lg bg-gray-700 px-4 py-2 hover:bg-gray-900"
                >
                  Modifier
                </button>

                <button
                  onClick={() => handleDeleteDestination(destination.id)}
                  className="mt-3 ml-2 rounded-lg bg-red-700 px-4 py-2 hover:bg-red-900"
                >
                  Supprimer
                </button>
              </div>
            );
          })}
        </div>
      )}

      {showForm && ( //showForm qui permet d'afficher le formulaire via DestinationForm
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl bg-gray-700 p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {selectedDestination
                  ? "Modifier la destination"
                  : "Nouvelle destination"}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="text-xl"
              >
                ✕
              </button>
            </div>

            <DestinationForm
              key={selectedDestination?.id ?? "new"}
              trips={trips}
              destination={selectedDestination}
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
