export interface Destination {
  id: number;
  trip: number; // Foreign key vers trips
  city: string;
  country: string;
  arrival_date: string;
  departure_date: string;
  image_path: string;
  imageUrl?: string | null;
}

//Voici les données de Destination