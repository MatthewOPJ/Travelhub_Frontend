export type TripStatus =
  | "draft"
  | "planned"
  | "ongoing"
  | "completed"
  | "cancelled";

export interface Trip {
  id: number;
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  status: TripStatus;
  image_path: string;
  imageUrl?: string | null;
  created_at: string;
  updated_at: string;
}


//Voici les données de Trips