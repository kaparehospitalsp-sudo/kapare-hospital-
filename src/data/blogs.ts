import emergencyTraumaCare from "@/assets/blog-emergency-trauma-care-new.png";
import boneFractures from "@/assets/blog-bone-fractures-new.png";
import childVaccination from "@/assets/blog-child-vaccination-new.png";
import womensHealth from "@/assets/blog-womens-health-new.png";
import skinCare from "@/assets/blog-skin-care.jpg";
import rightHospitalPune from "@/assets/blog-right-hospital-pune-new.png";

export type BlogPost = {
  slug: string;
  image: string;
  imageAlt: string;
  date: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  content: {
    intro: string;
    sections: {
      heading: string;
      body: string;
    }[];
    conclusion: string;
  };
};

export const blogs: BlogPost[] = [
  {
    slug: "how-to-choose-the-right-hospital-in-pune-for-your-familys-healthcare",
    image: rightHospitalPune,
    imageAlt: "Indian doctor in a modern hospital setting for family healthcare guidance",
    date: "March 20, 2026",
    title: "How to Choose the Right Hospital in Pune for Your Family's Healthcare",
    excerpt: "Learn what to check before choosing a trusted hospital in Pune for your family's healthcare needs.",
    category: "Healthcare",
    readTime: "6 min read",
    content: {
      intro:
        "When it comes to your family's health, choosing the right hospital in Pune is one of the most important decisions you will ever make. With many healthcare providers available, it can be difficult to know which hospital truly meets the needs of your loved ones. The right hospital should provide medical expertise, compassion, affordability, and trust.",
      sections: [
        {
          heading: "1. Reputation and Trustworthiness",
          body:
            "A hospital's reputation reflects its quality of care. Look for positive patient reviews, experienced healthcare professionals, recognition in the medical field, and good word-of-mouth recommendations. Choosing a trusted hospital ensures reliable healthcare services for your family.",
        },
        {
          heading: "2. Qualified Doctors and Specialists",
          body:
            "A good multispeciality hospital should provide access to experienced doctors under one roof. Important specialties include orthopaedics, gynaecology, paediatrics, dermatology, and general surgery. Qualified specialists improve diagnosis, treatment quality, and patient recovery.",
        },
        {
          heading: "3. Comprehensive Healthcare Services",
          body:
            "The best family hospital should offer preventive health checkups, diagnostics, emergency care, surgical treatments, and long-term healthcare support. Hospitals providing complete healthcare services improve convenience and continuity of treatment.",
        },
        {
          heading: "4. Modern Facilities and Technology",
          body:
            "Advanced medical technology helps ensure accurate diagnosis, safe surgeries, faster recovery, and better emergency treatment. Look for hospitals equipped with modern operation theatres, diagnostic imaging, emergency care facilities, and advanced medical equipment.",
        },
        {
          heading: "5. Patient-Centered Care",
          body:
            "Families deserve compassionate treatment, not just medical procedures. A patient-focused hospital should provide personalized care, friendly staff, clear communication, a clean environment, and a comfortable patient experience. Supportive healthcare environments create trust and reduce stress during treatment.",
        },
        {
          heading: "6. Accessibility and Location",
          body:
            "During emergencies, hospital location becomes very important. Choose a hospital that is easily accessible, close to your area, provides quick emergency response, and is convenient for elderly patients and children.",
        },
        {
          heading: "7. Affordability and Insurance Support",
          body:
            "Quality healthcare should also be affordable. Consider hospitals that provide transparent pricing, health insurance support, affordable treatment options, and financial clarity. Affordable and trusted healthcare reduces stress for families during medical situations.",
        },
      ],
      conclusion:
        "Choosing the right hospital for your family requires careful evaluation of medical expertise, facilities, accessibility, affordability, and compassionate care. A trusted multispeciality hospital not only treats illnesses but also becomes a long-term healthcare partner for your family's well-being.",
    },
  },
  {
    slug: "emergency-and-trauma-care",
    image: emergencyTraumaCare,
    imageAlt: "Emergency medical team providing trauma care inside an ambulance",
    date: "March 15, 2026",
    title: "Emergency and Trauma Care",
    excerpt: "Learn about our round-the-clock emergency response capabilities and advanced trauma management protocols.",
    category: "Emergency",
    readTime: "5 min read",
    content: {
      intro:
        "In an emergency, timely medical attention can make a major difference. Accidents, injuries, sudden pain, breathing difficulty, high fever, and serious weakness should be assessed quickly by trained medical professionals.",
      sections: [
        {
          heading: "When to Seek Emergency Help",
          body:
            "Do not delay care for severe chest pain, unconsciousness, heavy bleeding, suspected fractures, head injury, difficulty breathing, seizure, severe abdominal pain, or accident-related trauma. Quick evaluation helps reduce risk and guide urgent treatment.",
        },
        {
          heading: "Initial Stabilization Comes First",
          body:
            "Emergency care begins with checking vital signs, controlling pain or bleeding, stabilizing the patient, and identifying whether investigations such as X-rays, blood tests, or specialist review are needed.",
        },
        {
          heading: "Family Communication",
          body:
            "During stressful moments, families need clear updates. A calm explanation of the patient's condition, likely treatment path, and next steps helps everyone respond with confidence.",
        },
      ],
      conclusion:
        "Kapare Hospital supports emergency and trauma care for patients around Perne Phata and nearby areas. For urgent concerns, call the hospital or visit immediately.",
    },
  },
  {
    slug: "understanding-bone-fractures",
    image: boneFractures,
    imageAlt: "Doctor reviewing a knee X-ray for orthopaedic fracture assessment",
    date: "March 10, 2026",
    title: "Understanding Bone Fractures",
    excerpt: "A comprehensive guide to fracture types, symptoms, modern treatment options, and recovery expectations.",
    category: "Orthopaedics",
    readTime: "5 min read",
    content: {
      intro:
        "A fracture is a break or crack in a bone. It can happen after a fall, road accident, sports injury, workplace injury, or even a minor slip in patients with weak bones. Early assessment is important because untreated fractures can heal poorly.",
      sections: [
        {
          heading: "Common Symptoms",
          body:
            "Pain, swelling, bruising, deformity, tenderness, reduced movement, and inability to bear weight may suggest a fracture. In some cases, the pain may look manageable at first but worsen with movement.",
        },
        {
          heading: "Diagnosis and Treatment",
          body:
            "Doctors usually examine the injured area and may advise an X-ray or other imaging. Treatment can include splinting, plaster, medication, reduction, physiotherapy guidance, or surgery depending on the type and severity of the fracture.",
        },
        {
          heading: "Recovery Expectations",
          body:
            "Healing time depends on the bone involved, fracture pattern, age, nutrition, medical conditions, and adherence to follow-up. Patients should avoid removing support early or putting weight on the injury without medical advice.",
        },
      ],
      conclusion:
        "If you suspect a fracture, seek orthopaedic care promptly. Early diagnosis and proper follow-up can protect mobility and reduce long-term complications.",
    },
  },
  {
    slug: "child-vaccination-guide",
    image: childVaccination,
    imageAlt: "Doctor checking a child during a paediatric health consultation",
    date: "March 5, 2026",
    title: "Child Vaccination Guide",
    excerpt: "Essential information about childhood vaccination schedules and why they matter for your child's health.",
    category: "Paediatrics",
    readTime: "4 min read",
    content: {
      intro:
        "Vaccination is one of the most effective ways to protect children from serious infections. It helps build immunity early and reduces the risk of severe illness in the child and the wider community.",
      sections: [
        {
          heading: "Why Timely Vaccination Is Important",
          body:
            "Vaccines are scheduled at specific ages because children need protection when they are most vulnerable. Delayed doses may leave a child exposed to preventable diseases for longer than necessary.",
        },
        {
          heading: "Keeping Records",
          body:
            "Parents should maintain a vaccination card and bring it to every paediatric visit. This helps doctors track completed doses, upcoming vaccines, and any catch-up schedule if a dose was missed.",
        },
        {
          heading: "After-Vaccine Care",
          body:
            "Mild fever, soreness, or tiredness can happen after some vaccines. Parents should follow the doctor's advice and seek medical help if the child has persistent high fever, breathing difficulty, unusual drowsiness, or allergic symptoms.",
        },
      ],
      conclusion:
        "Speak with a paediatrician to review your child's vaccination status and plan upcoming doses safely.",
    },
  },
  {
    slug: "womens-health-essentials",
    image: womensHealth,
    imageAlt: "Pregnant woman consulting with a gynecologist in a medical facility",
    date: "February 28, 2026",
    title: "Women's Health Essentials",
    excerpt: "Key health screenings and wellness practices every woman should be aware of at different life stages.",
    category: "Gynaecology",
    readTime: "4 min read",
    content: {
      intro:
        "Women's health needs change through adolescence, reproductive years, pregnancy planning, motherhood, and menopause. Regular consultation helps identify concerns early and supports long-term wellbeing.",
      sections: [
        {
          heading: "Do Not Ignore Persistent Symptoms",
          body:
            "Irregular periods, heavy bleeding, severe pain, unusual discharge, pelvic discomfort, breast changes, or repeated urinary symptoms should be discussed with a doctor. Early evaluation can prevent avoidable complications.",
        },
        {
          heading: "Preventive Checkups",
          body:
            "Routine visits allow doctors to discuss menstrual health, contraception, fertility concerns, pregnancy preparation, screening needs, nutrition, and lifestyle factors that affect overall health.",
        },
        {
          heading: "Care With Privacy and Comfort",
          body:
            "Gynaecology care should feel respectful and confidential. Patients should feel free to ask questions and understand their diagnosis, treatment options, and follow-up plan.",
        },
      ],
      conclusion:
        "Regular gynaecology consultation is a practical step toward preventive care. Kapare Hospital provides supportive care for women across different stages of life.",
    },
  },
  {
    slug: "skin-care-in-all-seasons",
    image: skinCare,
    imageAlt: "Dermatologist performing skin treatment in a modern clinic in India",
    date: "February 20, 2026",
    title: "Skin Care in All Seasons",
    excerpt: "Expert dermatology tips for maintaining healthy skin throughout the year, from summer to monsoon.",
    category: "Dermatology",
    readTime: "4 min read",
    content: {
      intro:
        "Skin changes with weather, humidity, sun exposure, sweat, and daily habits. A simple seasonal routine can help reduce acne flare-ups, dryness, fungal infections, itching, and irritation.",
      sections: [
        {
          heading: "Summer Care",
          body:
            "Use light moisturizers, avoid prolonged sun exposure, wear sunscreen as advised, and cleanse sweat-prone areas gently. Repeated irritation or acne should be evaluated instead of treated with random creams.",
        },
        {
          heading: "Monsoon and Humidity",
          body:
            "Humidity can increase fungal infections and rashes, especially in skin folds and feet. Keep skin dry, change wet clothing quickly, and avoid sharing towels or personal items.",
        },
        {
          heading: "Winter Dryness",
          body:
            "Dry weather can worsen itching, eczema, cracked heels, and rough skin. Regular moisturizing, gentle bathing, and early treatment of persistent patches can help protect the skin barrier.",
        },
      ],
      conclusion:
        "For recurring skin, hair, or nail issues, consult a dermatologist. Correct diagnosis matters because many skin conditions can look similar but need different treatment.",
    },
  },
];

export const featuredBlogs = blogs.slice(0, 3);
