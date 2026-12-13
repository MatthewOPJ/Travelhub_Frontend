
import type { Destination } from "../types";

type DestinationsSectionProps = {
  destinations: Destination[];
};

export default function DestinationsSection({
  destinations,
}: DestinationsSectionProps) {
  return (
    <section className="rounded-lg bg-gray-600 p-6">
      <h2 className="mb-4 text-xl font-bold">Mes destinations</h2>

      {destinations.length === 0 ? (
        <p>Aucune destination pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {destinations.map((destination) => (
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
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
