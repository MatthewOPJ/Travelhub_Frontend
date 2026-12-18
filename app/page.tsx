import { getTrips, getDestinations, getActivities } from "./lib/api";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { supabase } from "../lib/supabase";

import Header from "./components/Header";
import TripsSection from "./components/TripsSection";
import DestinationsSection from "./components/DestinationsSection";
import ActivitiesSection from "./components/ActivitiesSection";


async function getSignedImageUrl(imagePath: string) {
  if (!imagePath) return null;

  const { data, error } = await supabase.storage
    .from("travelhub-images")
    .createSignedUrl(imagePath, 3600);

  if (error) {
    console.error("Erreur URL image :", error.message);
    return null;
  }

  return data.signedUrl;
}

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

  const tripsWithImages = await Promise.all(
    trips.map(async (trip: any) => ({
      ...trip,
      imageUrl: await getSignedImageUrl(trip.image_path),
    }))
  );

  const destinationsWithImages = await Promise.all(
    destinations.map(async (destination: any) => ({
      ...destination,
      imageUrl: await getSignedImageUrl(destination.image_path),
    }))
  );

  return (
    <main className="min-h-screen bg-gray-700 p-8">
      <Header />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <TripsSection trips={tripsWithImages} />

        <DestinationsSection
          destinations={destinationsWithImages}
          trips={tripsWithImages}
        />

        <ActivitiesSection
          activities={activities}
          destinations={destinationsWithImages}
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
