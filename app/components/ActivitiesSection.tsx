
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Activity, Destination } from "../types";
import ActivityForm from "./ActivityForm";

type ActivitiesSectionProps = {
  activities: Activity[];
  destinations: Destination[];
};

export default function ActivitiesSection({
  activities,
  destinations,
}: ActivitiesSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<
    Activity | undefined
  >(undefined);

  const router = useRouter();

  //Fonction qui permet d'ajouter un activité à l'aide de son formulaire
  function handleAddActivity() {
    setSelectedActivity(undefined);
    setShowForm(true);
  }

  //Fonction qui permet de modifier un activité en montrant le formulaire et les données de la dicte activité à modifier
  function handleEditActivity(activity: Activity) {
    setSelectedActivity(activity);
    setShowForm(true);
  }

  function handleSuccess() {
    setShowForm(false);
    setSelectedActivity(undefined);
    router.refresh();
  }

  //Fonction qui permet de supprimer un activité
  async function handleDeleteActivity(id: number) {
    const confirmed = window.confirm(
      "Es-tu certain de vouloir supprimer cette activité ?"
    );

    if (!confirmed) return;

    const response = await fetch(`/api/activities/${id}/`, {
      method: "DELETE",
    });

    if (response.ok) {
      router.refresh();
    } else {
      alert("Impossible de supprimer cette activité.");
    }
  }

  return (
    <section className="rounded-lg bg-gray-600 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Mes activités</h2>

        <button
          onClick={handleAddActivity}
          disabled={!destinations.length}
          className="rounded-lg bg-blue-700 px-4 py-2 hover:bg-blue-900 disabled:opacity-50"
        >
          + Ajouter une activité
        </button>
      </div>

      {!destinations.length && (
        <p className="mb-4 text-gray-300">
          Tu dois d'abord créer une destination pour ajouter une activité.  {/* Message affiché si aucune destination est présente */}
        </p>
      )}

      {activities.length === 0 ? (
        <p>Aucune activité pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {activities.map((activity) => {
            const destination = destinations.find(
              (item) => item.id === activity.destination
            );

            return (
              <div
                key={activity.id}
                className="rounded-lg bg-gray-500 p-4"
              >
                <h3 className="font-semibold">{activity.name}</h3>
                <p>{activity.description}</p>
                <p>Catégorie : {activity.category}</p>
                <p>Date : {activity.date}</p>
                <p>Coût : {activity.cost} $</p>
                <p>
                  Destination :{" "}
                  {destination
                    ? `${destination.city}, ${destination.country}`
                    : "Introuvable"}
                </p>

                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => handleEditActivity(activity)}
                    className="rounded bg-gray-700 px-3 py-1 text-white hover:bg-gray-900"
                  >
                    Modifier
                  </button>

                  <button
                    onClick={() => handleDeleteActivity(activity.id)}
                    className="rounded bg-red-700 px-3 py-1 text-white hover:bg-red-900"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showForm && ( //ShowForm qui nous permet d'afficher le formulaire pour activity via ActivityForm
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl bg-gray-700 p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                {selectedActivity
                  ? "Modifier l'activité"
                  : "Ajouter une activité"}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="text-2xl text-white hover:text-gray-300"
                aria-label="Fermer"
              >
                &times;
              </button>
            </div>

            <ActivityForm
              key={selectedActivity?.id ?? "new"}
              destinations={destinations}
              activity={selectedActivity}
              onSuccess={handleSuccess}
            />
          </div>
        </div>
      )}
    </section>
  );
}
