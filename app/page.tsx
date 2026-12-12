import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import Header from "./components/Header";
import TripsSection from "./components/TripsSection";
import DestinationsSection from "./components/DestinationsSection";
import ActivitiesSection from "./components/ActivitiesSection";

export const dynamic = "force-dynamic";

export default async function Home() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("access_token")?.value;

  // Aucun jeton : redirection vers la connexion
  if (!accessToken) {
    redirect("/login");
  }

  // Vérifier le jeton auprès de Django
  const response = await fetch("http://localhost:8000/api/auth/me/", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  // Jeton invalide ou expiré
  if (!response.ok) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-gray-700 p-8">
      <Header />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <TripsSection />
        <DestinationsSection />
        <ActivitiesSection />
      </div>
    </main>
  );
}
