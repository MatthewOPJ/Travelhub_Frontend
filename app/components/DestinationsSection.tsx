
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
  const router = useRouter();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDestination, setEditingDestination] =
  useState<Destination | undefined>(undefined);

  async function handleDeleteDestination(id: number) {
    const confirmed = window.confirm(
      "Es-tu sûr de vouloir supprimer cette destination ?"
    );

    if (!confirmed) return;

    const response = await fetch(`/api/destinations/${id}/`, {
      method: "DELETE",
    });

    if (!response.ok) {
      alert("Impossible de supprimer la destination.");
      return;
    }
    router.refresh();
  }

  return (
    <section className="rounded-lg bg-gray-600 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Mes destinations</h2>

        <button
          onClick={() => {
            setEditingDestination(undefined);
            setIsFormOpen(true);
          }}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + Ajouter
        </button>
      </div>

      {destinations.length === 0 ? (
        <p>Aucune destination pour le moment.</p>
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
                <h3 className="font-semibold">
                  {destination.city}, {destination.country}
                </h3>

                <p>
                  Du {destination.arrival_date} au{" "}
                  {destination.departure_date}
                </p>

                <p>
                  Voyage associé : {trip?.title ?? "Introuvable"}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
