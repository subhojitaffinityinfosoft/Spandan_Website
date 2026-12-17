export type UnitTypeProps = {
  data:UnitType[]
}

export interface UnitType {
  id: number
  type: string
  image: any
  description: string
  created_at: any
  updated_at: any
  created_by: any
  updated_by: any
  fileUrl: string
  units: Unit[]
}

export interface Unit {
  id: number
  unit_type_id: number
  unit_name: string
  page_title: string
  page_desc: string
  state_id: number
  address: string
  pincode: string
  contact_no: string
  email_id: string
  map_link?: string
  back_image: string
  back_video: string
  unit_image: string
  unit_service_id: number
  description: string
  landing_only: string
  created_at: string
  updated_at: string
  created_by: number
  updated_by: number
  is_corporate: number
  company_id?: number
  seq: number
  ambulance_no: string
}

