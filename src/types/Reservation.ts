export interface Reservation {
  id: string;
  carId: number;
  carName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  startDate: string;
  endDate: string;
  pickupLocation: string;
  totalPrice: number;
  createdAt: string;
}
