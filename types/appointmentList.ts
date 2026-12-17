export interface AppointmentDetails {
  id: number
  mobile: number
  name: string
  created_by: any
  updated_by: any
  created_at: string
  updated_at: string
  book_date_time: string
  gender_id: string
  doctor_id: number
  age: number
  month: number
  order_id:string
  payment_id?:string
  is_payment?:"P" | "C" | "F" | ""
  appointment_slot?:string
  amount?:number,
  appointment_no:string,
}
