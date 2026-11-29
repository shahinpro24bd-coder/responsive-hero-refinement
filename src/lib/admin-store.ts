/** Browser-only storage for the admin panel (no server needed). */

export type ContactInfo = {
  doctor: string;
  title: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  instagram: string;
  facebook: string;
};
export type Service = { id: string; name: string; description: string };
export type Faq = { id: string; question: string; answer: string };
export type AppointmentRequest = {
  id: string;
  name: string;
  phone: string;
  date: string;
  message: string;
  page: string;
  createdAt: number;
  read: boolean;
};
export type Account = { username: string; password: string };

export const KEYS = {
  contact: "site_admin_contact_v1",
  services: "site_admin_services_v1",
  faqs: "site_admin_faqs_v1",
  requests: "site_admin_requests_v1",
  account: "site_admin_account_v1",
} as const;

export const DEFAULT_CONTACT: ContactInfo = {
  doctor: "Prof. Dr. Md. Shaheen Reza Chowdhury",
  title: "Ophthalmologist · Eye Specialist & Phaco Surgeon",
  phone: "+8801971150748",
  whatsapp: "",
  email: "",
  address: "Harun Eye Foundation Hospital, House 12/A, Road 05, Mirpur Main Road, Dhanmondi, Dhaka",
  hours: "6 PM – 9 PM (Friday closed)",
  instagram: "",
  facebook: "https://www.facebook.com/profdrshaheenreza",
};

const SERVICE_NAMES = [
  "Cataract & Phaco Surgery",
  "Glaucoma Care",
  "Cornea Care",
  "Comprehensive Eye Check-ups",
  "Diabetic Eye & Retina Care",
  "Refraction & Glasses",
  "Red Eye & Infections",
  "Eye Tests & Diagnostics",
  "Dry Eye & Screen Strain",
  "Children's Eye Care",
  "Eye Injury & Emergency Care",
  "Free Eye Camps (DUS)",
];
export const DEFAULT_SERVICES: Service[] = SERVICE_NAMES.map((name, i) => ({
  id: `s${i + 1}`,
  name,
  description: "",
}));

export const DEFAULT_FAQS: Faq[] = [
  {
    id: "f1",
    question: "How do I book a consultation with Prof. Dr. Shaheen Reza Chowdhury?",
    answer: "Call the chamber at Harun Eye Foundation Hospital, Dhanmondi on +880 1971-150748 (6 PM – 9 PM, closed Friday) or message Prof. Shaheen Reza on Facebook @profdrshaheenreza.",
  },
  {
    id: "f2",
    question: "What happens during the first consultation?",
    answer: "The doctor listens to your eye problem, checks your vision and eye pressure, examines your eyes and explains a clear treatment plan.",
  },
  {
    id: "f3",
    question: "Can I consult in Bangla?",
    answer: "Yes. Prof. Shaheen Reza consults in both Bangla and English.",
  },
];

export const DEFAULT_ACCOUNT: Account = { username: "admin", password: "admin123" };

export function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function newId() {
  return Math.random().toString(36).slice(2, 10);
}
