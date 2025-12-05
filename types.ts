export enum TabView {
  ORDER_HALL = 'ORDER_HALL',
  MY_TRIPS = 'MY_TRIPS',
  HISTORY = 'HISTORY',
  SETTINGS = 'SETTINGS'
}

export enum OrderType {
  STANDARD = 'STANDARD',
  COMBO = 'COMBO', // High value
  URGENT = 'URGENT'
}

export enum OrderStatus {
  AVAILABLE = 'AVAILABLE',
  ACCEPTED = 'ACCEPTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED'
}

export enum TripStage {
  NOT_STARTED = 0,
  TO_PICKUP = 1,
  ARRIVED_PICKUP = 2,
  TO_DROP_OFF = 3,
  COMPLETED = 4
}

export interface RoutePoint {
  time: string;
  location: string;
  area: string; // e.g., "Taipei", "Taoyuan Airport"
}

export interface Order {
  id: string;
  type: OrderType;
  routes: RoutePoint[];
  netPrice: number; // The amount the driver actually gets
  grossPrice: number;
  subsidy?: number;
  bonus?: number;
  tags: string[];
  timeLeft?: string; // e.g., "2 hours left"
  passengerCount: number;
  luggageCount: number;
  requirements: string[]; // e.g., "Signage", "Child Seat"
  flightNumber?: string;
  status: OrderStatus;
}

export interface HistoryOrder {
  id: string;
  date: string; // e.g., "12/16"
  time: string; // e.g., "13:45"
  startLocation: string;
  endLocation: string;
  netPrice: number;
  agencyName: string;
  agencyPhone: string;
  isSettled: boolean; // true = 已結案, false = 待處理
  agencyConfirmed: boolean; // true = 車行已確認金額, driver can settle
}

export interface WalletStats {
  todayTrips: number;
  todayNet: number;
  emptyRate: number;
  totalAccumulated: number;
}