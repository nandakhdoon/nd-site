import doctorsData from "./doctors.json";
import { withBase } from "../utils/routes";

export interface Doctor {
  slug: string;
  name: string;
  role: string;
  exp: string;
  img: string;
  appointmentType: "adults" | "children";
  intro: string;
  focusAreas: string[];
  seoDescription: string;
  bio: string[];
}

export const doctors: Doctor[] = (doctorsData as Doctor[]).map((doctor) => ({
  ...doctor,
  img: /^https?:\/\//i.test(doctor.img) ? doctor.img : withBase(doctor.img),
}));

export function getDoctorBySlug(slug: string): Doctor | undefined {
  return doctors.find((doctor) => doctor.slug === slug);
}
