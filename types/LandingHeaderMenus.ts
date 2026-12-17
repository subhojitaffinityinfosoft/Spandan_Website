
export interface MenuListRoot {
  id: number
  sub_menu_id: any
  unit_id: number
  m_lavel: number
  caption: string
  menu_link: string
  menu_ord: number
  page_title: any
  page_caption: any
  meta_content: any
  keyword: any
  page_content: any
  image: any
  document: any
  is_active: any
  map_link: any
  fb_link: any
  youtube_link: any
  insta_link: any
  logo: any
  created_by: number
  updated_by: number
  created_at: string
  updated_at: string
  menu_type_id: number
  menu_id: number
  unit_name: string
  menu_type: string
  dashsubmenu: Dashsubmenu[]
}

export interface Dashsubmenu {
  id: number
  sub_menu_id: number
  unit_id: number
  m_lavel: number
  caption: string
  menu_link: string
  menu_ord: number
  page_title: any
  page_caption: any
  meta_content: any
  keyword: any
  page_content: any
  image: any
  document: any
  is_active: any
  map_link: any
  fb_link: any
  youtube_link: any
  insta_link: any
  logo: any
  created_by: number
  updated_by: number
  created_at: string
  updated_at: string
  menu_type_id: number
  menu_id: number
}