
export interface Destination {
  id: number;
  trip: number; //foreign key vers trips
  city: string;
  country: string;
  arrival_date: string;
  departure_date: string;
}
