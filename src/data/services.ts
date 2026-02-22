// Real professional Unsplash veterinary photos — NO AI-generated images
const serviceKitten = "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=800";
const serviceDentistry = "https://images.unsplash.com/photo-1606425271394-c3ca9aa1fc06?w=800";
const serviceVaccination = "https://images.unsplash.com/photo-1559190394-df5a28aab5c5?w=800";
const serviceEmergency = "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=800";
const serviceUltrasound = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800";
const serviceSurgery = "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800";
const serviceFlea = "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800";
const serviceMicrochip = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800";
const serviceNutrition = "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800";
const serviceHeartworm = "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800";
const serviceClinic = "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800";
const servicePain = "https://images.unsplash.com/photo-1548767797-d8c844163c4a?w=800";
const serviceSpay = "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800";

// Hero images (higher resolution for full-width hero banners)
const heroKitten = "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=1400";
const heroDentistry = "https://images.unsplash.com/photo-1606425271394-c3ca9aa1fc06?w=1400";
const heroVaccination = "https://images.unsplash.com/photo-1559190394-df5a28aab5c5?w=1400";
const heroEmergency = "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=1400";
const heroUltrasound = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1400";
const heroSurgery = "https://images.unsplash.com/photo-1551076805-e1869033e561?w=1400";
const heroFlea = "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1400";
const heroMicrochip = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1400";
const heroNutrition = "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1400";
const heroHeartworm = "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1400";
const heroClinic = "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=1400";
const heroPain = "https://images.unsplash.com/photo-1548767797-d8c844163c4a?w=1400";
const heroSpay = "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1400";

export interface ServiceData {
  slug: string;
  title: string;
  heroImg: string;
  image: string;
  shortDesc: string;
  heroDesc: string;
  price: string;
  duration: string;
  category: "preventive" | "hospital";
  paragraphs: string[];
  benefits: string[];
  steps: string[];
  whenToBook: string;
}

export const services: ServiceData[] = [
  {
    slug: "kittens-first-vet-visit",
    title: "Kitten's First Vet Visit",
    image: serviceKitten,
    heroImg: heroKitten,
    shortDesc: "Complete health assessment, first vaccinations, deworming, and care guidance for your new kitten.",
    heroDesc: "Give your new kitten the best start in life",
    price: "Starting from 50 AED",
    duration: "30–45 minutes",
    category: "preventive",
    paragraphs: [
      "If you have adopted a new kitten, preparing for its basic care needs is essential. The best time to visit a vet is 8 weeks after birth. During this time, it is important to build a relationship between your pet and the vet.",
      "During your kitten's first vet visit, we can find out visible problems, highlight potential genetic issues, and provide some basic information about caring for your new cat.",
      "Our team at Welfare Veterinary Clinic provides a warm, stress-free environment so your kitten feels safe and comfortable throughout the examination."
    ],
    benefits: [
      "Overall physical health examination",
      "Weight, teeth and gums assessment",
      "Signs of parasites, vision, hearing, and lungs",
      "Vaccination schedule planning",
      "Dewormer administration",
      "Behavioral and dietary guidance"
    ],
    steps: [
      "Schedule appointment early morning",
      "Write down all health questions",
      "Bring all documents received during adoption",
      "Keep your kitten calm in a carrier"
    ],
    whenToBook: "Ideally within the first week of bringing your new kitten home, or as soon as the kitten is 8 weeks old."
  },
  {
    slug: "pet-dentistry",
    title: "Pet Dentistry",
    image: serviceDentistry,
    heroImg: heroDentistry,
    shortDesc: "Professional dental cleaning, treatment for gingivitis, tooth decay, and oral inflammation.",
    heroDesc: "Expert dental care for a healthy smile",
    price: "100–300 AED",
    duration: "45–90 minutes",
    category: "preventive",
    paragraphs: [
      "Dental health is crucial for your pet's overall wellbeing. Many pet owners overlook oral health, but dental disease is one of the most common conditions in cats and dogs.",
      "At Welfare Veterinary Clinic, we use modern dental equipment to provide thorough cleanings, extractions, and treatments that keep your pet's mouth healthy and pain-free.",
      "Untreated dental disease can lead to systemic infections affecting the heart, kidneys, and liver — making regular dental care essential."
    ],
    benefits: [
      "Gingivitis and gum inflammation treatment",
      "Tooth decay and cavities repair",
      "Tartar and plaque buildup removal",
      "Broken or damaged teeth treatment",
      "Bad breath (halitosis) resolution",
      "Oral infection treatment"
    ],
    steps: [
      "Pre-anesthesia examination",
      "Professional scaling and polishing",
      "Tooth extraction if necessary",
      "Post-procedure care instructions",
      "Home dental care guidance"
    ],
    whenToBook: "If you notice bad breath, red gums, difficulty eating, or visible tartar buildup. Annual dental checkups are recommended."
  },
  {
    slug: "flea-tick-control",
    title: "Flea and Tick Control",
    image: serviceFlea,
    heroImg: heroFlea,
    shortDesc: "Effective, safe, and easy-to-use pest treatments and prevention programs.",
    heroDesc: "Protect your pet from parasites",
    price: "Starting from 40 AED",
    duration: "15–30 minutes",
    category: "preventive",
    paragraphs: [
      "Fleas and ticks are more than just a nuisance — they can transmit serious diseases to your pets and even your family. Early prevention is key.",
      "Our veterinarians will assess your pet's risk factors and recommend the most effective, safe treatment tailored to their needs and lifestyle.",
      "We offer both treatment for existing infestations and preventive programs to keep your pet parasite-free year-round."
    ],
    benefits: [
      "Excessive scratching or biting relief",
      "Hair loss or skin irritation treatment",
      "Removal of visible insects in fur",
      "Flea dirt identification and cleaning",
      "Prevention of secondary infections",
      "Family protection from zoonotic diseases"
    ],
    steps: [
      "Topical spot-on treatments",
      "Oral flea and tick medications",
      "Medicated shampoos and dips",
      "Environmental treatment advice",
      "Preventive monthly program setup"
    ],
    whenToBook: "Immediately if you notice scratching, hair loss, or visible parasites. Preventive treatments should start before warm seasons."
  },
  {
    slug: "pet-heartworm-test",
    title: "Pet Heartworm Test",
    image: serviceHeartworm,
    heroImg: heroHeartworm,
    shortDesc: "Blood testing to detect heartworm disease early for effective treatment.",
    heroDesc: "Early detection saves lives",
    price: "30–50 AED",
    duration: "15–20 minutes",
    category: "preventive",
    paragraphs: [
      "Heartworm disease is a serious and potentially fatal condition caused by parasitic worms. Early detection through testing can save your pet's life.",
      "Heartworms are transmitted through mosquito bites and can grow up to 12 inches long inside your pet's heart and lungs, causing severe damage.",
      "Annual testing is recommended for all pets, even those on preventive medication, to ensure complete protection."
    ],
    benefits: [
      "Heartworms can grow up to 12 inches long",
      "Dogs are natural hosts but cats can be affected",
      "Transmitted through mosquito bites",
      "Early detection means simpler treatment",
      "Annual testing recommended for all pets",
      "Prevention medication available"
    ],
    steps: [
      "Small blood sample collected",
      "Rapid antigen test (results in minutes)",
      "If positive: comprehensive treatment plan",
      "Prevention medication prescribed",
      "Follow-up schedule established"
    ],
    whenToBook: "Annually for all pets, or immediately if your pet shows signs of coughing, fatigue, or reduced appetite."
  },
  {
    slug: "pet-microchip",
    title: "Pet Microchip",
    image: serviceMicrochip,
    heroImg: heroMicrochip,
    shortDesc: "Permanent identification to help reunite you with your pet if they go missing.",
    heroDesc: "Permanent peace of mind for pet owners",
    price: "Starting from 40 AED",
    duration: "5–10 minutes",
    category: "preventive",
    paragraphs: [
      "A microchip is a permanent form of identification for your pet — the size of a grain of rice. If your pet goes missing and is brought to any vet or shelter, they can scan the chip and contact you.",
      "The procedure is quick, virtually painless, and requires no anesthesia. The chip is injected under the skin between the shoulder blades.",
      "Microchipping is also required for international pet travel and is recognized by veterinary clinics and shelters worldwide."
    ],
    benefits: [
      "Permanent — cannot be lost like a collar",
      "Quick and virtually painless procedure",
      "Works globally — international standard",
      "Reunites lost pets with owners",
      "Required for international pet travel",
      "Lasts your pet's entire lifetime"
    ],
    steps: [
      "No anesthesia needed",
      "Chip injected under skin between shoulders",
      "Registration in national/international database",
      "Takes less than 30 seconds",
      "Verification scan to confirm placement"
    ],
    whenToBook: "As early as possible — puppies and kittens can be microchipped from 8 weeks of age."
  },
  {
    slug: "pet-nutrition",
    title: "Pet Nutrition",
    image: serviceNutrition,
    heroImg: heroNutrition,
    shortDesc: "Expert dietary advice and nutrition plans tailored to your pet's needs.",
    heroDesc: "Optimal nutrition for a healthier pet",
    price: "Consultation from 50 AED",
    duration: "20–30 minutes",
    category: "preventive",
    paragraphs: [
      "Proper nutrition is the foundation of your pet's health. Different breeds, ages, and health conditions require different dietary approaches.",
      "Our veterinarians provide personalized nutrition plans based on your pet's specific needs, whether they need to lose weight, gain muscle, or manage a health condition.",
      "We also help identify food allergies and sensitivities that may be causing skin problems, digestive issues, or low energy."
    ],
    benefits: [
      "Age-appropriate diet planning",
      "Weight management programs",
      "Special dietary needs assessment",
      "Food allergy identification",
      "Supplement recommendations",
      "Feeding schedule optimization"
    ],
    steps: [
      "Assess current diet and body condition",
      "Identify any nutritional deficiencies",
      "Create personalized meal plan",
      "Recommend high-quality food brands",
      "Schedule follow-up weight checks"
    ],
    whenToBook: "If your pet has unexplained weight changes, a dull coat, low energy, digestive problems, or skin conditions."
  },
  {
    slug: "pet-vaccination",
    title: "Pet Vaccination",
    image: serviceVaccination,
    heroImg: heroVaccination,
    shortDesc: "Comprehensive vaccination programs against deadly diseases like parvovirus and rabies.",
    heroDesc: "Shield your pet from deadly diseases",
    price: "Starting from 40 AED per vaccine",
    duration: "15–20 minutes",
    category: "preventive",
    paragraphs: [
      "Vaccines are the most effective way to protect your pets from deadly infectious diseases. Our veterinarians will create a personalized vaccination schedule for your pet.",
      "We provide both core vaccines (essential for all pets) and non-core vaccines (based on lifestyle and risk factors).",
      "Each vaccination visit also includes a brief health check to ensure your pet is in good condition to receive the vaccine."
    ],
    benefits: [
      "Parvovirus protection (dogs)",
      "Rabies vaccine (cats and dogs)",
      "Distemper vaccine",
      "Feline herpesvirus (cats)",
      "Calicivirus (cats)",
      "Bordetella (kennel cough)"
    ],
    steps: [
      "First vaccines: 6–8 weeks of age",
      "Booster shots: every 3–4 weeks until 16 weeks",
      "Annual boosters for core vaccines",
      "Certificate provided after each vaccine",
      "Reminder system for next due date"
    ],
    whenToBook: "Starting at 6–8 weeks of age for puppies and kittens, then follow the schedule provided by your veterinarian."
  },
  {
    slug: "pet-emergency",
    title: "Pet Emergency",
    image: serviceEmergency,
    heroImg: heroEmergency,
    shortDesc: "Urgent veterinary care when your pet needs immediate medical attention.",
    heroDesc: "When every minute counts",
    price: "Assessment from 100 AED",
    duration: "Varies by emergency",
    category: "hospital",
    paragraphs: [
      "When your pet faces a medical emergency, every minute counts. Our team is equipped and ready to handle critical situations with speed and expertise.",
      "We accept emergency walk-ins during our operating hours and have the equipment to stabilize, diagnose, and treat most urgent conditions on-site.",
      "Our experienced emergency veterinarians are trained to handle trauma, poisoning, breathing difficulties, seizures, and other life-threatening conditions."
    ],
    benefits: [
      "Trauma from accidents or falls",
      "Difficulty breathing",
      "Seizures or loss of consciousness",
      "Severe vomiting or diarrhea",
      "Suspected poisoning",
      "Urinary blockage (especially male cats)",
      "Eye injuries",
      "Broken bones"
    ],
    steps: [
      "Stay calm — your pet senses your stress",
      "Call us immediately: +971 2 622 5506",
      "Keep your pet still and warm",
      "Do not give human medications",
      "Head straight to our clinic"
    ],
    whenToBook: "No appointment needed — come directly to the clinic during our operating hours: Mon–Fri 9:00 AM – 10:00 PM."
  },
  {
    slug: "animal-clinic-visits",
    title: "Animal Clinic Visits",
    image: serviceClinic,
    heroImg: heroClinic,
    shortDesc: "Routine check-ups and consultations to maintain your pet's health.",
    heroDesc: "Preventive care for lasting health",
    price: "Starting from 50 AED",
    duration: "20–30 minutes",
    category: "hospital",
    paragraphs: [
      "Regular wellness visits are the cornerstone of preventive healthcare for your pet. We recommend routine checkups at least once or twice per year.",
      "During each visit, our veterinarians perform a comprehensive examination covering every major body system to catch potential issues early.",
      "These visits also provide an opportunity to update vaccinations, discuss behavioral changes, and get personalized care advice."
    ],
    benefits: [
      "Full physical examination",
      "Weight and body condition scoring",
      "Teeth and gum assessment",
      "Heart and lung auscultation",
      "Skin and coat evaluation",
      "Behavioral assessment",
      "Parasite screening"
    ],
    steps: [
      "Catch diseases in early stages",
      "Update vaccination records",
      "Monitor chronic conditions",
      "Build relationship with your vet",
      "Receive personalized care advice"
    ],
    whenToBook: "At least once per year for adult pets, twice per year for senior pets (7+ years), and more frequently for pets with chronic conditions."
  },
  {
    slug: "pet-ultrasound",
    title: "Pet Ultrasound",
    image: serviceUltrasound,
    heroImg: heroUltrasound,
    shortDesc: "Advanced diagnostic imaging for accurate internal examination.",
    heroDesc: "See what's happening inside — painlessly",
    price: "Starting from 150 AED",
    duration: "30–45 minutes",
    category: "hospital",
    paragraphs: [
      "Ultrasound imaging allows our veterinarians to see inside your pet's body without surgery. It is painless, radiation-free, and provides real-time images of internal organs.",
      "This non-invasive technique is invaluable for diagnosing abdominal conditions, monitoring pregnancies, evaluating heart function, and guiding biopsies.",
      "Our clinic uses modern ultrasound equipment operated by experienced veterinarians to ensure accurate diagnosis and immediate results."
    ],
    benefits: [
      "Abdominal pain or swelling diagnosis",
      "Pregnancy confirmation and monitoring",
      "Heart disease assessment (echocardiogram)",
      "Kidney or bladder problem detection",
      "Liver and spleen evaluation",
      "Tumor or mass detection",
      "Guided needle biopsies"
    ],
    steps: [
      "Fur may be shaved in the scan area",
      "Gel applied to skin (harmless)",
      "Probe moved gently over body surface",
      "Images appear on screen in real-time",
      "Results discussed immediately"
    ],
    whenToBook: "When your vet recommends imaging, or if your pet shows signs of abdominal discomfort, pregnancy, or unexplained symptoms."
  },
  {
    slug: "pet-surgery",
    title: "Pet Surgery",
    image: serviceSurgery,
    heroImg: heroSurgery,
    shortDesc: "Expert surgical procedures performed with the latest medical equipment.",
    heroDesc: "Advanced surgical care with compassion",
    price: "Consultation required",
    duration: "Varies by procedure",
    category: "hospital",
    paragraphs: [
      "Our state-of-the-art surgical suite and experienced surgical team ensure your pet receives the highest standard of care before, during, and after any procedure.",
      "We perform a wide range of surgical procedures, from routine operations to complex interventions, all under strict safety protocols.",
      "Every surgical patient receives a thorough pre-operative assessment, continuous monitoring during surgery, and comprehensive post-operative care instructions."
    ],
    benefits: [
      "Soft tissue surgeries",
      "Orthopedic procedures",
      "Tumor removal",
      "Foreign body removal",
      "Wound repair and reconstruction",
      "Spay and neuter procedures",
      "Eye surgeries"
    ],
    steps: [
      "Pre-surgical blood work and health check",
      "IV catheter and fluid support",
      "Anesthesia monitoring throughout",
      "Sterile surgical environment",
      "Post-operative pain management",
      "Detailed recovery instructions"
    ],
    whenToBook: "Schedule a consultation to discuss your pet's condition and surgical options. Emergency surgeries are handled during clinic hours."
  },
  {
    slug: "pet-pain-relief",
    title: "Pet Pain Relief",
    image: servicePain,
    heroImg: heroPain,
    shortDesc: "Comprehensive pain management for post-surgical and chronic conditions.",
    heroDesc: "Comfort and relief for your beloved pet",
    price: "From 50 AED (consultation)",
    duration: "20–30 minutes",
    category: "hospital",
    paragraphs: [
      "Animals cannot tell us when they are in pain, so it is our job as pet owners and veterinarians to recognize the signs and provide relief quickly and safely.",
      "Our pain management approach is multimodal — combining medications, therapies, and lifestyle adjustments to provide the best possible comfort for your pet.",
      "Whether your pet is recovering from surgery, dealing with arthritis, or experiencing acute pain, our team will develop a tailored plan."
    ],
    benefits: [
      "Unusual aggression or hiding recognition",
      "Loss of appetite management",
      "Limping or mobility issue treatment",
      "Excessive grooming area assessment",
      "Behavioral change evaluation",
      "Chronic pain condition management"
    ],
    steps: [
      "Thorough examination to find pain source",
      "Pain scoring assessment",
      "Multimodal pain management plan",
      "Safe medications appropriate for your pet",
      "Physical therapy recommendations",
      "Follow-up monitoring"
    ],
    whenToBook: "If your pet shows signs of discomfort, behavioral changes, loss of appetite, limping, or is recovering from surgery."
  },
  {
    slug: "spay-neuter",
    title: "Spay and Neuter",
    image: serviceSpay,
    heroImg: heroSpay,
    shortDesc: "Safe spaying and neutering with general anaesthesia and compassionate care.",
    heroDesc: "A responsible choice for your pet's health",
    price: "Starting from 250 AED",
    duration: "1–2 hours (including recovery)",
    category: "hospital",
    paragraphs: [
      "Spaying and neutering is one of the most responsible decisions you can make for your pet's health and for controlling the pet population in our community.",
      "The procedure is performed under general anesthesia with continuous monitoring, and most pets recover quickly with minimal discomfort.",
      "Beyond population control, spaying and neutering offers significant health benefits including reduced cancer risks and improved behavior."
    ],
    benefits: [
      "Eliminates risk of uterine/testicular cancer",
      "Greatly reduces mammary tumor risk",
      "Prevents unwanted pregnancies",
      "Reduces behavioral issues and aggression",
      "Decreases roaming and marking behavior",
      "Longer, healthier life"
    ],
    steps: [
      "Pre-surgical health examination",
      "Bloodwork to ensure safe anesthesia",
      "Professional surgical procedure",
      "Full recovery monitoring",
      "Pain medication and aftercare kit provided"
    ],
    whenToBook: "Dogs: 6–9 months of age. Cats: 4–6 months of age. Consult with our vets for the best timing for your pet."
  }
];

export const preventiveServices = services.filter(s => s.category === "preventive");
export const hospitalServices = services.filter(s => s.category === "hospital");
