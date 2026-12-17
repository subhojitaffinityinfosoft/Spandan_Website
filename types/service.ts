import { PageContentArr } from "@/components/PageContentAccordian"

export interface IService{
    id: number
    unit_type_id: number
    unit_id:number
    service_name: string
    short_desc: string
    dep_image: string
    details: string
    created_by: number
    updated_by: number
    created_at: string
    updated_at: string
    sub_content_show_type: any
    sub_content_show_pattern: any
    sev_image_Url: string
    pagecontent: PageContentArr[],
    unitdetails:UnitWiseService | null;
    sev_banner_image_Url:string,
    file_path:string,
    banner_file_path:string
}

export interface UnitWiseService {
  id: number
  unit_id: number
  service_id: number
  seq: number
  created_by: number
  updated_by: number
  created_at: string
  updated_at: string
  unit_name: string
}
