export const clinicConfig = {
  name: "Advanced Endocrine & Diabetes Center",
  shortName: "AEDC",
  foundedYear: 2010,
 
  contact: {
    mainPhone: "555-123-4567",
    fax: "555-123-4568",
    email: "info@endocrinecenter.com",
    emergencyExtension: "9"
  },
  carouselImages: [
    "/images/pexels-thirdman-7659876.jpg",
    "/images/pexels-thirdman-7659876.jpg",
    "/images/pexels-thirdman-7659876.jpg"
  ],

  locations: [
    {
      name: "Main Office",
      address: "123 Medical Plaza Drive",
      city: "Springfield",
      state: "MA",
      zip: "01101",
      phone: "555-123-4567",
      mapUrl: "https://www.google.com/maps?q=123+Medical+Plaza+Drive+Springfield+MA&output=embed"
    },
    {
      name: "Satellite Office",
      address: "456 Healthcare Boulevard",
      city: "Westfield",
      state: "MA",
      zip: "01085",
      phone: "555-123-4567",
      mapUrl: "https://www.google.com/maps?q=456+Healthcare+Boulevard+Westfield+MA&output=embed"
    }
  ],
 
  hours: [
    { day: "Monday", time: "8:00 AM – 5:00 PM", dayIndex: 1 },
    { day: "Tuesday", time: "8:00 AM – 5:00 PM", dayIndex: 2 },
    { day: "Wednesday", time: "8:00 AM – 1:00 PM", dayIndex: 3 },
    { day: "Thursday", time: "8:00 AM – 5:00 PM", dayIndex: 4 },
    { day: "Friday", time: "8:00 AM – 5:00 PM", dayIndex: 5 },
    { day: "Saturday", time: "Closed", dayIndex: 6 },
    { day: "Sunday", time: "Closed", dayIndex: 0 }
  ],
 
  departments: [
    { title: "Main Number", phone: "555-123-4567", primary: true },
    { title: "Dr. Anderson's Office", phone: "555-123-4571" },
    { title: "Dr. Martinez's Office", phone: "555-123-4572" },
    { title: "Dr. Chen's Office", phone: "555-123-4573" },
    { title: "Nurse Practitioner", phone: "555-123-4574" },
    { title: "Diabetes Educator", phone: "555-123-4575" },
    { title: "Laboratory", phone: "555-123-4576" },
    { title: "Prescriptions & Refills", phone: "555-123-4577" },
    { title: "Billing & Insurance", phone: "555-123-4578" }
  ],
 
  providers: [
    {
      name: "Sarah Anderson, M.D.",
      specialty: "Endocrinology & Metabolism",
      image: "/images/pexels-thirdman-7659876.jpg",
      education: "Harvard University, B.S. (2005); Johns Hopkins School of Medicine (2005-2009)",
      training: "Residency at Massachusetts General Hospital (2009-2012); Fellowship in Endocrinology at Mayo Clinic (2012-2014)",
      board: "Board Certified in Endocrinology, Diabetes & Metabolism (2014)",
      academic: "Assistant Professor of Medicine at State University Medical School"
    },
    {
      name: "Michael Chen, M.D.",
      specialty: "Endocrinology & Diabetes",
      image: "/images/pexels-thirdman-7659876.jpg",
      education: "Stanford University, B.A. (2006); University of Pennsylvania School of Medicine (2006-2010)",
      training: "Residency at University of California San Francisco (2010-2013); Fellowship in Endocrinology at Cleveland Clinic (2013-2015)",
      board: "Board Certified: Internal Medicine and Endocrinology",
      academic: "Clinical Associate Professor at Regional Medical University"
    },
    {
      name: "Jennifer Martinez, M.D.",
      specialty: "Endocrinology & Metabolism",
      image: "/images/pexels-thirdman-7659876.jpg",
      education: "Yale University, B.S. (2008); Columbia University College of Physicians and Surgeons (2008-2012)",
      training: "Residency at NewYork-Presbyterian Hospital (2012-2015); Fellowship in Endocrinology at University of Michigan (2015-2017)",
      board: "Board Certified in Endocrinology, Diabetes & Metabolism (2017)",
      academic: null
    },
    {
      name: "David Thompson, M.D.",
      specialty: "Endocrinology",
      image: "/images/pexels-thirdman-7659876.jpg",
      education: "Duke University, B.S. (2009); Northwestern University Feinberg School of Medicine (2009-2013)",
      training: "Residency at Barnes-Jewish Hospital (2013-2016); Fellowship in Endocrinology at University of Washington (2016-2018)",
      board: "Board Certified: Internal Medicine (2016), Endocrinology (2018)",
      academic: "Affiliated with Community Teaching Hospital"
    },
    {
      name: "Emily Roberts, NP",
      specialty: "Nurse Practitioner - Endocrinology",
      image: "/images/pexels-thirdman-7659876.jpg",
      education: "University of Massachusetts, MSN (2012)",
      training: "15+ years of experience in endocrinology and diabetes management",
      board: "Certified: Family Nurse Practitioner (FNP-BC)",
      academic: "Affiliated with Regional Medical Center"
    }
  ],
 
  services: [
    {
      title: "Diabetes Management",
      description: "Comprehensive Type 1, Type 2, and gestational diabetes care with continuous glucose monitoring, insulin pump therapy, and lifestyle counseling."
    },
    {
      title: "Thyroid Disorders",
      description: "Expert diagnosis and treatment of hypothyroidism, hyperthyroidism, thyroid nodules, and thyroid cancer."
    },
    {
      title: "Osteoporosis & Bone Health",
      description: "Bone density screening, osteoporosis prevention, and treatment to maintain strong, healthy bones."
    },
    {
      title: "Pituitary Disorders",
      description: "Specialized care for pituitary tumors, growth hormone deficiencies, and other pituitary-related conditions."
    },
    {
      title: "Adrenal Disorders",
      description: "Treatment of Cushing's syndrome, Addison's disease, and adrenal insufficiency with personalized care plans."
    },
    {
      title: "Metabolic Syndrome",
      description: "Comprehensive management of metabolic syndrome, obesity, and related cardiovascular risk factors."
    }
  ],

  testimonials: [
    {
      name: "Sarah Johnson",
      title: "Type 2 Diabetes Patient",
      image: "/images/pexels-thirdman-7659876.jpg",
      text: "The team helped me understand my diabetes and gave me the tools to manage it effectively. My A1C has never been better!"
    },
    {
      name: "Michael Rivera",
      title: "Thyroid Disorder Patient",
      image: "/images/pexels-thirdman-7659876.jpg",
      text: "After struggling with thyroid issues for years, I finally found doctors who listen and truly care about my wellbeing."
    },
    {
      name: "Linda Chen",
      title: "Osteoporosis Patient",
      image: "/images/pexels-thirdman-7659876.jpg",
      text: "Professional, compassionate care. The bone density screening caught my osteoporosis early, and now I'm on an effective treatment plan."
    },
    {
      name: "Robert Thompson",
      title: "Type 1 Diabetes Patient",
      image: "/images/pexels-thirdman-7659876.jpg",
      text: "The insulin pump training and continuous support have been life-changing. I feel confident managing my diabetes now."
    }
  ],
   
  values: [
    {
      title: "Expert Specialists",
      text: "Board-certified endocrinologists with decades of combined clinical experience in hormone and metabolic disorders.",
      icon: "👨‍⚕️"
    },
    {
      title: "Comprehensive Care",
      text: "From initial diagnosis to long-term management, we support patients at every stage of their health journey.",
      icon: "🏥"
    },
    {
      title: "Patient-Centered Approach",
      text: "We take time to listen, educate, and partner with patients to create personalized treatment plans.",
      icon: "❤️"
    },
    {
      title: "Serving Our Community",
      text: "Proudly providing compassionate endocrinology care to patients throughout the region for over a decade.",
      icon: "🌟"
    }
  ],

  aboutReasons: [
    {
      title: "Specialized Expertise",
      text: "Our practice focuses exclusively on endocrinology, ensuring the highest quality care for hormone disorders, diabetes, and metabolic conditions. All our physicians are board-certified and maintain active teaching roles at regional medical schools. We work closely with local hospitals to provide seamless, coordinated care."
    },
    {
      title: "Convenient Locations",
      text: "Our main office is centrally located with easy access from major highways. We also operate satellite offices to better serve patients throughout the region, reducing travel time and making quality endocrine care more accessible."
    },
    {
      title: "On-Site Laboratory",
      text: "We maintain a full-service laboratory that performs comprehensive testing on-site. Many results are available during your visit, eliminating delays and allowing for same-day treatment adjustments when needed."
    },
    {
      title: "Diabetes Education Program",
      text: "As a certified Diabetes Education center, our team includes registered dietitians, certified diabetes educators, and pharmacy consultants. We provide comprehensive training in blood glucose monitoring, carbohydrate counting, and diabetes self-management."
    },
    {
      title: "Insulin Pump Support",
      text: "We offer complete insulin pump training and ongoing technical support. Our team is experienced with all major pump brands, and we maintain backup equipment available for emergencies."
    },
    {
      title: "24/7 Physician Access",
      text: "A board-certified endocrinologist is available by phone 24 hours a day, 7 days a week for urgent medical concerns and emergencies."
    },
    {
      title: "Hospital Coordination",
      text: "Our physicians have admitting privileges at regional hospitals. If you require hospitalization, your endocrinologist will coordinate with hospital staff and visit you daily to ensure continuity of care."
    },
    {
      title: "In-House Billing",
      text: "Our dedicated billing department handles all insurance claims and payment questions in-house. Our specialists can quickly answer questions about coverage, co-pays, and claims processing."
    }
  ],
 
  faqs: [
    {
      question: "What should I bring to my first appointment?",
      answer: "Please bring your insurance card, photo ID, a list of current medications, recent lab results (if available), and any relevant medical records. We'll ask about your medical history, current symptoms, and insurance information."
    },
    {
      question: "Do I need to bring my insurance card to every visit?",
      answer: "Yes, please present your insurance card and valid photo ID at each appointment. Insurance information can change, and we need current details to process your claims accurately."
    },
    {
      question: "Is a referral required?",
      answer: "This depends on your insurance plan. Many plans require a referral from your primary care physician. Please check with your insurance company before your appointment. If a referral is required but not received, we'll need to reschedule your visit."
    },
    {
      question: "How do I request prescription refills?",
      answer: "Please request refills during your appointment when possible. For refills between visits, contact your pharmacy and have them send an electronic refill request. Please allow 48-72 business hours for processing."
    },
    {
      question: "What's the best way to contact the office?",
      answer: "For non-urgent matters, you can call our main line, send a fax, or email us. We receive many calls daily, so please leave one detailed voicemail with your name, date of birth, phone number, and reason for calling. We return calls within 24 business hours."
    },
    {
      question: "How will I receive my lab results?",
      answer: "Your physician reviews all lab results and contacts patients by phone or mail. If you haven't heard from us within two weeks of testing, please call the office and we'll provide your results immediately."
    },
    {
      question: "What should I do in a medical emergency?",
      answer: "For emergencies, call our main number and press 9 for the emergency line. During business hours, you'll speak with our triage nurse. After hours, our answering service will page the on-call physician who will call you back promptly."
    },
    {
      question: "Will I see a doctor if I'm hospitalized?",
      answer: "Yes, if you're hospitalized while under our care, one of our physicians will visit you daily and coordinate with the hospital medical team."
    },
    {
      question: "How do I get copies of my medical records?",
      answer: "You'll need to complete a medical records release form. Once we receive your signed authorization, we'll provide copies to you or your designated healthcare provider within the timeframe required by law."
    },
    {
      question: "When do I need to pay for my visit?",
      answer: "Co-pays and deductibles are due at the time of service. We accept cash, checks, and major credit cards. If you have questions about your bill, our billing department can help."
    },
    {
      question: "What's your cancellation policy?",
      answer: "Please provide at least 24 hours notice if you need to cancel or reschedule. This allows us to offer the appointment time to another patient who may need care."
    }
  ],
 
  holidays: [
    "New Year's Day",
    "Martin Luther King Jr. Day",
    "Presidents' Day",
    "Memorial Day",
    "Independence Day",
    "Labor Day",
    "Thanksgiving Day",
    "Day After Thanksgiving",
    "Christmas Eve (Half Day)",
    "Christmas Day"
  ],
 
  branding: {
    logoPath: "/images/pexels-thirdman-7659876.jpg",
    heroImage: "/images/pexels-thirdman-7659876.jpg"
  }
};

export default clinicConfig;