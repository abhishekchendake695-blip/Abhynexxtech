// Pages for specific kinds of business. Keep every promise here something Abhynex can actually deliver.
export interface Industry {
  slug: string;
  name: string;          // short label, e.g. "Clinics"
  service: string;       // slug in services
  title: string;         // page title (the site suffix is added automatically)
  h1: string;
  description: string;
  intro: string;
  problems: string[];
  offers: string[];
  faq: { q: string; a: string }[];
}

export const industries: Industry[] = [
  {
    slug: "clinics", name: "Clinics", service: "website-development",
    title: "Website for Clinics and Doctors in Solapur",
    h1: "A website for your clinic or practice",
    description: "Abhynex builds clinic and doctor websites in Solapur: timings, services, address with map and WhatsApp appointment requests. Written quote first, from ₹9,999.",
    intro: "Patients search on Google and on their phone before they choose a clinic. A clear website shows your timings, services and address, and lets them message you on WhatsApp in one tap.",
    problems: [
      "Patients cannot find your timings, address or services online",
      "Appointment requests come by phone calls that interrupt your work",
      "Your clinic does not show up when people search nearby",
    ],
    offers: [
      "A mobile-first site with your services, timings, address and map",
      "A WhatsApp button and an enquiry form for appointment requests",
      "Doctor profile, qualifications and clinic photos",
      "Google-ready basics so patients nearby can find you",
      "Fixed scope and a written quote before we start",
    ],
    faq: [
      { q: "How much does a clinic website cost?", a: "A simple clinic website starts from ₹9,999. The final price depends on the number of pages and features, and we give it in writing before work starts." },
      { q: "Can patients book appointments on it?", a: "Patients can send an appointment request through an enquiry form or on WhatsApp. A full online booking system with time slots is a bigger project and is quoted separately." },
      { q: "Will it show on Google?", a: "We set up the basics Google needs. No one can promise a first position, but a clear site with your address and a Google Business Profile helps people nearby find you." },
    ],
  },
  {
    slug: "coaching-classes", name: "Coaching classes", service: "website-development",
    title: "Website for Coaching Classes in Solapur",
    h1: "A website for your coaching class or institute",
    description: "Abhynex builds coaching class websites in Solapur: batches, fees, results and admission enquiries on WhatsApp. Written quote first, from ₹9,999.",
    intro: "Parents and students compare classes online first. A website shows your batches, fees and results clearly and brings admission enquiries straight to your phone.",
    problems: [
      "Batch timings and fees are shared one message at a time",
      "Admission enquiries are lost because there is no single place to send them",
      "Parents cannot see your results and faculty in one place",
    ],
    offers: [
      "Pages for courses, batches, fees and faculty",
      "An admission enquiry form that reaches your email, plus a WhatsApp button",
      "A results or achievements page you can update",
      "A fast mobile site your students can open on any phone",
      "Fixed scope and a written quote before we start",
    ],
    faq: [
      { q: "How much does a coaching class website cost?", a: "A website for a class starts from ₹9,999. If you also need an admissions portal or student management, that is education software, which starts from ₹44,999." },
      { q: "Can students log in and see their marks?", a: "A student login is a custom feature and is quoted separately. We write the scope first so you know the price before we start." },
      { q: "Can we update the fee and batch details ourselves?", a: "We can agree at the start how you will change text and numbers, or we can update them for you after the project." },
    ],
  },
  {
    slug: "shops", name: "Shops", service: "ecommerce-development",
    title: "Website for Shops and Stores in Solapur",
    h1: "A website for your shop, with orders on WhatsApp",
    description: "Abhynex builds shop websites in Solapur: product list, photos and WhatsApp orders, or a full online store. Written quote first, from ₹9,999.",
    intro: "Customers like to see what you sell before they walk in. A product website with WhatsApp ordering is the quickest way to start selling online, and you can grow it into a full store later.",
    problems: [
      "Customers do not know what you stock or what it costs",
      "Orders come by phone and get written on paper",
      "Nearby customers choose a shop that shows up on Google",
    ],
    offers: [
      "A product catalogue with photos, prices and categories",
      "A WhatsApp order button on every product",
      "Shop address, timings and map for people nearby",
      "A full online store with cart and payments, when you are ready",
      "Fixed scope and a written quote before we start",
    ],
    faq: [
      { q: "How much does it cost?", a: "A product website with WhatsApp orders starts from ₹9,999. A full online store with cart and payments starts from ₹24,999." },
      { q: "Can customers pay online?", a: "Yes, in the full online store. Payments need a payment gateway account and have their own fees, which we explain in the written scope." },
      { q: "I only sell a few products. Do I need a full store?", a: "Usually not. A simple product site with WhatsApp ordering is cheaper and enough to begin with." },
    ],
  },
  {
    slug: "schools", name: "Schools", service: "education-software",
    title: "Website and Software for Schools in Solapur",
    h1: "A website and software for your school",
    description: "Abhynex builds school websites and education software in Solapur: notices, admissions, attendance and results. Written scope first, from ₹44,999 for software.",
    intro: "A school needs a clear public website for parents and, often, simple software for daily work. We build both and write down the scope and the price before we start.",
    problems: [
      "Notices and circulars are shared across many WhatsApp groups",
      "Admission enquiries and forms are handled on paper",
      "Attendance and results are kept in spreadsheets",
    ],
    offers: [
      "A school website with about us, admissions, events and contact",
      "An admission enquiry form that reaches your email",
      "Education software for attendance, marks and notices, built to your scope",
      "Handover of the code and data in your name",
      "Fixed scope and a written quote before we start",
    ],
    faq: [
      { q: "How much does it cost?", a: "A school website starts from ₹9,999. Education software such as attendance, marks and parent notices starts from ₹44,999 and depends on what you need." },
      { q: "Is the students' data safe?", a: "We scope access carefully and hand the data over in your name. Any software that holds student records is discussed in detail before we build it." },
      { q: "Can you build only what we need?", a: "Yes. We write the scope for the parts you ask for, and you can add more later." },
    ],
  },
];
