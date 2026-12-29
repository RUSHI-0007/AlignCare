// Verified tokens, assets, schedule, and service content for
// Dr. Wable's Maxillofacial & Pediatric Dental Clinic (Baramati)
// Primary cabinet sage sampled directly from clinic drawer swatch: #68786F

export const WABLE_COLORS = {
    ivory: '#F5F1E8',
    ivoryWarm: '#EFE9DC',
    paper: '#FFFFFF',
    sage: '#68786F', // Exact clinic drawer swatch median RGB(104,120,111)
    sageHover: '#54645B',
    sageTint: '#E6ECE8',
    sageBorder: '#C7D3CC',
    pine: '#24312B', // Deep sage-pine for dark buttons & Nova card hover rise
    obsidian: '#151E1A', // Hero scrim, tech showcase & footer
    walnut: '#8A5D3B', // Real clinic walnut veneer paneling
    walnutLight: '#A87950',
    gold: '#C19A63', // Kintsugi scroll seam & subtle hairline divider
    ink: '#18201C',
    muted: '#55615B',
    hairline: 'rgba(24, 32, 28, 0.11)',
} as const;

export const WABLE_EASE = [0.16, 1, 0.3, 1] as const;

export const WABLE_CLINIC = {
    name: "Dr. Wable's Dental",
    fullName: "Dr. Wable's Maxillofacial & Pediatric Dental Clinic",
    phoneDisplay: '9960987461',
    phoneHref: 'tel:+919960987461',
    whatsappHref: 'https://wa.me/919960987461',
    email: 'darshanwable19196@gmail.com',
    rating: '4.9',
    reviewCount: '92',
    since: '2024',
    addressLine1: 'Shop no. 107, 1st Floor, Kale Prestige Mall (K.P. Mall)',
    addressLine2: 'Opp. Baramati Bus Stand, Samarth Nagar, Baramati – 413102',
    mapsHref:
        'https://www.google.com/maps/place/Dr+Wable%27s+Maxillofacial+And+Pediatric+Dental+Clinic/@18.144848,74.5754729,17z',
    logo: '/wable/clinic_logo_clean.png',
} as const;

export interface WableDayHour {
    day: string;
    short: string;
    dayIndex: number; // 0 = Sun ... 6 = Sat
    morning: string;
    evening: string;
    displayMorning: string;
    displayEvening: string;
}

// Verified exact schedule: Monday–Sunday 10 AM–2:30 PM & 4–8 PM
export const WABLE_HOURS: WableDayHour[] = [
    { day: 'Monday', short: 'Mon', dayIndex: 1, morning: '10:00–14:30', evening: '16:00–20:00', displayMorning: '10 AM–2:30 PM', displayEvening: '4–8 PM' },
    { day: 'Tuesday', short: 'Tue', dayIndex: 2, morning: '10:00–14:30', evening: '16:00–20:00', displayMorning: '10 AM–2:30 PM', displayEvening: '4–8 PM' },
    { day: 'Wednesday', short: 'Wed', dayIndex: 3, morning: '10:00–14:30', evening: '16:00–20:00', displayMorning: '10 AM–2:30 PM', displayEvening: '4–8 PM' },
    { day: 'Thursday', short: 'Thu', dayIndex: 4, morning: '10:00–14:30', evening: '16:00–20:00', displayMorning: '10 AM–2:30 PM', displayEvening: '4–8 PM' },
    { day: 'Friday', short: 'Fri', dayIndex: 5, morning: '10:00–14:30', evening: '16:00–20:00', displayMorning: '10 AM–2:30 PM', displayEvening: '4–8 PM' },
    { day: 'Saturday', short: 'Sat', dayIndex: 6, morning: '10:00–14:30', evening: '16:00–20:00', displayMorning: '10 AM–2:30 PM', displayEvening: '4–8 PM' },
    { day: 'Sunday', short: 'Sun', dayIndex: 0, morning: '10:00–14:30', evening: '16:00–20:00', displayMorning: '10 AM–2:30 PM', displayEvening: '4–8 PM' },
];

export const WABLE_SLOTS_MORNING = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00'];
export const WABLE_SLOTS_EVENING = ['16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'];

export function getClinicOpenStatusIST() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utcMs + 5.5 * 3600000);
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const dayIndex = ist.getDay(); // 0=Sun..6=Sat

    if (mins >= 600 && mins < 870) {
        return { open: true, text: 'Open now · until 14:30', sub: 'Evening session 16:00–20:00', dayIndex };
    }
    if (mins >= 960 && mins < 1200) {
        return { open: true, text: 'Open now · until 20:00', sub: 'Walk-in & booked visits welcome', dayIndex };
    }
    if (mins < 600) {
        return { open: false, text: 'Opens today · 10:00', sub: 'Morning OPD 10:00–14:30', dayIndex };
    }
    if (mins >= 870 && mins < 960) {
        return { open: false, text: 'Break · opens 16:00', sub: 'Evening OPD 16:00–20:00', dayIndex };
    }
    return { open: false, text: 'Opens tomorrow · 10:00', sub: 'Open all 7 days · Mon–Sun', dayIndex };
}

export const WABLE_HERO_SLIDES = [
    {
        src: '/wable/real/opd1.jpg',
        label: 'OPD Suite 01',
        caption: 'Warm walnut paneling, sage glass mullions, and quiet specialist precision.',
    },
    {
        src: '/wable/real/reception.jpg',
        label: 'Reception Lounge',
        caption: 'A calm, unhurried welcome — designed for both children and elders.',
    },
    {
        // Requested Slide #3 — uploaded wide OPD desk & sage cabinet photo!
        src: '/wable/real/opd1_desk.jpg',
        label: 'Consultation Suite',
        caption: 'Sunlit digital diagnostics overlooking Kale Prestige Mall, Baramati.',
    },
    {
        src: '/wable/real/kids_zone.jpg',
        label: 'Kids Play Corner',
        caption: 'Where little patients relax and feel safe before sitting on the chair.',
    },
];

export interface WableService {
    slug: string;
    num: string;
    titleLead: string;
    titleItalic: string;
    fullTitle: string;
    tag: string;
    duration: string;
    doctor: string;
    doctorKey: 'darshan' | 'pallavi' | 'both';
    heroEyebrow: string;
    hoverSummary: string;
    overview: string;
    details: string[];
    benefits: { title: string; desc: string }[];
    process: { step: string; title: string; desc: string }[];
    faqs: { q: string; a: string }[];
    image: string;
    galleryImage: string;
    offsetTop?: boolean;
}

export const WABLE_SERVICES: WableService[] = [
    {
        slug: 'pediatric-dentistry',
        num: '01',
        titleLead: 'Pediatric',
        titleItalic: 'dentistry',
        fullTitle: 'Pediatric & Preventive Dentistry',
        tag: 'Dr. Pallavi Wable',
        duration: '30–45 min',
        doctor: 'Dr. Pallavi D. Wable · MDS (A-42039)',
        doctorKey: 'pallavi',
        heroEyebrow: 'PEDIATRIC & PREVENTIVE CARE',
        hoverSummary: 'Tear-free milk-tooth care using child psychology, Laughing Gas sedation & our Bravery Certificate.',
        overview:
            'Most dental fear begins in childhood — and never needs to. Dr. Pallavi D. Wable builds trust first in our calm kids play corner before gently delivering painless fillings, pulpectomies, fluoride protection, and Nitrous Oxide (Laughing Gas) care tailored to each child’s pace.',
        details: [
            'Nitrous Oxide (Laughing Gas) conscious sedation',
            'Milk teeth fillings, pulpectomy & space maintainers',
            'Preventive fluoride varnish & cavity shield sealants',
            'Bravery Certificate celebrating every calm visit',
        ],
        benefits: [
            { title: 'Zero Forced Visits', desc: 'Child-psychology desensitization means children actually ask to come back.' },
            { title: 'Laughing Gas Comfort', desc: 'Safe, mild inhalation sedation keeps anxious kids calm, awake, and smiling.' },
            { title: 'Parents Stay Informed', desc: 'Clear explanations in Marathi, Hindi, or English at every stage of growth.' },
            { title: 'Bravery Celebration', desc: 'Every child leaves proud with their signed Wable Dental Bravery Certificate.' },
        ],
        process: [
            { step: '01', title: 'Play Corner Warm-Up', desc: 'Your child settles into the dedicated play corner so the clinic feels friendly from minute one.' },
            { step: '02', title: 'Tell–Show–Do Exam', desc: 'Dr. Pallavi introduces each instrument gently with zero surprises and checks growth digitally.' },
            { step: '03', title: 'Gentle Treatment', desc: 'Minimal discomfort with optional Laughing Gas sedation, tailored specifically to milk teeth.' },
            { step: '04', title: 'Bravery Certificate & Care', desc: 'Parents receive brushing tips, diet guidance, and WhatsApp check-in support.' },
        ],
        faqs: [
            { q: 'At what age should my child first visit a pediatric dentist?', a: 'Around their first birthday or within 6 months of the first tooth erupting — early visits prevent cavities and build lifelong confidence.' },
            { q: 'Is Nitrous Oxide (Laughing Gas) safe for kids?', a: 'Yes. It is a mild, reversible sedation widely used in pediatric dentistry. Your child stays awake, relaxed, and recovers within minutes of breathing pure oxygen.' },
            { q: 'Why treat cavities in milk teeth if they will fall out?', a: 'Healthy milk teeth guide adult teeth into proper alignment, support speech and chewing, and prevent painful infections that affect permanent buds underneath.' },
        ],
        image: '/wable/real/kids_zone.jpg',
        galleryImage: '/wable/real/reception.jpg',
    },
    {
        slug: 'wisdom-tooth-extraction',
        num: '02',
        titleLead: 'Wisdom tooth',
        titleItalic: 'extraction',
        fullTitle: 'Painless Wisdom Tooth Surgery',
        tag: 'Dr. Darshan Wable',
        duration: '45 min',
        doctor: 'Dr. Darshan S. Wable · MDS (A-42038)',
        doctorKey: 'darshan',
        heroEyebrow: 'ORAL SURGERY · IMPACTED MOLARS',
        hoverSummary: 'Minimally invasive removal of impacted third molars with digital X-ray root mapping & quick recovery.',
        overview:
            'Impacted or painfully erupting wisdom teeth do not need traumatic extractions or long downtime. Led by MDS Oral & Maxillofacial Surgeon Dr. Darshan S. Wable, every surgery starts with digital root and nerve mapping and follows atraumatic micro-surgical technique for calm healing.',
        details: [
            'Digital RVG/X-ray root & nerve mapping',
            'Gentle local anesthesia for completely numb surgery',
            'Atraumatic technique minimizing swelling & bruising',
            'Written post-op instructions sent straight to WhatsApp',
        ],
        benefits: [
            { title: 'Specialist MDS Surgeon', desc: 'Complex horizontal & bony impactions handled safely in-clinic without hospital stress.' },
            { title: 'Digital Precision', desc: 'Low-radiation digital imaging locates nerve proximity before making a single step.' },
            { title: 'Faster Comfort', desc: 'Preserving surrounding bone dramatically reduces post-extraction discomfort.' },
            { title: 'Direct Post-Op Access', desc: 'Clear recovery timelines and easy follow-up right on WhatsApp (9960987461).' },
        ],
        process: [
            { step: '01', title: 'Digital Evaluation', desc: 'Instant chair-side radiograph maps angulation, roots, and nearby nerves.' },
            { step: '02', title: 'Comfortable Numbing', desc: 'Patient, gentle local anesthesia ensures you feel pressure only — never sharp pain.' },
            { step: '03', title: 'Atraumatic Removal', desc: 'Precision sectioning removes the tooth cleanly while protecting adjacent teeth and bone.' },
            { step: '04', title: 'Recovery & Check-In', desc: 'Guided gauze protocol, soft-diet sheet, and WhatsApp check-in over the next 48 hours.' },
        ],
        faqs: [
            { q: 'Will wisdom tooth removal hurt?', a: 'No. The area is completely numbed before starting. Most patients are surprised how calm and quick the procedure feels.' },
            { q: 'How many days should I rest after surgery?', a: 'Most patients return to desk work the next day and follow a soft, cool diet for 48–72 hours.' },
            { q: 'Do all wisdom teeth need to be removed?', a: 'Only if impacted, infected, causing pain, trapping food, or threatening the neighboring molar. We advise removal only when clinically needed.' },
        ],
        image: '/wable/real/opd1_desk.jpg',
        galleryImage: '/wable/real/opd1.jpg',
        offsetTop: true,
    },
    {
        slug: 'jaw-facial-trauma',
        num: '03',
        titleLead: 'Jaw & facial',
        titleItalic: 'trauma',
        fullTitle: 'Maxillofacial Trauma & Jaw Surgery',
        tag: '200+ surgeries',
        duration: '60 min',
        doctor: 'Dr. Darshan S. Wable · MDS (A-42038)',
        doctorKey: 'darshan',
        heroEyebrow: 'MAXILLOFACIAL SURGERY · BARAMATI',
        hoverSummary: 'Specialist management of jaw fractures, facial injuries, oral cysts, tumors & TMJ joint pain.',
        overview:
            'Families across Baramati, Indapur, Phaltan, and Daund previously had to travel to Pune for specialized facial and jaw surgery. With 200+ maxillofacial trauma surgeries and observerships at TATA Cancer Hospital (Mumbai) and GSR Craniofacial Institute (Hyderabad), Dr. Darshan Wable delivers hospital-grade expertise close to home.',
        details: [
            '200+ maxillofacial trauma & jaw fracture cases operated',
            'Observership at TATA Cancer Hospital, Mumbai',
            'Craniofacial training at GSR Institute, Hyderabad',
            'Cyst, tumor, jaw-joint (TMJ) & oral biopsy care',
        ],
        benefits: [
            { title: 'Proven Surgical Depth', desc: 'Over 200 trauma & reconstructive jaw surgeries performed with aesthetic awareness.' },
            { title: 'Regional Convenience', desc: 'Premier maxillofacial diagnosis right opposite Baramati Bus Stand.' },
            { title: 'TMJ & Cyst Expertise', desc: 'Structured relief for clicking jaws, restricted opening, and suspicious oral lesions.' },
            { title: 'Coordinated Aftercare', desc: 'End-to-end follow-up schedules for both patients and referring physicians.' },
        ],
        process: [
            { step: '01', title: 'Urgent Clinical Assessment', desc: 'Detailed evaluation of jaw alignment, soft tissue, nerve sensation, and airway safety.' },
            { step: '02', title: '3D / Radiographic Planning', desc: 'Targeted imaging establishes exact fracture lines or lesion boundaries.' },
            { step: '03', title: 'Definitive Specialist Care', desc: 'Conservative TMJ therapy or minimally visible surgical fixation tailored to function & form.' },
            { step: '04', title: 'Structured Rehabilitation', desc: 'Regular jaw mobility reviews and nutritional guidance until full comfort returns.' },
        ],
        faqs: [
            { q: 'When should I see a maxillofacial surgeon after an injury?', a: 'Anytime there is swelling, bruising, jaw misalignment, numbness, loose teeth, or difficulty opening the mouth after a fall or road incident.' },
            { q: 'Do you treat jaw clicking and morning headaches (TMJ)?', a: 'Yes — Dr. Darshan evaluates TMJ disorders thoroughly, starting with conservative therapies, bite guards, and targeted relief before considering intervention.' },
            { q: 'Do you screen for oral ulcers or cysts?', a: 'Yes. With observership experience at TATA Cancer Hospital Mumbai, any non-healing patch, lump, or swelling is assessed carefully and early.' },
        ],
        image: '/wable/real/opd2.jpg',
        galleryImage: '/wable/real/opd1_desk.jpg',
    },
    {
        slug: 'dental-implants',
        num: '04',
        titleLead: 'Dental',
        titleItalic: 'implants',
        fullTitle: 'Dental Implants & Bone Grafts',
        tag: 'Lifelong restore',
        duration: '60 min',
        doctor: 'Dr. Darshan S. Wable · MDS (A-42038)',
        doctorKey: 'darshan',
        heroEyebrow: 'IMPLANTOLOGY & RESTORATION',
        hoverSummary: 'Biocompatible titanium implants, precision bone grafts & natural ceramic crowns matched to your smile.',
        overview:
            'Missing teeth reshape how you chew, speak, and feel in photographs. Planned directly by an MDS Oral & Maxillofacial Surgeon, our dental implants integrate seamlessly with natural jawbone so your replacement tooth feels, functions, and looks remarkably real for decades.',
        details: [
            'Single-tooth, multiple-tooth & full-arch implant planning',
            'Precision bone grafting when jaw volume is low',
            'Custom ceramic crowns shaded to neighboring teeth',
            'Surgical + prosthetic roadmap with zero hidden steps',
        ],
        benefits: [
            { title: 'Protects Jawbone', desc: 'Implants stimulate bone naturally, preventing the sunken appearance of missing teeth.' },
            { title: 'Leaves Healthy Teeth Untouched', desc: 'Unlike traditional bridges, neighboring enamel never has to be ground down.' },
            { title: 'Surgical-Grade Placement', desc: 'Ideal angulation and depth planned directly by a maxillofacial specialist.' },
            { title: 'Natural Aesthetics', desc: 'Translucent ceramic crowns blend invisibly with your natural smile line.' },
        ],
        process: [
            { step: '01', title: 'Bone & Bite Evaluation', desc: 'Digital assessment verifies bone height, sinus clearance, and ideal implant positioning.' },
            { step: '02', title: 'Gentle Implant Placement', desc: 'Short, comfortable appointment under local anesthesia with strict UV sterilization.' },
            { step: '03', title: 'Natural Integration', desc: 'Over 8–12 weeks the titanium fixture bonds firmly to your natural jawbone.' },
            { step: '04', title: 'Custom Ceramic Crown', desc: 'Shade-matched permanent tooth placed for confident chewing and a seamless smile.' },
        ],
        faqs: [
            { q: 'How long do dental implants last?', a: 'With daily brushing, flossing, and regular checkups, the titanium implant post is designed to last decades — often a lifetime.' },
            { q: 'Is the implant procedure painful?', a: 'Patients consistently report it feels gentler than a standard tooth extraction. Mild tenderness afterwards settles easily with prescribed care.' },
            { q: 'What if I lost my tooth years ago?', a: 'Precision bone grafting techniques can rebuild jaw volume safely so implants remain a predictable option for most adults.' },
        ],
        image: '/wable/real/reception.jpg',
        galleryImage: '/wable/real/opd1.jpg',
        offsetTop: true,
    },
    {
        slug: 'same-day-emergencies',
        num: '05',
        titleLead: 'Same-day',
        titleItalic: 'emergencies',
        fullTitle: 'Same-Day Dental Emergencies',
        tag: 'Priority triage',
        duration: '30 min',
        doctor: 'Both MDS Specialists On-Site',
        doctorKey: 'both',
        heroEyebrow: 'URGENT CARE · OPEN ALL 7 DAYS',
        hoverSummary: 'Sudden toothaches, facial swelling, broken kids teeth or jaw pain prioritized every day Mon–Sun.',
        overview:
            'Severe toothache or a child’s knocked tooth never waits for a convenient weekday. We keep dedicated urgent triage slots open every single day of the week — including Sundays — across both morning (10:00–14:30) and evening (16:00–20:00) sessions directly opposite Baramati Bus Stand.',
        details: [
            'Open all 7 days (Monday through Sunday)',
            'Dedicated morning & evening priority urgent slots',
            'Direct clinic line: 9960987461',
            'Effortless landmark access opposite Baramati Bus Stand',
        ],
        benefits: [
            { title: 'Sunday Coverage', desc: 'No waiting until Monday morning when severe pain or swelling strikes.' },
            { title: 'Kids & Adult Specialists', desc: 'Both pediatric trauma and adult surgical emergencies handled under one roof.' },
            { title: 'Immediate Pain Relief', desc: 'Focused stabilization and clear next steps during your very first visit.' },
            { title: 'Fast WhatsApp Triage', desc: 'Send a quick photo or message to 9960987461 for instant direction before arriving.' },
        ],
        process: [
            { step: '01', title: 'Call or WhatsApp', desc: 'Reach 9960987461 immediately so we reserve the next open triage chair.' },
            { step: '02', title: 'Rapid Diagnosis', desc: 'Chair-side digital X-ray pinpoints infection, fracture, or nerve irritation in seconds.' },
            { step: '03', title: 'Immediate Relief', desc: 'Gentle stabilization calms pain, stops swelling, or protects an injured tooth right away.' },
            { step: '04', title: 'Clear Follow-Up Plan', desc: 'Leave comfortable with written medication notes and your follow-up slot booked.' },
        ],
        faqs: [
            { q: 'Are you really open on Sundays?', a: 'Yes — Monday through Sunday, 10:00 AM–2:30 PM and 4:00 PM–8:00 PM.' },
            { q: 'What should I do if my child knocks out a tooth?', a: 'Stay calm, handle the tooth only by the crown (not the root), keep it moist in cold milk, and call 9960987461 immediately.' },
            { q: 'Where can we park for an urgent drop-in?', a: 'Kale Prestige Mall (K.P. Mall) is directly opposite Baramati Bus Stand with convenient ground-level access and lift to 1st Floor, Shop 107.' },
        ],
        image: '/wable/real/mall_ext.jpg',
        galleryImage: '/wable/real/building_clean.jpg',
    },
    {
        slug: 'preventive-consults',
        num: '06',
        titleLead: 'Preventive',
        titleItalic: 'consults',
        fullTitle: 'Preventive Checkups & Digital Consults',
        tag: 'All ages',
        duration: '30 min',
        doctor: 'Dr. Darshan & Dr. Pallavi Wable',
        doctorKey: 'both',
        heroEyebrow: 'COMPREHENSIVE FAMILY DENTISTRY',
        hoverSummary: 'Thorough oral exams, chair-side digital imaging & honest step-by-step plans with zero rush.',
        overview:
            'The gentlest dentistry is catching small concerns before they become emergencies. Every initial visit at Dr. Wable’s reserves unhurried specialist time to examine teeth, gums, bite, and jaw joints — followed by transparent advice explained simply in Marathi, Hindi, or English.',
        details: [
            'Full oral, gum, bite & TMJ jaw-joint evaluation',
            'Instant chair-side digital X-ray diagnostics',
            'Clear treatment options & transparent pricing upfront',
            'Warm, calm family hospitality without crowded waiting',
        ],
        benefits: [
            { title: 'Zero Sales Pressure', desc: 'Conservative, evidence-based guidance recommending only what genuinely helps.' },
            { title: 'Dual MDS Perspective', desc: 'Pediatric and surgical expertise under one roof for the entire family.' },
            { title: 'Multilingual Clarity', desc: 'Consult smoothly in Marathi, Hindi, or English with visual X-ray walkthroughs.' },
            { title: 'Easy 6-Click Rebooking', desc: 'Choose morning or evening slots online anytime in under a minute.' },
        ],
        process: [
            { step: '01', title: 'Warm Conversation', desc: 'Share concerns, past experiences, or questions in a quiet, private suite.' },
            { step: '02', title: 'Digital Examination', desc: 'Comprehensive screening using low-radiation RVG sensors when indicated.' },
            { step: '03', title: 'Visual Explanation', desc: 'Review images together on screen so every option feels completely clear.' },
            { step: '04', title: 'Personalized Roadmap', desc: 'Receive a calm, phased plan fitted around your schedule and priorities.' },
        ],
        faqs: [
            { q: 'How often should our family schedule preventive checkups?', a: 'Every 6 months keeps enamel strong, gums healthy, and catches early cavities before they ever cause toothache.' },
            { q: 'Can I book a single visit for both my child and myself?', a: 'Yes — simply mention it in the booking notes or on WhatsApp and we will coordinate adjacent slots with Dr. Pallavi and Dr. Darshan.' },
            { q: 'Is online booking really confirmed without calling?', a: 'Pick your slot in 6 clicks and finish with one tap on WhatsApp so our desk locks in your exact time immediately.' },
        ],
        image: '/wable/real/opd1.jpg',
        galleryImage: '/wable/real/building_clean.jpg',
        offsetTop: true,
    },
];

export const WABLE_TECH_ITEMS = [
    {
        num: '01',
        title: 'Digital X-Ray & RVG',
        subtitle: 'Instant low-radiation imaging',
        desc: 'Chair-side digital sensors display crisp tooth and jaw radiographs in seconds — minimizing radiation while explaining every step clearly.',
        image: '/wable/real/opd2.jpg',
    },
    {
        num: '02',
        title: 'Laughing Gas Sedation',
        subtitle: 'Calm kids, zero fear',
        desc: 'Mild, safe Nitrous Oxide inhalation sedation tailored for anxious children so milk-tooth visits feel light, relaxed, and stress-free.',
        image: '/wable/real/kids_zone.jpg',
    },
    {
        num: '03',
        title: 'Dual Specialist OPDs',
        subtitle: 'Private walnut & sage suites',
        desc: 'Two sunlit operatories finished in muted sage cabinetry and warm walnut veneer for quiet acoustics and unhurried specialist care.',
        image: '/wable/real/opd1_desk.jpg',
    },
    {
        num: '04',
        title: 'UV Sterilization Protocol',
        subtitle: 'Hospital-grade hygiene',
        desc: 'Multi-stage autoclaving and UV instrument storage maintain strict infection-control standards for every visiting family.',
        image: '/wable/real/reception.jpg',
    },
    {
        num: '05',
        title: 'Surgical Excellence',
        subtitle: 'TATA & GSR Hyderabad trained',
        desc: 'Maxillofacial trauma, cysts, tumors, and impacted wisdom tooth surgery performed with minimally invasive specialist precision.',
        image: '/wable/real/opd1.jpg',
    },
    {
        num: '06',
        title: 'Landmark Accessibility',
        subtitle: 'Kale Prestige Mall, Baramati',
        desc: 'Shop 107 on the 1st Floor, right opposite Baramati Bus Stand — easy lift access for elders and families from Indapur, Phaltan & Daund.',
        image: '/wable/real/building_clean.jpg',
    },
];

export const WABLE_DOCTORS = {
    darshan: {
        name: 'Dr. Darshan S. Wable',
        role: 'Oral & Maxillofacial Surgeon',
        creds: 'BDS, MDS · Reg. A-42038',
        photo: '/wable/dr_darshan_clinic.jpg',
        tags: ['200+ Trauma Cases', 'TATA Mumbai', 'GSR Hyderabad', 'Implants'],
        bio: 'Trained with observerships at TATA Cancer Hospital, Mumbai and GSR Craniofacial Institute, Hyderabad. Specializes in jaw fractures, impacted wisdom teeth, oral cysts, TMJ pain, and titanium dental implants.',
    },
    pallavi: {
        name: 'Dr. Pallavi D. Wable',
        role: 'Pediatric & Preventive Dentist',
        creds: 'BDS, MDS · Reg. A-42039',
        photo: '/wable/dr_pallavi_hd.jpg', // Clean crisp portrait cropped from uploaded high-res reference!
        tags: ['Laughing Gas', 'Kids Psychology', 'Bravery Cert', 'Zero-Fear Care'],
        bio: 'Dedicated to tear-free, child-first dental care in Baramati. Uses gentle psychology, Nitrous Oxide (Laughing Gas) sedation, and Bravery Certificates so young patients leave smiling.',
    },
} as const;

export const WABLE_FIRST_VISIT = [
    {
        num: '01',
        title: 'Calm Initial Visit',
        desc: 'Unhurried evaluation with Dr. Darshan or Dr. Pallavi Wable — kids explore the play corner first so the room feels safe.',
    },
    {
        num: '02',
        title: 'Clear Plan & Cost',
        desc: 'See digital X-ray findings explained simply in Marathi, Hindi, or English, with honest options before any procedure.',
    },
    {
        num: '03',
        title: 'WhatsApp Care Line',
        desc: 'Instant appointment confirmations, friendly reminders, and direct follow-up care right on WhatsApp (9960987461).',
    },
];

export interface WableReview {
    quote: string;
    name: string;
    category: string;
    date: string;
    translation?: string;
}

// Verbatim live 5-star reviews fetched directly from Dr. Wable's Google Maps listing
// Overall: ★ 4.9 · 92 reviews (86 five-star, 5 four-star, 0 three-star, 0 two-star, 1 one-star)
export const WABLE_REVIEWS: WableReview[] = [
    {
        quote: 'First time visit, the experience was very good, the doctor is also very friendly. My daughter is 4 years old and the dr handled her very well, she did not cry at all, the staff is also very nice and corporative ❤️',
        name: 'Aaliya Momin',
        category: 'Pediatric Visit',
        date: '10 months ago',
    },
    {
        quote: 'Good dental care, cooperative staff, just had a surgical extraction of third molar. Had a painless and good experience.',
        name: 'SAKSHI SHAH',
        category: 'Wisdom Tooth',
        date: '2 years ago',
    },
    {
        quote: 'Dr. Darshan Wable has been exceptional when it came to solving my problems and the treatment he gave me for my problems. One of the best surgeons of baramati, will definitely recommend him.',
        name: 'Saurabh Bankar',
        category: 'Jaw & Surgery',
        date: '2 years ago',
    },
    {
        quote: "Dr. Wable's clinic is excellent! The modern equipment, especially the camera that lets you see your teeth, is very impressive. The treatment was professional, and the staff was friendly. Highly recommend!",
        name: 'Basil Tindemans',
        category: 'Clinic & Tech',
        date: 'a year ago',
    },
    {
        quote: 'I recently visited Dr Wable’s Maxillofacial And Pediatric Dentist’s for my son’s root canal treatment, and I am extremely satisfied with the entire experience. Dr. Pallavi and the staff were very professional, gentle, and patient, especially considering it was my son’s first major dental procedure. The dentist explained the procedure clearly, and my son felt comfortable and at ease throughout. Highly recommend for anyone seeking a skilled and caring dentist.',
        name: 'gouri mane',
        category: 'Kids Root Canal',
        date: '2 years ago',
    },
    {
        quote: "I recently took my child here, and I couldn't be happier with our experience! From the moment we walked in, the atmosphere was welcoming and kid-friendly. The waiting area is filled with fun toys and colourful decor, which really helped to ease my child. The Dr was incredibly friendly and patient, making sure to explain everything in a way that my little one could understand. she took the time to talk to my child about dental health in a fun and engaging way, which made the visit enjoyable rather than scary. Also there were videos playing on the monitor which kept child busy during treatment.",
        name: 'Akshay Fule',
        category: 'Kids Experience',
        date: '2 years ago',
    },
    {
        quote: 'Recommend for dental issues in Baramati and surrounding area as near to Baramati bus stand. Great hygiene and specialist doctor in dental surgical like third molar and fracture of jaw and kids dental treatment .',
        name: 'prasad chandgude',
        category: 'Hygiene & Location',
        date: '2 years ago',
    },
    {
        quote: 'डॉ. वाबळे आणि त्यांच्या टीमने अतिशय व्यावसायिक, काळजीपूर्वक आणि कार्यक्षमतेने उपचार केले. क्लिनिक स्वच्छ आणि स्वागतार्ह आहे. मी त्यांचा क्लिनिक 100% शिफारस करतो.',
        translation: 'Dr. Wable and his team treated me very professionally, carefully and efficiently. The clinic is clean and welcoming. I recommend their clinic 100%.',
        name: 'nitish paygude',
        category: 'Marathi Review',
        date: '2 years ago',
    },
];
