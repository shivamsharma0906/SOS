import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  MapPin, Phone, Clock, ShieldCheck, CheckCircle2, Calendar,
  ArrowRight, ChevronRight, ChevronDown, ChevronUp, ExternalLink,
  Stethoscope, Building2, Navigation, HelpCircle, Users, Activity,
  Star, Layers, Award, HeartPulse, Zap, Camera, Copy, Check
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SEOHead } from '../components/SEOHead';
import { DoctorCard } from '../components/DoctorCard';
import { AppointmentModal } from '../components/AppointmentModal';
import { MedicalCrossMotif } from '../components/DecorativeMotif';
import { centresData } from '../data/centres';
import { doctorsData } from '../data/doctors';
import { BUSINESS_INFO } from '../config/business';

interface TreatmentItem {
  title: string;
  desc: string;
  path: string;
  cta: string;
  icon: 'joint' | 'acl' | 'spine' | 'sports';
  tag: string;
}

export const CentreDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<string>('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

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
  const googleMapsDirectionsUrl =
    centre.mapDirectionsUrl ||
    `https://maps.google.com/?q=${encodeURIComponent(`${centre.name} ${centre.address}`)}`;
  const whatsappUrl = `https://wa.me/${centre.whatsapp}?text=${encodeURIComponent(`Hello SOS ${centre.name}, I would like to book an orthopedic consultation.`)}`;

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
        "openingHoursSpecification": isKandivali
          ? [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "08:00",
                "closes": "22:00"
              }
            ]
          : [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Thursday"],
                "opens": "12:00",
                "closes": "13:00"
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

  const treatmentLinks: TreatmentItem[] = isKandivali
    ? [
        {
          title: 'Knee and Hip Replacement Surgery',
          desc: 'Consultant evaluation for osteoarthritis, joint preservation therapies, total knee replacement surgery, and hip replacement care with precision surgical planning.',
          path: '/services/joint-replacement',
          cta: 'Explore Joint Replacement Surgery',
          icon: 'joint',
          tag: 'Arthroplasty'
        },
        {
          title: 'ACL and Ligament Injury Treatment',
          desc: 'Dedicated knee stability assessment and keyhole arthroscopic ACL ligament surgery and meniscus repair for sports and everyday twisting injuries.',
          path: '/services/acl-ligament',
          cta: 'Explore ACL & Ligament Treatment',
          icon: 'acl',
          tag: 'Keyhole Surgery'
        },
        {
          title: 'Spine Care and Back Pain Treatment',
          desc: 'Consult a spine specialist in Mumbai for slipped disc treatment, sciatica relief, postural back pain management, and targeted spinal decompression.',
          path: '/services/spine-care',
          cta: 'Explore Spine Care & Back Pain',
          icon: 'spine',
          tag: 'Spine Unit'
        },
        {
          title: 'Sports Injury Treatment',
          desc: 'Structured evaluation and ligament injury treatment for frozen shoulder, rotator cuff tears, ankle sprains, and athletic overuse conditions.',
          path: '/services/sports-injury',
          cta: 'Explore Sports Injury Care',
          icon: 'sports',
          tag: 'Rehab & Sports'
        }
      ]
    : [
        {
          title: 'Knee Pain and Knee Replacement Consultation',
          desc: 'Specialist assessment for persistent knee arthritis, total knee replacement surgery planning, and non-surgical joint preservation options in Madh.',
          path: '/services/joint-replacement',
          cta: 'View Knee Replacement Options',
          icon: 'joint',
          tag: 'Knee Care'
        },
        {
          title: 'Hip Pain and Hip Replacement Consultation',
          desc: 'Clinical evaluation for groin stiffness, avascular necrosis (AVN), and hip replacement surgery consultations close to home in Madh, Malad.',
          path: '/services/joint-replacement',
          cta: 'View Hip Care & Replacement',
          icon: 'joint',
          tag: 'Hip Care'
        },
        {
          title: 'ACL and Ligament Injuries',
          desc: 'Initial assessment for knee instability, ligament injury treatment, meniscus tears, and minimally invasive ACL ligament surgery pathways.',
          path: '/services/acl-ligament',
          cta: 'View ACL & Ligament Care',
          icon: 'acl',
          tag: 'Ligaments'
        },
        {
          title: 'Spine Care and Back Pain',
          desc: 'Consultations with a spine specialist for slipped disc treatment, radiating leg sciatica, and conservative back pain treatment protocols.',
          path: '/services/spine-care',
          cta: 'View Spine Care Services',
          icon: 'spine',
          tag: 'Spine OPD'
        },
        {
          title: 'Sports Injury Consultation',
          desc: 'Targeted orthopedic treatment in Madh for shoulder pain, ankle sprains, tendonitis, and sports rehabilitation follow-ups.',
          path: '/services/sports-injury',
          cta: 'View Sports Injury Care',
          icon: 'sports',
          tag: 'Sports Med'
        }
      ];

  const renderTreatmentIcon = (icon: TreatmentItem['icon']) => {
    switch (icon) {
      case 'acl':
        return <Activity size={20} />;
      case 'spine':
        return <Layers size={20} />;
      case 'sports':
        return <Award size={20} />;
      default:
        return <Stethoscope size={20} />;
    }
  };

  const handleCopyAddress = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(`${centre.name}, ${centre.address}`);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2400);
    }
  };

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
      />

      {/* Breadcrumbs */}
      <div style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', padding: '0.7rem 0', fontSize: '0.82rem' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
            <Link to="/" style={{ color: 'var(--navy-primary)', fontWeight: 600, textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={14} color="#94a3b8" />
            <Link to="/centres" style={{ color: 'var(--navy-primary)', fontWeight: 600, textDecoration: 'none' }}>Mumbai Centres</Link>
            <ChevronRight size={14} color="#94a3b8" />
            <span style={{ color: 'var(--blue-brand-text, #0369a1)', fontWeight: 700 }}>{isKandivali ? 'Kandivali West Centre' : 'Madh, Malad Outreach'}</span>
          </div>
          <Link
            to={isKandivali ? '/centres/madh-malad' : '/centres/kandivali-west'}
            style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
          >
            <span>Switch to {isKandivali ? 'Madh / Malad Outreach' : 'Kandivali West Centre'}</span>
            <ArrowRight size={13} color="var(--blue-brand)" />
          </Link>
        </div>
      </div>

      {/* Section 1: Hero Section (Aligned with site-wide centered editorial hero + verified card grid) */}
      <section
        className="page-hero-section cd-hero-section"
        style={{
          position: 'relative',
          padding: '3.5rem 0 3.5rem 0',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-color)'
        }}
      >
        <MedicalCrossMotif size={65} top="8%" left="4%" opacity={0.04} />
        <MedicalCrossMotif size={75} bottom="10%" right="5%" opacity={0.03} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Centered Hero Header matching site-wide pages */}
          <div style={{ textAlign: 'center', maxWidth: '860px', margin: '0 auto 2.75rem auto' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                backgroundColor: 'var(--blue-soft)',
                color: 'var(--blue-brand-text, #0369a1)',
                padding: '0.35rem 0.95rem',
                borderRadius: 'var(--radius-pill)',
                fontSize: '0.82rem',
                fontWeight: 700,
                border: '1px solid rgba(2, 132, 199, 0.25)',
                marginBottom: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              <MapPin size={15} aria-hidden="true" />
              <span>{isOutreach ? 'Official Orthopedic Outreach Clinic • Madh, Malad' : 'Primary Operational Orthopedic Centre • Kandivali West'}</span>
            </div>

            <h1 className="heading-xl" style={{ color: 'var(--navy-primary)', marginBottom: '0.85rem', lineHeight: 1.15 }}>
              {isKandivali ? (
                <>
                  Orthopedic Doctor and Clinic in{' '}
                  <span style={{ color: 'var(--blue-brand)' }}>Kandivali West, Mumbai</span>
                </>
              ) : (
                <>
                  Orthopedic Doctor and Consultation in{' '}
                  <span style={{ color: 'var(--blue-brand)' }}>Madh, Malad – SOS</span>
                </>
              )}
            </h1>

            <p className="subhead" style={{ color: 'var(--text-secondary)', margin: '0 auto', maxWidth: '760px', fontSize: '1.05rem', lineHeight: 1.65 }}>
              {isKandivali
                ? 'Welcome to SOS Speciality Orthopedic Clinic in Kandivali West — our primary orthopedic centre in Mumbai offering specialist bone, joint, spine, and sports injury consultations alongside diagnostic evaluation and post-surgical rehabilitation.'
                : 'Welcome to the SOS Speciality Orthopedic Outreach Clinic in Madh, Malad — providing convenient local consultations with experienced orthopedic doctors for residents across Madh Island and Malad West.'}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.08fr 0.92fr', gap: '2.5rem', alignItems: 'center', textAlign: 'left' }} className="centre-detail-hero-grid">
            {/* Left Copy & Verified NAP */}
            <div style={{ textAlign: 'left' }}>

              {/* Verified Clinic Info Card */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  borderRadius: '16px',
                  padding: '1.1rem 1.25rem',
                  marginBottom: '1.65rem',
                  boxShadow: '0 10px 28px -8px rgba(10, 31, 68, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem' }}>
                  <span style={{ width: '32px', height: '32px', borderRadius: '9px', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={16} color="var(--blue-brand)" />
                  </span>
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#64748b', marginBottom: '0.1rem' }}>
                      Verified Clinic Address
                    </div>
                    <div style={{ fontSize: '0.92rem', color: 'var(--navy-primary)', fontWeight: 700, lineHeight: 1.4 }}>
                      {centre.address}
                    </div>
                  </div>
                </div>

                <div style={{ height: '1px', backgroundColor: '#f1f5f9' }} />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <span style={{ width: '32px', height: '32px', borderRadius: '9px', backgroundColor: '#f0fdfa', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Clock size={16} color="#0f766e" />
                    </span>
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#64748b' }}>
                        {isKandivali ? 'OPD Consultation Hours' : 'Doctor Availability'}
                      </div>
                      {isKandivali ? (
                        <div style={{ fontSize: '0.86rem', color: 'var(--navy-primary)', fontWeight: 700 }}>
                          {centre.timings}
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', marginTop: '0.2rem' }}>
                          <div style={{ fontSize: '0.86rem', color: '#0f766e', fontWeight: 800 }}>
                            Thursday: 12:00 PM – 1:00 PM (Doctor available)
                          </div>
                          <div style={{ fontSize: '0.82rem', color: '#b45309', fontWeight: 700 }}>
                            All other days: By appointment only
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.3rem 0.65rem', borderRadius: '999px', backgroundColor: '#fffbeb', border: '1px solid #fde68a', fontSize: '0.76rem', fontWeight: 800, color: '#b45309' }}>
                    <Star size={13} fill="#f59e0b" color="#f59e0b" />
                    <span>{centre.googleRating} Google Rating</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="cd-hero-actions" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  onClick={() => {
                    setSelectedDoctor('');
                    setIsModalOpen(true);
                  }}
                  className="btn btn-primary btn-md"
                  style={{ gap: '0.5rem', fontWeight: 800, padding: '0.85rem 1.55rem' }}
                >
                  <Calendar size={17} /> Book Appointment
                </button>

                <a
                  href={`tel:${centre.phone}`}
                  className="btn btn-secondary btn-md"
                  style={{ gap: '0.45rem', fontWeight: 700, padding: '0.85rem 1.35rem' }}
                >
                  <Phone size={16} /> Call {centre.phone}
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-md"
                  style={{ gap: '0.45rem', fontWeight: 700, padding: '0.85rem 1.35rem' }}
                >
                  <WhatsAppIcon size={17} /> WhatsApp
                </a>
              </div>
            </div>

            {/* Right Framed Clinic Visual Card */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  borderRadius: '24px',
                  overflow: 'hidden',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  boxShadow: '0 24px 60px -12px rgba(10, 31, 68, 0.2)',
                  backgroundColor: '#0f172a',
                  position: 'relative'
                }}
              >
                <img
                  className="cd-hero-img"
                  src={centre.photoUrl}
                  alt={isKandivali
                    ? 'SOS Speciality Orthopedic Clinic exterior and consultation centre in Kandivali West, Mumbai'
                    : 'SOS Orthopedic Outreach Clinic consultation room in Madh, Malad, Mumbai'}
                  style={{ width: '100%', height: '410px', objectFit: 'cover', objectPosition: centre.imagePosition || 'center center', display: 'block' }}
                />

                {/* Bottom Overlay Info Bar */}
                <div
                  className="cd-hero-overlay"
                  style={{
                    position: 'absolute',
                    left: '1rem',
                    right: '1rem',
                    bottom: '1rem',
                    backgroundColor: 'rgba(10, 25, 55, 0.86)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    borderRadius: '14px',
                    padding: '0.85rem 1rem',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    color: '#ffffff'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#38bdf8' }}>
                      {isKandivali ? 'Ground Floor Clinic • Wheelchair Friendly' : 'Coastal Outreach Clinic • Prior Booking'}
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff', marginTop: '0.12rem' }}>
                      {centre.landmark}
                    </div>
                  </div>
                  <a
                    href="#location-directions"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      padding: '0.45rem 0.8rem',
                      borderRadius: '999px',
                      backgroundColor: 'rgba(255, 255, 255, 0.14)',
                      color: '#ffffff',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      whiteSpace: 'nowrap',
                      flexShrink: 0
                    }}
                  >
                    <Navigation size={12} /> Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: About the Centre / Outreach Clinic */}
      <section className="cd-section" style={{ padding: '4.5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '3rem', alignItems: 'start' }} className="centre-detail-about-grid">
            <div>
              <div className="badge-tag" style={{ marginBottom: '0.85rem' }}>
                {isKandivali ? 'Centre Overview' : 'Outreach Consultation Model'}
              </div>
              <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '1.1rem' }}>
                {isKandivali ? (
                  <>
                    Orthopedic Consultation &amp; Treatment at{' '}
                    <span style={{ color: 'var(--blue-brand)' }}>SOS Kandivali West</span>
                  </>
                ) : (
                  <>
                    Orthopedic Consultation at{' '}
                    <span style={{ color: 'var(--blue-brand)' }}>SOS Madh / Malad Outreach</span>
                  </>
                )}
              </h2>
              <p style={{ color: '#475569', fontSize: '1.02rem', lineHeight: 1.78, marginBottom: '1.2rem' }}>
                {centre.localOverview}
              </p>
              <p style={{ color: '#475569', fontSize: '0.97rem', lineHeight: 1.75, marginBottom: '1.6rem' }}>
                {isKandivali
                  ? 'Patients visit our Kandivali West orthopedic clinic for chronic knee and hip pain, lumbar disc and sciatica evaluation, sports ligament tears, pediatric bone injuries, and fracture management. Our orthopedic surgeons prioritize evidence-based conservative care before advising surgical intervention.'
                  : 'As a dedicated outreach clinic, the Madh, Malad facility focuses on scheduled outpatient orthopedic consultations, clinical exams, second opinions, and post-operative follow-ups. When comprehensive hospital procedures, advanced imaging workflows, or surgical facilities are required, care is seamlessly coordinated with our primary SOS centre in Kandivali West.'}
              </p>

              {/* Quick Trust Metric Pills */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.85rem', marginBottom: isOutreach ? '1.5rem' : 0 }} className="centre-detail-mini-stats">
                <div style={{ padding: '0.9rem 1rem', borderRadius: '14px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--navy-primary)' }}>3 Surgeons</div>
                  <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600 }}>Specialist Orthopedic OPD</div>
                </div>
                <div style={{ padding: '0.9rem 1rem', borderRadius: '14px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--navy-primary)' }}>
                    {isKandivali ? '8 AM – 10 PM' : 'Thu 12–1 PM'}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600 }}>
                    {isKandivali ? 'Mon – Sat & Sun OPD' : 'Other Days: By Appointment'}
                  </div>
                </div>
                <div style={{ padding: '0.9rem 1rem', borderRadius: '14px', backgroundColor: '#f0f9ff', border: '1px solid #bae6fd' }}>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0369a1' }}>20–30 min</div>
                  <div style={{ fontSize: '0.76rem', color: '#0369a1', fontWeight: 600 }}>24/7 Home X-Ray Dispatch</div>
                </div>
              </div>

              {isOutreach && (
                <div
                  style={{
                    backgroundColor: '#fffbeb',
                    border: '1px solid #fde68a',
                    borderLeft: '4px solid #d97706',
                    borderRadius: '14px',
                    padding: '1.15rem 1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem'
                  }}
                >
                  <strong style={{ color: '#92400e', fontSize: '0.94rem' }}>
                    Outreach Clinic vs. Primary Kandivali Centre
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: '#78350f', lineHeight: 1.6 }}>
                    Madh / Malad serves as a neighborhood outreach unit for specialist OPD assessments, X-ray reviews, and post-operative follow-ups. For primary surgical planning and multi-room clinical suites, care connects seamlessly to our{' '}
                    <Link to="/centres/kandivali-west" style={{ color: '#0369a1', fontWeight: 700, textDecoration: 'underline' }}>
                      Kandivali West Orthopedic Centre
                    </Link>.
                  </p>
                </div>
              )}
            </div>

            {/* Key Capabilities Elevated Card */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '22px',
                border: '1px solid rgba(15, 23, 42, 0.08)',
                boxShadow: '0 16px 40px -12px rgba(10, 31, 68, 0.1)',
                overflow: 'hidden'
              }}
            >
              <div
                className="cd-cap-header"
                style={{
                  background: 'linear-gradient(135deg, #0a1f44 0%, #0f3460 100%)',
                  padding: '1.35rem 1.75rem',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}
              >
                <span style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: 'rgba(56, 189, 248, 0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Building2 size={20} color="#38bdf8" />
                </span>
                <div>
                  <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: '#93c5fd', fontWeight: 700 }}>
                    {isKandivali ? 'Primary Centre Scope' : 'Outreach Care Scope'}
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                    {isKandivali ? 'Clinical Services at Kandivali West' : 'Consultation Scope at Madh, Malad'}
                  </h3>
                </div>
              </div>

              <div className="cd-cap-body" style={{ padding: '1.6rem 1.75rem' }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {centre.features.map((feat, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontSize: '0.93rem', color: 'var(--navy-primary)', fontWeight: 600 }}>
                      <CheckCircle2 size={18} color="var(--blue-brand)" style={{ flexShrink: 0 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', borderTop: '1px solid #f1f5f9', paddingTop: '1.15rem' }}>
                  <Link
                    to="/services"
                    className="centre-quick-link"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.72rem 0.95rem',
                      borderRadius: '12px',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      color: 'var(--navy-primary)',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      textDecoration: 'none'
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                      <HeartPulse size={16} color="var(--blue-brand)" />
                      Explore All Orthopedic Services
                    </span>
                    <ArrowRight size={15} color="var(--blue-brand)" />
                  </Link>

                  <Link
                    to="/services/x-ray-services-at-home"
                    className="centre-quick-link"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.72rem 0.95rem',
                      borderRadius: '12px',
                      backgroundColor: '#f0f9ff',
                      border: '1px solid #bae6fd',
                      color: '#0369a1',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      textDecoration: 'none'
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Zap size={16} color="#0284c7" />
                      24/7 Home Digital X-Ray Dispatch
                    </span>
                    <ArrowRight size={15} color="#0284c7" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Orthopedic Doctors and Specialists */}
      <section className="cd-section" style={{ padding: '4.5rem 0', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div className="container">
          <div className="cd-doctors-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <div>
              <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
                Specialist Medical Team
              </div>
              <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.45rem' }}>
                {isKandivali ? (
                  <>
                    Consult Experienced Orthopedic Doctors in{' '}
                    <span style={{ color: 'var(--blue-brand)' }}>Kandivali West</span>
                  </>
                ) : (
                  <>
                    Consult an Orthopedic Doctor or Surgeon in{' '}
                    <span style={{ color: 'var(--blue-brand)' }}>Madh, Malad</span>
                  </>
                )}
              </h2>
              <p className="subhead" style={{ margin: 0, maxWidth: '680px' }}>
                Consultant orthopedic surgeons with super-specialized fellowships in robotic joint replacement, trauma reconstruction, arthroscopy, and minimally invasive spine care.
              </p>
            </div>
            <Link to="/doctors" className="btn btn-secondary btn-md" style={{ gap: '0.4rem' }}>
              View All Doctors <ArrowRight size={15} />
            </Link>
          </div>

          <div
            className="centre-detail-doctors-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1.5rem' }}
          >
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
      <section className="cd-section" style={{ padding: '4.5rem 0', backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem auto' }}>
            <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
              Clinical Pathways &amp; Specialities
            </div>
            <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.75rem' }}>
              {isKandivali ? (
                <>
                  Orthopedic Treatments Available at{' '}
                  <span style={{ color: 'var(--blue-brand)' }}>SOS Kandivali</span>
                </>
              ) : (
                <>
                  Orthopedic Treatment &amp; Consultation in{' '}
                  <span style={{ color: 'var(--blue-brand)' }}>Madh, Malad</span>
                </>
              )}
            </h2>
            <p className="subhead" style={{ margin: '0 auto' }}>
              Explore the core musculoskeletal treatments and specialist consultations supported at this location, linked directly to our clinical pathway guides.
            </p>
          </div>

          <div
            className={isKandivali ? 'centre-detail-treatments-4' : 'centre-detail-treatments-5'}
            style={{
              display: 'grid',
              gridTemplateColumns: isKandivali ? 'repeat(2, minmax(0, 1fr))' : 'repeat(6, minmax(0, 1fr))',
              gap: '1.5rem'
            }}
          >
            {treatmentLinks.map((item, idx) => {
              const spanStyle = !isKandivali
                ? { gridColumn: idx < 3 ? 'span 2' : 'span 3' }
                : undefined;

              return (
                <div
                  key={idx}
                  className="centre-card-hover cd-treatment-card"
                  style={{
                    ...spanStyle,
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '18px',
                    padding: '1.85rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 6px 20px -8px rgba(10, 31, 68, 0.08)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.1rem' }}>
                      <span
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '12px',
                          backgroundColor: '#eff6ff',
                          color: 'var(--blue-brand)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {renderTreatmentIcon(item.icon)}
                      </span>
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '999px',
                          backgroundColor: '#f1f5f9',
                          color: '#475569'
                        }}
                      >
                        {item.tag}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.16rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '0.65rem', lineHeight: 1.3 }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.65, marginBottom: '1.4rem' }}>
                      {item.desc}
                    </p>
                  </div>

                  <Link
                    to={item.path}
                    style={{
                      color: 'var(--blue-brand-text, #0369a1)',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      textDecoration: 'none',
                      paddingTop: '0.9rem',
                      borderTop: '1px solid #f1f5f9'
                    }}
                  >
                    <span>{item.cta}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Facilities (Kandivali) OR Consultation Timings & Info (Madh/Malad) */}
      <section className="cd-section" style={{ padding: '4.5rem 0', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div className="container">
          {isKandivali ? (
            <>
              <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 3rem auto' }}>
                <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
                  Verified Clinic Environment
                </div>
                <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.75rem' }}>
                  Facilities Available at{' '}
                  <span style={{ color: 'var(--blue-brand)' }}>SOS Kandivali Centre</span>
                </h2>
                <p className="subhead" style={{ margin: '0 auto' }}>
                  Purpose-built ground-floor consultation clinic in Kandivali West designed for comfortable access for senior citizens, post-op patients, and families.
                </p>
              </div>

              {centre.facilityPhotos && (
                <div
                  className="centre-detail-gallery-3"
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1.5rem', marginBottom: '2.25rem' }}
                >
                  {centre.facilityPhotos.map((photo, idx) => (
                    <div
                      key={idx}
                      className="centre-card-hover"
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '18px',
                        overflow: 'hidden',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 8px 24px -8px rgba(10, 31, 68, 0.08)',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                      }}
                    >
                      <div style={{ overflow: 'hidden', position: 'relative' }}>
                        <img
                          src={photo.url}
                          alt={photo.alt}
                          style={{
                            width: '100%',
                            height: '235px',
                            objectFit: 'cover',
                            objectPosition: photo.objectPosition || 'center center',
                            display: 'block'
                          }}
                          loading="lazy"
                          decoding="async"
                        />
                        <span
                          style={{
                            position: 'absolute',
                            top: '0.75rem',
                            left: '0.75rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            backgroundColor: 'rgba(10, 25, 55, 0.78)',
                            color: '#ffffff',
                            padding: '0.24rem 0.6rem',
                            borderRadius: '999px',
                            fontSize: '0.68rem',
                            fontWeight: 700
                          }}
                        >
                          <Camera size={11} /> Clinic Space
                        </span>
                      </div>
                      <div style={{ padding: '0.95rem 1.15rem', fontWeight: 700, fontSize: '0.88rem', color: 'var(--navy-primary)' }}>
                        {photo.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div
                className="centre-detail-facilities-4"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '1.25rem' }}
              >
                {[
                  { title: 'Ground-Floor Patient Entry', desc: 'Located at Shop No. 3, Ground Floor, Mahavir Majesty for easy entry without climbing stairs.', icon: Building2 },
                  { title: 'Specialist Consultation Suites', desc: 'Dedicated examination rooms equipped for joint, spine, and ligament assessment.', icon: Stethoscope },
                  { title: 'Fracture & Cast Support', desc: 'Emergency trauma evaluation, splinting, dressing changes, and cast follow-ups.', icon: ShieldCheck },
                  { title: 'Home Diagnostic Coordination', desc: 'Direct dispatch desk for 24/7 Home X-Ray, physiotherapy, and bedside nursing across Mumbai.', icon: Navigation }
                ].map((fac, idx) => {
                  const IconComp = fac.icon;
                  return (
                    <div key={idx} style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '1.45rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 14px rgba(10, 31, 68, 0.04)' }}>
                      <span style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#eff6ff', color: 'var(--blue-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.85rem' }}>
                        <IconComp size={18} />
                      </span>
                      <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '0.4rem' }}>{fac.title}</h3>
                      <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.58, margin: 0 }}>{fac.desc}</p>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 3rem auto' }}>
                <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
                  Outreach Clinic Schedule &amp; Booking
                </div>
                <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.75rem' }}>
                  Consultation Timings &amp;{' '}
                  <span style={{ color: 'var(--blue-brand)' }}>Appointment Information</span>
                </h2>
                <p className="subhead" style={{ margin: '0 auto' }}>
                  Prior appointment scheduling ensures your orthopedic specialist is available at our Madh, Malad outreach clinic without unnecessary travel or waiting.
                </p>
              </div>

              <div
                className="centre-detail-doctors-grid"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1.5rem', maxWidth: '1080px', margin: '0 auto 1.75rem auto' }}
              >
                <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '1.75rem', border: '1px solid #e2e8f0', boxShadow: '0 6px 20px -8px rgba(10, 31, 68, 0.07)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ width: '42px', height: '42px', borderRadius: '11px', backgroundColor: '#eff6ff', color: 'var(--blue-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Clock size={20} />
                    </span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569' }}>STEP 01</span>
                  </div>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '0.65rem' }}>Doctor Availability &amp; Timings</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    <div style={{ padding: '0.6rem 0.78rem', borderRadius: '10px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#15803d' }}>
                        Thursday (OPD Clinic)
                      </div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--navy-primary)', marginTop: '0.1rem' }}>
                        12:00 PM – 1:00 PM (Doctor available)
                      </div>
                    </div>
                    <div style={{ padding: '0.6rem 0.78rem', borderRadius: '10px', backgroundColor: '#fffbeb', border: '1px solid #fde68a' }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#b45309' }}>
                        All Other Days
                      </div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#78350f', marginTop: '0.1rem' }}>
                        By appointment only
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '1.75rem', border: '1px solid #e2e8f0', boxShadow: '0 6px 20px -8px rgba(10, 31, 68, 0.07)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ width: '42px', height: '42px', borderRadius: '11px', backgroundColor: '#f0fdfa', color: '#0f766e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Users size={20} />
                    </span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569' }}>STEP 02</span>
                  </div>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '0.45rem' }}>Consulting Surgeons</h3>
                  <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                    Consultations led by Dr. Maulik A. Joshi, Dr. Shobit Nitin Deshmukh, and Dr. Omkar Rashinkar by scheduled booking.
                  </p>
                </div>

                <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '1.75rem', border: '1px solid #e2e8f0', boxShadow: '0 6px 20px -8px rgba(10, 31, 68, 0.07)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ width: '42px', height: '42px', borderRadius: '11px', backgroundColor: '#fffbeb', color: '#b45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Calendar size={20} />
                    </span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#475569' }}>STEP 03</span>
                  </div>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--navy-primary)', marginBottom: '0.45rem' }}>Appointment Booking</h3>
                  <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, marginBottom: '0.85rem' }}>
                    Doctor consultations run every Thursday (12:00 PM – 1:00 PM); all other days are strictly by appointment only via call or WhatsApp.
                  </p>
                  <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                    <a href={`tel:${centre.phone}`} style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--blue-brand-text, #0369a1)', textDecoration: 'none' }}>
                      Call {centre.phone}
                    </a>
                    <span style={{ color: '#cbd5e1' }}>|</span>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0d6b60', textDecoration: 'none' }}>
                      WhatsApp Booking
                    </a>
                  </div>
                </div>
              </div>

              {centre.facilityPhotos && (
                <div
                  className={centre.facilityPhotos.length >= 3 ? 'centre-detail-gallery-3' : 'centre-detail-treatments-4'}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: centre.facilityPhotos.length >= 3 ? 'repeat(3, minmax(0, 1fr))' : 'repeat(2, minmax(0, 1fr))',
                    gap: '1.5rem',
                    maxWidth: '1120px',
                    margin: '0 auto'
                  }}
                >
                  {centre.facilityPhotos.map((photo, idx) => (
                    <div
                      key={idx}
                      className="centre-card-hover"
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '18px',
                        overflow: 'hidden',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 8px 24px -8px rgba(10, 31, 68, 0.08)',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                      }}
                    >
                      <div style={{ overflow: 'hidden', position: 'relative' }}>
                        <img
                          src={photo.url}
                          alt={photo.alt}
                          style={{
                            width: '100%',
                            height: '235px',
                            objectFit: 'cover',
                            objectPosition: photo.objectPosition || 'center center',
                            display: 'block'
                          }}
                          loading="lazy"
                          decoding="async"
                        />
                        <span
                          style={{
                            position: 'absolute',
                            top: '0.75rem',
                            left: '0.75rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            backgroundColor: 'rgba(10, 25, 55, 0.78)',
                            color: '#ffffff',
                            padding: '0.24rem 0.6rem',
                            borderRadius: '999px',
                            fontSize: '0.68rem',
                            fontWeight: 700
                          }}
                        >
                          <Camera size={11} /> Outreach Space
                        </span>
                      </div>
                      <div style={{ padding: '0.95rem 1.15rem', fontWeight: 700, fontSize: '0.88rem', color: 'var(--navy-primary)' }}>
                        {photo.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Section 6: Location & Directions */}
      <section id="location-directions" className="cd-section" style={{ padding: '4.5rem 0', backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 2.75rem auto' }}>
            <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
              Verified Location &amp; Directions
            </div>
            <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.65rem' }}>
              {isKandivali ? (
                <>
                  Where Is SOS Orthopedic Clinic Located in{' '}
                  <span style={{ color: 'var(--blue-brand)' }}>Kandivali West?</span>
                </>
              ) : (
                <>
                  Where Is SOS Outreach Clinic Located in{' '}
                  <span style={{ color: 'var(--blue-brand)' }}>Madh, Malad?</span>
                </>
              )}
            </h2>
            <p className="subhead" style={{ margin: '0 auto', fontSize: '1rem' }}>
              {centre.directionsInfo}
            </p>
          </div>

          <div
            className="centre-detail-map-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.05fr',
              borderRadius: '22px',
              overflow: 'hidden',
              backgroundColor: '#ffffff',
              border: '1px solid rgba(15, 23, 42, 0.09)',
              boxShadow: '0 18px 46px -14px rgba(10, 31, 68, 0.12)'
            }}
          >
            {/* Left Details Panel */}
            <div className="cd-map-info" style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.75rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                  <span style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={18} color="var(--blue-brand)" />
                  </span>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: '0.15rem' }}>
                      Full Clinic Address
                    </strong>
                    <span style={{ fontSize: '0.95rem', color: 'var(--navy-primary)', fontWeight: 700, lineHeight: 1.45 }}>
                      {centre.address}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                  <span style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Navigation size={17} color="var(--blue-brand)" />
                  </span>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: '0.15rem' }}>
                      Nearby Landmark
                    </strong>
                    <span style={{ fontSize: '0.92rem', color: '#475569', fontWeight: 600 }}>{centre.landmark}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                  <span style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#f0fdfa', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Clock size={17} color="#0f766e" />
                  </span>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: '0.15rem' }}>
                      Consultation Timings
                    </strong>
                    <span style={{ fontSize: '0.92rem', color: '#475569', fontWeight: 600 }}>{centre.timings}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                  <span style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={17} color="var(--blue-brand)" />
                  </span>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: '0.15rem' }}>
                      Helpline &amp; Appointments
                    </strong>
                    <a href={`tel:${centre.phone}`} style={{ fontSize: '1.02rem', color: 'var(--blue-brand-text, #0369a1)', fontWeight: 800, textDecoration: 'none' }}>
                      {centre.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="cd-map-actions" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-md"
                  style={{ gap: '0.45rem', display: 'inline-flex', padding: '0.8rem 1.4rem' }}
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink size={15} />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="btn btn-secondary btn-md"
                  style={{ gap: '0.45rem', display: 'inline-flex', padding: '0.8rem 1.2rem' }}
                >
                  {copiedAddress ? <Check size={15} color="#15803d" /> : <Copy size={15} />}
                  <span>{copiedAddress ? 'Address Copied' : 'Copy Address'}</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Map Embed */}
            <div className="cd-map-frame-wrap" style={{ minHeight: '420px', backgroundColor: '#e2e8f0' }}>
              <iframe
                className="cd-map-iframe"
                src={centre.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block', minHeight: '420px' }}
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
      <section className="cd-section" style={{ padding: '4.5rem 0', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div className="badge-tag" style={{ marginBottom: '0.75rem' }}>
              <HelpCircle size={13} style={{ marginRight: '4px' }} /> Patient Questions
            </div>
            <h2 className="heading-lg" style={{ color: 'var(--navy-primary)', marginBottom: '0.5rem' }}>
              Frequently Asked <span style={{ color: 'var(--blue-brand)' }}>Questions</span>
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
                    border: isOpen ? '1px solid rgba(2, 132, 199, 0.35)' : '1px solid #e2e8f0',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: isOpen ? '0 8px 22px -8px rgba(2, 132, 199, 0.14)' : 'none',
                    transition: 'border-color 0.18s ease, box-shadow 0.18s ease'
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="cd-faq-btn"
                    style={{
                      width: '100%',
                      padding: '1.25rem 1.45rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      background: isOpen ? '#f0f9ff' : '#ffffff',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'inherit'
                    }}
                  >
                    <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-primary)' }}>{faq.question}</span>
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        backgroundColor: isOpen ? 'var(--blue-brand)' : '#f1f5f9',
                        color: isOpen ? '#ffffff' : '#475569',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="cd-faq-answer" style={{ padding: '0.9rem 1.45rem 1.3rem 1.45rem', backgroundColor: '#ffffff', fontSize: '0.93rem', color: '#475569', lineHeight: 1.68, borderTop: '1px solid #e0f2fe' }}>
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
      <section
        className="cd-section"
        style={{
          padding: '4.5rem 0',
          background: 'radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.15) 0%, transparent 45%), linear-gradient(135deg, #07152e 0%, #0a2550 100%)',
          color: '#ffffff'
        }}
      >
        <div className="container" style={{ maxWidth: '920px', margin: '0 auto', textAlign: 'center' }}>
          <div className="badge-tag" style={{ marginBottom: '1rem', backgroundColor: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
            <Activity size={13} style={{ marginRight: '4px' }} /> Priority Appointments
          </div>
          <h2 className="heading-lg" style={{ color: '#ffffff', marginBottom: '0.85rem' }}>
            {isKandivali ? (
              <>
                Book an Orthopedic Consultation at{' '}
                <span style={{ color: '#38bdf8' }}>SOS Kandivali West</span>
              </>
            ) : (
              <>
                Book Your Orthopedic Consultation in{' '}
                <span style={{ color: '#38bdf8' }}>Madh, Malad</span>
              </>
            )}
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '1.02rem', lineHeight: 1.68, maxWidth: '700px', margin: '0 auto 1.75rem auto' }}>
            {centre.address} &bull; {centre.timings}
          </p>
          <div className="cd-final-cta-btns" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.75rem' }}>
            <button
              onClick={() => {
                setSelectedDoctor('');
                setIsModalOpen(true);
              }}
              className="btn btn-primary btn-lg"
              style={{ gap: '0.5rem', backgroundColor: '#0369a1', borderColor: '#0369a1' }}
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
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
              style={{ gap: '0.5rem', backgroundColor: '#0d6b60', color: '#ffffff', borderColor: '#0d6b60' }}
            >
              <WhatsAppIcon size={18} /> Chat on WhatsApp
            </a>
          </div>

          <Link
            to={isKandivali ? '/centres/madh-malad' : '/centres/kandivali-west'}
            className="cd-switch-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.5rem 1.1rem',
              borderRadius: '999px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#e2e8f0',
              fontSize: '0.84rem',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            <span>
              {isKandivali
                ? 'Closer to Malad? Visit SOS Madh / Malad Outreach Clinic'
                : 'Looking for full diagnostic & surgical suites? Visit SOS Kandivali West Centre'}
            </span>
            <ArrowRight size={14} color="#38bdf8" />
          </Link>
        </div>
      </section>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultDoctor={selectedDoctor}
        defaultCentre={centre.name}
      />

      <style>{`
        .centre-card-hover:hover {
          transform: translateY(-3px);
          box-shadow: 0 18px 36px -12px rgba(10, 31, 68, 0.14) !important;
          border-color: rgba(2, 132, 199, 0.25) !important;
        }
        .centre-quick-link:hover {
          filter: brightness(0.98);
        }
        @media (max-width: 1024px) {
          .centre-detail-doctors-grid,
          .centre-detail-gallery-3 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .centre-detail-facilities-4 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .centre-detail-treatments-5 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .centre-detail-treatments-5 > div {
            grid-column: span 1 !important;
          }
        }
        @media (max-width: 900px) {
          .centre-detail-hero-grid,
          .centre-detail-about-grid,
          .centre-detail-map-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 768px) {
          .cd-hero-section {
            padding: 2rem 0 2.5rem 0 !important;
          }
          .cd-section {
            padding: 2.75rem 0 !important;
          }
          .cd-hero-img {
            height: 265px !important;
          }
          .cd-hero-overlay {
            left: 0.65rem !important;
            right: 0.65rem !important;
            bottom: 0.65rem !important;
            padding: 0.65rem 0.8rem !important;
            flex-wrap: wrap !important;
          }
          .cd-map-frame-wrap,
          .cd-map-iframe {
            min-height: 280px !important;
            height: 280px !important;
          }
        }
        @media (max-width: 640px) {
          .centre-detail-doctors-grid,
          .centre-detail-gallery-3,
          .centre-detail-treatments-4,
          .centre-detail-treatments-5 {
            grid-template-columns: 1fr !important;
          }
          .centre-detail-facilities-4 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 0.75rem !important;
          }
          .centre-detail-facilities-4 > div {
            padding: 0.95rem 0.85rem !important;
            border-radius: 14px !important;
          }
          .centre-detail-facilities-4 > div > span:first-child {
            width: 34px !important;
            height: 34px !important;
            border-radius: 9px !important;
            margin-bottom: 0.6rem !important;
          }
          .centre-detail-facilities-4 h3 {
            font-size: 0.9rem !important;
            line-height: 1.28 !important;
            margin-bottom: 0.3rem !important;
          }
          .centre-detail-facilities-4 p {
            font-size: 0.74rem !important;
            line-height: 1.42 !important;
          }
          .centre-detail-mini-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 0.65rem !important;
          }
          .centre-detail-mini-stats > div:last-child {
            grid-column: span 2 !important;
          }
          .cd-doctors-header a {
            width: 100% !important;
            justify-content: center !important;
          }
          .cd-cap-header {
            padding: 1.1rem 1.25rem !important;
          }
          .cd-cap-body {
            padding: 1.25rem !important;
          }
          .cd-treatment-card {
            padding: 1.35rem !important;
          }
          .cd-map-info {
            padding: 1.35rem !important;
            gap: 1.25rem !important;
          }
          .cd-faq-btn {
            padding: 1rem 1.1rem !important;
          }
          .cd-faq-btn span:first-child {
            font-size: 0.94rem !important;
          }
          .cd-faq-answer {
            padding: 0.75rem 1.1rem 1.1rem !important;
            font-size: 0.88rem !important;
          }
        }
        @media (max-width: 540px) {
          .cd-hero-img {
            height: 235px !important;
          }
          .cd-hero-actions {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 0.6rem !important;
          }
          .cd-hero-actions button:first-child {
            grid-column: span 2 !important;
            width: 100% !important;
            justify-content: center !important;
          }
          .cd-hero-actions a {
            width: 100% !important;
            justify-content: center !important;
            padding: 0.8rem 0.65rem !important;
            font-size: 0.86rem !important;
          }
          .cd-map-actions,
          .cd-final-cta-btns {
            flex-direction: column !important;
            width: 100% !important;
          }
          .cd-map-actions a,
          .cd-map-actions button,
          .cd-final-cta-btns button,
          .cd-final-cta-btns a {
            width: 100% !important;
            justify-content: center !important;
          }
          .cd-switch-pill {
            padding: 0.6rem 0.95rem !important;
            font-size: 0.78rem !important;
            line-height: 1.4 !important;
            text-align: center !important;
          }
        }
      `}</style>
    </>
  );
};

export default CentreDetail;
