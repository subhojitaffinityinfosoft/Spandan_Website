"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Formik, Form, Field } from "formik";
import {
  IconAmbulance,
  IconBuildingHospital,
  IconMapPin,
  IconPhoneCall,
  IconX,
} from "@tabler/icons-react";
import FormSelect from "./FormSelect";

interface Hospital {
  state: string;
  name: string;
}

interface AmbulanceModalProps {
  open: boolean;
  onClose: () => void;

  hospitalData?: any;
  filteredHospitals: Hospital[];
  ambulances: string[];

  initialValues: {
    state: string;
    hospital: string;
  };

  handleStateChange: (state: string) => void;
  handleHospitalChange: (hospital: string) => void;
}

const backdropVariant = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
  },
  exit: {
    opacity: 0,
  },
};

const modalVariant:any = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 24,
    },
  },
  exit: {
    opacity: 0,
    y: 40,
    scale: 0.96,
    transition: {
      duration: 0.2,
    },
  },
};

const itemVariant = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.08,
    },
  }),
};

export default function AmbulanceModal({
  open,
  onClose,
  hospitalData,
  filteredHospitals,
  ambulances,
  initialValues,
  handleStateChange,
  handleHospitalChange,
}: AmbulanceModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}

          <motion.div
            variants={backdropVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-[100000] bg-slate-950/60 backdrop-blur-md"
          />

          {/* Modal */}

          <motion.div
            variants={modalVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[100001] flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[28px] border border-white/20 bg-background/90 shadow-[0_25px_80px_rgba(0,0,0,0.18)]"
            >
              {/* Decorative Background */}

              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-100 blur-3xl opacity-60" />

                <div className="absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-rose-100 blur-3xl opacity-50" />
              </div>

              {/* Header */}

              <div className="relative overflow-hidden bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 px-8 py-7">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.25),transparent_45%)]" />

                <div className="relative flex items-start justify-between">
                  <div className="flex items-center gap-5">
                    <motion.div
                      animate={{
                        rotate: [0, -8, 8, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 3,
                      }}
                      className="rounded-2xl bg-white/20 p-4 backdrop-blur"
                    >
                      <IconAmbulance
                        size={34}
                        stroke={2}
                        className="text-white"
                      />
                    </motion.div>

                    <div>
                      <h2 className="text-2xl font-bold tracking-tight text-white">
                        Emergency Information
                      </h2>

                      <p className="mt-2 max-w-md text-sm leading-6 text-red-100">
                        Search nearby hospitals and instantly access emergency
                        ambulance contact numbers.
                      </p>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{
                      rotate: 90,
                      scale: 1.08,
                    }}
                    whileTap={{
                      scale: 0.9,
                    }}
                    onClick={onClose}
                    className="rounded-xl bg-white/15 p-3 text-white backdrop-blur transition hover:bg-white/25"
                  >
                    <IconX size={22} stroke={2} />
                  </motion.button>
                </div>
              </div>

              {/* Body */}

              <div className="relative max-h-[70vh] overflow-y-auto p-8">
                <Formik
                  initialValues={initialValues}
                  onSubmit={(values) => console.log(values)}
                >
                  {({ values, setFieldValue }) => (
                    <Form className="space-y-7">
                                          {/* Search Section */}
                      <motion.div
                        custom={0}
                        variants={itemVariant}
                        initial="hidden"
                        animate="visible"
                        className="space-y-6"
                      >
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                          {/* State Selection */}
                          <motion.div
                            whileHover={{ y: -2 }}
                            transition={{ duration: 0.2 }}
                            className="group"
                          >
                            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                              <div className="rounded-lg bg-red-100 p-2 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
                                <IconMapPin size={18} stroke={2} />
                              </div>

                              <span>Select State</span>
                            </label>

                            {/* <Field
                              as="select"
                              name="state"
                              className="
                                h-12
                                w-full
                                rounded-full
                                border
                                border-slate-200
                                bg-white
                                px-5
                                text-slate-700
                                shadow-sm
                                outline-none
                                transition-all
                                duration-300
                                hover:border-red-300
                                hover:shadow-md
                                focus:border-red-500
                                focus:ring-4
                                focus:ring-red-100
                              "
                              onChange={(
                                e: React.ChangeEvent<HTMLSelectElement>
                              ) => {
                                const value = e.target.value;

                                setFieldValue("state", value);
                                setFieldValue("hospital", "");

                                handleStateChange(value);
                              }}
                            >
                              <option value="">
                                Choose your state
                              </option>

                              {hospitalData.map((item, index) => (
                                <option
                                  key={index}
                                  value={item.state}
                                >
                                  {item.state}
                                </option>
                              ))}
                            </Field> */}
                            <FormSelect
                                name="state"
                                formik
                                value={values.state}
                                setFieldValue={setFieldValue}
                                placeholder="Select State"
                                options={hospitalData}
                                getOptionLabel={(option) => option.state}
                                getOptionValue={(option) => option.state}
                                onChange={(option) => {
                                    setFieldValue("state", option);
                                    setFieldValue("hospital", null);
                                    console.log(option)
                                    handleStateChange(option?.state ?? "");
                                }}
                                />
                          </motion.div>

                          {/* Hospital Selection */}
                          <motion.div
                            whileHover={{ y: -2 }}
                            transition={{ duration: 0.2 }}
                            className="group"
                          >
                            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                              <div className="rounded-lg bg-blue-100 p-2 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                                <IconBuildingHospital
                                  size={18}
                                  stroke={2}
                                />
                              </div>

                              <span>Select Hospital</span>
                               </label>
                                <FormSelect
                                    name="hospital"
                                    formik
                                    disabled={!values.state}
                                    value={values.hospital}
                                    setFieldValue={setFieldValue}
                                    placeholder="Select Hospital"
                                    options={filteredHospitals}
                                    getOptionLabel={(option) => option.name}
                                    getOptionValue={(option) => option.name}
                                    onChange={(option) => {
                                        setFieldValue("hospital", option);
                                       
                                        handleHospitalChange(option?.name ?? "");
                                    }}
                                    />
                            {/* <Field
                              as="select"
                              name="hospital"
                              disabled={!values.state}
                              className="
                                h-14
                                w-full
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                px-5
                                text-slate-700
                                shadow-sm
                                outline-none
                                transition-all
                                duration-300
                                hover:border-blue-300
                                hover:shadow-md
                                focus:border-blue-500
                                focus:ring-4
                                focus:ring-blue-100
                                disabled:cursor-not-allowed
                                disabled:bg-slate-100
                                disabled:text-slate-400
                              "
                              onChange={(
                                e: React.ChangeEvent<HTMLSelectElement>
                              ) => {
                                const value = e.target.value;

                                setFieldValue("hospital", value);

                                handleHospitalChange(value);
                              }}
                            >
                              <option value="">
                                Choose your hospital
                              </option>

                              {filteredHospitals.map(
                                (hospital, index) => (
                                  <option
                                    key={index}
                                    value={hospital.name}
                                  >
                                    {hospital.name}
                                  </option>
                                )
                              )}
                            </Field> */}
                          </motion.div>
                        </div>

                        {/* Helper Card */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="rounded-2xl border border-red-100 bg-gradient-to-r from-red-50 to-rose-50 p-2"
                        >
                          <div className="flex items-start gap-4">
                            <div className="rounded-xl bg-red-500 p-3 text-white">
                              <IconAmbulance
                                size={22}
                                stroke={2}
                              />
                            </div>

                            <div>
                              <h4 className="font-semibold text-slate-800">
                                Emergency Assistance
                              </h4>

                              <p className="mt-1 text-sm leading-6 text-slate-600">
                                Select your state and hospital to view the
                                available ambulance contact numbers for quick
                                emergency assistance.
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>

                      <AnimatePresence mode="wait">
                            {ambulances.length > 0 ? (
                                <motion.div
                                key="ambulance-list"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="space-y-3"
                                >
                                <div className="flex items-center justify-between">
                                    <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                                    <IconAmbulance
                                        size={18}
                                        className="text-red-600"
                                    />

                                    Ambulance Numbers
                                    </h3>

                                    <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-600">
                                    {ambulances.length}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    {ambulances.map((number, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{
                                        opacity: 0,
                                        y: 10,
                                        }}
                                        animate={{
                                        opacity: 1,
                                        y: 0,
                                        }}
                                        transition={{
                                        delay: index * 0.08,
                                        }}
                                        whileHover={{
                                        y: -2,
                                        }}
                                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition hover:border-red-200 hover:shadow-md"
                                    >
                                        <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-red-100 p-2 text-red-600">
                                            <IconPhoneCall size={18} />
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-500">
                                            Emergency
                                            </p>

                                            <p className="font-semibold tracking-wide text-slate-800">
                                            {number}
                                            </p>
                                        </div>
                                        </div>

                                        <motion.a
                                        href={`tel:${number}`}
                                        whileTap={{
                                            scale: 0.95,
                                        }}
                                        whileHover={{
                                            scale: 1.05,
                                        }}
                                        className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-emerald-600"
                                        >
                                        Call
                                        </motion.a>
                                    </motion.div>
                                    ))}
                                </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                initial={{
                                    opacity: 0,
                                }}
                                animate={{
                                    opacity: 1,
                                }}
                                className="rounded-xl border border-dashed border-slate-300 bg-slate-50 py-5 text-center"
                                >
                                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                                    <IconAmbulance
                                    size={28}
                                    className="text-red-600"
                                    />
                                </div>

                                <h4 className="font-semibold text-slate-700">
                                    No Emergency Numbers
                                </h4>

                                <p className="mt-2 text-sm text-slate-500">
                                    Select a state and hospital to continue.
                                </p>
                                </motion.div>
                            )}
                            </AnimatePresence>
                    </Form>
                  )}
                </Formik>
              </div>

              {/* Footer */}

             <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-5 py-3">
  <motion.button
    whileHover={{
      scale: 1.03,
    }}
    whileTap={{
      scale: 0.96,
    }}
    onClick={onClose}
    className="rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-black"
  >
    Close
  </motion.button>
</div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}