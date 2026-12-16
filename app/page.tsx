import { getTrips, getDestinations, getActivities } from "./lib/api";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import Header from "./components/Header";
import TripForm from "./components/TripForm";
import TripsSection from "./components/TripsSection";
import DestinationsSection from "./components/DestinationsSection";
import ActivitiesSection from "./components/ActivitiesSection";

async function Dashboard() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("access_token")?.value;

  if (!accessToken) {
    redirect("/login");
  }

  const response = await fetch("http://localhost:8000/api/auth/me/", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    redirect("/login");
  }
  const trips = await getTrips(accessToken);
  const destinations = await getDestinations(accessToken);
  const activities = await getActivities(accessToken);
  return (
    <main className="min-h-screen bg-gray-700 p-8">
      <Header />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <TripsSection trips={trips} />
        <DestinationsSection
          destinations={destinations}
          trips={trips}
          />
        <ActivitiesSection
          activities={activities}
          destinations={destinations}
        />
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<p>Chargement de TravelHub...</p>}>
      <Dashboard />
    </Suspense>
  );
}
