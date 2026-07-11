export type CatType = "indoor" | "outdoor";

export interface BookingRequest {
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  numberOfCats: number;
  catDescription: string;
  catType: CatType;
}

export interface BookingResponse {
  id: string;
  status: "pending" | "confirmed" | "rejected";
  message: string;
  booking: BookingRequest;
  createdAt: string;
}

export interface ApiError {
  code: string;
  message: string;
}
