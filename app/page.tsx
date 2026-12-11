import Header from "./components/Header";
import TripsSection from "./components/TripsSection";
import DestinationsSection from "./components/DestinationsSection";
import ActivitiesSection from "./components/ActivitiesSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-700 p-8">
      <Header />

      {/* Grille du tableau de bord */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        {/* Voyages */}
        <TripsSection />

        {/* Destinations */}
        <DestinationsSection />

        {/* Activités */}
        <ActivitiesSection />

      </div>
    </main>
  );
}
