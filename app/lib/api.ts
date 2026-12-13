const API_URL = "http://localhost:8000";

export async function getTrips(accessToken: string) {
  const response = await fetch(`${API_URL}/api/trips/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Impossible de récupérer les voyages.");
  }

  return response.json();
}

export async function getDestinations(accessToken: string) {
  const response = await fetch(`${API_URL}/api/destinations/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Impossible de récupérer les destinations.");
  }

  return response.json();
}

export async function getActivities(accessToken: string) {
  const response = await fetch(`${API_URL}/api/activities/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Impossible de récupérer les activités.");
  }

  return response.json();
}


