import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_xfs65vr";
const TEMPLATE_ID = import.meta.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_r7wsth7";
const PUBLIC_KEY = import.meta.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "ykE6MPiOGmJw2EFzy";

/** Field names must match the variables used by the EmailJS template. */
export interface Lead {
  name: string;
  email: string;
  phone: string;
  child_age: string;
  course_interest: string;
  message: string;
  country: string;
}

export const sendLead = (lead: Lead) => emailjs.send(SERVICE_ID, TEMPLATE_ID, { ...lead }, { publicKey: PUBLIC_KEY });
