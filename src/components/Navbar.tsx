import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Phone,
  Menu,
  X,
  Calendar,
  MapPin,
  ChevronDown,
  ArrowRight,
  Building2,
  Activity,
  ShieldCheck,
  Layers,
  Award,
  Home,
  HeartPulse,
  Zap,
  Navigation,
  Stethoscope
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { AppointmentModal } from './AppointmentModal';
import { centresData } from '../data/centres';
import { BUSINESS_INFO } from '../config/business';

export const Navbar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openDropdownPath, setOpenDropdownPath] = useState<string | null>(null);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);

  const navbarRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const isVisibleRef = useRef(true);
  const isScrolledRef = useRef(false);
  const ticking = useRef(false);
  const location = useLocation();

  // Efficient Chrome mobile-style scroll listener with requestAnimationFrame
  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const currentScrollY = Math.max(0, window.scrollY);
          const prevScrollY = lastScrollY.current;

          // Update shadow & background styling when scrolled past 20px
          const nextScrolled = currentScrollY > 20;
          if (isScrolledRef.current !== nextScrolled) {
            isScrolledRef.current = nextScrolled;
            setIsScrolled(nextScrolled);
          }

          // 1. Always visible at the very top of the page (or during rubber-band bouncing)
          if (currentScrollY <= 10) {
            if (!isVisibleRef.current) {
              isVisibleRef.current = true;
              setIsVisible(true);
            }
          }
          // 2. Keep visible if mobile drawer is currently open
          else if (mobileMenuOpen) {
            if (!isVisibleRef.current) {
              isVisibleRef.current = true;
              setIsVisible(true);
            }
          }
          // 3. Scroll Down -> Smoothly hide navbar
          else if (currentScrollY > prevScrollY && currentScrollY > 60) {
            if (isVisibleRef.current) {
              isVisibleRef.current = false;
              setIsVisible(false);
            }
          }
          // 4. Scroll Up even slightly -> Smoothly reveal navbar
          else if (currentScrollY < prevScrollY) {
            if (!isVisibleRef.current) {
              isVisibleRef.current = true;
              setIsVisible(true);
            }
          }

          lastScrollY.current = currentScrollY;
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  // Reset navbar to visible and close mobile drawer on route navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    isVisibleRef.current = true;
    setIsVisible(true);
    lastScrollY.current = 0;
  }, [location]);

  interface NavSubLink {
    name: string;
    path: string;
    desc: string;
    group?: 'clinical' | 'home' | 'clinic';
    badge?: string;
    icon?: string;
  }

  interface NavItem {
    name: string;
    path: string;
    subLinks?: NavSubLink[];
  }

  const navLinks: NavItem[] = [
    { name: 'Home', path: '/' },
    { name: 'About SOS', path: '/about' },
    { 
      name: 'Services', 
      path: '/services',
      subLinks: [
        { name: 'Joint Replacement Surgery', path: '/services/joint-replacement', desc: 'Robotic knee & hip arthroplasty', group: 'clinical', icon: 'joint' },
        { name: 'ACL & Ligament Surgery', path: '/services/acl-ligament', desc: 'Keyhole arthroscopic reconstruction', group: 'clinical', icon: 'acl' },
        { name: 'Spine Care & Slipped Disc', path: '/services/spine-care', desc: 'Sciatica relief & spine decompression', group: 'clinical', icon: 'spine' },
        { name: 'Sports Injury & Arthroscopy', path: '/services/sports-injury', desc: 'Shoulder, rotator cuff & ankle rehab', group: 'clinical', icon: 'sports' },
        { name: 'Pediatric & Trauma Care', path: '/services/pediatric-trauma', desc: 'Growth plate protection & fractures', group: 'clinical', icon: 'trauma' },
        { name: 'X-Ray Services at Home', path: '/services/x-ray-services-at-home', desc: 'Doorstep portable digital X-ray', group: 'home', badge: '24/7', icon: 'xray' },
        { name: 'Physiotherapy & Rehab', path: '/services/physiotherapy', desc: 'Surgeon-led clinic & home recovery', group: 'home', icon: 'physio' },
        { name: 'Home Healthcare Services', path: '/services/home-services', desc: 'Doctor home visits & wound care', group: 'home', icon: 'home' }
      ]
    },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Mentors', path: '/mentors' },
    {
      name: 'Centres',
      path: '/centres',
      subLinks: [
        { name: 'All Mumbai Centres', path: '/centres', desc: 'Compare centres & service coverage' },
        { name: 'Kandivali West Centre', path: '/centres/kandivali-west', desc: 'Mahavir Majesty, Link Rd • 10 AM – 8 PM', group: 'clinic', badge: 'Primary OPD', icon: 'building' },
        { name: 'Madh / Malad Outreach', path: '/centres/madh-malad', desc: 'Raheja Exotica • Thu 12–1 PM | By Appt', group: 'clinic', badge: 'Outreach', icon: 'pin' }
      ]
    },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' }
  ];

  const renderDropdownIcon = (iconKey?: string, isActiveItem?: boolean) => {
    const color = isActiveItem ? '#ffffff' : 'var(--blue-brand)';
    const size = 16;
    switch (iconKey) {
      case 'joint':
        return <Stethoscope size={size} color={color} />;
      case 'acl':
        return <Activity size={size} color={color} />;
      case 'spine':
        return <Layers size={size} color={color} />;
      case 'sports':
        return <Award size={size} color={color} />;
      case 'trauma':
        return <ShieldCheck size={size} color={color} />;
      case 'xray':
        return <Zap size={size} color={color} />;
      case 'physio':
        return <HeartPulse size={size} color={color} />;
      case 'home':
        return <Home size={size} color={color} />;
      case 'building':
        return <Building2 size={17} color={color} />;
      case 'pin':
        return <MapPin size={17} color={isActiveItem ? '#ffffff' : '#0f766e'} />;
      default:
        return <Stethoscope size={size} color={color} />;
    }
  };

  return (
    <>
      {/* Slim Sticky Mobile-Only Helpline Bar (Visible at all times while scrolling, ~36-38px height) */}
      <div 
        className="mobile-sticky-helpline-bar"
        style={{
          display: 'none',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          height: '38px',
          backgroundColor: '#07152e',
          borderBottom: '1px solid rgba(56, 189, 248, 0.25)',
          color: '#ffffff',
          zIndex: 1005,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
        }}
      >
        <a 
          href={`tel:${BUSINESS_INFO.phone}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.45rem',
            color: '#ffffff',
            textDecoration: 'none',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.02em',
            padding: '0 1rem',
            height: '100%',
            width: '100%'
          }}
        >
          <Phone size={13} color="#38bdf8" />
          <span>24/7 Helpline: <strong style={{ color: '#38bdf8' }}>{BUSINESS_INFO.phone}</strong></span>
        </a>
      </div>

      {/* Fixed Navbar Wrapper with Smooth GPU-accelerated Transform */}
      <div
        ref={navbarRef}
        className={`navbar-fixed-wrapper ${isVisible ? 'navbar-visible' : 'navbar-hidden'}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          zIndex: 1000,
          transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: 'transform',
        }}
      >
        {/* Top Header Bar with Helpline & Centres (Desktop) */}
        <div 
          className="top-header-bar"
          style={{
            width: '100%',
            backgroundColor: 'var(--navy-dark)',
            color: '#ffffff',
            fontSize: '0.82rem',
            padding: '0.45rem 0',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <div className="container top-header-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <div className="top-header-centres" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap' }}>
              <MapPin size={13} color="#38bdf8" style={{ flexShrink: 0 }} /> 
              <span>Centres & Clinics: <strong>{centresData.map(c => c.area).join(' | ')}</strong></span>
            </div>

            <div className="top-header-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginLeft: 'auto', whiteSpace: 'nowrap' }}>
              <a 
                href={`tel:${BUSINESS_INFO.phone}`} 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#ffffff', fontWeight: 600, textDecoration: 'none' }}
              >
                <Phone size={13} color="#38bdf8" /> <span>24/7 Helpline: <strong>{BUSINESS_INFO.phone}</strong></span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navbar Header */}
        <header 
          style={{
            backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.98)' : '#ffffff',
            backdropFilter: 'blur(10px)',
            boxShadow: isScrolled ? '0 4px 20px rgba(10, 31, 68, 0.08)' : '0 2px 10px rgba(10, 31, 68, 0.04)',
            transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
            padding: '0.6rem 0'
          }}
          className="main-navbar-header"
        >
          <div className="container navbar-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            {/* Brand Logo */}
            <Link 
              to="/" 
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                setMobileMenuOpen(false);
              }}
              style={{ display: 'flex', alignItems: 'center' }}
            >
              <BrandLogo variant="compact" size="md" srLabel="SOS Speciality Orthopedic Clinic Home" />
            </Link>

            {/* Desktop Nav Links */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: 'clamp(1.4rem, 2vw, 2.1rem)' }} className="desktop-nav">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path || (link.subLinks && link.subLinks.some(s => location.pathname === s.path));
                const isDropdownOpen = openDropdownPath === link.path;
                const isServicesDropdown = link.path === '/services';
                
                if (link.subLinks) {
                  return (
                    <div 
                      key={link.path}
                      style={{ position: 'relative' }}
                      onMouseEnter={() => setOpenDropdownPath(link.path)}
                      onMouseLeave={() => setOpenDropdownPath(null)}
                    >
                      <Link
                        to={link.path}
                        aria-haspopup="true"
                        aria-expanded={isDropdownOpen}
                        style={{
                          fontSize: '0.88rem',
                          fontWeight: isActive ? 700 : 600,
                          color: isActive ? 'var(--navy-primary)' : 'var(--text-secondary)',
                          position: 'relative',
                          padding: '0.35rem 0',
                          whiteSpace: 'nowrap',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          transition: 'color 0.2s ease'
                        }}
                      >
                        <span>{link.name}</span>
                        <ChevronDown size={13} style={{ opacity: 0.7, transition: 'transform 0.2s', transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
                        {isActive && (
                          <span 
                            style={{
                              position: 'absolute',
                              bottom: -2,
                              left: 0,
                              right: 0,
                              height: '2.5px',
                              backgroundColor: 'var(--navy-primary)',
                              borderRadius: '2px'
                            }} 
                          />
                        )}
                      </Link>

                      {/* Dropdown Card */}
                      {isDropdownOpen && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '100%',
                            left: isServicesDropdown ? '-155px' : '-95px',
                            paddingTop: '0.75rem',
                            zIndex: 1050
                          }}
                        >
                          <div
                            style={{
                              backgroundColor: '#ffffff',
                              borderRadius: '18px',
                              boxShadow: '0 24px 54px -12px rgba(10, 31, 68, 0.18), 0 4px 16px -2px rgba(10, 31, 68, 0.06)',
                              border: '1px solid rgba(15, 23, 42, 0.08)',
                              width: isServicesDropdown ? '670px' : '420px',
                              maxWidth: 'calc(100vw - 2rem)',
                              overflow: 'hidden'
                            }}
                          >
                            {isServicesDropdown ? (
                              <>
                                <div
                                  style={{
                                    padding: '1.15rem 1.25rem 1.05rem',
                                    display: 'grid',
                                    gridTemplateColumns: '1.08fr 1fr',
                                    gap: '1.2rem'
                                  }}
                                >
                                  {(['clinical', 'home'] as const).map((groupKey, colIdx) => {
                                    const items = link.subLinks!.filter(s => s.group === groupKey);
                                    const heading = groupKey === 'clinical' ? 'Surgical & Clinical Units' : 'Diagnostics & Home Care';
                                    return (
                                      <div
                                        key={groupKey}
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          justifyContent: colIdx === 1 ? 'space-between' : 'flex-start',
                                          gap: '0.3rem',
                                          borderLeft: colIdx === 1 ? '1px solid #f1f5f9' : 'none',
                                          paddingLeft: colIdx === 1 ? '1.2rem' : 0
                                        }}
                                      >
                                        <div>
                                          <div
                                            style={{
                                              fontSize: '0.67rem',
                                              fontWeight: 800,
                                              textTransform: 'uppercase',
                                              letterSpacing: '0.08em',
                                              color: '#64748b',
                                              paddingBottom: '0.5rem',
                                              marginBottom: '0.45rem',
                                              borderBottom: '1px solid #f1f5f9'
                                            }}
                                          >
                                            {heading}
                                          </div>
                                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
                                            {items.map(sub => {
                                              const activeItem = location.pathname === sub.path;
                                              return (
                                                <Link
                                                  key={sub.path}
                                                  to={sub.path}
                                                  onClick={() => setOpenDropdownPath(null)}
                                                  style={{
                                                    padding: '0.5rem 0.6rem',
                                                    borderRadius: '11px',
                                                    textDecoration: 'none',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.72rem',
                                                    backgroundColor: activeItem ? '#f0f9ff' : 'transparent',
                                                    border: activeItem ? '1px solid rgba(2, 132, 199, 0.18)' : '1px solid transparent',
                                                    transition: 'all 0.16s ease'
                                                  }}
                                                  onMouseEnter={e => {
                                                    if (!activeItem) {
                                                      e.currentTarget.style.backgroundColor = '#f8fafc';
                                                      e.currentTarget.style.borderColor = 'rgba(15, 23, 42, 0.06)';
                                                    }
                                                  }}
                                                  onMouseLeave={e => {
                                                    if (!activeItem) {
                                                      e.currentTarget.style.backgroundColor = 'transparent';
                                                      e.currentTarget.style.borderColor = 'transparent';
                                                    }
                                                  }}
                                                >
                                                  <span
                                                    style={{
                                                      width: '34px',
                                                      height: '34px',
                                                      borderRadius: '9px',
                                                      backgroundColor: activeItem ? 'var(--blue-brand)' : '#f0f9ff',
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      justifyContent: 'center',
                                                      flexShrink: 0
                                                    }}
                                                  >
                                                    {renderDropdownIcon(sub.icon, activeItem)}
                                                  </span>
                                                  <div style={{ flex: 1, minWidth: 0 }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                      <span style={{ fontSize: '0.83rem', fontWeight: 700, color: 'var(--navy-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        {sub.name}
                                                      </span>
                                                      {sub.badge && (
                                                        <span
                                                          style={{
                                                            fontSize: '0.62rem',
                                                            fontWeight: 800,
                                                            padding: '0.1rem 0.4rem',
                                                            borderRadius: '999px',
                                                            backgroundColor: '#dcfce7',
                                                            color: '#15803d',
                                                            flexShrink: 0
                                                          }}
                                                        >
                                                          {sub.badge}
                                                        </span>
                                                      )}
                                                    </div>
                                                    <div style={{ fontSize: '0.71rem', color: 'var(--text-secondary)', lineHeight: 1.35, marginTop: '0.08rem' }}>
                                                      {sub.desc}
                                                    </div>
                                                  </div>
                                                </Link>
                                              );
                                            })}
                                          </div>
                                        </div>

                                        {colIdx === 1 && (
                                          <div
                                            style={{
                                              marginTop: '0.6rem',
                                              padding: '0.72rem 0.85rem',
                                              borderRadius: '12px',
                                              background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                                              border: '1px solid rgba(2, 132, 199, 0.16)',
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                              gap: '0.6rem'
                                            }}
                                          >
                                            <div>
                                              <div style={{ fontSize: '0.77rem', fontWeight: 800, color: 'var(--navy-primary)' }}>
                                                Need Urgent Home Care?
                                              </div>
                                              <div style={{ fontSize: '0.69rem', color: '#0369a1', fontWeight: 600 }}>
                                                20–30m doorstep X-Ray &amp; doctor visit
                                              </div>
                                            </div>
                                            <a
                                              href={`tel:${BUSINESS_INFO.phone}`}
                                              onClick={() => setOpenDropdownPath(null)}
                                              style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.3rem',
                                                backgroundColor: 'var(--navy-primary)',
                                                color: '#ffffff',
                                                fontSize: '0.72rem',
                                                fontWeight: 700,
                                                padding: '0.4rem 0.72rem',
                                                borderRadius: '999px',
                                                textDecoration: 'none',
                                                whiteSpace: 'nowrap',
                                                flexShrink: 0
                                              }}
                                            >
                                              <Phone size={11} /> Call 24/7
                                            </a>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>

                                <Link
                                  to="/services"
                                  onClick={() => setOpenDropdownPath(null)}
                                  style={{
                                    padding: '0.78rem 1.25rem',
                                    backgroundColor: location.pathname === '/services' ? '#eff6ff' : '#f8fafc',
                                    borderTop: '1px solid #e2e8f0',
                                    textDecoration: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    transition: 'background-color 0.16s ease'
                                  }}
                                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#eff6ff'}
                                  onMouseLeave={e => e.currentTarget.style.backgroundColor = location.pathname === '/services' ? '#eff6ff' : '#f8fafc'}
                                >
                                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--navy-primary)' }}>
                                    All Orthopedic Treatments &amp; Doorstep Services
                                  </span>
                                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--blue-brand)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                    Explore All 8 <ArrowRight size={14} />
                                  </span>
                                </Link>
                              </>
                            ) : (
                              <>
                                <div
                                  style={{
                                    padding: '0.85rem 1.15rem 0.6rem',
                                    borderBottom: '1px solid #f1f5f9',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                  }}
                                >
                                  <span style={{ fontSize: '0.67rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#64748b' }}>
                                    Mumbai Clinic Network
                                  </span>
                                  <span
                                    style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.35rem',
                                      fontSize: '0.68rem',
                                      fontWeight: 700,
                                      color: '#0f766e',
                                      backgroundColor: '#f0fdfa',
                                      padding: '0.18rem 0.55rem',
                                      borderRadius: '999px'
                                    }}
                                  >
                                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                                    2 Active Clinics
                                  </span>
                                </div>

                                <div style={{ padding: '0.65rem 0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                                  {link.subLinks.filter(s => s.group === 'clinic').map(sub => {
                                    const activeItem = location.pathname === sub.path;
                                    const isOutreach = sub.badge === 'Outreach';
                                    return (
                                      <Link
                                        key={sub.path}
                                        to={sub.path}
                                        onClick={() => setOpenDropdownPath(null)}
                                        style={{
                                          padding: '0.65rem 0.75rem',
                                          borderRadius: '12px',
                                          textDecoration: 'none',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '0.78rem',
                                          backgroundColor: activeItem ? '#f0f9ff' : 'transparent',
                                          border: activeItem ? '1px solid rgba(2, 132, 199, 0.2)' : '1px solid transparent',
                                          transition: 'all 0.16s ease'
                                        }}
                                        onMouseEnter={e => {
                                          if (!activeItem) {
                                            e.currentTarget.style.backgroundColor = '#f8fafc';
                                            e.currentTarget.style.borderColor = 'rgba(15, 23, 42, 0.06)';
                                          }
                                        }}
                                        onMouseLeave={e => {
                                          if (!activeItem) {
                                            e.currentTarget.style.backgroundColor = 'transparent';
                                            e.currentTarget.style.borderColor = 'transparent';
                                          }
                                        }}
                                      >
                                        <span
                                          style={{
                                            width: '38px',
                                            height: '38px',
                                            borderRadius: '10px',
                                            backgroundColor: activeItem ? 'var(--blue-brand)' : isOutreach ? '#f0fdfa' : '#eff6ff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0
                                          }}
                                        >
                                          {renderDropdownIcon(sub.icon, activeItem)}
                                        </span>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy-primary)' }}>
                                              {sub.name}
                                            </span>
                                            {sub.badge && (
                                              <span
                                                style={{
                                                  fontSize: '0.62rem',
                                                  fontWeight: 800,
                                                  padding: '0.12rem 0.45rem',
                                                  borderRadius: '999px',
                                                  backgroundColor: isOutreach ? '#ccfbf1' : '#e0f2fe',
                                                  color: isOutreach ? '#0f766e' : '#0369a1'
                                                }}
                                              >
                                                {sub.badge}
                                              </span>
                                            )}
                                          </div>
                                          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.14rem' }}>
                                            {sub.desc}
                                          </div>
                                        </div>
                                        <ArrowRight size={14} color="#94a3b8" style={{ flexShrink: 0 }} />
                                      </Link>
                                    );
                                  })}
                                </div>

                                <div
                                  style={{
                                    margin: '0 0.85rem 0.75rem',
                                    padding: '0.58rem 0.78rem',
                                    borderRadius: '11px',
                                    backgroundColor: '#f8fafc',
                                    border: '1px solid #e2e8f0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '0.5rem'
                                  }}
                                >
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', fontWeight: 700, color: 'var(--navy-primary)' }}>
                                    <Navigation size={13} color="var(--blue-brand)" />
                                    Borivali &amp; Goregaon
                                  </span>
                                  <span style={{ fontSize: '0.67rem', fontWeight: 700, color: '#0369a1', backgroundColor: '#e0f2fe', padding: '0.18rem 0.5rem', borderRadius: '999px', whiteSpace: 'nowrap' }}>
                                    24/7 Home X-Ray &amp; Physio
                                  </span>
                                </div>

                                <Link
                                  to="/centres"
                                  onClick={() => setOpenDropdownPath(null)}
                                  style={{
                                    padding: '0.78rem 1.15rem',
                                    backgroundColor: location.pathname === '/centres' ? '#eff6ff' : '#f8fafc',
                                    borderTop: '1px solid #e2e8f0',
                                    textDecoration: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    transition: 'background-color 0.16s ease'
                                  }}
                                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#eff6ff'}
                                  onMouseLeave={e => e.currentTarget.style.backgroundColor = location.pathname === '/centres' ? '#eff6ff' : '#f8fafc'}
                                >
                                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: location.pathname === '/centres' ? 'var(--blue-brand)' : 'var(--navy-primary)' }}>
                                    All Mumbai Centres &amp; Coverage
                                  </span>
                                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--blue-brand)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                    Compare All <ArrowRight size={14} />
                                  </span>
                                </Link>
                              </>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    style={{
                      fontSize: '0.88rem',
                      fontWeight: isActive ? 700 : 600,
                      color: isActive ? 'var(--navy-primary)' : 'var(--text-secondary)',
                      position: 'relative',
                      padding: '0.35rem 0',
                      whiteSpace: 'nowrap',
                      transition: 'color 0.2s ease'
                    }}
                  >
                    {link.name}
                    {isActive && (
                      <span 
                        style={{
                          position: 'absolute',
                          bottom: -2,
                          left: 0,
                          right: 0,
                          height: '2.5px',
                          backgroundColor: 'var(--navy-primary)',
                          borderRadius: '2px'
                        }} 
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }} className="desktop-actions">
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="btn btn-primary btn-sm"
                style={{ gap: '0.4rem', whiteSpace: 'nowrap' }}
              >
                <Calendar size={14} /> Book Appointment
              </button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => {
                const nextOpen = !mobileMenuOpen;
                setMobileMenuOpen(nextOpen);
                if (nextOpen) {
                  if (location.pathname.startsWith('/services')) setOpenMobileSection('/services');
                  else if (location.pathname.startsWith('/centres')) setOpenMobileSection('/centres');
                  else setOpenMobileSection(null);
                }
              }}
              aria-label="Toggle Mobile Menu"
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                color: 'var(--navy-primary)',
                cursor: 'pointer',
                padding: '0.5rem'
              }}
              className="mobile-toggle"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </header>
      </div>

      {/* Spacer in document flow to prevent layout shift */}
      <div 
        className="navbar-spacer" 
        style={{ 
          width: '100%',
          flexShrink: 0,
          pointerEvents: 'none',
          visibility: 'hidden'
        }} 
        aria-hidden="true" 
      />

      {/* Mobile Menu Overlay / Drawer */}
      {mobileMenuOpen && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1100,
            backgroundColor: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            padding: '1.15rem 1.25rem 1.5rem',
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.35rem', paddingBottom: '0.85rem', borderBottom: '1px solid #f1f5f9' }}>
            <Link 
              to="/" 
              onClick={() => {
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                setMobileMenuOpen(false);
              }}
            >
              <BrandLogo variant="compact" size="md" srLabel="SOS Speciality Orthopedic Clinic Home" />
            </Link>
            <button 
              onClick={() => setMobileMenuOpen(false)} 
              aria-label="Close menu"
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '0.45rem',
                color: 'var(--navy-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={22} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1.5rem' }}>
            {navLinks.map((link) => {
              const isParentActive = location.pathname === link.path || (link.subLinks && link.subLinks.some(s => location.pathname === s.path));
              const isExpanded = openMobileSection === link.path;
              const isServicesGroup = link.path === '/services';

              if (!link.subLinks) {
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: isParentActive ? 'var(--blue-brand)' : 'var(--navy-primary)',
                      padding: '0.78rem 0.9rem',
                      borderRadius: '12px',
                      backgroundColor: isParentActive ? '#f0f9ff' : '#f8fafc',
                      border: isParentActive ? '1px solid rgba(2, 132, 199, 0.2)' : '1px solid #f1f5f9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textDecoration: 'none'
                    }}
                  >
                    <span>{link.name}</span>
                    {isParentActive && <span style={{ color: 'var(--blue-brand)', fontSize: '0.75rem' }}>●</span>}
                  </Link>
                );
              }

              return (
                <div
                  key={link.path}
                  style={{
                    borderRadius: '14px',
                    border: isExpanded ? '1px solid rgba(2, 132, 199, 0.25)' : '1px solid #e2e8f0',
                    backgroundColor: isExpanded ? '#ffffff' : '#f8fafc',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.5rem 0.65rem 0.5rem 0.9rem'
                    }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      style={{
                        flex: 1,
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: isParentActive ? 'var(--blue-brand)' : 'var(--navy-primary)',
                        textDecoration: 'none',
                        padding: '0.3rem 0'
                      }}
                    >
                      {link.name}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-label={`Toggle ${link.name} submenu`}
                      onClick={() => setOpenMobileSection(isExpanded ? null : link.path)}
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '9px',
                        border: '1px solid #e2e8f0',
                        backgroundColor: isExpanded ? 'var(--blue-soft)' : '#ffffff',
                        color: isExpanded ? 'var(--blue-brand)' : 'var(--navy-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      <ChevronDown size={17} style={{ transition: 'transform 0.2s ease', transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)' }} />
                    </button>
                  </div>

                  {isExpanded && (
                    <div style={{ padding: '0.35rem 0.75rem 0.85rem', borderTop: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {isServicesGroup ? (
                        (['clinical', 'home'] as const).map(groupKey => (
                          <div key={groupKey} style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', marginTop: '0.25rem' }}>
                            <div style={{ fontSize: '0.66rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#64748b', padding: '0.25rem 0.25rem 0.1rem' }}>
                              {groupKey === 'clinical' ? 'Surgical & Clinical Units' : 'Diagnostics & Home Care'}
                            </div>
                            {link.subLinks!.filter(s => s.group === groupKey).map(sub => {
                              const activeSub = location.pathname === sub.path;
                              return (
                                <Link
                                  key={sub.path}
                                  to={sub.path}
                                  onClick={() => setMobileMenuOpen(false)}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.65rem',
                                    padding: '0.5rem 0.6rem',
                                    borderRadius: '10px',
                                    backgroundColor: activeSub ? '#f0f9ff' : '#f8fafc',
                                    border: activeSub ? '1px solid rgba(2, 132, 199, 0.22)' : '1px solid #f1f5f9',
                                    textDecoration: 'none'
                                  }}
                                >
                                  <span style={{ width: '30px', height: '30px', borderRadius: '8px', backgroundColor: activeSub ? 'var(--blue-brand)' : '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    {renderDropdownIcon(sub.icon, activeSub)}
                                  </span>
                                  <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                      <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--navy-primary)' }}>{sub.name}</span>
                                      {sub.badge && (
                                        <span style={{ fontSize: '0.6rem', fontWeight: 800, padding: '0.08rem 0.38rem', borderRadius: '999px', backgroundColor: '#dcfce7', color: '#15803d' }}>
                                          {sub.badge}
                                        </span>
                                      )}
                                    </div>
                                    <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{sub.desc}</div>
                                  </div>
                                  <ArrowRight size={14} color="#94a3b8" style={{ flexShrink: 0 }} />
                                </Link>
                              );
                            })}
                          </div>
                        ))
                      ) : (
                        <>
                          {link.subLinks.filter(s => s.group === 'clinic').map(sub => {
                            const activeSub = location.pathname === sub.path;
                            const isOutreach = sub.badge === 'Outreach';
                            return (
                              <Link
                                key={sub.path}
                                to={sub.path}
                                onClick={() => setMobileMenuOpen(false)}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.68rem',
                                  padding: '0.58rem 0.65rem',
                                  borderRadius: '11px',
                                  backgroundColor: activeSub ? '#f0f9ff' : '#f8fafc',
                                  border: activeSub ? '1px solid rgba(2, 132, 199, 0.22)' : '1px solid #f1f5f9',
                                  textDecoration: 'none',
                                  marginTop: '0.2rem'
                                }}
                              >
                                <span style={{ width: '34px', height: '34px', borderRadius: '9px', backgroundColor: activeSub ? 'var(--blue-brand)' : isOutreach ? '#f0fdfa' : '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                  {renderDropdownIcon(sub.icon, activeSub)}
                                </span>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                                    <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--navy-primary)' }}>{sub.name}</span>
                                    {sub.badge && (
                                      <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.1rem 0.42rem', borderRadius: '999px', backgroundColor: isOutreach ? '#ccfbf1' : '#e0f2fe', color: isOutreach ? '#0f766e' : '#0369a1' }}>
                                        {sub.badge}
                                      </span>
                                    )}
                                  </div>
                                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.08rem' }}>{sub.desc}</div>
                                </div>
                                <ArrowRight size={14} color="#94a3b8" style={{ flexShrink: 0 }} />
                              </Link>
                            );
                          })}
                          <div style={{ marginTop: '0.25rem', padding: '0.5rem 0.65rem', borderRadius: '9px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem', flexWrap: 'wrap' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.76rem', fontWeight: 700, color: 'var(--navy-primary)' }}>
                              <Navigation size={13} color="var(--blue-brand)" /> Borivali &amp; Goregaon
                            </span>
                            <span style={{ fontSize: '0.66rem', fontWeight: 700, color: '#0369a1', backgroundColor: '#e0f2fe', padding: '0.14rem 0.45rem', borderRadius: '999px' }}>
                              24/7 Home X-Ray &amp; Physio
                            </span>
                          </div>
                        </>
                      )}

                      <Link
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        style={{
                          marginTop: '0.25rem',
                          padding: '0.58rem 0.75rem',
                          borderRadius: '10px',
                          backgroundColor: '#eff6ff',
                          color: 'var(--blue-brand)',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          textDecoration: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <span>{isServicesGroup ? 'View All 8 Services' : 'All Mumbai Centres & Coverage'}</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Clean Pair of Actions for Mobile Drawer */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9' }}>
            <button 
              onClick={() => { setMobileMenuOpen(false); setIsModalOpen(true); }}
              className="btn btn-primary btn-md"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Calendar size={16} /> Book Appointment
            </button>

            <a 
              href={`tel:${BUSINESS_INFO.phone}`}
              className="btn btn-secondary btn-md"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Phone size={16} /> 24/7 Helpline: {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      )}

      {/* Responsive Style Overrides */}
      <style>{`
        .navbar-spacer {
          height: 108px;
        }
        @media (min-width: 769px) {
          .top-header-bar {
            display: block !important;
            width: 100% !important;
          }
          .mobile-sticky-helpline-bar {
            display: none !important;
          }
        }
        @media (max-width: 1024px) {
          .desktop-nav, .desktop-actions {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
        @media (max-width: 768px) {
          .top-header-bar {
            display: none !important;
          }
          .mobile-sticky-helpline-bar {
            display: flex !important;
          }
          .navbar-fixed-wrapper {
            top: 38px !important;
          }
          .main-navbar-header {
            padding: 0.4rem 0 !important;
          }
          .navbar-spacer {
            height: 88px !important;
            min-height: 88px !important;
          }
        }
      `}</style>

      <AppointmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default Navbar;
