export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
  description?: string;
}
