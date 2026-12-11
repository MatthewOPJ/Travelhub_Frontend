export default function Home() {
  return (
    <main className="min-h-screen bg-gray-700 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          TravelHub
        </h1>

        <p className="mt-2 text-gray-300">
          Bienvenue sur votre espace de voyage.
        </p>
      </header>

      <section>
        <h2>Mes voyages</h2>
      </section>

      <section>
        <h2>Mes destinations</h2>
      </section>

      <section>
        <h2>Mes activités</h2>
      </section>
    </main>
  );
}