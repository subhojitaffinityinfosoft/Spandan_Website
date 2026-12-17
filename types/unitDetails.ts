import { PageContentArr } from "@/components/PageContentAccordian"

export interface unitDetailsResponseRoot {
  unit_details: UnitDetails
  all_department: AllDepartment[]
}

export interface UnitDetails {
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
  map_link: string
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
  company_id: number
  seq: number
  ambulance_no: string
  state_name: string
  back_image_Url: string
  unit_image_Url: string
  homecontain: Homecontain
}

export interface Homecontain {
  id: number
  description: string
  created_at: string
  updated_at: string
  unit_id: number
  created_by: number
  updated_by: number
  title: string
}

export interface AllDepartment {
  unit_id: number
  id: number
  unit_type_id: number
  dep_name: string
  short_desc: string
  dep_image: string
  details: string
  created_by: number
  updated_by: number
  created_at: string
  updated_at: string
  dep_image_Url: string
  sub_content_show_type: string | null,
  sub_content_show_pattern: string | null,
  pagecontent:PageContentArr[],
  unitdetails:DeptWiseUnitDetails | null
  dep_banner_image_Url: string
}


export interface DeptWiseUnitDetails {
  id: number
  unit_id: number
  department_id: number
  seq: number
  created_by: number
  updated_by: number
  created_at: string
  updated_at: string
  unit_name: string
}
