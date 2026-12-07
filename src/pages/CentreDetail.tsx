import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  MapPin, Phone, Clock, ShieldCheck, CheckCircle2, Calendar,
  ArrowRight, ChevronRight, ChevronDown, ChevronUp, ExternalLink,
  Stethoscope, Building2, Navigation, HelpCircle, Users, Activity
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SEOHead } from '../components/SEOHead';
import { DoctorCard } from '../components/DoctorCard';
import { AppointmentModal } from '../components/AppointmentModal';
import { MedicalCrossMotif } from '../components/DecorativeMotif';
import { centresData } from '../data/centres';
import { doctorsData } from '../data/doctors';
import { BUSINESS_INFO } from '../config/business';

export const CentreDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<string>('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  if (slug === 'kandivali') {
    return <Navigate to="/centres/kandivali-west" replace />;
  }
  if (slug === 'malad') {
    return <Navigate to="/centres/madh-malad" replace />;
  }

  const centre = centresData.find(c => c.slug === slug && c.hasDetailPage);

  if (!centre) {
    return <Navigate to="/centres" replace />;
  }

  const isOutreach = centre.type === 'outreach-clinic';
  const isKandivali = centre.id === 'kandivali';
  const consultingDoctors = doctorsData.filter(d => centre.localDoctors.includes(d.id));
  const googleMapsDirectionsUrl = `https://maps.google.com/?q=${encodeURIComponent(`${centre.name} ${centre.address}`)}`;

  const pageTitle = centre.metaTitle || `${centre.name} | SOS`;
  const pageDescription = centre.metaDescription || centre.localOverview;
  const pageH1 = centre.h1 || centre.name;
  const canonicalUrl = `${BUSINESS_INFO.website}/centres/${centre.slug}`;

  useEffect(() => {
    const schemas: Record<string, unknown>[] = [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "@id": `${canonicalUrl}#webpage`,
        "url": canonicalUrl,
        "name": pageTitle,
        "headline": pageH1,
        "description": pageDescription,
        "inLanguage": "en-IN",
        "publisher": {
          "@type": "Organization",
          "name": BUSINESS_INFO.name,
          "url": BUSINESS_INFO.website,
          "logo": {
            "@type": "ImageObject",
            "url": `${BUSINESS_INFO.website}/assets/video-poster.jpg`
          }
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "MedicalClinic",
        "@id": `${canonicalUrl}#clinic`,
        "name": centre.name,
        "url": canonicalUrl,
        "image": `${BUSINESS_INFO.website}${centre.photoUrl}`,
        "telephone": `+91${centre.phone}`,
        "email": centre.email,
        "priceRange": "₹₹",
        "description": centre.localOverview,
        "medicalSpecialty": [
          "https://schema.org/Musculoskeletal",
          "https://schema.org/Surgical",
          "https://schema.org/Physiotherapy"
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": centre.address,
          "addressLocality": isKandivali ? "Kandivali West, Mumbai" : "Madh, Malad, Mumbai",
          "addressRegion": "Maharashtra",
          "postalCode": isKandivali ? "400067" : "400061",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": centre.geo.latitude,
          "longitude": centre.geo.longitude
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "08:00",
            "closes": "22:00"
          }
        ],
        "parentOrganization": {
          "@type": "MedicalClinic",
          "@id": `${BUSINESS_INFO.website}/#clinic`,
          "name": BUSINESS_INFO.name,
          "url": BUSINESS_INFO.website
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": BUSINESS_INFO.website
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Centres",
            "item": `${BUSINESS_INFO.website}/centres`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": isKandivali ? "Kandivali West" : "Madh, Malad",
            "item": canonicalUrl
          }
        ]
      }
    ];

    if (centre.localFaqs.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": centre.localFaqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      });
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemas);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [centre, canonicalUrl, pageTitle, pageH1, pageDescription, isKandivali]);

  const treatmentLinks = isKandivali
    ? [
        {
          title: 'Knee and Hip Replacement Surgery',
          desc: 'Consultant evaluation for osteoarthritis, joint preservation therapies, total knee replacement surgery, and hip replacement care with precision surgical planning.',
          path: '/services/joint-replacement',
          cta: 'Explore Joint Replacement Surgery'
        },
        {
          title: 'ACL and Ligament Injury Treatment',
          desc: 'Dedicated knee stability assessment and keyhole arthroscopic ACL ligament surgery and meniscus repair for sports and everyday twisting injuries.',
          path: '/services/acl-ligament',
          cta: 'Explore ACL & Ligament Treatment'
        },
        {
          title: 'Spine Care and Back Pain Treatment',
          desc: 'Consult a spine specialist in Mumbai for slipped disc treatment, sciatica relief, postural back pain management, and targeted spinal decompression.',
          path: '/services/spine-care',
          cta: 'Explore Spine Care & Back Pain'
        },
        {
          title: 'Sports Injury Treatment',
          desc: 'Structured evaluation and ligament injury treatment for frozen shoulder, rotator cuff tears, ankle sprains, and athletic overuse conditions.',
          path: '/services/sports-injury',
          cta: 'Explore Sports Injury Care'
        }
      ]
    : [
        {
          title: 'Knee Pain and Knee Replacement Consultation',
          desc: 'Specialist assessment for persistent knee arthritis, total knee replacement surgery planning, and non-surgical joint preservation options in Madh.',
          path: '/services/joint-replacement',
          cta: 'View Knee Replacement Options'
        },
        {
          title: 'Hip Pain and Hip Replacement Consultation',
          desc: 'Clinical evaluation for groin stiffness, avascular necrosis (AVN), and hip replacement surgery consultations close to home in Madh, Malad.',
          path: '/services/joint-replacement',
          cta: 'View Hip Care & Replacement'
        },
        {
          title: 'ACL and Ligament Injuries',
          desc: 'Initial assessment for knee instability, ligament injury treatment, meniscus tears, and minimally invasive ACL ligament surgery pathways.',
          path: '/services/acl-ligament',
          cta: 'View ACL & Ligament Care'
        },
        {
          title: 'Spine Care and Back Pain',
          desc: 'Consultations with a spine specialist for slipped disc treatment, radiating leg sciatica, and conservative back pain treatment protocols.',
          path: '/services/spine-care',
          cta: 'View Spine Care Services'
        },
        {
          title: 'Sports Injury Consultation',
          desc: 'Targeted orthopedic treatment in Madh for shoulder pain, ankle sprains, tendonitis, and sports rehabilitation follow-ups.',
          path: '/services/sports-injury',
          cta: 'View Sports Injury Care'
        }
      ];

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
      />

      {/* Breadcrumbs */}
      <div style={{ backgroundColor: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-color)', padding: '0.65rem 0', fontSize: '0.82rem' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
          <Link to="/" style={{ color: 'var(--navy-primary)', fontWeight: 600 }}>Home</Link>
          <ChevronRight size={14} />
          <Link to="/centres" style={{ color: 'var(--navy-primary)', fontWeight: 600 }}>Centres</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--blue-brand)', fontWeight: 700 }}>{isKandivali ? 'Kandivali West' : 'Madh, Malad'}</span>
        </div>
      </div>

      {/* Section 1: Hero Section */}
      <section
        style={{
          position: 'relative',
          background: 'linear-gradient(180deg, #ffffff 0%, var(--bg-subtle) 100%)',
          padding: '3rem 0 3.25rem 0',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-color)'
        }}
        className="page-hero-section"
      >
        <MedicalCrossMotif size={60} top="8%" left="4%" opacity={0.04} />
        <MedicalCrossMotif size={75} bottom="10%" right="5%" opacity={0.03} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '2.75rem', alignItems: 'center' }} className="centre-detail-hero-grid">
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.35rem 0.9rem',
                  backgroundColor: isOutreach ? '#fef3c7' : 'var(--blue-soft)',
                  color: isOutreach ? '#b45309' : 'var(--blue-brand)',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  borderRadius: 'var(--radius-pill)',
                  border: isOutreach ? '1px solid #fde68a' : '1px solid rgba(2, 132, 199, 0.25)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: '1rem'
                }}
              >
                <MapPin size={14} />
                <span>{isOutreach ? 'Official Orthopedic Outreach Clinic • Madh, Malad' : 'Primary Operational Orthopedic Centre • Kandivali West'}</span>
              </div>

              <h1 className="heading-xl" style={{ color: 'var(--navy-primary)', marginBottom: '1rem', lineHeight: 1.15 }}>
                {pageH1}
              </h1>

              <p className="subhead" style={{ color: 'var(--text-secondary)', fontSize: '1.04rem', lineHeight: 1.65, marginBottom: '1.35rem', maxWidth: '640px' }}>
                {isKandivali
                  ? 'Welcome to SOS Speciality Orthopedic Clinic in Kandivali West — our primary orthopedic centre in Mumbai offering specialist bone, joint, spine, and sports injury consultations alongside diagnostic evaluation and post-surgical rehabilitation.'
                  : 'Welcome to the SOS Speciality Orthopedic Outreach Clinic in Madh, Malad — providing convenient local consultations with experienced orthopedic doctors for residents across Madh Island and Malad West.'}
              </p>

              {/* Verified NAP Strip */}
              <div style={{ backgroundColor: '#ffffff', border: '1px solid rgba(10, 31, 68, 0.1)', borderRadius: '14px', padding: '1rem 1.25rem', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', boxShadow: '0 4px 14px rgba(10, 31, 68, 0.04)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.9rem', color: 'var(--navy-primary)', fontWeight: 700 }}>
                  <MapPin size={16} color="var(--blue-brand)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span>{centre.address}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  <Clock size={15} color="var(--blue-brand)" style={{ flexShrink: 0 }} />
                  <span>{centre.timings}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => {
                    setSelectedDoctor('');
                    setIsModalOpen(true);
                  }}
                  className="btn btn-primary btn-md"
                  style={{ gap: '0.45rem', fontWeight: 800 }}
                >
                  <Calendar size={17} /> Book Appointment
                </button>

                <a
                  href={`tel:${centre.phone}`}
                  className="btn btn-secondary btn-md"
                  style={{ gap: '0.45rem', fontWeight: 700 }}
                >
                  <Phone size={16} /> Call {centre.phone}
                </a>

                <a
                  href={`https://wa.me/${centre.whatsapp}?text=${encodeURIComponent(`Hello SOS ${centre.name}, I would like to book an orthopedic consultation.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-md"
                  style={{ gap: '0.45rem', fontWeight: 700 }}
                >
                  <FaWhatsapp size={17} /> WhatsApp
                </a>
              </div>
            </div>

            {/* Hero Clinic Image */}
            <div style={{ position: 'relative' }}>
              <div style={{ borderRadius: '22px', overflow: 'hidden', border: '4px solid #ffffff', boxShadow: '0 20px 50px rgba(10, 31, 68, 0.14)', backgroundColor: 'var(--navy-dark)' }}>
                <img
                  src={centre.photoUrl}
                  alt={isKandivali
                    ? 'SOS Speciality Orthopedic Clinic exterior and consultation centre in Kandivali West, Mumbai'
                    : 'SOS Orthopedic Outreach Clinic consultation room in Madh, Malad, Mumbai'}
                  style={{ width: '100%', height: '380px', objectFit: 'cover', objectPosition: centre.imagePosition || 'center center', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: About the Centre / Outreach Clinic */}
      <section style={{ padding: '4rem 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '2.5rem', alignItems: 'start' }} className="centre-detail-about-grid">
            <div>
              <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
                {isKandivali ? 'Centre Overview' : 'Outreach Consultation Model'}
              </div>
              <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '1rem' }}>
                {isKandivali
                  ? 'Orthopedic Consultation and Treatment at SOS Kandivali West'
                  : 'Orthopedic Consultation at SOS Madh / Malad Outreach Clinic'}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                {centre.localOverview}
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {isKandivali
                  ? 'Patients visit our Kandivali West orthopedic clinic for chronic knee and hip pain, lumbar disc and sciatica evaluation, sports ligament tears, pediatric bone injuries, and fracture management. Our orthopedic surgeons prioritize evidence-based conservative care before advising surgical intervention.'
                  : 'As a dedicated outreach clinic, the Madh, Malad facility focuses on scheduled outpatient orthopedic consultations, clinical exams, second opinions, and post-operative follow-ups. When comprehensive hospital procedures, advanced imaging workflows, or surgical facilities are required, care is seamlessly coordinated with our primary SOS centre in Kandivali West.'}
              </p>

              {isOutreach && (
                <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fde68a', borderLeft: '4px solid #d97706', borderRadius: '10px', padding: '1rem 1.25rem', marginBottom: '1rem' }}>
                  <strong style={{ display: 'block', color: '#92400e', fontSize: '0.9rem', marginBottom: '0.3rem' }}>
                    Outreach Clinic vs. Primary Kandivali Centre
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: '#78350f', lineHeight: 1.55 }}>
                    Madh / Malad serves as an outreach consultation unit for local OPD assessments and follow-ups. For full multi-specialty diagnostic suites and primary centre services, visit our{' '}
                    <Link to="/centres/kandivali-west" style={{ color: '#0369a1', fontWeight: 700, textDecoration: 'underline' }}>
                      Kandivali West Orthopedic Centre
                    </Link>.
                  </p>
                </div>
              )}
            </div>

            {/* Key Capabilities Card */}
            <div style={{ backgroundColor: 'var(--bg-subtle)', borderRadius: '20px', padding: '2rem', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '1.25rem' }}>
                <Building2 size={20} color="var(--blue-brand)" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--navy-primary)', margin: 0 }}>
                  {isKandivali ? 'Clinical Services at Kandivali West' : 'Consultation Scope at Madh, Malad'}
                </h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {centre.features.map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', color: 'var(--navy-primary)', fontWeight: 600 }}>
                    <CheckCircle2 size={17} color="var(--blue-brand)" style={{ flexShrink: 0 }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Link to="/services" style={{ color: 'var(--blue-brand)', fontWeight: 700, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  Explore All Orthopedic Services <ArrowRight size={14} />
                </Link>
                <Link to="/services/x-ray-services-at-home" style={{ color: 'var(--navy-primary)', fontWeight: 700, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  24/7 Home Digital X-Ray Dispatch <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Orthopedic Doctors and Specialists */}
      <section style={{ padding: '4rem 0', backgroundColor: 'var(--bg-subtle)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
            <div>
              <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
                Specialist Medical Team
              </div>
              <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.45rem' }}>
                {isKandivali
                  ? 'Consult Experienced Orthopedic Doctors in Kandivali West'
                  : 'Consult an Orthopedic Doctor or Surgeon in Madh'}
              </h2>
              <p className="subhead" style={{ margin: 0, maxWidth: '680px' }}>
                Consultant orthopedic surgeons with super-specialized fellowships in robotic joint replacement, trauma reconstruction, arthroscopy, and minimally invasive spine care.
              </p>
            </div>
            <Link to="/doctors" className="btn btn-secondary btn-md" style={{ gap: '0.4rem' }}>
              View All Doctors <ArrowRight size={15} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {consultingDoctors.map(doctor => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onSelectDoctor={() => {
                  setSelectedDoctor(doctor.name);
                  setIsModalOpen(true);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Treatments & Orthopedic Services */}
      <section style={{ padding: '4rem 0', backgroundColor: '#ffffff', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 2.75rem auto' }}>
            <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
              Clinical Pathways &amp; Specialities
            </div>
            <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.75rem' }}>
              {isKandivali
                ? 'Orthopedic Treatments Available at SOS Kandivali'
                : 'Orthopedic Treatment and Specialist Consultation in Madh'}
            </h2>
            <p className="subhead" style={{ margin: '0 auto' }}>
              Explore the core musculoskeletal treatments and specialist consultations supported at this location, linked directly to our clinical pathway guides.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {treatmentLinks.map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#f8fafc',
                  border: '1px solid var(--border-color)',
                  borderRadius: '16px',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--blue-soft)', color: 'var(--blue-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                    <Stethoscope size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '0.6rem' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {item.desc}
                  </p>
                </div>
                <Link
                  to={item.path}
                  style={{ color: 'var(--blue-brand)', fontWeight: 700, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', textDecoration: 'none' }}
                >
                  <span>{item.cta}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Facilities (Kandivali) OR Consultation Timings & Info (Madh/Malad) */}
      <section style={{ padding: '4rem 0', backgroundColor: 'var(--bg-subtle)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          {isKandivali ? (
            <>
              <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2.75rem auto' }}>
                <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
                  Verified Clinic Environment
                </div>
                <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.75rem' }}>
                  Facilities Available at SOS Kandivali Orthopedic Centre
                </h2>
                <p className="subhead" style={{ margin: '0 auto' }}>
                  Purpose-built ground-floor consultation clinic in Kandivali West designed for comfortable access for senior citizens, post-op patients, and families.
                </p>
              </div>

              {centre.facilityPhotos && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.25rem' }}>
                  {centre.facilityPhotos.map((photo, idx) => (
                    <div key={idx} style={{ backgroundColor: '#ffffff', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: '0 4px 16px rgba(10, 31, 68, 0.05)' }}>
                      <img
                        src={photo.url}
                        alt={photo.alt}
                        style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
                        loading="lazy"
                      />
                      <div style={{ padding: '0.85rem 1rem', fontWeight: 700, fontSize: '0.86rem', color: 'var(--navy-primary)' }}>
                        {photo.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                {[
                  { title: 'Ground-Floor Patient Entry', desc: 'Located at Shop No. 3, Ground Floor, Mahavir Majesty for easy entry without climbing stairs.' },
                  { title: 'Specialist Consultation Suites', desc: 'Dedicated examination rooms equipped for joint, spine, and ligament assessment.' },
                  { title: 'Fracture & Cast Support', desc: 'Emergency trauma evaluation, splinting, dressing changes, and cast follow-ups.' },
                  { title: 'Home Diagnostic Coordination', desc: 'Direct dispatch desk for 24/7 Home X-Ray, physiotherapy, and bedside nursing across Mumbai.' }
                ].map((fac, idx) => (
                  <div key={idx} style={{ backgroundColor: '#ffffff', borderRadius: '14px', padding: '1.35rem', border: '1px solid var(--border-color)' }}>
                    <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '0.4rem' }}>{fac.title}</h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>{fac.desc}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2.5rem auto' }}>
                <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
                  Outreach Clinic Schedule &amp; Booking
                </div>
                <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.75rem' }}>
                  Consultation Timings and Appointment Information
                </h2>
                <p className="subhead" style={{ margin: '0 auto' }}>
                  Prior appointment scheduling ensures your orthopedic specialist is available at our Madh, Malad outreach clinic without unnecessary travel or waiting.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', maxWidth: '1040px', margin: '0 auto' }}>
                <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--border-color)' }}>
                  <Clock size={22} color="var(--blue-brand)" style={{ marginBottom: '0.75rem' }} />
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '0.4rem' }}>Consultation Hours</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                    {centre.timings}. Same-day appointment slots coordinated via central desk.
                  </p>
                </div>

                <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--border-color)' }}>
                  <Users size={22} color="var(--blue-brand)" style={{ marginBottom: '0.75rem' }} />
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '0.4rem' }}>Consulting Surgeons</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                    Consultations led by Dr. Maulik A. Joshi, Dr. Shobit Nitin Deshmukh, and Dr. Omkar Rashinkar by scheduled booking.
                  </p>
                </div>

                <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '1.5rem', border: '1px solid var(--border-color)' }}>
                  <Calendar size={22} color="var(--blue-brand)" style={{ marginBottom: '0.75rem' }} />
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '0.4rem' }}>Prior Appointment Recommended</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                    Because Madh / Malad operates as a specialist outreach clinic, please call {centre.phone} or book via WhatsApp beforehand.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Section 6: Location & Directions */}
      <section style={{ padding: '4rem 0', backgroundColor: '#ffffff', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', alignItems: 'center' }} className="centre-detail-map-grid">
            <div>
              <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
                Verified Location &amp; Directions
              </div>
              <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '1rem' }}>
                {isKandivali
                  ? 'Where Is SOS Orthopedic Clinic Located in Kandivali West?'
                  : 'Where Is SOS Orthopedic Outreach Clinic Located in Madh, Malad?'}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                {centre.directionsInfo}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                  <MapPin size={18} color="var(--blue-brand)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--navy-primary)' }}>Full Clinic Address</strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{centre.address}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                  <Navigation size={18} color="var(--blue-brand)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--navy-primary)' }}>Landmark</strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{centre.landmark}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                  <Clock size={18} color="var(--blue-brand)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--navy-primary)' }}>Consultation Timings</strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{centre.timings}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                  <Phone size={18} color="var(--blue-brand)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--navy-primary)' }}>Helpline &amp; Appointments</strong>
                    <a href={`tel:${centre.phone}`} style={{ fontSize: '0.95rem', color: 'var(--blue-brand)', fontWeight: 800, textDecoration: 'none' }}>{centre.phone}</a>
                  </div>
                </div>
              </div>

              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-md"
                style={{ gap: '0.45rem', display: 'inline-flex' }}
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={15} />
              </a>
            </div>

            <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: '0 10px 30px rgba(10, 31, 68, 0.08)', height: '380px' }}>
              <iframe
                src={centre.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Google Map for ${centre.name}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: FAQs */}
      <section style={{ padding: '4rem 0', backgroundColor: 'var(--bg-subtle)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
              <HelpCircle size={13} style={{ marginRight: '4px' }} /> Patient Questions
            </div>
            <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.5rem' }}>
              Frequently Asked Questions
            </h2>
            <p className="subhead" style={{ margin: '0 auto' }}>
              Verified clinic details regarding consultations, directions, and appointments.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {centre.localFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid var(--border-color)',
                    borderRadius: '14px',
                    overflow: 'hidden'
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '1.2rem 1.4rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      background: isOpen ? '#f8fafc' : '#ffffff',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'inherit'
                    }}
                  >
                    <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-primary)' }}>{faq.question}</span>
                    {isOpen ? <ChevronUp size={18} color="var(--blue-brand)" /> : <ChevronDown size={18} color="var(--text-secondary)" />}
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 1.4rem 1.25rem 1.4rem', backgroundColor: '#f8fafc', fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Final CTA */}
      <section style={{ padding: '4rem 0', background: 'linear-gradient(135deg, #07152e 0%, #0a2550 100%)', color: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '920px', margin: '0 auto', textAlign: 'center' }}>
          <div className="badge-tag" style={{ marginBottom: '1rem', backgroundColor: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
            <Activity size={13} style={{ marginRight: '4px' }} /> Priority Appointments
          </div>
          <h2 className="heading-lg" style={{ color: '#ffffff', marginBottom: '0.85rem' }}>
            {isKandivali
              ? 'Book an Orthopedic Consultation at SOS Kandivali West'
              : 'Book Your Orthopedic Consultation in Madh, Malad'}
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '1.02rem', lineHeight: 1.65, maxWidth: '680px', margin: '0 auto 1.25rem auto' }}>
            {centre.address} &bull; {centre.timings}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                setSelectedDoctor('');
                setIsModalOpen(true);
              }}
              className="btn btn-primary btn-lg"
              style={{ gap: '0.5rem' }}
            >
              <Calendar size={18} /> Book Appointment
            </button>
            <a
              href={`tel:${centre.phone}`}
              className="btn btn-secondary btn-lg"
              style={{ gap: '0.5rem', backgroundColor: '#ffffff', color: 'var(--navy-primary)' }}
            >
              <Phone size={18} /> Call {centre.phone}
            </a>
            <a
              href={`https://wa.me/${centre.whatsapp}?text=${encodeURIComponent(`Hello SOS ${centre.name}, I would like to book an orthopedic consultation.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
              style={{ gap: '0.5rem' }}
            >
              <FaWhatsapp size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultDoctor={selectedDoctor}
        defaultCentre={centre.name}
      />

      <style>{`
        @media (max-width: 900px) {
          .centre-detail-hero-grid,
          .centre-detail-about-grid,
          .centre-detail-map-grid {
            grid-template-columns: 1fr !important;
            gap: 1.75rem !important;
          }
        }
      `}</style>
    </>
  );
};

export default CentreDetail;
