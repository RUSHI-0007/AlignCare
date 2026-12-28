export type ClinicDemoId = 'physio' | 'dental' | 'vet' | 'wable';

export interface DemoService {
    id: string;
    step: string;
    title: string;
    shortLabel: string;
    duration: string;
    feeHint: string;
    content: string;
    image: string;
    imageAlt: string;
    homeOnly?: boolean;
    supportsHome?: boolean;
    bookingServiceType: 'PHYSIOTHERAPY' | 'CANCER_REHAB' | 'HOME_VISIT';
}

export interface DemoTestimonial {
    text: string;
    name: string;
    initials: string;
    role: string;
    accent: string;
}

export interface DemoFaq {
    q: string;
    a: string;
}

export interface ClinicDemoConfig {
    id: ClinicDemoId;
    label: string;
    wordmark: { first: string; second: string; dot: string };
    fullName: string;
    tagline: string;
    badgeText: string;
    heroLine1: string;
    heroLine2: string;
    heroSubtitle: string;
    trustLine: string;
    primaryColor: string;
    accentTeal: string;
    hideDemoSwitcher?: boolean;
    isCustomBrand?: boolean;
    logoSrc?: string;
    stats: { num: string; label: string }[];
    servicesSectionEyebrow: string;
    servicesSectionTitle: string;
    services: DemoService[];
    doctor: {
        eyebrow: string;
        name: string;
        initials: string;
        photo?: string;
        title: string;
        credentials: string;
        bio: string;
        highlights: string[];
    };
    secondaryDoctor?: {
        name: string;
        initials: string;
        photo?: string;
        title: string;
        credentials: string;
        bio: string;
    };
    clinicInfo: {
        address: string;
        city: string;
        hoursMorning: string;
        hoursEvening: string;
        daysOpen: string;
        feeRange: string;
        insuranceNote: string;
        ehrIntegrations: string[];
        phoneDisplay: string;
        phoneHref: string;
        whatsappNumber: string;
        email: string;
    };
    processSteps: { num: string; title: string; desc: string }[];
    testimonialsHeading: { lead: string; accent: string; sub: string };
    testimonials: DemoTestimonial[];
    homeVisit: {
        eyebrow: string;
        titleLine1: string;
        titleAccent: string;
        description: string;
        ctaLabel: string;
        points: string[];
    };
    faqs: DemoFaq[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    chatbot: {
        botName: string;
        greeting: string;
        urgentNote: string;
        integrationPitch: string;
        quickReplies: string[];
    };
}

// Optional env overrides so you can drop your real WhatsApp/contact into the demo
const DEMO_PHONE_DISPLAY = process.env.NEXT_PUBLIC_DEMO_PHONE_DISPLAY || 'Demo Line · Book Online';
const DEMO_PHONE_HREF = process.env.NEXT_PUBLIC_DEMO_PHONE_HREF || '';
const DEMO_WHATSAPP = process.env.NEXT_PUBLIC_DEMO_WHATSAPP || '';
const DEMO_EMAIL = process.env.NEXT_PUBLIC_DEMO_EMAIL || 'demo@clinicpreview.site';

export const CLINIC_DEMOS: Record<ClinicDemoId, ClinicDemoConfig> = {
    physio: {
        id: 'physio',
        label: 'Physio',
        wordmark: { first: 'Align', second: 'care', dot: '.' },
        fullName: 'Aligncare Physiotherapy & Rehab Center',
        tagline: 'Physiotherapy, Post-Surgery & Oncology Rehabilitation',
        badgeText: 'Physiotherapy & Rehab · Live Demo Preview',
        heroLine1: 'Reclaim your',
        heroLine2: 'Movement.',
        heroSubtitle:
            'Evidence-based physiotherapy, post-surgery rehabilitation, and home-visit care — with instant 24/7 online & AI-assisted booking.',
        trustLine: '5.0 · Sample Demo Layout · Mobile-First Booking',
        primaryColor: '#2D5BE3',
        accentTeal: '#0D9488',
        stats: [
            { num: '24/7', label: 'AI & Online Booking' },
            { num: '< 60s', label: 'Patient Booking Flow' },
            { num: '5★', label: 'Review-Ready Layout' },
            { num: '1-Tap', label: 'WhatsApp & Home Visit' },
        ],
        servicesSectionEyebrow: 'Our Specializations',
        servicesSectionTitle: 'Specialized Treatments',
        services: [
            {
                id: 'cancer-rehab',
                step: 'Cancer Rehab',
                title: 'Cancer Rehabilitation',
                shortLabel: 'Cancer Rehab',
                duration: '60 min',
                feeHint: 'First assessment',
                content:
                    'Personalized recovery during and after oncology treatment — restoring strength, easing fatigue, and rebuilding daily confidence in coordination with your oncologist.',
                image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Guided rehabilitation movement and strength recovery session',
                supportsHome: true,
                bookingServiceType: 'CANCER_REHAB',
            },
            {
                id: 'lymphedema',
                step: 'Lymphedema',
                title: 'Lymphedema Treatment',
                shortLabel: 'Lymphedema Care',
                duration: '60 min',
                feeHint: 'MLD + compression',
                content:
                    'Certified therapy for upper- and lower-limb fluid retention, including post-mastectomy recovery. Manual lymphatic drainage, compression guidance, and self-care plans.',
                image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Manual lymphatic therapy and gentle clinical care session',
                supportsHome: true,
                bookingServiceType: 'CANCER_REHAB',
            },
            {
                id: 'ortho-sports',
                step: 'Sports & Ortho',
                title: 'Orthopedic & Sports Rehab',
                shortLabel: 'Sports & Ortho',
                duration: '45 min',
                feeHint: 'Manual therapy',
                content:
                    'Targeted hands-on therapy and progressive strengthening for knee/ACL injuries, frozen shoulder, sciatica, post-fracture stiffness, and joint replacement recovery.',
                image: 'https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Targeted athletic and orthopedic rehabilitation session',
                supportsHome: true,
                bookingServiceType: 'PHYSIOTHERAPY',
            },
            {
                id: 'ergonomic-pain',
                step: 'Desk Job Pain',
                title: 'Spine & Ergonomic Pain Relief',
                shortLabel: 'Back & Neck Pain',
                duration: '45 min',
                feeHint: 'Posture + Pilates',
                content:
                    'Lasting relief from neck pain, lower-back stiffness, and desk posture strain — blending clinical physiotherapy with Pilates, mobility drills, and workstation setup advice.',
                image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Therapeutic stretching and posture recovery exercise',
                supportsHome: true,
                bookingServiceType: 'PHYSIOTHERAPY',
            },
            {
                id: 'home-visit',
                step: 'Home Visits',
                title: 'Home-Visit Physiotherapy',
                shortLabel: 'Home Visit',
                duration: '60 min',
                feeHint: 'At your doorstep',
                content:
                    'Hospital-grade rehabilitation for elderly parents, post-surgery patients, and mobility-limited individuals — delivered calmly at home with full equipment.',
                image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Compassionate home healthcare and mobility assistance',
                homeOnly: true,
                supportsHome: true,
                bookingServiceType: 'HOME_VISIT',
            },
        ],
        doctor: {
            eyebrow: 'Meet Your Specialist',
            name: 'Dr. Lead Physiotherapist',
            initials: 'LP',
            title: 'Senior Rehabilitation Specialist · Demo Profile',
            credentials: 'MPT (Rehabilitation) · Certified Lymphedema & Prenatal Therapist',
            bio: 'Every clinic website we deliver replaces this demo card with your real doctor bio, headshot, council registration number, and clinic interior photos to build instant patient trust.',
            highlights: [
                'Council registration & verified degree badge slot',
                'Direct link to your Google Maps reviews & directions',
                'Compatible with Jane App, Practo, Cliniko & HealthPlix',
            ],
        },
        clinicInfo: {
            address: 'Demo Address — Replaced with your street & landmark',
            city: 'Your City / Locality',
            hoursMorning: '9:00 AM – 1:00 PM',
            hoursEvening: '4:00 PM – 7:00 PM',
            daysOpen: 'Mon – Sat (Emergency home visits on request)',
            feeRange: 'Customized consultation & package pricing shown here',
            insuranceNote: 'Reimbursement invoices & treatment notes available for insurance claims.',
            ehrIntegrations: ['Jane App', 'Cliniko', 'Practo', 'HealthPlix', 'Google Calendar'],
            phoneDisplay: DEMO_PHONE_DISPLAY,
            phoneHref: DEMO_PHONE_HREF,
            whatsappNumber: DEMO_WHATSAPP,
            email: DEMO_EMAIL,
        },
        processSteps: [
            { num: '01', title: 'Book in Under 60 Seconds', desc: 'Pick your treatment, date, and time via the website or AI receptionist — in-clinic or home visit.' },
            { num: '02', title: 'Thorough Assessment', desc: 'One-on-one movement evaluation, root-cause diagnosis, and a clear recovery timeline.' },
            { num: '03', title: 'Heal & Track Progress', desc: 'Guided sessions with automated appointment reminders and home-exercise follow-ups.' },
        ],
        testimonialsHeading: {
            lead: 'Stories of',
            accent: 'Recovery',
            sub: 'Illustrative demo reviews — swapped with your clinic’s real Google reviews on launch.',
        },
        testimonials: [
            { text: 'After knee replacement surgery I could barely stand. The step-by-step rehab plan had me walking comfortably within six weeks.', name: 'Sample Patient A', initials: 'PA', role: 'Post-Surgery Recovery (Demo)', accent: '#0D9488' },
            { text: 'My oncologist recommended specialized rehab after treatment. Every session felt calm, thoughtful, and tailored to my energy levels.', name: 'Sample Patient B', initials: 'PB', role: 'Oncology Rehab (Demo)', accent: '#2D5BE3' },
            { text: 'Two years of chronic running pain resolved in eight weeks. Clear explanations and zero rushed 10-minute appointments.', name: 'Sample Patient C', initials: 'PC', role: 'Sports Rehab (Demo)', accent: '#F59E0B' },
            { text: 'Booking a home visit for my 74-year-old father took less than a minute online. Punctual, clean, and genuinely caring.', name: 'Sample Patient D', initials: 'PD', role: 'Home Visit Family (Demo)', accent: '#0D9488' },
            { text: 'Years of desk work caused daily neck and back pain. Combining manual therapy with posture drills completely changed my sleep.', name: 'Sample Patient E', initials: 'PE', role: 'Ergonomic Care (Demo)', accent: '#2D5BE3' },
            { text: 'Automatic WhatsApp reminders before every session made staying consistent so easy for our entire family.', name: 'Sample Patient F', initials: 'PF', role: 'Caregiver (Demo)', accent: '#F59E0B' },
        ],
        homeVisit: {
            eyebrow: 'Signature Service',
            titleLine1: "Can't Come to Us?",
            titleAccent: 'We Come to You.',
            description:
                'Many families cannot transport elderly parents or post-surgery loved ones. Our home-visit physiotherapy brings clinic-grade expertise directly to your living room.',
            ctaLabel: 'Request a Home Visit',
            points: [
                'Same certified physiotherapist assigned to every visit',
                'Post-surgery & cancer rehab safely delivered at home',
                'Elderly and mobility-limited patients welcome',
                'Clean, portable therapy tools brought to every session',
                'Flexible morning and evening slots with SMS/WhatsApp reminders',
            ],
        },
        faqs: [
            { q: 'Do I need a doctor referral before booking?', a: 'No referral is required for most physiotherapy assessments. If you are recovering from cancer treatment or recent surgery, feel free to bring your discharge summary.' },
            { q: 'How long is the first assessment?', a: 'First visits typically run 45 to 60 minutes including posture/movement evaluation, initial relief treatment, and a clear recovery plan.' },
            { q: 'Can you integrate this website with our existing booking tool?', a: 'Yes! We can embed or link directly to Jane App, Cliniko, Practo, HealthPlix, or Open Dental — so your staff keeps the exact software they already trust.' },
            { q: 'What happens if a patient cancels or wants to reschedule?', a: 'Patients receive an automated WhatsApp/SMS confirmation and reminder with simple rescheduling — cutting down expensive no-shows automatically.' },
            { q: 'Do you cover home visits across nearby neighborhoods?', a: 'Yes — home-visit slots are configured by service radius and travel buffer so schedules never overlap.' },
        ],
        ctaTitle: 'Begin Your Recovery',
        ctaSubtitle: 'Try the live booking flow or test the 24/7 AI receptionist in the corner.',
        ctaButton: 'Book Appointment',
        chatbot: {
            botName: 'Aligncare AI Receptionist',
            greeting: "Hi! I'm the 24/7 clinic assistant (demo). Ask about treatments, hours, home visits, EHR sync — or book a slot right here in chat.",
            urgentNote: 'For sudden severe symptoms, chest pain, or medical emergencies, please contact local emergency services immediately.',
            integrationPitch: 'We connect this chat directly to Jane App, Cliniko, Practo, HealthPlix, Google Calendar, WhatsApp & GoHighLevel CRM.',
            quickReplies: ['Book an appointment', 'Services & duration', 'Home visits', 'Hours & insurance', 'EHR / CRM integration'],
        },
    },

    dental: {
        id: 'dental',
        label: 'Dental',
        wordmark: { first: 'Bright', second: 'Smile', dot: '.' },
        fullName: 'BrightSmile Dental Studio',
        tagline: 'Modern General, Cosmetic & Implant Dentistry',
        badgeText: 'Dental Clinic · Live Demo Preview',
        heroLine1: 'Confident, healthy',
        heroLine2: 'Smiles.',
        heroSubtitle:
            'Gentle preventive, cosmetic, and implant dentistry — paired with a 24/7 AI booking chatbot that fills your chair while your front desk focuses on patients.',
        trustLine: '5.0 · Demo Preview · Built for High-Trust Clinics',
        primaryColor: '#2D5BE3',
        accentTeal: '#0D9488',
        stats: [
            { num: '24/7', label: 'After-Hours AI Booking' },
            { num: '0', label: 'Missed Inquiry Leads' },
            { num: '5★', label: 'Review Showcase Ready' },
            { num: 'Open', label: 'Dental / GHL Ready' },
        ],
        servicesSectionEyebrow: 'Dental Specialties',
        servicesSectionTitle: 'Treatments & Care',
        services: [
            {
                id: 'general-checkup',
                step: 'Checkup & Clean',
                title: 'Preventive Exams & Cleaning',
                shortLabel: 'Checkup & Clean',
                duration: '45 min',
                feeHint: 'New patient exam',
                content:
                    'Comprehensive oral exams, low-radiation digital X-rays, ultrasonic scaling, and personalized hygiene plans designed for stress-free family care.',
                image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Modern bright dental treatment room and chair',
                bookingServiceType: 'PHYSIOTHERAPY',
            },
            {
                id: 'implants',
                step: 'Implants',
                title: 'Dental Implants & Crowns',
                shortLabel: 'Dental Implants',
                duration: '60 min',
                feeHint: 'CBCT consult',
                content:
                    'Natural-looking single-tooth and full-arch implants, ceramic crowns, and restorative treatments planned digitally for comfort and durability.',
                image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Dentist consulting patient in modern clinic',
                bookingServiceType: 'CANCER_REHAB',
            },
            {
                id: 'aligners',
                step: 'Aligners',
                title: 'Clear Aligners & Orthodontics',
                shortLabel: 'Clear Aligners',
                duration: '45 min',
                feeHint: '3D smile scan',
                content:
                    'Discreet clear aligners and braces for teens and adults, with digital treatment previews and flexible monthly payment options.',
                image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Bright healthy dental smile and orthodontic care',
                bookingServiceType: 'PHYSIOTHERAPY',
            },
            {
                id: 'cosmetic',
                step: 'Whitening',
                title: 'Teeth Whitening & Veneers',
                shortLabel: 'Cosmetic Care',
                duration: '60 min',
                feeHint: 'Same-day options',
                content:
                    'Safe in-clinic whitening, composite bonding, and custom porcelain veneers — built around before/after case galleries that convert local searchers.',
                image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Modern dental clinic interior for cosmetic dentistry',
                bookingServiceType: 'PHYSIOTHERAPY',
            },
            {
                id: 'emergency-dental',
                step: 'Emergency',
                title: 'Same-Day Emergency & Consultation',
                shortLabel: 'Emergency / Call',
                duration: '30 min',
                feeHint: 'Priority triage',
                content:
                    'Urgent toothache, chipped tooth, swelling, or lost crown triage routed immediately into priority slots with instant front-desk alerts.',
                image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Dental care team ready for urgent patient appointment',
                homeOnly: true,
                supportsHome: true,
                bookingServiceType: 'HOME_VISIT',
            },
        ],
        doctor: {
            eyebrow: 'Clinical Leadership',
            name: 'Dr. Lead Dentist (Demo)',
            initials: 'DD',
            title: 'Principal Dentist · Cosmetic & Implant Focus',
            credentials: 'DDS / BDS · MDS (Implantology & Orthodontics) — Demo Profile',
            bio: 'In your live launch, this section highlights your lead doctors, real credentials, sterilization standards, and direct HealthPlix / Open Dental / Practo booking button — no switching software required.',
            highlights: [
                'Direct handoff to Open Dental, HealthPlix, or Practo OTP booking',
                'Dedicated SEO pages for Implants, Invisalign & Emergency Care',
                'After-hours AI receptionist + Meta/GoHighLevel lead sync ready',
            ],
        },
        clinicInfo: {
            address: 'Demo Address — Replaced with your clinic suite & parking note',
            city: 'Your City / Neighborhood',
            hoursMorning: '9:00 AM – 1:00 PM',
            hoursEvening: '4:00 PM – 7:00 PM',
            daysOpen: 'Mon – Sat (Same-day emergencies triaged 24/7 by AI)',
            feeRange: 'Transparent exam fees & payment-plan highlights displayed here',
            insuranceNote: 'Direct insurance billing / claim support info shown cleanly for patients.',
            ehrIntegrations: ['Open Dental', 'HealthPlix', 'Practo', 'GoHighLevel', 'Meta Leads'],
            phoneDisplay: DEMO_PHONE_DISPLAY,
            phoneHref: DEMO_PHONE_HREF,
            whatsappNumber: DEMO_WHATSAPP,
            email: DEMO_EMAIL,
        },
        processSteps: [
            { num: '01', title: 'Chat or Pick a Slot 24/7', desc: 'Patients ask questions in the AI chat or pick a chair time — even at midnight after a toothache.' },
            { num: '02', title: 'Auto-Confirm & Intake', desc: 'Instant SMS/WhatsApp confirmation, digital intake link, and direct sync to your front-desk calendar.' },
            { num: '03', title: 'Recall & Review Loop', desc: 'Automated 24-hour reminders reduce no-shows, followed by polite Google review requests after visits.' },
        ],
        testimonialsHeading: {
            lead: 'Trusted by',
            accent: 'Patients',
            sub: 'Illustrative demo reviews — replaced with your clinic’s verified Google reviews on launch.',
        },
        testimonials: [
            { text: 'I booked an urgent weekend toothache slot at 10 PM through the website chat and got an instant text confirmation.', name: 'Sample Patient A', initials: 'PA', role: 'Emergency Visit (Demo)', accent: '#0D9488' },
            { text: 'The clinic explained my implant options clearly with transparent pricing before we started a single step.', name: 'Sample Patient B', initials: 'PB', role: 'Implant Patient (Demo)', accent: '#2D5BE3' },
            { text: 'Best cleaning experience I have had — modern, spotless, zero waiting room delays, and easy online rescheduling.', name: 'Sample Patient C', initials: 'PC', role: 'Family Dentistry (Demo)', accent: '#F59E0B' },
            { text: 'My clear aligner consultation felt calm and informative. Seeing the timeline online gave me the confidence to book.', name: 'Sample Patient D', initials: 'PD', role: 'Aligners (Demo)', accent: '#0D9488' },
            { text: 'Direct WhatsApp/SMS reminders saved me from forgetting my six-month checkup. Super smooth process.', name: 'Sample Patient E', initials: 'PE', role: 'Preventive Care (Demo)', accent: '#2D5BE3' },
            { text: 'Gentle with kids and transparent with insurance paperwork — our whole family moved here.', name: 'Sample Patient F', initials: 'PF', role: 'Parent (Demo)', accent: '#F59E0B' },
        ],
        homeVisit: {
            eyebrow: 'Automation Highlight',
            titleLine1: 'Missed After-Hours Call?',
            titleAccent: 'AI Books It Anyway.',
            description:
                'Over 40% of dental inquiries arrive evenings and weekends. Pair this site with our AI receptionist chatbot, Meta lead sync, and GoHighLevel CRM so every inquiry turns into a booked chair.',
            ctaLabel: 'Book Priority Consult',
            points: [
                'Website chatbot answers fees, hours & insurance 24/7',
                'Direct appointment sync into Open Dental / HealthPlix / Calendar',
                'Meta Ads & WhatsApp leads pushed straight to GoHighLevel CRM',
                'Instant SMS/WhatsApp confirmations & 24-hour reminder flow',
                'Automated Google review requests after completed visits',
            ],
        },
        faqs: [
            { q: 'Can this connect to Open Dental or HealthPlix?', a: 'Yes — we keep your existing practice software (Open Dental, HealthPlix, Practo, Curve, or GoHighLevel) and funnel website/chatbot bookings straight into it.' },
            { q: 'Do you accept dental insurance or payment plans?', a: 'This demo slot displays your accepted insurance providers, direct billing status, or EMI/financing plans clearly so callers convert faster.' },
            { q: 'How are urgent toothaches handled?', a: 'The AI receptionist flags urgent pain/swelling keywords and routes the patient straight into same-day emergency triage slots or direct call.' },
            { q: 'Will patients receive automated reminders?', a: 'Yes — confirmation + 24-hour reminder messages via WhatsApp/SMS dramatically cut front-desk call load and missed appointments.' },
            { q: 'Can we showcase before/after smile transformations?', a: 'Absolutely — we add compliant before/after galleries for implants, whitening, and clear aligners with local SEO pages for each city/neighborhood.' },
        ],
        ctaTitle: 'Turn Searches Into Booked Chairs',
        ctaSubtitle: 'Test the live booking flow or chat with the 24/7 AI dental receptionist.',
        ctaButton: 'Book Dental Visit',
        chatbot: {
            botName: 'BrightSmile AI Receptionist',
            greeting: "Hi! I'm the 24/7 dental AI receptionist (demo). Ask about cleanings, implants, insurance, Open Dental / GHL sync — or book a slot right here.",
            urgentNote: 'For facial swelling affecting breathing or severe trauma, seek emergency medical care immediately.',
            integrationPitch: 'Ready to connect directly to Open Dental, HealthPlix, Practo, Meta Lead Ads, WhatsApp & GoHighLevel CRM.',
            quickReplies: ['Book an appointment', 'Services & duration', 'Emergency / urgent pain', 'Hours & insurance', 'Open Dental / GHL sync'],
        },
    },

    vet: {
        id: 'vet',
        label: 'Vet',
        wordmark: { first: 'Paw', second: 'Care', dot: '.' },
        fullName: 'PawCare Veterinary Clinic',
        tagline: 'Compassionate Pet Care, Vaccines, Surgery & Diagnostics',
        badgeText: 'Veterinary Clinic · Live Demo Preview',
        heroLine1: 'Loving care for',
        heroLine2: 'Every Pet.',
        heroSubtitle:
            'Preventive wellness, vaccinations, dental care, and urgent visits for dogs and cats — with effortless 24/7 online booking & automated vaccine reminders.',
        trustLine: '5.0 · Demo Preview · Built for Busy Vet Clinics',
        primaryColor: '#2D5BE3',
        accentTeal: '#0D9488',
        stats: [
            { num: '24/7', label: 'Pet Parent Booking' },
            { num: 'Auto', label: 'Vaccine Reminders' },
            { num: '5★', label: 'Google Review Ready' },
            { num: '1-Tap', label: 'Urgent Care Triage' },
        ],
        servicesSectionEyebrow: 'Veterinary Care',
        servicesSectionTitle: 'Services for Your Pets',
        services: [
            {
                id: 'wellness-vaccines',
                step: 'Checkups',
                title: 'Wellness Exams & Vaccinations',
                shortLabel: 'Wellness & Vaccines',
                duration: '30 min',
                feeHint: 'Nose-to-tail exam',
                content:
                    'Annual checkups, puppy/kitten vaccine schedules, deworming, flea & tick protection, and nutrition plans with automated booster reminders.',
                image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Happy healthy dog ready for veterinary wellness checkup',
                supportsHome: true,
                bookingServiceType: 'PHYSIOTHERAPY',
            },
            {
                id: 'surgery-diagnostics',
                step: 'Diagnostics',
                title: 'Diagnostics, Lab & Surgery',
                shortLabel: 'Lab & Surgery',
                duration: '60 min',
                feeHint: 'Pre-op consult',
                content:
                    'In-house blood work, ultrasound/X-ray referrals, spay/neuter procedures, and soft-tissue surgery with attentive post-op recovery check-ins.',
                image: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Veterinarian gently examining pet in clinic',
                bookingServiceType: 'CANCER_REHAB',
            },
            {
                id: 'pet-dental',
                step: 'Pet Dental',
                title: 'Veterinary Dental Care',
                shortLabel: 'Pet Dental',
                duration: '45 min',
                feeHint: 'Oral health check',
                content:
                    'Safe ultrasonic scaling, polishing, gum assessments, and preventive home dental guidance for fresher breath and healthier senior pets.',
                image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Two joyful dogs running outdoors in good health',
                bookingServiceType: 'PHYSIOTHERAPY',
            },
            {
                id: 'grooming-senior',
                step: 'Senior & Skin',
                title: 'Allergy, Skin & Senior Pet Care',
                shortLabel: 'Skin & Senior',
                duration: '45 min',
                feeHint: 'Tailored care plan',
                content:
                    'Targeted relief for chronic itching, ear infections, arthritis, and senior mobility support — keeping older dogs and cats comfortable longer.',
                image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Calm healthy cat receiving attentive care',
                supportsHome: true,
                bookingServiceType: 'PHYSIOTHERAPY',
            },
            {
                id: 'home-vet',
                step: 'Home Vet',
                title: 'At-Home Vet Visit',
                shortLabel: 'Home Vet Visit',
                duration: '60 min',
                feeHint: 'Low-stress visit',
                content:
                    'Calm, low-stress home visits for anxious cats, senior dogs, multi-pet households, routine boosters, and follow-up exams.',
                image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Calm golden retriever relaxing comfortably',
                homeOnly: true,
                supportsHome: true,
                bookingServiceType: 'HOME_VISIT',
            },
        ],
        doctor: {
            eyebrow: 'Meet Your Vet Team',
            name: 'Dr. Lead Veterinarian (Demo)',
            initials: 'LV',
            title: 'Chief Veterinary Surgeon · Small Animal Medicine',
            credentials: 'BVSc / DVM · Small Animal Diagnostics & Surgery — Demo Profile',
            bio: 'Replace this demo card with your doctors’ real photos, qualifications, clinic interior, and species treated so anxious pet parents trust your team before even calling.',
            highlights: [
                'Clear emergency vs. routine visit routing',
                'Automated WhatsApp/SMS vaccine & checkup reminders',
                'Works with your existing vet software & Google Calendar',
            ],
        },
        clinicInfo: {
            address: 'Demo Address — Replaced with your clinic location & parking info',
            city: 'Your City / Area',
            hoursMorning: '9:00 AM – 1:00 PM',
            hoursEvening: '4:00 PM – 7:00 PM',
            daysOpen: 'Mon – Sun (Urgent triage instructions shown clearly)',
            feeRange: 'Clear consult, vaccine & package estimates shown here',
            insuranceNote: 'Itemized invoices generated for pet-insurance reimbursement claims.',
            ehrIntegrations: ['Cornerstone', 'ezyVet', 'Practo', 'Google Calendar', 'WhatsApp'],
            phoneDisplay: DEMO_PHONE_DISPLAY,
            phoneHref: DEMO_PHONE_HREF,
            whatsappNumber: DEMO_WHATSAPP,
            email: DEMO_EMAIL,
        },
        processSteps: [
            { num: '01', title: 'Book by Pet & Need', desc: 'Choose dog/cat wellness, vaccines, surgery consult, or low-stress home visit in under a minute.' },
            { num: '02', title: 'Gentle Examination', desc: 'Unhurried vet assessment with clear cost estimates explained before any procedure.' },
            { num: '03', title: 'Automated Care Reminders', desc: 'Booster shots, follow-up checks, and medication refills reminded automatically on WhatsApp/SMS.' },
        ],
        testimonialsHeading: {
            lead: 'Loved by',
            accent: 'Pet Parents',
            sub: 'Illustrative demo reviews — swapped with your clinic’s real Google reviews on launch.',
        },
        testimonials: [
            { text: 'Our cat gets terrified in waiting rooms. Booking a quiet home booster visit online took 45 seconds and kept her completely calm.', name: 'Sample Owner A', initials: 'OA', role: 'Cat Parent (Demo)', accent: '#0D9488' },
            { text: 'Clear vaccine schedule reminders on WhatsApp mean we never miss a booster or deworming date anymore.', name: 'Sample Owner B', initials: 'OB', role: 'Puppy Owner (Demo)', accent: '#2D5BE3' },
            { text: 'Transparent fees upfront and genuinely kind doctors who followed up two days after our dog’s surgery.', name: 'Sample Owner C', initials: 'OC', role: 'Surgery Follow-Up (Demo)', accent: '#F59E0B' },
            { text: 'When our dog started limping late Sunday evening, the website chat immediately showed morning triage slots.', name: 'Sample Owner D', initials: 'OD', role: 'Urgent Visit (Demo)', accent: '#0D9488' },
            { text: 'Found them on Google Maps instead of hunting through random Facebook posts. Booking was effortless.', name: 'Sample Owner E', initials: 'OE', role: 'New Client (Demo)', accent: '#2D5BE3' },
            { text: 'So refreshing to get detailed post-visit notes and easy rescheduling without playing phone tag.', name: 'Sample Owner F', initials: 'OF', role: 'Senior Dog Care (Demo)', accent: '#F59E0B' },
        ],
        homeVisit: {
            eyebrow: 'Stress-Free Option',
            titleLine1: 'Anxious Pet at Home?',
            titleAccent: 'We Visit You.',
            description:
                'Skip noisy waiting rooms and stressful car rides. Our at-home vet visits bring gentle checkups, vaccines, and senior pet care right into your pet’s safe space.',
            ctaLabel: 'Book a Home Vet Visit',
            points: [
                'Low-stress exams for shy cats and senior dogs',
                'Convenient multi-pet vaccine visits in one appointment',
                'Automated annual booster & parasite-control reminders',
                'Clear itemized bills ready for pet-insurance claims',
                'Direct WhatsApp follow-up check-ins after procedures',
            ],
        },
        faqs: [
            { q: 'Do you treat both dogs and cats?', a: 'Yes — configure your exact species list (dogs, cats, exotics, birds) right inside the site and AI receptionist.' },
            { q: 'What should I do for an after-hours pet emergency?', a: 'The AI receptionist detects urgent symptoms and immediately directs pet parents to your nearest 24-hour emergency hospital or on-call number.' },
            { q: 'Can you automate vaccine booster reminders?', a: 'Yes — after every vaccination visit, automated WhatsApp/SMS reminders go out before the next due date to drive repeat visits.' },
            { q: 'Do you offer home visits for vaccines or senior pets?', a: 'Yes — home visits are built right into the booking flow with dedicated travel-buffer scheduling.' },
            { q: 'Can this replace relying only on Facebook/Instagram?', a: 'Yes — pet parents searching Google Maps see a fast, trustworthy website with instant booking, reviews, and clear pricing.' },
        ],
        ctaTitle: 'Care Your Pets Deserve',
        ctaSubtitle: 'Try the live pet-appointment flow or chat with the 24/7 AI vet receptionist.',
        ctaButton: 'Book Vet Visit',
        chatbot: {
            botName: 'PawCare AI Receptionist',
            greeting: "Hi! I'm the 24/7 vet clinic assistant (demo). Ask about vaccines, checkups, home visits, reminders — or book a slot right here.",
            urgentNote: 'For poisoning, trouble breathing, seizures, or severe bleeding, please head to the nearest 24-hour emergency vet hospital immediately.',
            integrationPitch: 'Connects with Google Calendar, WhatsApp/SMS reminders, pet-record tools (ezyVet/Cornerstone links), and review automation.',
            quickReplies: ['Book an appointment', 'Services & duration', 'Home vet visits', 'Hours & vaccines', 'Automation & reminders'],
        },
    },

    wable: {
        id: 'wable',
        label: 'Dental',
        wordmark: { first: "Dr. Wable's", second: ' Dental', dot: '.' },
        fullName: "Dr. Wable's Maxillofacial & Pediatric Dental Clinic",
        tagline: "Baramati's First MDS Speciality Clinic for Jaw Surgery & Kids Dentistry",
        badgeText: 'Baramati · First MDS Speciality Clinic · ★ 4.9 (92 Reviews)',
        heroLine1: 'Fear-Free Kids &',
        heroLine2: 'Jaw Care.',
        heroSubtitle:
            'Exclusive MDS Maxillofacial Surgery & Pediatric Dentistry at Kale Prestige Mall, Baramati — with instant 24/7 online booking & WhatsApp confirmation.',
        trustLine: '★ 4.9 Google (92 Reviews) · Opp. Baramati Bus Stand · Since 2024',
        primaryColor: '#0B2E5C',
        accentTeal: '#0088CE',
        hideDemoSwitcher: true,
        isCustomBrand: true,
        logoSrc: '/wable/clinic_logo_clean.png',
        stats: [
            { num: '4.9★', label: '92 Google Reviews' },
            { num: '200+', label: 'Jaw & Trauma Surgeries' },
            { num: '2', label: 'MDS Specialists' },
            { num: '< 6', label: 'Clicks to Book Online' },
        ],
        servicesSectionEyebrow: 'Exclusive MDS Specialities',
        servicesSectionTitle: 'Specialized Dental Care',
        services: [
            {
                id: 'kids-painless',
                step: 'Kids Dentistry',
                title: 'Pediatric Care & Laughing Gas',
                shortLabel: 'Kids Dentistry',
                duration: '30–45 min',
                feeHint: 'Bravery Certificate',
                content:
                    'Child-psychology-based, gentle milk-tooth care with Nitrous Oxide sedation (Laughing Gas), space maintainers, and our signature Bravery Certificate — zero tears, stress-free for parents.',
                image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Bright, child-friendly modern dental operatory room',
                bookingServiceType: 'PHYSIOTHERAPY',
            },
            {
                id: 'wisdom-tooth',
                step: 'Wisdom Tooth',
                title: 'Painless Impacted Wisdom Tooth Removal',
                shortLabel: 'Wisdom Tooth',
                duration: '45 min',
                feeHint: 'MDS Surgeon',
                content:
                    'Minimally invasive surgical removal of impacted third molars with digital X-ray diagnostics and gentle local anesthesia — fast recovery by Dr. Darshan Wable.',
                image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Oral surgeon consulting with dental patient',
                bookingServiceType: 'CANCER_REHAB',
            },
            {
                id: 'jaw-trauma',
                step: 'Jaw & Trauma',
                title: 'Maxillofacial Trauma & Jaw Fracture Surgery',
                shortLabel: 'Jaw / Trauma',
                duration: '60 min',
                feeHint: '200+ Surgeries',
                content:
                    'Specialized care for face and jaw fractures, oral cysts, tumors, and TMJ jaw-joint pain backed by observerships at TATA Cancer Hospital Mumbai & GSR Hyderabad.',
                image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Specialist oral and maxillofacial clinical care',
                bookingServiceType: 'CANCER_REHAB',
            },
            {
                id: 'implants',
                step: 'Implants',
                title: 'Dental Implants & Bone Grafts',
                shortLabel: 'Dental Implants',
                duration: '60 min',
                feeHint: 'Digital Planning',
                content:
                    'Precision single-tooth and full-arch titanium dental implants, bone grafts, and natural ceramic crowns planned digitally for lifelong strength and comfort.',
                image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Modern dental clinic suite for implant restoration',
                bookingServiceType: 'PHYSIOTHERAPY',
            },
            {
                id: 'emergency-tmj',
                step: 'Emergency / TMJ',
                title: 'Same-Day Toothache & Jaw Pain Triage',
                shortLabel: 'Urgent / TMJ',
                duration: '30 min',
                feeHint: 'Priority Slot',
                content:
                    'Severe toothache, swelling, pediatric injury, or acute jaw pain routed straight into priority same-day appointments at Kale Prestige Mall.',
                image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85',
                imageAlt: 'Priority dental care team ready for urgent visit',
                homeOnly: true,
                supportsHome: true,
                bookingServiceType: 'HOME_VISIT',
            },
        ],
        doctor: {
            eyebrow: 'Meet Your MDS Specialists',
            name: 'Dr. Darshan S. Wable',
            initials: 'DW',
            photo: '/wable/dr_darshan_clinic.jpg',
            title: 'Oral & Maxillofacial Surgeon • Reg. A-42038',
            credentials: 'BDS, MDS · Observership: TATA Cancer Hospital Mumbai & GSR Hyderabad',
            bio: 'Over 200+ maxillofacial trauma, face and jaw fracture surgeries, cysts/tumors, TMJ pain management, painless impacted wisdom tooth removals, and precision dental implants.',
            highlights: [
                'First exclusive MDS Maxillofacial & Pediatric clinic in Baramati (Since 2024)',
                'Digital X-ray, RVG diagnostics & UV sterilization in 2 modern OPDs',
                'Dedicated Kids Play Zone with Nitrous Oxide sedation (Laughing Gas)',
            ],
        },
        secondaryDoctor: {
            name: 'Dr. Pallavi D. Wable',
            initials: 'PW',
            photo: '/wable/dr_pallavi_portrait.jpg',
            title: 'Pediatric & Preventive Dentist • Reg. A-42039',
            credentials: 'BDS, MDS (Pediatrics & Preventive Dentistry)',
            bio: 'Child-psychology-based, painless dental care for toddlers and children — Laughing Gas sedation, milk teeth care, habit counseling & our kids-favorite Bravery Certificate.',
        },
        clinicInfo: {
            address: 'Shop 107, 1st Floor, Kale Prestige Mall, Opp. Baramati Bus Stand, Samarth Nagar',
            city: 'Baramati – 413102, Maharashtra',
            hoursMorning: '10:00 AM – 2:30 PM',
            hoursEvening: '4:00 PM – 8:00 PM',
            daysOpen: 'Open All Days (Mon – Sun)',
            feeRange: 'Transparent specialist consultation & treatment plans at the clinic',
            insuranceNote: 'Clear treatment breakdowns & receipts provided for every family visit.',
            ehrIntegrations: ['WhatsApp Confirm', 'Google Maps 4.9★', '24-Hr Reminders', 'Instagram Leads', 'Google Calendar'],
            phoneDisplay: '9960987461',
            phoneHref: '+919960987461',
            whatsappNumber: '919960987461',
            email: 'darshanwable19196@gmail.com',
        },
        processSteps: [
            { num: '01', title: 'Book in Under 6 Clicks', desc: 'Choose Kids Care, Wisdom Tooth, Trauma, or Implants — pick your slot 24×7 with zero phone waiting.' },
            { num: '02', title: 'Gentle MDS Evaluation', desc: 'Digital X-ray/RVG assessment and clear explanation by Dr. Darshan or Dr. Pallavi Wable.' },
            { num: '03', title: 'WhatsApp Confirm & Care', desc: 'Instant appointment confirmation, friendly reminders, and smooth follow-up right on WhatsApp.' },
        ],
        testimonialsHeading: {
            lead: 'Rated 4.9★ by',
            accent: 'Baramati Families',
            sub: '92 Google Reviews — sample highlights reflecting verified clinic specialties.',
        },
        testimonials: [
            { text: 'Dr. Pallavi made our 5-year-old laugh through her dental visit! The play zone and Bravery Certificate changed everything.', name: 'Baramati Parent', initials: 'BP', role: 'Kids Dentistry', accent: '#0088CE' },
            { text: 'My impacted wisdom tooth surgery with Dr. Darshan was completely painless and explained step by step. Recovery was super fast.', name: 'Local Patient', initials: 'LP', role: 'Wisdom Tooth Removal', accent: '#0B2E5C' },
            { text: 'Spotless modern clinic right opposite Baramati Bus Stand — easy to find with digital X-ray right inside the OPD.', name: 'Family Visitor', initials: 'FV', role: 'Kale Prestige Mall', accent: '#F59E0B' },
            { text: 'Grateful to have TATA-hospital-trained maxillofacial expertise right here in Baramati without travelling to Pune.', name: 'Patient Family', initials: 'PF', role: 'Jaw & Trauma Care', accent: '#0088CE' },
            { text: 'Laughing gas made my son calm within minutes. Easily the best pediatric dental clinic in Baramati.', name: 'Happy Mother', initials: 'HM', role: 'Pediatric Care', accent: '#0B2E5C' },
            { text: 'Booking online in under a minute saved us calling back and forth — got our preferred evening slot instantly.', name: 'Baramati Resident', initials: 'BR', role: 'Online Booking', accent: '#F59E0B' },
        ],
        homeVisit: {
            eyebrow: 'Why Families Choose Dr. Wable’s',
            titleLine1: 'Missed After-Hours Call?',
            titleAccent: 'Patients Book 24×7.',
            description:
                'Parents search late at night for kids’ toothaches or sudden wisdom tooth pain. This mobile-first booking flow captures every inquiry from Google & Instagram straight into a confirmed chair slot.',
            ctaLabel: 'Book Priority Slot',
            points: [
                'Dedicated Kids Play Zone + Laughing Gas fear-free visits',
                '200+ maxillofacial trauma & jaw fracture surgical experience',
                'Instant WhatsApp confirmation & 24-hour visit reminders',
                'One-tap directions to Kale Prestige Mall, Opp. Bus Stand',
                'Showcases 4.9★ Google reputation & both MDS registrations',
            ],
        },
        faqs: [
            { q: 'Where is Dr. Wable’s Dental Clinic located?', a: 'Shop no. 107, 1st Floor, Kale Prestige Mall, directly opposite Baramati Bus Stand, Samarth Nagar, Baramati – 413102.' },
            { q: 'What are the clinic timings?', a: 'Open all 7 days (Mon – Sun): Morning 10:00 AM – 2:30 PM, Evening 4:00 PM – 8:00 PM. Call 9960987461 for urgent pain.' },
            { q: 'How do you handle children scared of the dentist?', a: 'Dr. Pallavi D. Wable (MDS Pediatric Dentistry) uses gentle child-psychology communication, a playful waiting zone, Nitrous Oxide sedation (Laughing Gas), and Bravery Certificates.' },
            { q: 'Do you treat wisdom tooth pain, jaw fractures, and implants?', a: 'Yes — Dr. Darshan S. Wable (MDS Oral & Maxillofacial Surgery) has 200+ surgical trauma/fracture cases and specializes in painless wisdom tooth surgery, cysts/tumors, TMJ pain, and dental implants.' },
            { q: 'Is online booking live right now?', a: 'This is a custom interactive preview built for Dr. Wable’s Dental Clinic showing the complete 6-click booking & WhatsApp confirmation flow — ready to go live in ~10–12 days.' },
        ],
        ctaTitle: 'Book Your Visit in 6 Clicks',
        ctaSubtitle: 'Preview the live booking flow built for Dr. Wable’s Maxillofacial & Pediatric Dental Clinic, Baramati.',
        ctaButton: 'Book Appointment',
        chatbot: {
            botName: "Dr. Wable's AI Assistant",
            greeting: "Namaskar! I'm the 24/7 preview assistant for Dr. Wable's Dental Clinic, Baramati. Ask about kids Laughing Gas, wisdom tooth surgery, timings, location — or try booking a slot!",
            urgentNote: 'For urgent toothache, swelling, or jaw/dental injury, call 9960987461 directly or visit Kale Prestige Mall during OPD hours (10–2:30 & 4–8 PM).',
            integrationPitch: 'Ready to connect directly to WhatsApp (9960987461), Google Calendar, Meta Ads & instant reminder automation.',
            quickReplies: ['Book an appointment', 'Kids Laughing Gas', 'Wisdom tooth & implants', 'Clinic timings & address'],
        },
    },
};

export const DEMO_ORDER: ClinicDemoId[] = ['physio', 'dental', 'vet'];
