
import type { Trip } from "../types";

type TripsSectionProps = {
  trips: Trip[];
};

export default function TripsSection({ trips }: TripsSectionProps) {
  return (
    <section className="rounded-lg bg-gray-600 p-6">
      <h2 className="mb-4 text-xl font-bold">Mes voyages</h2>

      {trips.length === 0 ? (
        <p>Aucun voyage pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {trips.map((trip) => (
            <div key={trip.id} className="rounded-lg bg-gray-500 p-4">
              <h3 className="font-semibold">{trip.title}</h3>
              <p>{trip.description}</p>
              <p>
                Du {trip.start_date} au {trip.end_date}
              </p>
              <p>Statut : {trip.status}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
