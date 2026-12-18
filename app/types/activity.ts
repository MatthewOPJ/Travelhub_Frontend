export type ActivityCategory =
  | "culture"
  | "food"
  | "sport"
  | "nature"
  | "transport"
  | "leisure"
  | "other";

export interface Activity {
  id: number;
  destination: number; //foreign key vers destination
  name: string;
  description: string;
  category: ActivityCategory;
  date: string;
  cost: number | string;
}


//Voici les données d'Activity