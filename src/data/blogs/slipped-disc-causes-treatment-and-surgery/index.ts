import { BlogPost } from '../types';
import { calculateReadTime } from '../utils';

const leadParagraphs = [
  'A slipped disc can cause back or neck pain, tingling, numbness or weakness when disc material presses on a nearby nerve. Symptoms vary, and some people have no pain. Understanding the condition and recognising warning signs can help guide care. Slipped Disc Treatment depends on symptoms and examination findings, and surgery is not always necessary.'
];

const slippedDiscContent = {
  whatHappens: {
    heading: 'What Happens to the Spine During a Slipped Disc?',
    paragraphs: [
      'The spine consists of bones called vertebrae, separated by soft discs that absorb impact and support flexibility. Each disc has a firm outer layer and a softer, gel-like centre. A slipped disc, medically known as a herniated disc, occurs when disc material moves beyond its normal boundary. This may happen when the outer layer develops a weakness or tear. Depending on its location and severity, the displaced material may irritate or compress nearby spinal nerves.',
      'A disc problem in the lower back may cause pain in the buttock or leg, while a neck disc problem can affect the shoulder, arm or hand. Symptoms may include pain, tingling, numbness or weakness. Scan findings should always be assessed alongside symptoms and clinical examination so that Back Pain Treatment or nerve-focused care addresses the true source of discomfort.'
    ]
  },
  commonSymptoms: {
    heading: 'Common Symptoms of a Slipped Disc',
    paragraphs: [
      'Symptoms depend on the affected spinal area and nerve involvement. A slipped disc in the lower back may cause pain in the back, buttock or leg, along with tingling, numbness or muscle weakness. Coughing, sneezing, bending or prolonged sitting may worsen discomfort, making timely Lower Back Pain Treatment important when symptoms persist.',
      'A cervical disc problem can cause pain spreading to the shoulder, arm or fingers, sometimes affecting sensation and grip strength. Symptoms may vary in severity and frequency.'
    ],
    emergencyWarning:
      'Seek urgent medical attention for difficulty passing urine, loss of bladder or bowel control, numbness around the groin or saddle area, or rapidly worsening leg weakness. These may indicate serious nerve compression requiring emergency assessment.'
  },
  causesAndRiskFactors: {
    heading: 'What Causes a Slipped Disc? Common Causes and Risk Factors',
    paragraphs: [
      'A slipped disc can develop as spinal discs lose water content and flexibility with age, making them more vulnerable to wear. Sudden strain, improper lifting, twisting movements or injuries may also contribute, although symptoms do not always begin after a specific incident.',
      'Age-related changes in spinal discs, repetitive physical strain, heavy lifting, smoking, excess body weight and genetic predisposition may increase the risk of disc herniation. Prolonged sitting and physical inactivity may also contribute to back discomfort and reduced physical conditioning, which often prompts patients to seek Back Pain Treatment.',
      'Regular exercise, gradual muscle strengthening and safe lifting habits can support spinal health. Learn more about orthopaedic care and available treatments at SOS Speciality Orthopedic Clinic.'
    ]
  },
  howDiagnosed: {
    heading: 'How Is a Slipped Disc Diagnosed?',
    paragraphs: [
      'Diagnosis begins with reviewing symptoms, their duration and any numbness or weakness. A clinician may assess posture, spinal movement, muscle strength, sensation, reflexes and walking. An Orthopedic Spine Surgeon or Spine Specialist can evaluate possible nerve involvement and guide appropriate Slipped Disc Treatment.',
      'An MRI may be recommended when symptoms persist despite appropriate treatment, when significant or progressive neurological symptoms are present, or when imaging is needed to plan further treatment. In suspected emergencies involving serious nerve compression, urgent MRI assessment may be necessary. MRI findings should always be correlated with clinical symptoms and examination. Disc bulges can also appear in people without symptoms, so scan findings must be assessed alongside clinical findings.',
      'Consulting a Spine Specialist in Mumbai can help connect symptoms with an appropriate care plan. Experienced orthopedic doctors can assess the condition and explain suitable options for Back Pain Treatment and Herniated Disc Treatment.'
    ]
  },
  nonSurgicalTreatment: {
    heading: 'Non-Surgical Treatment Options',
    paragraphs: [
      "Non-surgical Slipped Disc Treatment may involve maintaining gentle physical activity, avoiding movements that aggravate symptoms and following a structured physiotherapy programme. Prolonged bed rest is generally discouraged. Medication should be prescribed according to the patient's medical history and individual needs. An Orthopedic Spine Surgeon can advise when conservative care is appropriate.",
      'A Spine Specialist can identify aggravating activities and guide treatment. Back Pain Treatment may focus on posture and movement, while Lower Back Pain Treatment can include mobility and strengthening exercises. A structured spine care approach can help manage symptoms, improve mobility and support recovery through appropriate treatment and guided rehabilitation.',
      'A herniated disc occurs when inner disc material presses against a nearby nerve, causing pain, tingling, numbness or weakness. Physiotherapy may involve gentle exercises and muscle strengthening. Herniated Disc Treatment may also include medication, selected injections and symptom monitoring under the guidance of a Slipped Disc Doctor.'
    ]
  },
  whenSurgeryNeeded: {
    heading: 'When May Surgery Be Needed?',
    paragraphs: [
      'Surgery may be considered when symptoms remain severe despite an appropriate period of non-surgical care, or when there is significant or progressive neurological weakness. The decision depends on pain, examination findings, imaging results, overall health and quality of life. Slipped Disc Treatment does not automatically mean an operation. A Spine Surgeon should explain the likely benefits, limitations and risks before a decision is made.',
      'A discectomy removes the portion of disc material pressing on a nerve. Some patients may be suitable for Minimally Invasive Spine Surgery, which uses smaller incisions and specialised instruments. However, minimally invasive techniques are not appropriate for every case. An Orthopedic Spine Surgeon can explain whether Minimally Invasive Spine Surgery is suitable and what recovery may involve.',
      'The purpose of surgery is usually to relieve pressure on the affected nerve and improve related symptoms. It may not eliminate every form of back pain, particularly if other spinal or muscular problems are present. Patients can check the available treatment centres when planning an assessment with a Spine Surgeon.'
    ]
  },
  recoveryAndCare: {
    heading: 'Recovery and Long-Term Spine Care',
    paragraphs: [
      'Recovery depends on symptom duration, nerve involvement, general health and treatment. Non-surgical Lower Back Pain Treatment may improve symptoms over several weeks, while recovery after surgery may involve wound care, gradual walking and rehabilitation. Follow medical advice when returning to daily activities.',
      'A Slipped Disc Doctor can monitor symptoms and adjust Herniated Disc Treatment when needed. A Spine Specialist may recommend gradually resuming activities as recovery progresses and continuing posture-focused habits that support ongoing Back Pain Treatment.'
    ],
    emergencyNote:
      'Seek reassessment if pain worsens, numbness increases or weakness develops. New bladder or bowel problems or saddle numbness require emergency care. For assessment-related queries or to consult a Spine Specialist in Mumbai, patients can get in touch.'
  }
};

const faqs = {
  heading: 'Frequently Asked Questions',
  items: [
    {
      question: 'How to Know If a Slipped Disc Needs Surgery?',
      answer:
        'Surgery may be considered when severe symptoms continue despite appropriate non-surgical Slipped Disc Treatment, or when significant or progressive weakness is present. Bladder or bowel dysfunction and saddle numbness require urgent assessment. The decision should be based on clinical examination by a Spine Surgeon and relevant imaging, not a scan alone.'
    },
    {
      question: 'Can You Recover 100% from a Herniated Disc?',
      answer:
        'Many people improve substantially, and some become symptom-free. Recovery depends on the disc problem, nerve involvement, general health and response to Herniated Disc Treatment. A scan may continue to show disc changes even after symptoms settle, so recovery is assessed through pain, strength, sensation and function.'
    },
    {
      question: 'When to Have Surgery for Slipped Discs?',
      answer:
        "There is no single timetable for everyone. Surgery may be discussed as part of Slipped Disc Treatment when symptoms remain disabling after a suitable course of non-surgical care, or sooner if serious neurological problems develop. A Spine Specialist can explain the options, including whether Minimally Invasive Spine Surgery is appropriate, and timing based on the individual's condition."
    },
    {
      question: 'Is Slip Disc Surgery Risky?',
      answer:
        "All operations carry risks, which may include infection, bleeding, nerve injury, anaesthesia-related complications or persistent symptoms. The risks vary with the procedure and the person's health. Discuss the expected benefits, alternatives and possible complications with an Orthopedic Spine Surgeon before deciding."
    }
  ]
};

const computedReadTime = calculateReadTime([
  'Slip Disc: Symptoms, Causes and When You May Need Surgery',
  ...leadParagraphs,
  slippedDiscContent.whatHappens.heading,
  ...slippedDiscContent.whatHappens.paragraphs,
  slippedDiscContent.commonSymptoms.heading,
  ...slippedDiscContent.commonSymptoms.paragraphs,
  slippedDiscContent.commonSymptoms.emergencyWarning,
  slippedDiscContent.causesAndRiskFactors.heading,
  ...slippedDiscContent.causesAndRiskFactors.paragraphs,
  slippedDiscContent.howDiagnosed.heading,
  ...slippedDiscContent.howDiagnosed.paragraphs,
  slippedDiscContent.nonSurgicalTreatment.heading,
  ...slippedDiscContent.nonSurgicalTreatment.paragraphs,
  slippedDiscContent.whenSurgeryNeeded.heading,
  ...slippedDiscContent.whenSurgeryNeeded.paragraphs,
  slippedDiscContent.recoveryAndCare.heading,
  ...slippedDiscContent.recoveryAndCare.paragraphs,
  slippedDiscContent.recoveryAndCare.emergencyNote,
  faqs.heading,
  ...faqs.items.flatMap((item) => [item.question, item.answer])
]);

export const slippedDiscPost: BlogPost = {
  id: 'slipped-disc-causes-treatment-and-surgery',
  slug: 'slipped-disc-causes-treatment-and-surgery',
  title: 'Slip Disc: Symptoms, Causes and When You May Need Surgery',
  h1: 'Slip Disc: Symptoms, Causes and When You May Need Surgery',
  excerpt:
    'Learn about slipped disc symptoms, causes, MRI diagnosis, non-surgical care and when spine surgery may be considered.',
  category: 'spine',
  categoryLabel: 'Spine & Back Care',
  author: {
    name: 'SOS Speciality Orthopedic Clinic',
    title: 'Orthopedic Editorial Desk',
    photoUrl: '/assets/favicon.png',
    qualifications: '',
    specialization: 'Spine & Back Care'
  },
  publishDate: 'December 19, 2026',
  lastUpdated: 'December 19, 2026',
  readTime: computedReadTime,
  featured: false,
  tags: [
    'Slipped Disc Treatment',
    'Spine Specialist in Mumbai',
    'Back Pain Treatment',
    'Lower Back Pain Treatment',
    'Herniated Disc Treatment',
    'Minimally Invasive Spine Surgery'
  ],
  tableOfContents: [
    { id: 'what-happens-spine', label: 'What Happens to the Spine During a Slipped Disc?' },
    { id: 'common-symptoms', label: 'Common Symptoms of a Slipped Disc' },
    { id: 'causes-and-risk-factors', label: 'What Causes a Slipped Disc? Common Causes and Risk Factors' },
    { id: 'how-diagnosed', label: 'How Is a Slipped Disc Diagnosed?' },
    { id: 'non-surgical-treatment', label: 'Non-Surgical Treatment Options' },
    { id: 'when-surgery-needed', label: 'When May Surgery Be Needed?' },
    { id: 'recovery-long-term-care', label: 'Recovery and Long-Term Spine Care' },
    { id: 'section-faqs', label: 'Frequently Asked Questions' }
  ],
  heroImage: {
    src: '/blog/slipped-disc-causes-treatment-and-surgery/slipped-disc-lower-back-pain.webp',
    srcSet:
      '/blog/slipped-disc-causes-treatment-and-surgery/slipped-disc-lower-back-pain-480w.webp 480w, /blog/slipped-disc-causes-treatment-and-surgery/slipped-disc-lower-back-pain.webp 576w',
    sizes: '(max-width: 768px) 100vw, 576px',
    alt: 'Man experiencing lower back pain due to a herniated disc.',
    width: 576,
    height: 336
  },
  procedureImage: {
    src: '/blog/slipped-disc-causes-treatment-and-surgery/healthy-disc-vs-herniated-disc.webp',
    srcSet:
      '/blog/slipped-disc-causes-treatment-and-surgery/healthy-disc-vs-herniated-disc-480w.webp 480w, /blog/slipped-disc-causes-treatment-and-surgery/healthy-disc-vs-herniated-disc.webp 551w',
    sizes: '(max-width: 768px) 100vw, 551px',
    alt: 'Medical illustration comparing a healthy spinal disc with a herniated disc compressing a nearby nerve.',
    width: 551,
    height: 352
  },
  consultationImage: {
    src: '/blog/slipped-disc-causes-treatment-and-surgery/disc-herniation-anatomy.webp',
    srcSet:
      '/blog/slipped-disc-causes-treatment-and-surgery/disc-herniation-anatomy-480w.webp 480w, /blog/slipped-disc-causes-treatment-and-surgery/disc-herniation-anatomy.webp 636w',
    sizes: '(max-width: 768px) 100vw, 636px',
    alt: 'Medical illustration showing disc herniation and spinal nerve compression.',
    width: 636,
    height: 418
  },
  seo: {
    metaTitle: 'Slipped Disc Treatment in Mumbai | SOS Speciality Orthopedic Clinic',
    metaDescription:
      'Explore Slipped Disc Treatment, symptoms, causes and diagnosis. Learn when non-surgical care or spine surgery may be needed at SOS Clinic in Mumbai.',
    canonicalUrl: 'https://www.sosorth.com/blog/slipped-disc-causes-treatment-and-surgery',
    imageAlt: 'Man experiencing lower back pain due to a herniated disc.',
    ogImage:
      'https://www.sosorth.com/blog/slipped-disc-causes-treatment-and-surgery/slipped-disc-lower-back-pain.webp',
    keywords:
      'Slipped Disc Treatment, Spine Specialist in Mumbai, Back Pain Treatment, Lower Back Pain Treatment, Spine Specialist, Spine Surgeon, Herniated Disc Treatment, Minimally Invasive Spine Surgery, Orthopedic Spine Surgeon, Slipped Disc Doctor, SOS Speciality Orthopedic Clinic',
    datePublished: '2026-12-19',
    dateModified: '2026-12-19',
    authorNamePlaceholder: 'SOS Speciality Orthopedic Clinic'
  },
  content: {
    leadParagraphs,
    slippedDiscContent,
    faqs,
    medicalDisclaimer:
      'This article is for informational purposes and does not replace professional medical advice. Always consult a qualified orthopedic spine specialist for clinical evaluation and personalised guidance.'
  }
};
