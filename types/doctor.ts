export interface Doctor {
  id: number
  name: string
  specialties: string[]
  fees: number
  experience: string
  image: string
  location: string
  booking_dates: BookingDate[],
  
}

export interface BookingDate {
  date: string
  slots: string[]
}




export interface DoctorList {
  unit_id: number
  unit_name: string
  department_id: number
  department_name: string
  doctor_id: number
  doctor_name: string
  degree: string
  about: string
  online_fees: number
  is_online_active: boolean
  doctor_image: any
  booking_details: string
  booking_details_list: BookingDetailsList[]
  doctor_experience:number
  opd_booking_account:string
  test_booking_account:string
  unit_email:string,
  unit_address:string,
  unit_mobile:string,
}

export interface BookingDetailsList {
  booking_date: string
  visit_day: string
  visit_from: string
  visit_to: string
  max_patient: number
  schedule_id: number
  total_booking: number
  available_slot: number
}