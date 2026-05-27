import dermatologyImg from "@/assets/Dermatology.png";
import generalSurgeryImg from "@/assets/General Surgery.png";
import gynaecologyImg from "@/assets/Gynaecology.png";
import orthopaedicsImg from "@/assets/Orthopaedics.png";
import paediatricsImg from "@/assets/Paediatrics.png";

export const services = [
  {
    title: "Paediatrics",
    slug: "paediatrics",
    category: "Child Care",
    image: paediatricsImg,
    imageAlt: "Paediatrics care at Kapare Hospital Perne Phata",
    desc: "Gentle and attentive healthcare for infants, children, and adolescents, focused on healthy growth and complete child wellness.",
    overview:
      "Children need medical care that is careful, calm, and reassuring for both the child and the family. The Paediatrics department at Kapare Hospital supports infants, children, and adolescents with attentive consultation, growth monitoring, vaccination guidance, and care for common childhood illnesses.",
    approach:
      "Our team focuses on child-friendly communication, timely diagnosis, parent education, and follow-up care. From fever and infections to nutrition and respiratory concerns, every consultation is handled with patience and clarity.",
    conditions: ["Fever & Infections", "Growth Monitoring", "Vaccination Guidance", "Respiratory Issues", "Nutritional Guidance", "Child Wellness Visits"],
    highlights: ["Child-friendly consultation", "Care for infants and adolescents", "Parent guidance", "Growth and wellness support"],
    faqs: [
      { q: "When should I bring my child to the hospital?", a: "Visit if your child has persistent fever, breathing difficulty, repeated vomiting, dehydration, injury, severe pain, or symptoms that are not improving." },
      { q: "Do you provide vaccination guidance?", a: "Yes. Parents can consult the paediatrics team for vaccination schedules and child wellness advice." },
      { q: "Is Kapare Hospital accessible for families near Shikrapur and Wagholi?", a: "Yes. The hospital is located at Perne Phata and serves nearby areas including Shikrapur, Wagholi, Lonikand, and Koregaon Bhima." },
    ],
  },
  {
    title: "Orthopaedics",
    slug: "orthopaedics",
    category: "Specialty Care",
    image: orthopaedicsImg,
    imageAlt: "Orthopaedics and fracture treatment at Kapare Hospital",
    desc: "Expert diagnosis and treatment for fractures, joint pain, bone injuries, and musculoskeletal conditions.",
    overview:
      "The Orthopaedics department at Kapare Hospital provides care for bone, joint, muscle, ligament, and injury-related concerns. Patients visit for fracture treatment, joint pain, knee pain, back pain, accident injuries, arthritis, sports injuries, and mobility problems.",
    approach:
      "Treatment begins with careful clinical assessment and the right diagnostic guidance. The care plan may include medicines, plaster or immobilization, minor procedures, surgical care where required, rehabilitation advice, and structured follow-up.",
    conditions: ["Bone Fractures", "Joint Pain & Arthritis", "Knee Pain", "Back Pain", "Sports Injuries", "Ligament Injuries", "Accident Injuries"],
    highlights: ["Fracture care", "Joint pain treatment", "Accident injury support", "Follow-up and recovery guidance"],
    faqs: [
      { q: "Do you treat fractures near Perne Phata?", a: "Yes. Kapare Hospital provides orthopaedic consultation and care for suspected and confirmed fractures." },
      { q: "Can I visit for knee or joint pain?", a: "Yes. Patients can consult for knee pain, joint pain, arthritis, back pain, and other musculoskeletal concerns." },
      { q: "Is emergency support available for accident injuries?", a: "Emergency and trauma support is available. For urgent cases, call the hospital before arrival when possible." },
    ],
  },
  {
    title: "Gynaecology",
    slug: "gynaecology",
    category: "Women's Health",
    image: gynaecologyImg,
    imageAlt: "Gynaecology care at Kapare Hospital",
    desc: "Comprehensive women's healthcare for every stage of life, from routine checkups to advanced treatment and surgery.",
    overview:
      "Kapare Hospital's Gynaecology department provides confidential and compassionate care for women across different stages of life. Services include routine consultation, menstrual problems, PCOS guidance, pregnancy-related care, fertility concerns, and gynaecological procedures.",
    approach:
      "The department emphasizes privacy, clear explanation, comfort, and personalized care. Women receive guidance based on symptoms, age, medical history, and treatment goals.",
    conditions: ["Menstrual Disorders", "PCOS Management", "Pregnancy Care", "Fertility Guidance", "Pelvic Pain", "Gynaecological Procedures"],
    highlights: ["Confidential consultation", "Women's wellness care", "Pregnancy and menstrual care", "Surgical guidance when needed"],
    faqs: [
      { q: "Can I consult for irregular periods?", a: "Yes. The gynaecology team can evaluate menstrual concerns and guide appropriate treatment." },
      { q: "Do you provide pregnancy-related consultation?", a: "Yes. Patients can visit for pregnancy care, follow-up, and related health concerns." },
      { q: "Is the consultation private?", a: "Yes. Women's healthcare consultations are handled with privacy, comfort, and respect." },
    ],
  },
  {
    title: "General Surgery",
    slug: "general-surgery",
    category: "Surgical Care",
    image: generalSurgeryImg,
    imageAlt: "General surgery care at Kapare Hospital",
    desc: "Safe and effective surgical care for a wide range of medical conditions using modern treatment approaches.",
    overview:
      "Kapare Hospital provides general surgical consultation and treatment for common surgical conditions. Patients can consult for abdominal pain, hernia, appendix-related symptoms, gallbladder issues, wounds, abscesses, minor procedures, and planned surgical care.",
    approach:
      "The surgical team follows safety-focused evaluation, explains treatment options clearly, and guides patients from diagnosis to procedure planning and recovery. When surgery is needed, care is planned with attention to patient comfort and safety.",
    conditions: ["Hernia", "Appendix Problems", "Gallbladder Concerns", "Wound Management", "Abscess Drainage", "Minor & Major Procedures"],
    highlights: ["Planned surgical consultation", "Wound care", "Minor procedures", "Recovery guidance"],
    faqs: [
      { q: "When should I consult a general surgeon?", a: "Consult if you have persistent abdominal pain, swelling, hernia symptoms, wounds, abscess, or a condition advised for surgical evaluation." },
      { q: "Do you handle wound management?", a: "Yes. Wound care and surgical consultation are available at Kapare Hospital." },
      { q: "Can I book a planned surgery consultation?", a: "Yes. Use the appointment form or call the hospital to schedule a consultation." },
    ],
  },
  {
    title: "Dermatology",
    slug: "dermatology",
    category: "Skin & Hair Care",
    image: dermatologyImg,
    imageAlt: "Dermatology skin and hair care at Kapare Hospital",
    desc: "Specialized care for skin, hair, and nail concerns with personalized treatment and clinical precision.",
    overview:
      "The Dermatology department at Kapare Hospital supports patients with skin, hair, and nail concerns. Common reasons for consultation include acne, skin infections, allergies, rashes, eczema, psoriasis, fungal infections, hair fall, and cosmetic skin concerns.",
    approach:
      "Dermatology care begins with understanding the pattern, triggers, and duration of symptoms. Treatment plans are personalized and may include medicines, skincare guidance, lifestyle advice, and follow-up.",
    conditions: ["Acne", "Skin Allergies", "Rashes", "Eczema & Psoriasis", "Hair Fall", "Fungal Infections", "Nail Concerns"],
    highlights: ["Skin infection care", "Hair and nail consultation", "Allergy and rash treatment", "Personalized skincare advice"],
    faqs: [
      { q: "Do you treat acne and skin allergy?", a: "Yes. Dermatology consultation is available for acne, allergy, rashes, infections, and other skin concerns." },
      { q: "Can I visit for hair fall?", a: "Yes. Patients can consult for hair fall, scalp concerns, and related dermatology issues." },
      { q: "Is dermatology care available near Shikrapur and Wagholi?", a: "Yes. Kapare Hospital is located at Perne Phata and serves patients from nearby areas." },
    ],
  },
];

export type Service = (typeof services)[number];
