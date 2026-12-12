const API_URL = "http://localhost:8000";

export async function getTrips() {
  const response = await fetch(`${API_URL}/api/trips/`);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les voyages.");
  }

  return response.json();
}