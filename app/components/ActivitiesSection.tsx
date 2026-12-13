
import type { Activity } from "../types";

type ActivitiesSectionProps = {
  activities: Activity[];
};

export default function ActivitiesSection({
  activities,
}: ActivitiesSectionProps) {
  return (
    <section className="rounded-lg bg-gray-600 p-6">
      <h2 className="mb-4 text-xl font-bold">Mes activités</h2>

      {activities.length === 0 ? (
        <p>Aucune activité pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="rounded-lg bg-gray-500 p-4"
            >
              <h3 className="font-semibold">{activity.name}</h3>
              <p>{activity.description}</p>
              <p>Catégorie : {activity.category}</p>
              <p>Date : {activity.date}</p>
              <p>Coût : {activity.cost} $</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
