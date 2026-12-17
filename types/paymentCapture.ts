import { DoctorList } from "./doctor"

export interface PaymentCaptureRoot {
  payment_data: PaymentData
  token_data: string
  doctor_data: DoctorList
  appointment_data: AppointmentData
}

export interface PaymentData {
  id: string
  entity: string
  amount: number
  currency: string
  status: string
  order_id: string
  invoice_id: any
  international: boolean
  method: string
  amount_refunded: number
  refund_status: any
  captured: boolean
  description: string
  card_id: any
  bank: any
  wallet: any
  vpa: string
  email: string
  contact: string
  notes: Notes
  fee: number
  tax: number
  error_code: any
  error_description: any
  error_source: any
  error_step: any
  error_reason: any
  acquirer_data: AcquirerData
  created_at: number
  upi: Upi,
}

export interface Notes {}

export interface AcquirerData {}

export interface Upi {}

export interface DoctorData {
  id: number
  name: string
  specialties: string[]
  fees: number
  experience: string
  image: string
  location: string
  booking_dates: BookingDate[]
}

export interface BookingDate {
  date: string
  slots: string[]
}

export interface AppointmentData {
  id: number
  mobile: number
  name: string
  data: string
  created_by: any
  updated_by: any
  created_at: string
  updated_at: string
  book_date_time: string
  gender_id: string
  doctor_id: number
  age: number
  month: number
  day:number
  appointment_slot: string
  appointment_no:any
  is_payment?:"C" | "P" | "N" | "I" | "F",
  registration_amount:number
}
