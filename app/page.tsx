import Header from "./components/Header";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-700 p-8">
      <Header />
        <h1 className="text-3xl font-bold text-white">
          TravelHub
        </h1>

        <p className="mt-2 text-gray-300">
          Bienvenue sur votre espace de voyage.
        </p>

      {/* Grille du tableau de bord */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        {/* Voyages */}
        <section className="rounded-xl bg-gray-600 p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold text-white">
            Mes voyages
          </h2>
          <p className="text-gray-300">
            Aucun voyage pour le moment.
          </p>
        </section>

        {/* Destinations */}
        <section className="rounded-xl bg-gray-600 p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold text-white">
            Mes destinations
          </h2>
          <p className="text-gray-300">
            Aucune destination pour le moment.
          </p>
        </section>

        {/* Activités */}
        <section className="rounded-xl bg-gray-600 p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold text-white">
            Mes activités
          </h2>
          <p className="text-gray-300">
            Aucune activité pour le moment.
          </p>
        </section>

      </div>
    </main>
  );
}
