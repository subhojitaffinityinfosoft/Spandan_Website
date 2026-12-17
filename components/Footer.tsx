"use client";

import { useUnitTypeStore } from "@/store/useUnitTypeStore";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IconBrandFacebook, IconBrandLinkedin, IconBrandPinterest, IconBrandTwitter,  IconLink, IconMail, 
  IconMailFilled, IconMapPin, IconMinus, IconPhone, IconPhoneFilled, IconPlus, IconSend,
  IconHeartbeat, IconAward, IconUserShield, IconClock24, IconCheck,
  IconSendFilled } from "@tabler/icons-react";
import RequestCallback from "./RequestCallback";
import { useMenuStore } from "@/store/useMenuStore";
import BottomTab from "./BottomTab";
import { IService } from "@/types/service";
import { encryptParam } from "@/lib/routeCrypto";
import { MenuListRoot } from "@/types/LandingHeaderMenus";

const Footer = ({md_faq = [],
  md_service = [],
  md_unit_typeDtls=null,
  md_why_choose_us = [],
  is_corporate_footer=true
}) => {
  const [active, setActive] = useState<number | null>(0);
  const [active_Link, setActiveLink] = useState<number | null>(0);
    const [activeWhy, setActiveWhy] = useState<number | null>(0);
  const { unit_master,unit_type,particular_unit_master_dtls } = useUnitTypeStore();
  const setUnitAccordianData = useUnitTypeStore((state) => state.setUnitType);
  const setUnitMasterDetails = useUnitTypeStore((state) => state.setUnitMaster);
  const {corporate_menu,md_unit_wise_menu} = useMenuStore();
  const toggleWhy = (index: number) => {
    setActiveWhy(activeWhy === index ? null : index);
  }
  const toggle = (index: number) => {
    setActive(active === index ? null : index)
  }

  const getIcon = (index: number) => {
  const icons = [
    <IconHeartbeat size={28} key="0" />,
    <IconAward size={28} key="1" />,
    <IconUserShield size={28} key="2" />,
    <IconClock24 size={28} key="3" />
  ];
  return icons[index % icons.length] || <IconCheck size={28} />;
};

  useEffect(()=>{
    if(md_unit_typeDtls){
      setUnitAccordianData(md_unit_typeDtls?.unit_type || []);
      setUnitMasterDetails(md_unit_typeDtls?.unit_master || null);
    }
  },[md_unit_typeDtls])

  const toggleActiveLink = (index: number) => {
    setActiveLink(active_Link === index ? null : index)
  }

  return (
    <>
      <section className="bg-[linear-gradient(135deg,_#3f51b524,_#3cb0e566,_#1c257b30)] py-20">
        <div className="max-w-7xl mx-auto px-4 space-y-20">

          {/* 🔥 TOP SECTION */}
           <div className="max-w-6xl mx-auto px-4">

        {/* TOP GRID */}
        <div className="grid lg:grid-cols-2 gap-5 items-start">

          {/* LEFT IMAGE */}
          <div className="rounded-2xl p-2 h-full bg-background/10 backdrop-blur-md">
            <div className="relative w-full h-full rounded-xl overflow-hidden">
              <Image
                src="/images/enquirynow.png"
                alt="Hospital reception"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 500px"
                priority
              />
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="">
            <h2 className="text-xl font-semibold text-primary mb-5">
              Enquiry Now
            </h2>

            <form className="space-y-4 bg-background/10 p-2 rounded-xl">

              <input
                type="text"
                placeholder="Your Name *"
                className="w-full bg-background/70 rounded-full px-6 py-3 outline-none border border-background/50 focus:border-primary"
              />

              <input
                type="email"
                placeholder="Your Email *"
                className="w-full bg-background/70 rounded-full px-6 py-3 outline-none border border-background/50 focus:border-primary"
              />

              <input
                type="text"
                placeholder="Your Contact Number *"
                className="w-full bg-background/70 rounded-full px-6 py-3 outline-none border border-background/50 focus:border-primary"
              />

              <textarea
                placeholder="Message here.. *"
                rows={4}
                className="w-full bg-background/70 rounded-2xl px-6 py-3 outline-none border border-background/50 focus:border-primary"
              />

              {/* BUTTON */}
             <button
                  type="submit"
                  className="
                  w-full 
                  bg-[#031b4e]
                  text-background 
                  rounded-full 
                  py-3 
                  flex items-center justify-center gap-2 
                  relative overflow-hidden 
                  transition 
                  group/btn
                  "
                >
                  {/* Hover Color Layer 1 */}
                  <span
                    className="
                    absolute top-0 left-0 w-full h-full
                    bg-primary
                    -translate-x-full -translate-y-full
                    group-hover/btn:translate-x-0 group-hover/btn:translate-y-0
                    transition-transform duration-500 ease-out
                    "
                  ></span>

                  {/* Hover Color Layer 2 */}
                  <span
                    className="
                    absolute bottom-0 right-0 w-full h-full
                    bg-primary
                    translate-x-full translate-y-full
                    group-hover/btn:translate-x-0 group-hover/btn:translate-y-0
                    transition-transform duration-500 ease-out
                    "
                  ></span>

                  {/* Content */}
                  <span className="relative z-10 flex items-center gap-2">
                    Enquiry Now
                    <IconPlus size={18} />
                  </span>
                </button>
            </form>

            {/* CONTACT INFO */}
            {/* <div className="mt-6 bg-background/10 backdrop-blur-md rounded-xl p-5 grid grid-cols-3 gap-4 text-sm">

              <div className="flex items-start gap-3">
                <IconPhone size={20} className="text-primary mt-1" />
                <div>
                  <p className="font-semibold text-primary">PHONE</p>
                  <p className="text-xs text-gray-700"> {is_corporate_footer ?  unit_master?.contact_no : particular_unit_master_dtls?.contact_no}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <IconMapPin size={20} className="text-primary mt-1" />
                <div>
                  <p className="font-semibold text-primary">ADDRESS</p>
                  <p className="text-xs text-gray-700">
                    {is_corporate_footer ?  unit_master?.address : particular_unit_master_dtls?.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <IconMail size={20} className="text-primary mt-1" />
                <div>
                  <p className="font-semibold text-primary">EMAIL</p>
                  <p className="text-xs text-gray-700">
                    {is_corporate_footer ? unit_master?.email_id : particular_unit_master_dtls?.email_id}
                  </p>
                </div>
              </div>

            </div> */}

            <div className="mt-6 bg-background/10 backdrop-blur-md rounded-xl p-5 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              {/* PHONE */}
              <div className="flex items-start gap-3">
                <IconPhone size={20} className="text-primary mt-1 shrink-0" />

                <div className="min-w-0">
                  <p className="font-semibold text-primary">PHONE</p>

                  <p className="text-xs text-gray-700 break-words">
                    {is_corporate_footer
                      ? unit_master?.contact_no
                      : particular_unit_master_dtls?.contact_no}
                  </p>
                </div>
              </div>

              {/* ADDRESS */}
              <div className="flex items-start gap-3">
                <IconMapPin size={20} className="text-primary mt-1 shrink-0" />

                <div className="min-w-0">
                  <p className="font-semibold text-primary">ADDRESS</p>

                  <p className="text-xs text-gray-700 break-words">
                    {is_corporate_footer
                      ? unit_master?.address
                      : particular_unit_master_dtls?.address}
                  </p>
                </div>
              </div>

              {/* EMAIL */}
              <div className="col-span-2 md:col-span-1 flex items-start gap-3">
                <IconMail size={20} className="text-primary mt-1 shrink-0" />

                <div className="min-w-0">
                  <p className="font-semibold text-primary">EMAIL</p>

                  <p className="text-xs text-gray-700 break-words">
                    {is_corporate_footer
                      ? unit_master?.email_id
                      : particular_unit_master_dtls?.email_id}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* MAP */}
        {is_corporate_footer ? (unit_master?.map_link && unit_master?.map_link != '.') && <div className="mt-10 rounded-xl overflow-hidden shadow-md">
          <iframe
                    src={unit_master?.map_link}
                        //  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3688.1189985463475!2d87.31845311524661!3d22.424546485259196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d5b47492caaa5%3A0x20d92c35ab6351de!2sSpandan+Diagnostic+Centre!5e0!3m2!1sen!2sin!4v1546331812430"
            className="w-full h-[260px] border-0"
            loading="lazy"
          />
        </div> : (particular_unit_master_dtls?.map_link && particular_unit_master_dtls?.map_link != '.') && <div className="mt-10 rounded-xl overflow-hidden shadow-md">
          <iframe
                    src={particular_unit_master_dtls?.map_link}
                        //  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3688.1189985463475!2d87.31845311524661!3d22.424546485259196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1d5b47492caaa5%3A0x20d92c35ab6351de!2sSpandan+Diagnostic+Centre!5e0!3m2!1sen!2sin!4v1546331812430"
            className="w-full h-[260px] border-0"
            loading="lazy"
          />
        </div>

        }

          </div>

          <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-start">
            
            {/* LEFT */}
            <div>
              <p className="uppercase tracking-widest text-sm text-primary font-semibold">
                Ask Question
              </p>

              <h2 className="text-4xl lg:text-5xl font-medium text-primary mt-1 mb-10 ">
                Frequently Asked
                <br />
                Questions
              </h2>

              {/* ACCORDION */}
              <div className="space-y-0 divide-y divide-dashed divide-primary/20 rounded-sm ">
              {md_faq.map((faq:any, index:number) => (
                  <div key={index}>

                    {/* Question */}
                    <button
                        onClick={() => toggle(index)}
                        className={`group cursor-pointer w-full flex items-center gap-4 px-6 py-4 text-left
                        hover:bg-[#def0f2] ${active === index ? 'bg-[#def0f2]' : ' bg-background'}
                        transition`}
                      >
                        {/* CONTENT WRAPPER */}
                        <div className={`flex items-center gap-4 transition-transform duration-300 group-hover:translate-x-2 ${active === index ? 'translate-x-2' : ''}`}>
                          
                          <span className="w-4 h-4 flex items-center justify-center rounded-full bg-primary text-background text-xs font-medium">
                            {index + 1}
                          </span>

                          <span className="font-light text-xs text-primary">
                            {faq.qus}
                          </span>

                        </div>
                      </button>

                    {/* Answer */}
                    <div
                      className={`grid transition-all duration-500 ease-in-out ${
                        active === index
                          ? "grid-rows-[1fr]"
                          : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 py-4 bg-primary/40 text-primary text-sm">
                          {faq.ans}
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          {/* RIGHT IMAGE */}
            <div className="relative w-full  mx-auto">

            {/* Image */}
            <div className="relative rounded-2xl min-h-full overflow-hidden">
              <Image
                src="/images/fr_ask_qst.jpeg"
                alt="Doctor consultation"
                width={500}
                height={620}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Contact Card */}
            <div className="absolute bottom-2 right-2 bg-background/90 rounded-xl shadow-lg p-6 w-[260px]">

              <div className=" gap-3 mb-4">
              
                <div className="flex items-center gap-3 ">
                  <IconPhoneFilled size={18} className="text-primary" />
                  <p className="text-sm text-primary opacity-65">Phone Number</p>
                
                </div>
                  <p className="font-semibold text-primary ps-1">
                    {is_corporate_footer ? unit_master?.contact_no : particular_unit_master_dtls?.contact_no}
                  </p>
              </div>
              <div className=" gap-3 mb-4">
              
                <div className="flex items-center gap-3 ">
                  <IconMailFilled size={18} className="text-primary" />
                  <p className="text-sm text-primary opacity-65">Email</p>
                
                </div>
                  <p className="font-semibold text-primary ps-1">
                    {is_corporate_footer ? unit_master?.email_id : particular_unit_master_dtls?.email_id}
                  </p>
              </div>

            </div>

            </div>
          </div>

          <RequestCallback/>
          <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-start">
            <div className="relative w-full  mx-auto">

              <div className="relative rounded-2xl min-h-full overflow-hidden">
                <Image
                  src="/images/br_hl_cem.jpeg"
                  alt="Doctor consultation"
                  width={500}
                  height={620}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute bottom-2 right-2 bg-background/90 rounded-xl shadow-lg p-6 w-[260px]">

                <div className=" gap-3 mb-4">
                
                  <div className="flex items-center gap-3 ">
                    <IconPhoneFilled size={18} className="text-primary" />
                    <p className="text-sm text-primary opacity-65">Phone Number</p>
                  
                  </div>
                    <p className="font-semibold text-primary ps-1">
                      {is_corporate_footer ? unit_master?.contact_no : particular_unit_master_dtls?.contact_no}
                    </p>
                </div>
                <div className=" gap-3 mb-4">
                
                  <div className="flex items-center gap-3 ">
                    <IconMailFilled size={18} className="text-primary" />
                    <p className="text-sm text-primary opacity-65">Email</p>
                  
                  </div>
                    <p className="font-semibold text-primary ps-1">
                       {is_corporate_footer ?  unit_master?.email_id : particular_unit_master_dtls?.email_id}
                    </p>
                </div>

              </div>

            </div>

            <div>
              <p className="uppercase tracking-widest text-sm text-primary font-semibold">
                OUR NETWORKS
              </p>

              <h2 className="text-4xl lg:text-5xl font-medium text-primary mt-1 mb-10 ">
                Bringing Healthcare
                <br />
                Closer to You
              </h2>

              <div className="space-y-0 divide-y divide-dashed divide-primary/20 rounded-sm ">
              {unit_type.map((unit_type_dtls, index) => (
                  <div key={index}>

                    <button
                        onClick={() => toggleActiveLink(index)}
                        className={`group cursor-pointer w-full flex items-center gap-4 px-6 py-4 text-left
                        hover:bg-[#def0f2] ${active_Link === index ? 'bg-[#def0f2]' : ' bg-background'}
                        transition`}
                      >
                        <div className={`flex items-center gap-4 transition-transform duration-300 group-hover:translate-x-2
                            ${active_Link === index ? 'translate-x-2' : ''}
                          `}>
                          
                          <span className="w-4 h-4 flex items-center justify-center rounded-full bg-primary text-background text-xs font-medium">
                            {index + 1}
                          </span>

                          <span className="font-light text-xs text-primary">
                            {unit_type_dtls.type}
                          </span>

                        </div>
                      </button>

                    <div
                      className={`grid transition-all duration-500 ease-in-out ${
                        active_Link === index
                          ? "grid-rows-[1fr]"
                          : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 py-4 bg-secondary text-primary text-sm max-h-[258px] overflow-x-hidden overflow-y-auto ">
                          <div className="grid grid-cols-12 gap-3">
                            {
                              unit_type_dtls?.units?.map((el,index) =>{
                                // console.log(el)
                                    const encrypt_unit_type_id = encryptParam(el.id);
                                    return <div className="col-span-12 md:col-span-6" key={el.unit_name+'_'+index}>
                                         <Link
                                          href={`/location/${el.unit_name.trim()?.replace(/\s+/g, "-")}/${encrypt_unit_type_id}`}
                                          className="flex items-center gap-2 w-full text-primary underline text-[13px] font-[200] leading-[20px]"
                                        >
                                          <IconLink size={15} className="shrink-0" />

                                          <span className="truncate">
                                            {el.unit_name}
                                          </span>
                                        </Link>
                                    </div>
                              })
                            }
                           </div> 

                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          </div>
{md_why_choose_us && md_why_choose_us.length > 0 && (
            <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-start">
              
              <div>
                <p className="uppercase tracking-widest text-sm text-primary font-semibold">Core Values</p>
                <h2 className="text-4xl lg:text-5xl font-medium text-primary mt-1 mb-10">
                  Why Choose Us
                </h2>
                
                <div className="space-y-0 divide-y divide-dashed divide-primary/20 rounded-sm">
                {md_why_choose_us.map((item: any, index: number) => (
                    <div key={item.id}>
                      
                      {/* Title Button */}
                      <button 
                        onClick={() => toggleWhy(index)} 
                        className={`group cursor-pointer w-full flex items-center gap-4 px-6 py-4 text-left hover:bg-[#def0f2] ${
                          activeWhy === index ? 'bg-[#def0f2]' : ' bg-background'
                        } transition`}
                      >
                          <div className={`flex items-center gap-4 transition-transform duration-300 group-hover:translate-x-2 ${activeWhy === index ? 'translate-x-2' : ''}`}>
                            <span className="w-4 h-4 flex items-center justify-center rounded-full bg-primary text-background text-xs font-medium">
                              {index + 1}
                            </span>
                            <span className="font-light text-xs text-primary">
                              {item.title}
                            </span>
                          </div>
                      </button>

                      {/* Description Box */}
                      <div className={`grid transition-all duration-500 ease-in-out ${activeWhy === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <div className="overflow-hidden">
                          <div className="px-6 py-4 bg-primary/40 text-primary text-sm">
                            {item.desc}
                          </div>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
              <div className="relative w-full mx-auto">
                <div className="relative rounded-2xl min-h-full overflow-hidden">
                  <Image 
                    src="/images/wh_ch_us.jpeg" // Update this image path if needed
                    alt="Why Choose Us"
                    width={500}
                    height={620}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
              
            </div>
          )}

        </div>
      </section>
       <footer className="bg-[#0a2a5e] text-background relative overflow-hidden ">

      {/* decorative shape */}
      <div className="absolute left-0 bottom-0 opacity-10">
        <Image
          src="/images/footer_svg.png"
          alt=""
          width={420}
          height={300}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">

        {/* top logo + socials */}
        <div className="flex items-center justify-between mb-10">
          <Image
            src="/logo.png"
            alt="logo"
            width={120}
            height={120} className="filter brightness-0 invert"
          />

          <div className="flex gap-3">
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-background/10 hover:bg-primary transition cursor-pointer">
              <IconBrandFacebook size={20}/>
            </span>
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-background/10 hover:bg-primary transition cursor-pointer">
              <IconBrandTwitter size={20}/>
            </span>
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-background/10 hover:bg-primary transition cursor-pointer">
              <IconBrandLinkedin size={20}/>
            </span>
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-background/10 hover:bg-primary transition cursor-pointer">
              <IconBrandPinterest size={20}/>
            </span>
          </div>
        </div>

        <div className="border-t border-background/20 mb-10"></div>

        {/* footer grid */}

        <div className="grid md:grid-cols-4 gap-10">

          {/* Contact */}

          <div>
            <h3 className="text-lg font-semibold mb-6">Contact</h3>

            <div className="space-y-6">

              <div className="flex gap-4">
                <span className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center">
                  <IconMail size={18}/>
                </span>

                <div>
                  <p className="text-sm text-background/70">Email</p>
                  <p className="font-medium">
                    {is_corporate_footer ?  unit_master?.email_id : particular_unit_master_dtls?.email_id}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center">
                  <IconPhone size={18}/>
                </span>

                <div>
                  <p className="text-sm text-background/70">Phone</p>
                  <p className="font-medium">
                    {is_corporate_footer ? unit_master?.contact_no : particular_unit_master_dtls?.contact_no}

                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
              <span className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center shrink-0 mt-1">
                <IconMapPin size={18} />
              </span>

              <div>
                <p className="text-sm text-background/70">Location</p>
                <p className="font-medium leading-snug break-words">
                    {is_corporate_footer ?  unit_master?.address : particular_unit_master_dtls?.address}
                </p>
              </div>
            </div>

            </div>
          </div>

          {/* Pages */}

          <div>
            <h3 className="text-lg font-semibold mb-6">Page</h3>

            {/* <ul className="space-y-4 text-sm">
              {
                corporate_menu?.filter(el => el.dashsubmenu?.length == 0)?.map(el => <li key={el.caption}>
                <Link href={el.caption?.toLocaleLowerCase()} className="hover:text-primary transition">
                  {el.caption}
                </Link>
              </li>)
              }
            </ul> */}
            <FooterMenus
                is_corporate_footer={is_corporate_footer}
                menu={is_corporate_footer ? corporate_menu : md_unit_wise_menu}
            />
          </div>

          {/* Services */}

          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>

            <ul className="space-y-4 text-sm">
              {
                md_service?.slice(0, 5)?.map((el:IService) =>(
                <li key={el.id}>
                <Link 
                href={`/location/${el.unitdetails?.unit_name?.replace("-", "").trim().replace(/\s+/g, "-").toLowerCase()}/${encryptParam(el?.unitdetails?.unit_id)}/service/${el.service_name}/${encryptParam(el.id)}`}
                
                className="hover:text-primary transition">
                  {el.service_name}
                </Link>
              </li>))
              }
            </ul>
          </div>

          {/* Newsletter */}

          <div>
            <h3 className="text-lg font-semibold mb-6">
              Stay Connected
            </h3>

            <p className="text-sm text-background/70 mb-6">
              Dental care is essential for maintaining
              oral health and overall well-being
            </p>

            <div className="flex flex-col gap-4">

              <input
                type="email"
                placeholder="Email address"
                className="rounded-full border border-background/20 bg-transparent px-5 py-3 text-sm outline-none placeholder:text-background/50"
              />

              <button
                className="flex items-center justify-center gap-2
                bg-primary relative overflow-hidden group/btn
                rounded-full py-3 text-sm font-medium transition"
              >
                <span className="absolute top-0 left-0 w-full h-full bg-background -translate-x-full -translate-y-full group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 transition-transform duration-500 ease-out"></span>

              <span className="absolute bottom-0 right-0 w-full h-full bg-background translate-x-full translate-y-full group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 transition-transform duration-500 ease-out"></span>
                <span className="group-hover/btn:text-primary z-10">Subscribe Now</span>
                <IconSendFilled size={16} className="group-hover/btn:text-primary z-10"/>
              </button>

            </div>
          </div>

        </div>

        {/* bottom */}

        <div className="border-t border-background/20 mt-14 mb-14 md:mb-0 pt-6 flex flex-col md:flex-row justify-between text-sm text-background/70">

          <p>
            © Spandan Hospital 2026 | All Rights Reserved
          </p>

          <div className="flex gap-6 mt-3 md:mt-0">
            <Link href="/terms-conditions" target="_blank" className="hover:text-primary transition">Terms & Condition</Link>
            <Link href="/privacy-policy" target="_blank" className="hover:text-primary transition">Privacy Policy</Link>
            <Link href="/refund-policy" target="_blank" className="hover:text-primary transition">Refund Privacy Policy</Link>
          </div>

        </div>

      </div>

    </footer>
           <BottomTab/>     

    </>
  );
};


const FooterMenus = ({menu = [],is_corporate_footer=true}:{menu:MenuListRoot[],is_corporate_footer:boolean}) =>{
          return <ul className="space-y-4 text-sm">
              {
                menu?.filter(el => el.dashsubmenu?.length == 0)?.map(el => {
                  const encrypted_menu_id = encryptParam(el.id);
                  const encrypted_unit_id = encryptParam(el.unit_id);
                return <li key={el.caption}>
                <Link href={el.caption?.toLocaleLowerCase() == 'home' ? '/home' : (is_corporate_footer ? `/${el.caption?.toLocaleLowerCase().replace(/\s+/g, "-")}/${encrypted_menu_id}` : `/location/${el.unit_name?.replace(/\s+/g, "-")}/${encrypted_unit_id}/menu/${el.caption?.toLocaleLowerCase().replace(/\s+/g, "-")}/${encrypted_menu_id}`)} className="hover:text-primary transition">
                  {el.caption}
                </Link>
              </li>}
              )
              }
            </ul>

}

export default Footer;