// SCALABILITY NOTE:
// To add a 5th, 6th, or subsequent centre in the future, simply append a new Centre object 
// to the `centresData` array below. All grid layouts (Centres page, Home overview, Footer, 
// Contact page, and Schema generator) are responsive and use auto-fill grids that dynamically 
// adapt to any number of centres without requiring any component or style modifications.

import { BUSINESS_INFO } from '../config/business';

export type CentreType = 'centre' | 'outreach-clinic' | 'service-area';
export type CentreStatus = 'operational' | 'opening-soon';

export interface LocalFAQ {
  question: string;
  answer: string;
}

export interface Centre {
  id: string;
  name: string;
  area: string;
  slug: string;
  type: CentreType;
  status: CentreStatus;
  hasDetailPage?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  address: string;
  landmark: string;
  phone: string;
  whatsapp: string;
  email: string;
  timings: string;
  mapEmbedUrl: string;
  mapDirectionsUrl?: string;
  photoUrl: string;
  facilityPhotos?: { url: string; alt: string; label: string; objectPosition?: string }[];
  googleRating: string;
  features: string[];
  imagePosition?: string;
  targetKeyword: string;
  localOverview: string;
  directionsInfo?: string;
  localDoctors: string[];
  localFaqs: LocalFAQ[];
  geo: {
    latitude: number;
    longitude: number;
  };
}

export const centresData: Centre[] = [
  {
    id: 'kandivali',
    name: 'SOS Orthopedic Centre – Kandivali West',
    area: 'Kandivali',
    slug: 'kandivali-west',
    type: 'centre',
    status: 'operational',
    hasDetailPage: true,
    metaTitle: 'Orthopedic Doctor & Clinic in Kandivali West, Mumbai | SOS Orthopedic Clinic',
    metaDescription: 'Looking for an orthopedic clinic in Kandivali West? Contact SOS for specialist consultations, available treatments, clinic directions and appointments.',
    h1: 'Orthopedic Doctor and Clinic in Kandivali West, Mumbai',
    address: 'Shop No. 3, Ground Floor, Mahavir Majesty, Kandivali West, Mumbai',
    landmark: 'Mahavir Majesty, Kandivali West (Near Link Road & SV Road)',
    phone: BUSINESS_INFO.phone,
    whatsapp: `91${BUSINESS_INFO.phone}`,
    email: BUSINESS_INFO.email,
    timings: 'Mon - Sat: 8:00 AM - 10:00 PM | Sunday OPD Available',
    mapEmbedUrl: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sSOS+Speciality+Orthopedic+Clinic,+Shop+no.3,+Mahavir+Majesty,+MG+Rd,+Kandivali,+Kamala+Nagar,+Bhagat+Colony,+Kandivali+West,+Mumbai,+Maharashtra+400067!6i16',
    mapDirectionsUrl: 'https://www.google.com/maps?hl=en-GB&mat=CQBrq6b-QxRgElYBa0lj_ykvxRNNecrZS6RpiPljwbWqyQD1Z_cCGHiGvrSAONlnR4wyZeBhgOYL0VAXmveus8-en9nomnW4bB7zfB53M2KUu35capLLoUmYc0NXa_S1VA&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KZm2eQN7t-c7MbHaP0464zrM&daddr=Shop+no.3,+Mahavir+Majesty,+MG+Rd,+Kandivali,+Kamala+Nagar,+Bhagat+Colony,+Kandivali+West,+Mumbai,+Maharashtra+400067',
    photoUrl: '/assets/kandivali-clinic-exterior.webp',
    facilityPhotos: [
      {
        url: '/assets/kandivali-clinic-exterior.webp',
        alt: 'SOS Speciality Orthopedic Clinic exterior and storefront in Kandivali West, Mumbai',
        label: 'Clinic Exterior & Entrance – Kandivali West',
        objectPosition: 'center 25%'
      },
      {
        url: '/assets/kandivali-waiting-lounge.webp',
        alt: 'Glass entrance and waiting lounge at SOS Orthopedic Clinic Kandivali West',
        label: 'Patient Waiting Lounge & Glass Facade',
        objectPosition: 'center center'
      },
      {
        url: '/assets/kandivali-consultation-room.webp',
        alt: 'Orthopedic examination couch and doctor consultation room at SOS Kandivali West clinic',
        label: 'Examination & Consultation Suite',
        objectPosition: 'center 45%'
      }
    ],
    imagePosition: 'center 25%',
    googleRating: '4.5+',
    targetKeyword: 'Orthopedic Doctor Kandivali West',
    localOverview: 'SOS Speciality Orthopedic Clinic in Kandivali West is our primary operational orthopedic centre serving patients across Western Mumbai. Equipped with dedicated consultation suites, digital radiography support, physiotherapy evaluation, and emergency fracture triage, the centre provides evidence-based conservative and surgical care for knee arthritis, spine disorders, ligament injuries, and acute trauma.',
    directionsInfo: 'Located at Shop No. 3, Ground Floor, Mahavir Majesty in Kandivali West, easily reachable within minutes from Kandivali Railway Station, Link Road, and S.V. Road. Ground-floor entry supports wheelchair and senior-citizen access.',
    localDoctors: ['dr-maulik-joshi', 'dr-shobit-deshmukh', 'dr-omkar'],
    features: ['Ground-Floor Clinic Access', 'Specialist Orthopedic OPD', 'Emergency Fracture Triage', '24/7 Home X-Ray Dispatch', 'Post-Op Physiotherapy'],
    localFaqs: [
      {
        question: 'Where can I consult an orthopedic doctor in Kandivali West?',
        answer: 'You can consult our experienced orthopedic surgeons at SOS Speciality Orthopedic Clinic, Shop No. 3, Ground Floor, Mahavir Majesty, Kandivali West, Mumbai. The clinic operates Monday to Saturday from 8:00 AM to 10:00 PM with Sunday OPD slots also available.'
      },
      {
        question: 'How can I book an appointment at SOS Kandivali?',
        answer: `You can schedule a priority OPD consultation by calling our 24/7 helpline at ${BUSINESS_INFO.phone}, messaging us on WhatsApp, or booking online through our Contact & Appointment form.`
      },
      {
        question: 'Which orthopedic treatments are available at SOS Kandivali?',
        answer: 'SOS Kandivali provides consultations and clinical pathways for robotic knee and hip replacement surgery, ACL & ligament reconstruction, spine care and slipped disc treatment, sports injury rehabilitation, pediatric orthopedics, fracture casting, and 24/7 Home X-Ray dispatch.'
      },
      {
        question: 'Can I consult a surgeon for knee pain in Kandivali West?',
        answer: 'Yes. Senior joint replacement and arthroscopy specialists Dr. Maulik A. Joshi and Dr. Shobit Nitin Deshmukh consult regularly at the Kandivali West centre for knee osteoarthritis, meniscus tears, ACL injuries, and joint preservation guidance.'
      },
      {
        question: 'How can I reach SOS Orthopedic Clinic in Kandivali West?',
        answer: 'Our clinic is situated on the Ground Floor of Mahavir Majesty in Kandivali West, close to Link Road and S.V. Road, making it convenient by cab, auto-rickshaw, or local train via Kandivali Station.'
      }
    ],
    geo: {
      latitude: 19.2064,
      longitude: 72.8351
    }
  },
  {
    id: 'malad',
    name: 'SOS Orthopedic Outreach Clinic – Madh / Malad',
    area: 'Malad',
    slug: 'madh-malad',
    type: 'outreach-clinic',
    status: 'operational',
    hasDetailPage: true,
    metaTitle: 'Orthopedic Clinic & Doctor Consultation in Madh, Malad, Mumbai | SOS Orthopedic Clinic',
    metaDescription: 'Looking for an orthopedic clinic in Madh, Malad? Visit SOS Outreach Clinic (Thu 12–1 PM & by appointment) for consultations, directions and booking.',
    h1: 'Orthopedic Doctor and Consultation in Madh, Malad – SOS',
    address: 'Raheja Exotica, Pascal Wadi, Madh, Mumbai – 400061',
    landmark: 'Raheja Exotica, Pascal Wadi, Madh Island, Malad West',
    phone: BUSINESS_INFO.phone,
    whatsapp: `91${BUSINESS_INFO.phone}`,
    email: BUSINESS_INFO.email,
    timings: 'Thursday: 12:00 PM – 1:00 PM (Doctor available) | All other days: By appointment only.',
    mapEmbedUrl: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sSOS+Speciality+Orthopedic+Clinic,+Club+House,+Ground+floor,+Clinic+no.+1,+Raheja+Exotica,+Pascal+Wadi,+Madh,+Mumbai,+Maharashtra+400061!6i16',
    mapDirectionsUrl: 'https://www.google.com/maps/dir//SOS+Speciality+Orthopedic+Clinic,+Club+House,+Ground+floor,+Clinic+no.+1,+Raheja+Exotica,+Pascal+Wadi,+Madh,+Mumbai,+Maharashtra+400061/@19.0815074,72.8783527,11z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3be7b50ad11b2eb3:0x49ed72d0a14b6dac!2m2!1d72.7953677!2d19.1473667?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D',
    photoUrl: '/assets/madh-clinic-entrance.webp',
    facilityPhotos: [
      {
        url: '/assets/madh-clinic-entrance.webp',
        alt: 'SOS Speciality Orthopedic Clinic outreach entrance at Raheja Exotica Club House, Madh, Malad West',
        label: 'Outreach Entrance – Raheja Exotica, Madh',
        objectPosition: 'center 45%'
      },
      {
        url: '/assets/madh-doctor-consultation.webp',
        alt: 'Senior orthopedic doctor consulting with a patient at SOS Madh Malad outreach clinic',
        label: 'Specialist Doctor Consultation',
        objectPosition: 'center 25%'
      },
      {
        url: '/assets/madh-xray-review.webp',
        alt: 'Orthopedic doctor explaining foot and joint X-ray findings to patient at Madh clinic',
        label: 'Diagnostic X-Ray Evaluation & Review',
        objectPosition: 'center 20%'
      }
    ],
    imagePosition: 'center 45%',
    googleRating: '4.5+',
    targetKeyword: 'Orthopedic Doctor in Madh',
    localOverview: 'SOS Orthopedic Outreach Clinic in Madh, Malad brings specialist orthopedic doctor consultations closer to residents of Madh Island, Pascal Wadi, Marve Road, and Malad West. Operating as a dedicated consultation outreach unit, it offers specialist clinical assessments, fracture reviews, knee and spine pain evaluations, and follow-ups—while connecting seamlessly to our flagship Kandivali West centre for full diagnostic suites and surgical procedures.',
    directionsInfo: 'Conveniently situated at Raheja Exotica, Pascal Wadi, Madh, Mumbai – 400061, along the Madh–Marve Road coastal corridor in Malad West. Doctor available Thursday 12:00 PM – 1:00 PM; all other days by appointment only.',
    localDoctors: ['dr-maulik-joshi', 'dr-shobit-deshmukh', 'dr-omkar'],
    features: ['Thursday 12–1 PM OPD', 'Other Days By Appointment', 'Pre & Post-Op Follow-ups', '24/7 Home X-Ray Dispatch', 'Kandivali Surgical Link'],
    localFaqs: [
      {
        question: 'Where can I consult an orthopedic doctor in Madh?',
        answer: 'You can consult an SOS orthopedic doctor at our outreach clinic located at Raheja Exotica, Pascal Wadi, Madh, Mumbai – 400061. Doctor consultations are available every Thursday from 12:00 PM – 1:00 PM, and on all other days by appointment only.'
      },
      {
        question: 'Is SOS Orthopedic Clinic available in Madh, Malad?',
        answer: 'Yes. SOS operates an official Orthopedic Outreach Clinic in Madh, Malad specifically for local specialist consultations, treatment planning, and post-operative follow-ups, supported by our full multi-facility centre in Kandivali West.'
      },
      {
        question: 'How can I book an appointment at SOS Malad?',
        answer: `Appointments for the Madh / Malad outreach clinic can be scheduled by calling ${BUSINESS_INFO.phone}, messaging on WhatsApp, or submitting a booking request online.`
      },
      {
        question: 'What orthopedic conditions can I consult a doctor for in Madh, Malad?',
        answer: 'Patients can consult for knee arthritis and joint replacement evaluation, hip pain, ACL and ligament injuries, slipped disc, sciatica, back pain, sports injuries, and fracture follow-up care.'
      },
      {
        question: 'What are the consultation days and timings at Madh, Malad?',
        answer: `Doctor availability at our Madh, Malad outreach clinic is every Thursday from 12:00 PM – 1:00 PM (doctor available). On all other days, consultations are by appointment only—please call ${BUSINESS_INFO.phone} or message on WhatsApp to schedule your slot.`
      }
    ],
    geo: {
      latitude: 19.1432,
      longitude: 72.7938
    }
  },
  {
    id: 'borivali',
    name: 'SOS Orthopedic Centre - Borivali',
    area: 'Borivali',
    slug: 'borivali',
    type: 'centre',
    status: 'opening-soon',
    address: 'Borivali West, Mumbai (Upcoming Physical Centre & Active Doorstep Service Area)',
    landmark: 'Upcoming Facility, Borivali West',
    phone: BUSINESS_INFO.phone,
    whatsapp: `91${BUSINESS_INFO.phone}`,
    email: BUSINESS_INFO.email,
    timings: '24/7 Doorstep Services Active | Clinic Facility Opening Soon',
    mapEmbedUrl: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sBorivali+West,Mumbai!6i14',
    photoUrl: '/assets/clinic-digital-xray.webp',
    imagePosition: 'center center',
    googleRating: '4.5+',
    targetKeyword: 'Orthopedic Doctor in Borivali',
    localOverview: 'Borivali is an active service area with 24/7 emergency dispatch for portable digital X-rays, doctor home visits, and mobile physiotherapy for bedridden or elderly patients. A dedicated consultation facility in Borivali West is currently opening soon.',
    localDoctors: ['dr-maulik-joshi', 'dr-shobit-deshmukh', 'dr-omkar'],
    features: ['24/7 Doorstep Home X-Ray', 'Doctor Home Visit Service', 'Home Physiotherapy Dispatch', 'Consultation Desk Open'],
    localFaqs: [
      {
        question: 'How soon can a doctor or X-ray technician visit my home in Borivali?',
        answer: 'Our certified radiography team arrives at residential addresses across Borivali West (Shimpoli, IC Colony, Gorai) and Borivali East within 20 to 30 minutes of booking.'
      },
      {
        question: 'Where can Borivali patients see SOS surgeons in person right now?',
        answer: 'In-person outpatient consultations are available at our operational flagship centre in nearby Kandivali West (just 10 minutes from Borivali Station).'
      }
    ],
    geo: {
      latitude: 19.2307,
      longitude: 72.8567
    }
  },
  {
    id: 'goregaon',
    name: 'SOS Orthopedic Centre - Goregaon',
    area: 'Goregaon',
    slug: 'goregaon',
    type: 'centre',
    status: 'opening-soon',
    address: 'Goregaon West, Mumbai (Upcoming Physical Centre & Active Doorstep Service Area)',
    landmark: 'Upcoming Facility, Goregaon West',
    phone: BUSINESS_INFO.phone,
    whatsapp: `91${BUSINESS_INFO.phone}`,
    email: BUSINESS_INFO.email,
    timings: '24/7 Doorstep Services Active | Clinic Facility Opening Soon',
    mapEmbedUrl: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sGoregaon+West,Mumbai!6i14',
    photoUrl: '/assets/clinic-lounge-reception.webp',
    imagePosition: 'center center',
    googleRating: '4.5+',
    targetKeyword: 'Orthopedic Surgeon in Goregaon',
    localOverview: 'Goregaon is actively covered by our 24/7 doorstep orthopedic mobile fleet. Senior citizens and acute fracture patients across Goregaon West and East receive rapid-response portable digital X-rays and home physiotherapy. A physical consultation centre is opening soon.',
    localDoctors: ['dr-shobit-deshmukh', 'dr-omkar'],
    features: ['24/7 Bedside Digital X-Ray', 'Orthopedic Home Care Visits', 'Joint Rehab Physiotherapy', 'Emergency Fracture Triage'],
    localFaqs: [
      {
        question: 'Is emergency home X-ray available in Goregaon 24/7?',
        answer: 'Yes. Our high-frequency portable digital X-ray unit is available 24 hours a day, 7 days a week across Goregaon West, Goregaon East, and adjoining areas.'
      },
      {
        question: 'How can I schedule a specialist consultation if I live in Goregaon?',
        answer: 'You can consult our surgeons at our Kandivali centre or book a home doctor visit by calling our central helpline at 093211 44580.'
      }
    ],
    geo: {
      latitude: 19.1663,
      longitude: 72.8526
    }
  }
];
