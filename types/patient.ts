export type Patient = {
  name: string;
  email: string;
  status: string;
  date: string;
};


export interface UnitWisePatient {
  id: number
  unit_id: number
  name: string
  image: string
  desc: string
  created_by: number
  updated_by: number
  created_at: string
  updated_at: string
  unit_name: string
  file_path: string
}




export interface PatientListDropdown {
  id: number
  customer_id: number
  name: string
  age_year: number
  age_month: number
  age_day: number
  gender: string
  is_primary: string
}
