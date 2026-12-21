import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  ChevronRight, 
  Calendar, 
  Clock, 
  ChevronDown, 
  ShieldCheck, 
  AlertCircle, 
  ArrowRight, 
  Phone, 
  CheckCircle2, 
  FileText,
  AlertTriangle,
  List
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { AppointmentModal } from '../components/AppointmentModal';
import { blogPostsData, BlogPost } from '../data/blogs';
import { BUSINESS_INFO } from '../config/business';

// Subcomponent for Recovery Guide body
const RecoveryPostArticleBody: React.FC<{ post: BlogPost }> = ({ post }) => {
  const { content } = post;
  return (
    <>
      {/* Lead Section */}
      <div className="blog-lead-section">
        {content.leadParagraphs.map((para, i) => (
          <p key={i} className="blog-lead-p">
            {para}
          </p>
        ))}
        <p className="blog-lead-p">
          Learn more about{' '}
          <Link to="/" className="blog-internal-link">
            SOS Speciality Orthopedic Clinic
          </Link>
          .
        </p>
      </div>

      {/* Section 1: What Happens Immediately After Robotic Knee Replacement Surgery? */}
      {content.whatHappensImmediately && (
        <section className="blog-content-section" aria-labelledby="section-immediately-after">
          <h2 id="section-immediately-after" className="blog-h2">
            {content.whatHappensImmediately.heading}
          </h2>
          {content.whatHappensImmediately.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
      )}

      {/* Section 2: Week-by-Week Recovery Timeline After Robotic Knee Replacement Surgery */}
      {content.recoveryTimeline && (
        <section className="blog-content-section" aria-labelledby="section-recovery-timeline">
          <h2 id="section-recovery-timeline" className="blog-h2">
            {content.recoveryTimeline.heading}
          </h2>

          <div className="blog-recovery-timeline">
            {content.recoveryTimeline.subsections.map((sub, idx) => {
              const badges = ['24–48 Hours', 'Weeks 1–2', 'Weeks 3–6', 'Weeks 6–12+'];
              return (
                <div key={idx} className="blog-timeline-item">
                  <div className="blog-timeline-header-row">
                    <span className="blog-timeline-badge">{badges[idx] || `Phase ${idx + 1}`}</span>
                  </div>
                  <h3 className="blog-h3">{sub.heading}</h3>
                  {sub.paragraphs.map((p, pi) => (
                    <p key={pi}>{p}</p>
                  ))}
                </div>
              );
            })}
          </div>

          {post.procedureImage && (
            <figure className="blog-body-figure">
              <img
                src={post.procedureImage.src}
                srcSet={post.procedureImage.srcSet}
                sizes={post.procedureImage.sizes || '(max-width: 768px) 100vw, 820px'}
                alt={post.procedureImage.alt}
                width={post.procedureImage.width}
                height={post.procedureImage.height}
                loading="lazy"
                decoding="async"
                className="blog-body-img"
              />
            </figure>
          )}
        </section>
      )}

      {/* Section 3: Factors That Influence Recovery */}
      {content.factors && (
        <section className="blog-content-section" aria-labelledby="section-factors-recovery">
          <h2 id="section-factors-recovery" className="blog-h2">
            {content.factors.heading}
          </h2>
          <p>{content.factors.paragraphs[0]}</p>
          <p>{content.factors.paragraphs[1]}</p>
          <p>
            Your home environment and support system also influence recovery. Keep walking areas clear, remove loose rugs, wear stable footwear, and arrange assistance with transport and daily tasks when needed. Discuss recovery expectations with experienced{' '}
            <Link to="/doctors" className="blog-internal-link">
              robotic knee replacement surgeons
            </Link>{' '}
            and follow their advice on medication, wound care, walking aids, and follow-up appointments to support a safer, more comfortable recovery.
          </p>
        </section>
      )}

      {/* Section 4: Managing Pain, Swelling, and Physiotherapy */}
      {content.managingPainAndPhysio && (
        <section className="blog-content-section" aria-labelledby="section-pain-physio">
          <h2 id="section-pain-physio" className="blog-h2">
            {content.managingPainAndPhysio.heading}
          </h2>
          <p>{content.managingPainAndPhysio.paragraphs[0]}</p>
          <p>
            <Link to="/services/physiotherapy" className="blog-internal-link">
              Physiotherapy
            </Link>{' '}
            helps improve movement, flexibility, and strength. Your programme may include knee bends, thigh strengthening, balance exercises, and walking practice. Follow your physiotherapist’s instructions. Avoid forcing the knee or adding strenuous activities without approval. Rehabilitation supports recovery but cannot guarantee a particular result.
          </p>
        </section>
      )}

      {/* Section 5: When Should You Contact Your Doctor? */}
      {content.whenToContactDoctor && (
        <section className="blog-content-section" aria-labelledby="section-contact-doctor">
          <h2 id="section-contact-doctor" className="blog-h2">
            {content.whenToContactDoctor.heading}
          </h2>
          <p>{content.whenToContactDoctor.paragraphs[0]}</p>
          <p>
            Attend follow-up appointments so your surgeon can assess healing, movement, and progress. If you are unsure whether an activity is safe, ask your surgeon before attempting it. For appointment scheduling or further assistance with your treatment,{' '}
            <Link to="/contact" className="blog-internal-link">
              our team
            </Link>{' '}
            is available to help.
          </p>
        </section>
      )}

      {/* Section 6: Is Robotic Knee Replacement the Right Option? */}
      {content.isRoboticRightOption && (
        <section className="blog-content-section" aria-labelledby="section-right-option">
          <h2 id="section-right-option" className="blog-h2">
            {content.isRoboticRightOption.heading}
          </h2>
          <p>{content.isRoboticRightOption.paragraphs[0]}</p>
          <p>
            If you are considering robotic knee replacement in Mumbai, ask your surgeon whether it suits your condition and treatment goals. You can also consult{' '}
            <Link to="/doctors" className="blog-internal-link">
              experienced orthopaedic doctors
            </Link>{' '}
            to discuss your treatment options, benefits, limitations, alternatives, and risks before deciding. Before making a decision, consult experienced robotic knee replacement surgeons to understand your treatment options, and learn more about the{' '}
            <Link to="/blog/robotic-knee-replacement-surgery" className="blog-internal-link">
              robotic knee replacement procedure
            </Link>
            , including its potential benefits, limitations, and suitability for your condition.
          </p>

          {post.consultationImage && (
            <figure className="blog-body-figure">
              <img
                src={post.consultationImage.src}
                srcSet={post.consultationImage.srcSet}
                sizes={post.consultationImage.sizes || '(max-width: 768px) 100vw, 820px'}
                alt={post.consultationImage.alt}
                width={post.consultationImage.width}
                height={post.consultationImage.height}
                loading="lazy"
                decoding="async"
                className="blog-body-img"
              />
            </figure>
          )}
        </section>
      )}
    </>
  );
};

// Subcomponent for original Surgery post body (100% backward compatible)
const SurgeryPostArticleBody: React.FC<{ post: BlogPost }> = ({ post }) => {
  const { content } = post;
  return (
    <>
      {/* Lead Section (3 Intro Paragraphs) */}
      <div className="blog-lead-section">
        {content.leadParagraphs.map((para, i) => (
          <p key={i} className="blog-lead-p">
            {para}
          </p>
        ))}
      </div>

      {/* Section 1: What Is Robotic Knee Replacement Surgery? */}
      {content.whatIsRobotic && (
        <section className="blog-content-section" aria-labelledby="section-what-is-robotic">
          <h2 id="section-what-is-robotic" className="blog-h2">
            {content.whatIsRobotic.heading}
          </h2>
          {content.whatIsRobotic.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
      )}

      {/* Section 2: Which Conditions May Require Knee Replacement Surgery? */}
      {content.conditions && (
        <section className="blog-content-section" aria-labelledby="section-conditions">
          <h2 id="section-conditions" className="blog-h2">
            {content.conditions.heading}
          </h2>
          <p>{content.conditions.intro}</p>

          {content.conditions.subsections.map((sub, i) => (
            <div key={i} className="blog-subsection">
              <h3 className="blog-h3">{sub.heading}</h3>
              {sub.paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
            </div>
          ))}
        </section>
      )}

      {/* Section 3: How Does the Robotic Knee Replacement Procedure Work? */}
      {content.procedure && (
        <section className="blog-content-section" aria-labelledby="section-procedure">
          <h2 id="section-procedure" className="blog-h2">
            {content.procedure.heading}
          </h2>
          <p>{content.procedure.intro}</p>

          <ol className="blog-procedure-ol">
            {content.procedure.steps.map(step => (
              <li key={step.stepNumber} className="blog-procedure-li">
                <h3 className="blog-h3">
                  {step.stepNumber}. {step.title}
                </h3>
                {step.paragraphs.map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
                {step.link && (
                  <p>
                    {step.link.preText}
                    <Link to={step.link.url} className="blog-internal-link">
                      {step.link.anchorText}
                    </Link>
                    {step.link.postText}
                  </p>
                )}
              </li>
            ))}
          </ol>

          {post.procedureImage && (
            <figure className="blog-body-figure">
              <img
                src={post.procedureImage.src}
                srcSet={post.procedureImage.srcSet}
                sizes={post.procedureImage.sizes || '(max-width: 768px) 100vw, 820px'}
                alt={post.procedureImage.alt}
                width={post.procedureImage.width}
                height={post.procedureImage.height}
                loading="lazy"
                decoding="async"
                className="blog-body-img"
              />
            </figure>
          )}
        </section>
      )}

      {/* Section 4: What Are the Potential Benefits of Robotic Knee Replacement? */}
      {content.benefits && (
        <section className="blog-content-section" aria-labelledby="section-benefits">
          <h2 id="section-benefits" className="blog-h2">
            {content.benefits.heading}
          </h2>
          <p>{content.benefits.intro}</p>

          <ul className="blog-benefits-ul">
            {content.benefits.items.map((item, i) => (
              <li key={i} className="blog-benefits-li">
                <strong>{item.label}:</strong> {item.description}
              </li>
            ))}
          </ul>

          <p>{content.benefits.conclusion}</p>
        </section>
      )}

      {/* Section 5: Robotic vs Conventional Knee Replacement: What Is the Difference? */}
      {content.roboticVsConventional && (
        <section className="blog-content-section" aria-labelledby="section-difference">
          <h2 id="section-difference" className="blog-h2">
            {content.roboticVsConventional.heading}
          </h2>
          {content.roboticVsConventional.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
      )}

      {/* Section 6: How Long Does Recovery Take After Robotic Knee Replacement Surgery? */}
      {content.recovery && (
        <section className="blog-content-section" aria-labelledby="section-recovery">
          <h2 id="section-recovery" className="blog-h2">
            {content.recovery.heading}
          </h2>
          <p>{content.recovery.intro}</p>

          <div className="blog-subsection">
            <h3 className="blog-h3">{content.recovery.earlyRecovery.heading}</h3>
            {content.recovery.earlyRecovery.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="blog-subsection">
            <h3 className="blog-h3">{content.recovery.physiotherapy.heading}</h3>
            {content.recovery.physiotherapy.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p>
              {content.recovery.physiotherapy.link.preText}
              <Link to={content.recovery.physiotherapy.link.url} className="blog-internal-link">
                {content.recovery.physiotherapy.link.anchorText}
              </Link>
              {content.recovery.physiotherapy.link.postText}
            </p>
          </div>

          <div className="blog-subsection">
            <h3 className="blog-h3">{content.recovery.dailyActivities.heading}</h3>
            {content.recovery.dailyActivities.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Section 7: What Are the Risks and Disadvantages of Robotic Knee Replacement? */}
      {content.risks && (
        <section className="blog-content-section" aria-labelledby="section-risks">
          <h2 id="section-risks" className="blog-h2">
            {content.risks.heading}
          </h2>
          {content.risks.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
      )}

      {/* Section 8: What Is the Cost of Robotic Knee Replacement? */}
      {content.cost && (
        <section className="blog-content-section" aria-labelledby="section-cost">
          <h2 id="section-cost" className="blog-h2">
            {content.cost.heading}
          </h2>
          {content.cost.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
      )}

      {/* Section 9: Making an Informed Decision About Knee Replacement */}
      {content.informedDecision && (
        <section className="blog-content-section" aria-labelledby="section-decision">
          <h2 id="section-decision" className="blog-h2">
            {content.informedDecision.heading}
          </h2>
          {content.informedDecision.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p>
            {content.informedDecision.link.preText}
            <Link to={content.informedDecision.link.url} className="blog-internal-link">
              {content.informedDecision.link.anchorText}
            </Link>
            {content.informedDecision.link.postText}
          </p>
        </section>
      )}
    </>
  );
};


// Subcomponent for Back Pain in Young Adults article body
const BackPainArticleBody: React.FC<{ post: BlogPost }> = ({ post }) => {
  const { content } = post;
  return (
    <>
      {/* Lead Section */}
      <div className="blog-lead-section">
        {content.leadParagraphs.map((para, i) => (
          <p key={i} className="blog-lead-p">
            {para}
          </p>
        ))}
      </div>

      {/* Section 1: What Is Causing Back Pain in Young Adults? */}
      {content.causes && (
        <section className="blog-content-section" aria-labelledby="section-causes">
          <h2 id="section-causes" className="blog-h2">
            {content.causes.heading}
          </h2>
          <p>{content.causes.intro}</p>

          {/* Subsection 1: Prolonged Sitting */}
          {content.causes.subsections[0] && (
            <div className="blog-subsection">
              <h3 className="blog-h3">{content.causes.subsections[0].heading}</h3>
              <p>{content.causes.subsections[0].paragraphs[0]}</p>
              <p>
                A sedentary routine may also contribute to reduced flexibility and weaker supporting muscles. Taking regular movement breaks, standing periodically, and including suitable physical activity in your daily routine can help reduce the strain associated with prolonged sitting. These simple habits play an important role in{' '}
                <Link to="/" className="blog-internal-link">
                  bone and joint care
                </Link>{' '}
                and maintaining a healthy, active lifestyle.
              </p>
            </div>
          )}

          {/* Subsection 2: Poor Posture & Screen Time */}
          {content.causes.subsections[1] && (
            <div className="blog-subsection">
              <h3 className="blog-h3">{content.causes.subsections[1].heading}</h3>
              {content.causes.subsections[1].paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
            </div>
          )}

          {/* Image 2: Poor Posture and Ergonomic Setup */}
          {post.procedureImage && (
            <figure className="blog-body-figure">
              <img
                src={post.procedureImage.src}
                srcSet={post.procedureImage.srcSet}
                sizes={post.procedureImage.sizes || '(max-width: 768px) 100vw, 820px'}
                alt={post.procedureImage.alt}
                width={post.procedureImage.width}
                height={post.procedureImage.height}
                loading="lazy"
                decoding="async"
                className="blog-body-img"
              />
            </figure>
          )}

          {/* Subsection 3: Weak Core and Back Muscles */}
          {content.causes.subsections[2] && (
            <div className="blog-subsection">
              <h3 className="blog-h3">{content.causes.subsections[2].heading}</h3>
              {content.causes.subsections[2].paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
            </div>
          )}

          {/* Subsection 4: Stress, Anxiety, and Poor Sleep */}
          {content.causes.subsections[3] && (
            <div className="blog-subsection">
              <h3 className="blog-h3">{content.causes.subsections[3].heading}</h3>
              {content.causes.subsections[3].paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
            </div>
          )}

          {/* Subsection 5: Commuting and Poor work setup */}
          {content.causes.subsections[4] && (
            <div className="blog-subsection">
              <h3 className="blog-h3">{content.causes.subsections[4].heading}</h3>
              {content.causes.subsections[4].paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Section 2: When Should You Consult an Orthopedic Specialist? */}
      {content.whenToConsult && (
        <section className="blog-content-section" aria-labelledby="section-when-to-consult">
          <h2 id="section-when-to-consult" className="blog-h2">
            {content.whenToConsult.heading}
          </h2>
          <p>{content.whenToConsult.paragraphs[0]}</p>
          <p>{content.whenToConsult.paragraphs[1]}</p>
          <p>{content.whenToConsult.paragraphs[2]}</p>
          <p>
            An{' '}
            <Link to="/doctors" className="blog-internal-link">
              orthopedic surgeon
            </Link>{' '}
            spine specialist may be involved when a spinal condition requires specialist evaluation. If you are looking for the best orthopedic surgeon in Mumbai, consider relevant qualifications, experience with the suspected condition, and whether the clinician explains available non-surgical and surgical options where appropriate.
          </p>
          <p>
            For someone searching for a doctor for orthopedic concerns, choosing a qualified clinician who can assess symptoms and recommend suitable treatment is more important than relying on a general remedy. If back pain continues to affect daily life, you can{' '}
            <Link to="/contact" className="blog-internal-link">
              contact SOS Speciality Orthopedic Clinic
            </Link>{' '}
            to enquire about consultations.
          </p>

          {/* Image 3: Symptoms / Back and Neck Pain in Young Adults */}
          {post.consultationImage && (
            <figure className="blog-body-figure">
              <img
                src={post.consultationImage.src}
                srcSet={post.consultationImage.srcSet}
                sizes={post.consultationImage.sizes || '(max-width: 768px) 100vw, 820px'}
                alt={post.consultationImage.alt}
                width={post.consultationImage.width}
                height={post.consultationImage.height}
                loading="lazy"
                decoding="async"
                className="blog-body-img"
              />
            </figure>
          )}
        </section>
      )}

      {/* Section 3: How Is Back Pain Diagnosed and Treated? */}
      {content.diagnosisAndTreatment && (
        <section className="blog-content-section" aria-labelledby="section-diagnosis-treatment">
          <h2 id="section-diagnosis-treatment" className="blog-h2">
            {content.diagnosisAndTreatment.heading}
          </h2>
          <p>{content.diagnosisAndTreatment.paragraphs[0]}</p>
          <p>
            Imaging tests are not required for every case. X-rays or other investigations may be recommended when the clinical assessment indicates that they are needed. When diagnostic imaging is recommended,{' '}
            <Link to="/services/x-ray-services-at-home" className="blog-internal-link">
              X-ray services at home
            </Link>{' '}
            may be an option, depending on clinical requirements and availability.
          </p>
          <p>{content.diagnosisAndTreatment.paragraphs[2]}</p>
          <p>{content.diagnosisAndTreatment.paragraphs[3]}</p>
        </section>
      )}

      {/* Section 4: Finding the Right Orthopedic Care */}
      {content.findingCare && (
        <section className="blog-content-section" aria-labelledby="section-finding-care">
          <h2 id="section-finding-care" className="blog-h2">
            {content.findingCare.heading}
          </h2>
          <p>{content.findingCare.paragraphs[0]}</p>
          <p>
            If back pain is restricting your movement, disturbing your sleep, or affecting daily activities, consider seeking professional guidance rather than repeatedly ignoring the symptoms. The clinic's{' '}
            <Link to="/centres" className="blog-internal-link">
              centres
            </Link>{' '}
            provide information about its locations for people considering an in-person consultation.
          </p>
          <p>{content.findingCare.paragraphs[2]}</p>
        </section>
      )}
    </>
  );
};

// Subcomponent for Ankle Sprain vs Fracture body
const AnkleInjuryArticleBody: React.FC<{ post: BlogPost }> = ({ post }) => {
  const { content } = post;
  const ankle = content.ankleContent;
  if (!ankle) return null;

  return (
    <>
      {/* Lead Section */}
      <div className="blog-lead-section">
        {content.leadParagraphs.map((para, i) => (
          <p key={i} className="blog-lead-p">
            {para}
          </p>
        ))}
      </div>

      {/* Section 1: What Is the Difference Between an Ankle Sprain and an Ankle Fracture? */}
      <section className="blog-content-section" aria-labelledby="section-difference">
        <h2 id="section-difference" className="blog-h2">
          {ankle.difference.heading}
        </h2>
        <p>{ankle.difference.paragraphs[0]}</p>
        <p>{ankle.difference.paragraphs[1]}</p>
        <p>
          Both injuries can cause pain, swelling, bruising, and difficulty bearing weight. Symptoms alone cannot reliably distinguish them, so a clinical examination and, when appropriate, an X-ray are important. You can learn more about the{' '}
          <Link to="/about" className="blog-internal-link">
            orthopedic team and clinic
          </Link>{' '}
          involved in patient care.
        </p>
      </section>

      {/* Section 2: What Happens If an Ankle Injury Is Left Untreated? */}
      <section className="blog-content-section" aria-labelledby="section-untreated">
        <h2 id="section-untreated" className="blog-h2">
          {ankle.untreated.heading}
        </h2>
        {ankle.untreated.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      {/* Section 3: What Causes Ankle Sprains and Fractures? */}
      <section className="blog-content-section" aria-labelledby="section-causes">
        <h2 id="section-causes" className="blog-h2">
          {ankle.causes.heading}
        </h2>
        {ankle.causes.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      {/* Section 4: What Are the Common Symptoms of an Ankle Sprain and Fracture? */}
      <section className="blog-content-section" aria-labelledby="section-symptoms">
        <h2 id="section-symptoms" className="blog-h2">
          {ankle.symptoms.heading}
        </h2>
        {ankle.symptoms.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      {/* Section 5: How Are Ankle Sprains and Fractures Diagnosed? */}
      <section className="blog-content-section" aria-labelledby="section-diagnosis">
        <h2 id="section-diagnosis" className="blog-h2">
          {ankle.diagnosis.heading}
        </h2>
        <p>{ankle.diagnosis.paragraphs[0]}</p>
        <p>
          If travelling to a clinic is difficult, patients can enquire about{' '}
          <Link to="/services/x-ray-services-at-home" className="blog-internal-link">
            home-based X-ray facilities,
          </Link>{' '}
          subject to availability and clinical suitability. Imaging should be guided by a healthcare professional.
        </p>
      </section>

      {/* Section 6: What Are the Treatment Options for an Ankle Sprain and an Ankle Fracture? */}
      <section className="blog-content-section" aria-labelledby="section-treatment">
        <h2 id="section-treatment" className="blog-h2">
          {ankle.treatment.heading}
        </h2>
        <p>{ankle.treatment.intro}</p>

        {/* H3: Ankle Sprain Treatment */}
        <div className="blog-subsection">
          <h3 className="blog-h3">{ankle.treatment.sprain.heading}</h3>
          <p>{ankle.treatment.sprain.paragraphs[0]}</p>
          <p>
            When appropriate,{' '}
            <Link to="/services/physiotherapy" className="blog-internal-link">
              physiotherapy treatment
            </Link>{' '}
            can help restore ankle movement, strength, balance, and stability. Exercises should be progressed according to the clinician's advice.
          </p>

          {/* Image 2: Ankle Sprain Illustration (NO caption) */}
          {post.procedureImage && (
            <figure className="blog-body-figure">
              <img
                src={post.procedureImage.src}
                srcSet={post.procedureImage.srcSet}
                sizes={post.procedureImage.sizes || '(max-width: 768px) 100vw, 820px'}
                alt={post.procedureImage.alt}
                width={post.procedureImage.width}
                height={post.procedureImage.height}
                loading="lazy"
                decoding="async"
                className="blog-body-img"
              />
            </figure>
          )}
        </div>

        {/* H3: Ankle Fracture Treatment */}
        <div className="blog-subsection">
          <h3 className="blog-h3">{ankle.treatment.fracture.heading}</h3>
          <p>{ankle.treatment.fracture.paragraphs[0]}</p>

          {/* Image 3: Ankle Fracture Illustration (NO caption) */}
          {post.consultationImage && (
            <figure className="blog-body-figure">
              <img
                src={post.consultationImage.src}
                srcSet={post.consultationImage.srcSet}
                sizes={post.consultationImage.sizes || '(max-width: 768px) 100vw, 820px'}
                alt={post.consultationImage.alt}
                width={post.consultationImage.width}
                height={post.consultationImage.height}
                loading="lazy"
                decoding="async"
                className="blog-body-img"
              />
            </figure>
          )}
        </div>
      </section>

      {/* Section 7: When Should You See a Doctor for an Ankle Injury? */}
      <section className="blog-content-section" aria-labelledby="section-when-to-see-doctor">
        <h2 id="section-when-to-see-doctor" className="blog-h2">
          {ankle.whenToSeeDoctor.heading}
        </h2>
        <p>{ankle.whenToSeeDoctor.paragraphs[0]}</p>
        <p>
          Arrange a medical review if pain or swelling is not improving after a few days of home care. An{' '}
          <Link to="/doctors" className="blog-internal-link">
            orthopedic doctor
          </Link>{' '}
          can assess the injury and advise whether imaging or further treatment is needed. SOS Speciality Orthopedic Clinic is also open on Sundays, making it easier for patients to seek medical attention over the weekend. Do not try to force movement or walk on an ankle that may be fractured.
        </p>
      </section>

      {/* Section 8: How Long Does Recovery Take After an Ankle Sprain or Fracture? */}
      <section className="blog-content-section" aria-labelledby="section-recovery">
        <h2 id="section-recovery" className="blog-h2">
          {ankle.recovery.heading}
        </h2>
        {ankle.recovery.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      {/* Section 9: Conclusion */}
      <section className="blog-content-section" aria-labelledby="section-conclusion">
        <h2 id="section-conclusion" className="blog-h2">
          {ankle.conclusion.heading}
        </h2>
        <p>{ankle.conclusion.paragraphs[0]}</p>
        <p>
          For further information about diagnosis and treatment, explore the{' '}
          <Link to="/services" className="blog-internal-link">
            orthopedic services
          </Link>{' '}
          available at SOS. Following medical advice and completing the recommended care plan can help reduce prolonged discomfort and recurring ankle problems.
        </p>
      </section>
    </>
  );
};

// Subcomponent for Sciatica Pain article body
const SciaticaPainArticleBody: React.FC<{ post: BlogPost }> = ({ post }) => {
  const { content } = post;
  const sciatica = content.sciaticaContent;
  if (!sciatica) return null;

  return (
    <>
      {/* Lead Section */}
      <div className="blog-lead-section">
        {content.leadParagraphs.map((para, i) => (
          <p key={i} className="blog-lead-p">
            {para}
          </p>
        ))}
      </div>

      {/* Section 1: What Happens to the Sciatic Nerve When Sciatica Develops? */}
      <section className="blog-content-section" aria-labelledby="section-what-happens">
        <h2 id="section-what-happens" className="blog-h2">
          {sciatica.whatHappens.heading}
        </h2>
        {sciatica.whatHappens.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        {/* Image 2: Herniated Disc & Sciatic Nerve Compression */}
        {post.procedureImage && (
          <figure className="blog-body-figure">
            <img
              src={post.procedureImage.src}
              srcSet={post.procedureImage.srcSet}
              sizes={post.procedureImage.sizes || '(max-width: 768px) 100vw, 820px'}
              alt={post.procedureImage.alt}
              width={post.procedureImage.width}
              height={post.procedureImage.height}
              loading="lazy"
              decoding="async"
              className="blog-body-img"
            />
          </figure>
        )}
      </section>

      {/* Section 2: What Causes Sciatica Pain? */}
      <section className="blog-content-section" aria-labelledby="section-what-causes">
        <h2 id="section-what-causes" className="blog-h2">
          {sciatica.whatCauses.heading}
        </h2>
        <p>{sciatica.whatCauses.paragraphs[0]}</p>
        <p>{sciatica.whatCauses.paragraphs[1]}</p>
        <p>
          Some patients experience sciatica alongside Back Pain Treatment concerns because the underlying spinal problem affects both the lower back and the leg. However, not all lower back pain is sciatica. A Spine Specialist can evaluate whether a spinal condition is responsible for the symptoms and recommend appropriate{' '}
          <Link to="/services/spine-care" className="blog-internal-link">
            spine care
          </Link>
          .
        </p>
        <p>{sciatica.whatCauses.paragraphs[3]}</p>
      </section>

      {/* Section 3: Common Symptoms of Sciatica */}
      <section className="blog-content-section" aria-labelledby="section-common-symptoms">
        <h2 id="section-common-symptoms" className="blog-h2">
          {sciatica.commonSymptoms.heading}
        </h2>
        <p>{sciatica.commonSymptoms.paragraphs[0]}</p>
        <p>{sciatica.commonSymptoms.paragraphs[1]}</p>
        <p>
          The discomfort may become worse after prolonged sitting, bending forward, twisting, coughing or sneezing. Patients experiencing{' '}
          <Link to="/blog/back-pain-in-young-adults" className="blog-internal-link">
            Lower Back Pain
          </Link>{' '}
          Treatment concerns should also mention any pain that travels into the leg, as this may help the doctor assess possible nerve involvement.
        </p>
        <p>{sciatica.commonSymptoms.paragraphs[3]}</p>
      </section>

      {/* Section 4: How Is Sciatica Diagnosed? */}
      <section className="blog-content-section" aria-labelledby="section-how-diagnosed">
        <h2 id="section-how-diagnosed" className="blog-h2">
          {sciatica.howDiagnosed.heading}
        </h2>
        <p>{sciatica.howDiagnosed.paragraphs[0]}</p>
        <p>{sciatica.howDiagnosed.paragraphs[1]}</p>
        <p>
          Imaging tests are not required for every patient. However, if the symptoms are severe, persistent or accompanied by concerning signs, the doctor may recommend an MRI or other investigations to identify the underlying spinal condition. A{' '}
          <Link to="/doctors" className="blog-internal-link">
            Spine Surgeon
          </Link>{' '}
          may review the findings to determine whether a structural problem is contributing to the symptoms.
        </p>
        <p>{sciatica.howDiagnosed.paragraphs[3]}</p>
      </section>

      {/* Section 5: Sciatica Treatment Options for Lasting Relief */}
      <section className="blog-content-section" aria-labelledby="section-treatment-options">
        <h2 id="section-treatment-options" className="blog-h2">
          {sciatica.treatmentOptions.heading}
        </h2>
        <p>{sciatica.treatmentOptions.intro}</p>

        {sciatica.treatmentOptions.subsections.map((sub, idx) => (
          <div key={idx} className="blog-subsection">
            <h3 className="blog-h3">{sub.heading}</h3>
            {idx === 1 ? (
              <>
                <p>
                  Cold packs may help reduce discomfort during an acute flare-up, while gentle heat may relax tight muscles and ease stiffness. Packs should be wrapped in a towel and applied for short periods to protect the skin. Direct contact with very hot or cold surfaces should be avoided, particularly where sensation is reduced. For more information about{' '}
                  <Link to="/" className="blog-internal-link">
                    orthopaedic care
                  </Link>
                  , patients can visit the clinic's website.
                </p>
                <p>{sub.paragraphs[1]}</p>
              </>
            ) : idx === 2 ? (
              <>
                <p>{sub.paragraphs[0]}</p>
                <p>
                  A guided{' '}
                  <Link to="/services/physiotherapy" className="blog-internal-link">
                    physiotherapy and rehabilitation programme
                  </Link>{' '}
                  can help improve flexibility, support the muscles around the spine and gradually restore daily movement. Patients with persistent Lower Back Pain Treatment needs may also benefit from learning safer movement techniques and ways to manage physical strain.
                </p>
              </>
            ) : (
              sub.paragraphs.map((p, pi) => <p key={pi}>{p}</p>)
            )}
          </div>
        ))}

        {/* Image 3: When Should You See a Doctor for Sciatica Pain? */}
        {post.consultationImage && (
          <figure className="blog-body-figure">
            <img
              src={post.consultationImage.src}
              srcSet={post.consultationImage.srcSet}
              sizes={post.consultationImage.sizes || '(max-width: 768px) 100vw, 820px'}
              alt={post.consultationImage.alt}
              width={post.consultationImage.width}
              height={post.consultationImage.height}
              loading="lazy"
              decoding="async"
              className="blog-body-img"
            />
          </figure>
        )}
      </section>

      {/* Section 6: When Should You See a Doctor for Sciatica Pain? */}
      <section className="blog-content-section" aria-labelledby="section-when-to-see-doctor">
        <h2 id="section-when-to-see-doctor" className="blog-h2">
          {sciatica.whenToSeeDoctor.heading}
        </h2>
        <p>{sciatica.whenToSeeDoctor.paragraphs[0]}</p>
        <p>{sciatica.whenToSeeDoctor.paragraphs[1]}</p>
        <p>{sciatica.whenToSeeDoctor.paragraphs[2]}</p>
        <p>
          You can learn more about the orthopaedic team and its approach to patient care at{' '}
          <Link to="/contact" className="blog-internal-link">
            SOS Speciality Orthopedic Clinic
          </Link>
          .
        </p>
      </section>
    </>
  );
};

// Subcomponent for Slipped Disc article body
const SlippedDiscArticleBody: React.FC<{ post: BlogPost }> = ({ post }) => {
  const { content } = post;
  const slipped = content.slippedDiscContent;
  if (!slipped) return null;

  return (
    <>
      {/* Lead Section */}
      <div className="blog-lead-section">
        {content.leadParagraphs.map((para, i) => (
          <p key={i} className="blog-lead-p">
            {para}
          </p>
        ))}
      </div>

      {/* Table of Contents */}
      {post.tableOfContents && post.tableOfContents.length > 0 && (
        <nav className="blog-toc-card" aria-label="Table of Contents">
          <div className="blog-toc-header">
            <List size={17} color="var(--blue-brand)" aria-hidden="true" />
            <span className="blog-toc-title">In This Guide</span>
          </div>
          <ol className="blog-toc-list">
            {post.tableOfContents.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="blog-toc-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Section 1: What Happens to the Spine During a Slipped Disc? */}
      <section id="what-happens-spine" className="blog-content-section" aria-labelledby="heading-what-happens-spine">
        <h2 id="heading-what-happens-spine" className="blog-h2">
          {slipped.whatHappens.heading}
        </h2>
        {slipped.whatHappens.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      {/* Section 2: Common Symptoms of a Slipped Disc */}
      <section id="common-symptoms" className="blog-content-section" aria-labelledby="heading-common-symptoms">
        <h2 id="heading-common-symptoms" className="blog-h2">
          {slipped.commonSymptoms.heading}
        </h2>
        {slipped.commonSymptoms.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        {/* Accessible Emergency Warning Box */}
        <aside className="blog-emergency-warning" role="region" aria-labelledby="emergency-warning-title">
          <AlertTriangle size={22} className="emergency-warning-icon" aria-hidden="true" />
          <div>
            <strong id="emergency-warning-title" className="emergency-warning-heading">
              Emergency Warning Signs — Seek Urgent Medical Care
            </strong>
            <p className="emergency-warning-text">{slipped.commonSymptoms.emergencyWarning}</p>
          </div>
        </aside>
      </section>

      {/* Section 3: What Causes a Slipped Disc? Common Causes and Risk Factors */}
      <section id="causes-and-risk-factors" className="blog-content-section" aria-labelledby="heading-causes-risk-factors">
        <h2 id="heading-causes-risk-factors" className="blog-h2">
          {slipped.causesAndRiskFactors.heading}
        </h2>
        <p>{slipped.causesAndRiskFactors.paragraphs[0]}</p>
        <p>
          Age-related changes in spinal discs, repetitive physical strain, heavy lifting, smoking, excess body weight and genetic predisposition may increase the risk of disc herniation. Prolonged sitting and physical inactivity may also contribute to back discomfort and reduced physical conditioning. Regular exercise, gradual muscle strengthening and safe lifting habits can support spinal health. Learn more about orthopaedic care and available treatments at{' '}
          <Link to="/" className="blog-internal-link">
            SOS Speciality Orthopedic Clinic
          </Link>
          .
        </p>
      </section>

      {/* Section 4: How Is a Slipped Disc Diagnosed? */}
      <section id="how-diagnosed" className="blog-content-section" aria-labelledby="heading-how-diagnosed">
        <h2 id="heading-how-diagnosed" className="blog-h2">
          {slipped.howDiagnosed.heading}
        </h2>
        <p>{slipped.howDiagnosed.paragraphs[0]}</p>
        <p>{slipped.howDiagnosed.paragraphs[1]}</p>
        <p>
          Consulting a Spine Specialist in Mumbai can help connect symptoms with an appropriate care plan. Experienced{' '}
          <Link to="/doctors" className="blog-internal-link">
            orthopedic doctors
          </Link>{' '}
          can assess the condition and explain suitable options for Back Pain Treatment and Herniated Disc Treatment.
        </p>
      </section>

      {/* Image 2: Healthy Disc vs Herniated Disc (above Non-Surgical Treatment Options) */}
      {post.procedureImage && (
        <figure className="blog-diagram-figure" style={{ maxWidth: `${post.procedureImage.width}px` }}>
          <img
            src={post.procedureImage.src}
            srcSet={post.procedureImage.srcSet}
            sizes={post.procedureImage.sizes || '(max-width: 768px) 100vw, 551px'}
            alt={post.procedureImage.alt}
            width={post.procedureImage.width}
            height={post.procedureImage.height}
            loading="lazy"
            decoding="async"
            className="blog-diagram-img"
          />
        </figure>
      )}

      {/* Section 5: Non-Surgical Treatment Options */}
      <section id="non-surgical-treatment" className="blog-content-section" aria-labelledby="heading-non-surgical">
        <h2 id="heading-non-surgical" className="blog-h2">
          {slipped.nonSurgicalTreatment.heading}
        </h2>
        <p>{slipped.nonSurgicalTreatment.paragraphs[0]}</p>
        <p>
          A Spine Specialist can identify aggravating activities and guide treatment. Back Pain Treatment may focus on posture and movement, while Lower Back Pain Treatment can include mobility and strengthening exercises. A structured{' '}
          <Link to="/services/spine-care" className="blog-internal-link">
            spine care
          </Link>{' '}
          approach can help manage symptoms, improve mobility and support recovery through appropriate treatment and guided rehabilitation.
        </p>
        <p>{slipped.nonSurgicalTreatment.paragraphs[2]}</p>
      </section>

      {/* Section 6: When May Surgery Be Needed? */}
      <section id="when-surgery-needed" className="blog-content-section" aria-labelledby="heading-when-surgery">
        <h2 id="heading-when-surgery" className="blog-h2">
          {slipped.whenSurgeryNeeded.heading}
        </h2>
        <p>{slipped.whenSurgeryNeeded.paragraphs[0]}</p>
        <p>{slipped.whenSurgeryNeeded.paragraphs[1]}</p>
        <p>
          The purpose of surgery is usually to relieve pressure on the affected nerve and improve related symptoms. It may not eliminate every form of back pain, particularly if other spinal or muscular problems are present. Patients can check the available{' '}
          <Link to="/centres" className="blog-internal-link">
            treatment centres
          </Link>{' '}
          when planning an assessment with a Spine Surgeon.
        </p>
      </section>

      {/* Image 3: Disc Herniation Anatomy (above Recovery and Long-Term Spine Care) */}
      {post.consultationImage && (
        <figure className="blog-diagram-figure" style={{ maxWidth: `${post.consultationImage.width}px` }}>
          <img
            src={post.consultationImage.src}
            srcSet={post.consultationImage.srcSet}
            sizes={post.consultationImage.sizes || '(max-width: 768px) 100vw, 636px'}
            alt={post.consultationImage.alt}
            width={post.consultationImage.width}
            height={post.consultationImage.height}
            loading="lazy"
            decoding="async"
            className="blog-diagram-img"
          />
        </figure>
      )}

      {/* Section 7: Recovery and Long-Term Spine Care */}
      <section id="recovery-long-term-care" className="blog-content-section" aria-labelledby="heading-recovery-care">
        <h2 id="heading-recovery-care" className="blog-h2">
          {slipped.recoveryAndCare.heading}
        </h2>
        <p>{slipped.recoveryAndCare.paragraphs[0]}</p>
        <p>
          A Slipped Disc Doctor can monitor symptoms and adjust Herniated Disc Treatment when needed. A{' '}
          <Link to="/mentors" className="blog-internal-link">
            Spine Specialist
          </Link>{' '}
          may recommend gradually resuming activities as recovery progresses and continuing posture-focused habits that support ongoing Back Pain Treatment.
        </p>
        <p>
          Seek reassessment if pain worsens, numbness increases or weakness develops. New bladder or bowel problems or saddle numbness require emergency care. For assessment-related queries or to consult a Spine Specialist in Mumbai, patients can{' '}
          <Link to="/contact" className="blog-internal-link">
            get in touch
          </Link>
          .
        </p>
      </section>
    </>
  );
};

export const BlogPostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  // All FAQs closed by default
  const [openFaqs, setOpenFaqs] = useState<number[]>([]);

  // Find post by slug
  const post = blogPostsData.find(p => p.slug === slug);

  if (!post) {
    // If slug doesn't match, redirect to /blog
    return <Navigate to="/blog" replace />;
  }

  const toggleFaq = (index: number) => {
    setOpenFaqs(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const { content, seo, heroImage } = post;

  const isSciaticaPost = post.slug === 'understanding-sciatica-pain-and-its-treatment';
  const isSlippedDiscPost = post.slug === 'slipped-disc-causes-treatment-and-surgery';
  const isBlogPosting = isSciaticaPost || isSlippedDiscPost;

  const authorSchema =
    post.author.name === BUSINESS_INFO.name
      ? {
          "@type": "Organization",
          "name": BUSINESS_INFO.name,
          "url": BUSINESS_INFO.website
        }
      : {
          "@type": "Person",
          "name": post.author.name
        };

  // JSON-LD Structured Data
  const structuredData = [
    // 1. BlogPosting / MedicalWebPage Schema
    isBlogPosting
      ? {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${seo.canonicalUrl}#article`,
          "headline": post.h1,
          "description": seo.metaDescription,
          "image": seo.ogImage,
          "inLanguage": "en-IN",
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": seo.canonicalUrl
          },
          "publisher": {
            "@type": "Organization",
            "@id": `${BUSINESS_INFO.website}/#clinic`,
            "name": BUSINESS_INFO.name,
            "url": BUSINESS_INFO.website,
            "logo": {
              "@type": "ImageObject",
              "url": `${BUSINESS_INFO.website}/assets/video-poster.jpg`
            }
          },
          "author": authorSchema,
          ...(post.reviewer ? {
            "reviewedBy": {
              "@type": "Person",
              "name": post.reviewer.name
            }
          } : {}),
          "datePublished": seo.datePublished,
          "dateModified": seo.dateModified
        }
      : {
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          "@id": `${seo.canonicalUrl}#webpage`,
          "url": seo.canonicalUrl,
          "name": seo.metaTitle,
          "headline": post.h1,
          "description": seo.metaDescription,
          "image": seo.ogImage,
          "inLanguage": "en-IN",
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": seo.canonicalUrl
          },
          "publisher": {
            "@type": "Organization",
            "name": BUSINESS_INFO.name,
            "url": BUSINESS_INFO.website,
            "logo": {
              "@type": "ImageObject",
              "url": `${BUSINESS_INFO.website}/assets/video-poster.jpg`
            }
          },
          "author": {
            "@type": "Person",
            "name": post.author.name
          },
          ...(post.reviewer ? {
            "reviewedBy": {
              "@type": "Person",
              "name": post.reviewer.name
            }
          } : {}),
          "datePublished": seo.datePublished,
          "dateModified": seo.dateModified
        },
    // 2. FAQPage Schema
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${seo.canonicalUrl}#faq`,
      "mainEntity": content.faqs.items.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    },
    // 3. BreadcrumbList Schema
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${seo.canonicalUrl}#breadcrumb`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${BUSINESS_INFO.website}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": `${BUSINESS_INFO.website}/blog`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": post.title,
          "item": seo.canonicalUrl
        }
      ]
    }
  ];

  return (
    <>
      <SEOHead
        title={seo.metaTitle}
        description={seo.metaDescription}
        keywords={seo.keywords}
        canonicalUrl={seo.canonicalUrl}
        ogType="article"
        ogTitle={seo.metaTitle}
        ogDescription={seo.metaDescription}
        ogUrl={seo.canonicalUrl}
        ogImage={seo.ogImage}
        twitterCard="summary_large_image"
        twitterTitle={seo.metaTitle}
        twitterDescription={seo.metaDescription}
        twitterImage={seo.ogImage}
        articlePublishedTime={seo.datePublished}
        articleModifiedTime={seo.dateModified}
        structuredData={structuredData}
      />

      <div className="blog-article-page-wrap">
        {/* Visible Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="blog-breadcrumb-nav">
          <div className="container">
            <ol className="breadcrumb-list">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
                <ChevronRight size={13} aria-hidden="true" className="breadcrumb-separator" />
              </li>
              <li className="breadcrumb-item">
                <Link to="/blog">Blog</Link>
                <ChevronRight size={13} aria-hidden="true" className="breadcrumb-separator" />
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                <span>{post.title}</span>
              </li>
            </ol>
          </div>
        </nav>

        {/* Semantic Article */}
        <article className="blog-article-root" itemScope itemType={isBlogPosting ? 'https://schema.org/BlogPosting' : 'https://schema.org/MedicalWebPage'}>
          <div className="container">
            <div className="blog-article-layout-grid">
              
              {/* Main Reading Column (Max ~68-72ch) */}
              <div className="blog-article-main-col">
                <header className="blog-article-header">
                  {/* Category Pill & Verification */}
                  <div className="blog-header-badge-row">
                    <span className="blog-category-tag">
                      {post.categoryLabel}
                    </span>
                    {post.reviewer && (
                      <span className="blog-editorial-badge">
                        <ShieldCheck size={14} color="var(--blue-brand)" aria-hidden="true" />
                        <span>Medically Reviewed</span>
                      </span>
                    )}
                  </div>

                  {/* Single Exact H1 */}
                  <h1 className="blog-article-h1" itemProp="headline">
                    {post.h1}
                  </h1>

                  {/* Metadata Bar: Author, Reviewer & Published / Last Updated */}
                  <div className="blog-article-meta-bar">
                    <div className="blog-meta-item">
                      <FileText size={15} color="var(--blue-brand)" aria-hidden="true" />
                      <span>Author: <strong className="meta-author-name">{post.author.name}</strong></span>
                    </div>
                    {post.reviewer && (
                      <>
                        <span className="meta-dot">&bull;</span>
                        <div className="blog-meta-item">
                          <CheckCircle2 size={15} color="#15803d" aria-hidden="true" />
                          <span>Reviewed by: <strong className="meta-author-name">{post.reviewer.name}</strong></span>
                        </div>
                      </>
                    )}
                    <span className="meta-dot">&bull;</span>
                    <div className="blog-meta-item">
                      <Calendar size={15} color="var(--text-light)" aria-hidden="true" />
                      {isSlippedDiscPost ? (
                        <span>Published: <time dateTime={post.seo.datePublished}>{post.publishDate}</time></span>
                      ) : (
                        <span>Last updated: <time dateTime={post.seo.dateModified}>{post.lastUpdated}</time></span>
                      )}
                    </div>
                    <span className="meta-dot">&bull;</span>
                    <div className="blog-meta-item">
                      <Clock size={15} color="var(--text-light)" aria-hidden="true" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Hero Image */}
                  <figure
                    className="blog-hero-figure"
                    style={{
                      ...(heroImage.width && heroImage.height ? { aspectRatio: `${heroImage.width} / ${heroImage.height}` } : {}),
                      ...(isSlippedDiscPost && heroImage.width ? { maxWidth: `${heroImage.width}px` } : {})
                    }}
                  >
                    <img
                      src={heroImage.src}
                      srcSet={heroImage.srcSet}
                      sizes={heroImage.sizes || '(max-width: 768px) 100vw, 820px'}
                      alt={heroImage.alt}
                      width={heroImage.width}
                      height={heroImage.height}
                      loading="eager"
                      // @ts-expect-error fetchpriority attribute is supported in modern browsers
                      fetchpriority="high"
                      decoding="async"
                      className="blog-hero-img"
                    />
                  </figure>
                </header>

                {/* Article Body Content */}
                <div className="blog-article-body">
                  {post.slug === 'robotic-knee-replacement-recovery-mumbai' ? (
                    <RecoveryPostArticleBody post={post} />
                  ) : post.slug === 'back-pain-in-young-adults' ? (
                    <BackPainArticleBody post={post} />
                  ) : post.slug === 'ankle-sprain-vs-ankle-fracture' ? (
                    <AnkleInjuryArticleBody post={post} />
                  ) : post.slug === 'understanding-sciatica-pain-and-its-treatment' ? (
                    <SciaticaPainArticleBody post={post} />
                  ) : post.slug === 'slipped-disc-causes-treatment-and-surgery' ? (
                    <SlippedDiscArticleBody post={post} />
                  ) : (
                    <SurgeryPostArticleBody post={post} />
                  )}

                  {/* Frequently Asked Questions (Accessible Accordion) */}
                  <section className="blog-content-section blog-faq-section" aria-labelledby="section-faqs" id="section-faqs-wrap">
                    <h2 id="section-faqs" className="blog-h2">
                      {content.faqs.heading}
                    </h2>
                    <div className="blog-faq-accordion">
                      {content.faqs.items.map((faq, idx) => {
                        const isOpen = openFaqs.includes(idx);
                        return (
                          <div key={idx} className={`blog-faq-item ${isOpen ? 'active' : ''}`}>
                            {isBlogPosting ? (
                              <h3 style={{ margin: 0, fontSize: 'inherit', fontWeight: 'inherit', lineHeight: 'inherit' }}>
                                <button
                                  type="button"
                                  className="blog-faq-trigger"
                                  aria-expanded={isOpen}
                                  aria-controls={`faq-answer-${idx}`}
                                  id={`faq-question-${idx}`}
                                  onClick={() => toggleFaq(idx)}
                                >
                                  <span className="blog-faq-question-text">{faq.question}</span>
                                  <ChevronDown
                                    size={18}
                                    className={`faq-chevron ${isOpen ? 'open' : ''}`}
                                    aria-hidden="true"
                                  />
                                </button>
                              </h3>
                            ) : (
                              <button
                                type="button"
                                className="blog-faq-trigger"
                                aria-expanded={isOpen}
                                aria-controls={`faq-answer-${idx}`}
                                id={`faq-question-${idx}`}
                                onClick={() => toggleFaq(idx)}
                              >
                                <span className="blog-faq-question-text">{faq.question}</span>
                                <ChevronDown
                                  size={18}
                                  className={`faq-chevron ${isOpen ? 'open' : ''}`}
                                  aria-hidden="true"
                                />
                              </button>
                            )}
                            {/* Answer remains in DOM for crawlers, animated with CSS height/opacity */}
                            <div
                              id={`faq-answer-${idx}`}
                              role="region"
                              aria-labelledby={`faq-question-${idx}`}
                              className={`blog-faq-panel ${isOpen ? 'expanded' : 'collapsed'}`}
                            >
                              <div className="blog-faq-answer-inner">
                                <p>{faq.answer}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* Medical Disclaimer */}
                  <aside className="blog-medical-disclaimer" role="note" aria-label="Medical Disclaimer">
                    <AlertCircle size={20} className="disclaimer-icon" aria-hidden="true" />
                    <div>
                      <strong className="disclaimer-heading">Medical Disclaimer</strong>
                      <p className="disclaimer-text">{content.medicalDisclaimer}</p>
                    </div>
                  </aside>

                  {/* Related / Next Guide Box */}
                  <div className="blog-related-guide-box">
                    <div className="blog-related-guide-content">
                      {post.slug === 'robotic-knee-replacement-recovery-mumbai' ? (
                        <>
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--navy-primary)' }}>Related Guide: What Is Robotic Knee Replacement Surgery?</h3>
                          <p>Discover surgical steps, computer-guided precision, advantages, risks, and implant planning.</p>
                        </>
                      ) : post.slug === 'back-pain-in-young-adults' ? (
                        <>
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--navy-primary)' }}>Related Article: Sciatica Pain: Causes, Symptoms and Treatment Options for Lasting Relief</h3>
                          <p>Understand sciatic nerve compression, radiating leg pain symptoms, diagnosis, and non-surgical to surgical care.</p>
                        </>
                      ) : post.slug === 'understanding-sciatica-pain-and-its-treatment' ? (
                        <>
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--navy-primary)' }}>Related Article: Why Is Back Pain Becoming Common Among Young Adults?</h3>
                          <p>Explore spinal ergonomics, posture strain, weak core muscles, and preventive orthopedic care.</p>
                        </>
                      ) : post.slug === 'slipped-disc-causes-treatment-and-surgery' ? (
                        <>
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--navy-primary)' }}>Related Article: Sciatica Pain: Causes, Symptoms and Treatment Options for Lasting Relief</h3>
                          <p>Learn how a herniated disc can irritate the sciatic nerve and explore conservative to surgical relief options.</p>
                        </>
                      ) : post.slug === 'ankle-sprain-vs-ankle-fracture' ? (
                        <>
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--navy-primary)' }}>Related Guide: Why Is Back Pain Becoming Common Among Young Adults?</h3>
                          <p>Explore spinal ergonomics, posture strain, nerve decompression, and non-surgical orthopedic care.</p>
                        </>
                      ) : (
                        <>
                          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.35rem 0', color: 'var(--navy-primary)' }}>Next Guide: Robotic Knee Replacement Recovery Timeline in Mumbai</h3>
                          <p>Explore week-by-week recovery milestones, safe movement, pain management, and physiotherapy tips.</p>
                        </>
                      )}
                    </div>
                    <Link
                      to={
                        post.slug === 'robotic-knee-replacement-recovery-mumbai'
                          ? '/blog/robotic-knee-replacement-surgery'
                          : post.slug === 'back-pain-in-young-adults'
                          ? '/blog/understanding-sciatica-pain-and-its-treatment'
                          : post.slug === 'understanding-sciatica-pain-and-its-treatment'
                          ? '/blog/back-pain-in-young-adults'
                          : post.slug === 'slipped-disc-causes-treatment-and-surgery'
                          ? '/blog/understanding-sciatica-pain-and-its-treatment'
                          : post.slug === 'ankle-sprain-vs-ankle-fracture'
                          ? '/blog/back-pain-in-young-adults'
                          : '/blog/robotic-knee-replacement-recovery-mumbai'
                      }
                      className="btn btn-secondary btn-sm"
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      <span>Read Guide</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Medical Review & Editorial Attribution (E-E-A-T) */}
                  {post.reviewer && (
                    <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '1.25rem', marginBottom: '2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                        <CheckCircle2 size={16} color="#16a34a" aria-hidden="true" />
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#15803d' }}>Medically Reviewed &amp; Verified</span>
                      </div>
                      <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#07152e', margin: '0 0 0.35rem 0' }}>
                        Reviewed by {post.reviewer.name}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#475569', margin: '0 0 0.35rem 0', lineHeight: 1.5 }}>
                        {post.reviewer.title} &bull; {post.reviewer.qualifications}
                      </p>
                      <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0, fontStyle: 'italic' }}>
                        Specialty: {post.reviewer.specialization}. Information checked against SOS evidence-based orthopedic clinical protocols.
                      </p>
                    </div>
                  )}

                  {/* Consultation Booking CTA Card */}
                  <div className="blog-cta-box">
                    <div className="blog-cta-content">
                      <span className="blog-cta-eyebrow">
                        {post.category === 'spine'
                          ? 'SPINE & ORTHOPEDIC CONSULTATION & OPD'
                          : post.category === 'trauma'
                          ? 'TRAUMA & FRACTURE CARE OPD'
                          : 'ORTHOPEDIC CONSULTATION & OPD'}
                      </span>
                      <h3 className="blog-cta-title">
                        {post.category === 'spine'
                          ? 'Experiencing Back Pain, Nerve Tingling, or Posture Strain?'
                          : post.category === 'trauma'
                          ? 'Suffered an Ankle Twist, Severe Sprain, or Suspected Fracture?'
                          : 'Concerned About Knee Pain or Considering Replacement?'}
                      </h3>
                      <p className="blog-cta-desc">
                        {post.category === 'spine'
                          ? 'Schedule a comprehensive clinical assessment with Dr. Omkar Rashinkar and our senior orthopedic spine surgeons across our Mumbai centres in Kandivali, Borivali, Malad, and Goregaon.'
                          : post.category === 'trauma'
                          ? 'Schedule an urgent clinical evaluation with Dr. Hardik Desai and our fracture and trauma specialists across our Mumbai centres in Kandivali, Borivali, Malad, and Goregaon (open Sundays).'
                          : 'Schedule a comprehensive clinical assessment with our senior orthopedic surgeons across our Mumbai centres in Kandivali, Borivali, Malad, and Goregaon.'}
                      </p>
                      <div className="blog-cta-buttons">
                        <button
                          type="button"
                          onClick={() => setIsModalOpen(true)}
                          className="btn btn-primary btn-md"
                        >
                          <Calendar size={16} aria-hidden="true" />
                          <span>Book an Appointment</span>
                        </button>
                        <Link
                          to="/contact"
                          className="btn btn-secondary btn-md"
                        >
                          <span>Contact SOS Clinic</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Sidebar Column: Sticky Clinic Info & Quick Actions */}
              <aside className="blog-article-sidebar" aria-label="Article Sidebar">
                <div className="sticky-sidebar-inner">
                  {/* Clinic Card */}
                  <div className="sidebar-clinic-card">
                    <span className="sidebar-pill">SOS Speciality Clinic</span>
                    <h3 className="sidebar-clinic-name">
                      {post.category === 'spine'
                        ? 'Spine & Back Care Desk'
                        : post.category === 'trauma'
                        ? 'Trauma & Fracture Care Desk'
                        : 'Joint Replacement Desk'}
                    </h3>
                    <p className="sidebar-clinic-text">
                      {post.category === 'spine'
                        ? 'Consultant orthopedic spine OPDs, sciatica decompression, digital diagnostics, and posture rehabilitation across Mumbai.'
                        : post.category === 'trauma'
                        ? 'Consultant fracture care, ankle ligament rehabilitation, digital & at-home X-ray, and complex injury reconstructions across Mumbai.'
                        : 'Consultant orthopedic surgeon OPDs, robotic knee replacements, joint preservation therapies, and rapid-recovery rehabilitation across Mumbai.'}
                    </p>
                    <div className="sidebar-checklist">
                      <div className="sidebar-check-item">
                        <CheckCircle2 size={15} color="#15803d" aria-hidden="true" />
                        <span>Zero Wait-Time OPD Sessions</span>
                      </div>
                      <div className="sidebar-check-item">
                        <CheckCircle2 size={15} color="#15803d" aria-hidden="true" />
                        <span>
                          {post.category === 'spine'
                            ? 'Minimally Invasive Spine & Disc Care'
                            : post.category === 'trauma'
                            ? 'Clinic & Home X-Ray Diagnostics'
                            : 'Sub-millimeter Robotic Precision'}
                        </span>
                      </div>
                      <div className="sidebar-check-item">
                        <CheckCircle2 size={15} color="#15803d" aria-hidden="true" />
                        <span>
                          {post.category === 'spine'
                            ? 'Ergonomic & Physio Rehabilitation'
                            : post.category === 'trauma'
                            ? 'Surgeon-Guided Rehabilitation & Cast Care'
                            : 'Surgeon-Guided Rehabilitation'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="btn btn-primary btn-sm sidebar-cta-btn"
                    >
                      <Calendar size={14} aria-hidden="true" />
                      <span>Book Consultation</span>
                    </button>

                    <a
                      href={`tel:${BUSINESS_INFO.phone}`}
                      className="sidebar-phone-link"
                    >
                      <Phone size={14} color="var(--blue-brand)" aria-hidden="true" />
                      <span>Helpline: <strong>{BUSINESS_INFO.phone}</strong></span>
                    </a>
                  </div>

                  {/* Related Services Links */}
                  <div className="sidebar-links-card">
                    <h4 className="sidebar-links-title">Related SOS Guides & Services</h4>
                    <ul className="sidebar-links-list">
                      <li>
                        <Link
                          to={
                            post.slug === 'ankle-sprain-vs-ankle-fracture'
                              ? '/blog/back-pain-in-young-adults'
                              : post.slug === 'back-pain-in-young-adults'
                              ? '/blog/understanding-sciatica-pain-and-its-treatment'
                              : post.slug === 'understanding-sciatica-pain-and-its-treatment'
                              ? '/blog/back-pain-in-young-adults'
                              : post.slug === 'slipped-disc-causes-treatment-and-surgery'
                              ? '/blog/understanding-sciatica-pain-and-its-treatment'
                              : post.slug === 'robotic-knee-replacement-recovery-mumbai'
                              ? '/blog/robotic-knee-replacement-surgery'
                              : '/blog/robotic-knee-replacement-recovery-mumbai'
                          }
                          className="sidebar-nav-link"
                        >
                          <span>
                            {post.slug === 'ankle-sprain-vs-ankle-fracture'
                              ? 'Back Pain in Young Adults'
                              : post.slug === 'back-pain-in-young-adults'
                              ? 'Sciatica Pain & Treatment Guide'
                              : post.slug === 'understanding-sciatica-pain-and-its-treatment'
                              ? 'Back Pain in Young Adults'
                              : post.slug === 'slipped-disc-causes-treatment-and-surgery'
                              ? 'Sciatica Pain & Treatment Guide'
                              : post.slug === 'robotic-knee-replacement-recovery-mumbai'
                              ? 'What Is Robotic Knee Surgery?'
                              : 'Knee Recovery Timeline Guide'}
                          </span>
                          <ChevronRight size={14} aria-hidden="true" />
                        </Link>
                      </li>
                      <li>
                        <Link
                          to={post.category === 'spine' ? '/services/spine-care' : '/services/joint-replacement'}
                          className="sidebar-nav-link"
                        >
                          <span>{post.category === 'spine' ? 'Spine Care & Sciatica Services' : 'Joint Replacement Services'}</span>
                          <ChevronRight size={14} aria-hidden="true" />
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/physiotherapy" className="sidebar-nav-link">
                          <span>Physiotherapy & Rehabilitation</span>
                          <ChevronRight size={14} aria-hidden="true" />
                        </Link>
                      </li>
                      <li>
                        <Link to="/doctors" className="sidebar-nav-link">
                          <span>Consultant Orthopedic Surgeons</span>
                          <ChevronRight size={14} aria-hidden="true" />
                        </Link>
                      </li>
                      <li>
                        <Link to="/centres" className="sidebar-nav-link">
                          <span>SOS Mumbai Clinic Centres</span>
                          <ChevronRight size={14} aria-hidden="true" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </aside>

            </div>
          </div>
        </article>
      </div>

      {/* Appointment Booking Modal */}
      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultService={post.category === 'spine' ? 'Spine Care & Sciatica' : 'Joint Replacement Care'}
      />
    </>
  );
};
