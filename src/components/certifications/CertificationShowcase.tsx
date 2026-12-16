import { useState } from 'react';
import { ArrowUpRight, CalendarDays, ExternalLink as ExternalLinkIcon } from 'lucide-react';
import { CertificatePreview } from '../common/CertificatePreview';
import { ExternalLink } from '../common/ExternalLink';
import type { Certification } from '../../types';

export function CertificationShowcase({ items }: { items: Certification[] }) {
  const completed = items.filter((item) => item.completionStatus === 'completed').sort((a, b) => {
    const dateA = a.completionDate ? Date.parse(`1 ${a.completionDate}`) : 0;
    const dateB = b.completionDate ? Date.parse(`1 ${b.completionDate}`) : 0;
    return dateB - dateA;
  });
  if (completed.length === 0) return null;

  return <section className="credentials-section" id="certifications" aria-labelledby="credentials-title">
    <div className="credentials-heading" data-reveal-side="left">
      <p className="section-eyebrow">Continuous Learning</p>
      <h3 id="credentials-title">Certifications <em>&amp; Credentials</em></h3>
      <p>Expanding my knowledge across artificial intelligence, data analytics and software engineering.</p>
    </div>
    <div className="credentials-grid" data-reveal-group>
      {completed.map((item, index) => <CredentialCard key={item.id} item={item} revealSide={index % 2 === 0 ? 'left' : 'right'} />)}
    </div>
    <ExternalLink className="credentials-linkedin-link" data-reveal-side="right" href="https://www.linkedin.com/in/omkar-halpatrao-55968b26b/details/certifications/">View All Certifications on LinkedIn <ExternalLinkIcon size={15} aria-hidden="true" /></ExternalLink>
  </section>;
}

function CredentialCard({ item, revealSide }: { item: Certification; revealSide: 'left' | 'right' }) {
  const [logoUnavailable, setLogoUnavailable] = useState(false);
  const image = item.certificateImage ?? item.image;
  const pdf = item.certificatePdf ?? item.pdf;
  const issuerImage = item.badgeImage ?? item.issuerLogo;
  const verificationUrl = item.credentialUrl;

  return <article className={`credential-card ${item.featured ? 'is-featured' : ''}`} data-reveal-side={revealSide}>
    <div className="credential-card-top">
      <div className="credential-mark" aria-label={issuerImage && !logoUnavailable ? item.issuerLogoAlt ?? `${item.issuer} logo` : `${item.issuer} mark`}>
        {issuerImage && !logoUnavailable ? <img src={issuerImage} alt={item.issuerLogoAlt ?? `${item.issuer} logo`} loading="lazy" decoding="async" onError={() => setLogoUnavailable(true)} /> : <span className="credential-issuer-mark" aria-hidden="true">{issuerFallback(item.issuer)}</span>}
      </div>
      <span className="credential-kind">{item.kind === 'job-simulation' ? 'Virtual job simulation' : item.platform === 'AWS Academy' ? 'AWS Academy graduate training' : 'Academic course'}</span>
    </div>
    <h4>{item.title}</h4>
    <p className="credential-issuer">{item.issuer}{item.platform && item.platform !== item.issuer ? <span> · {item.platform}</span> : null}</p>
    <div className="credential-meta">
      {item.completionDate && <span><CalendarDays size={14} aria-hidden="true" /> {item.completionDate}</span>}
      {item.category.map((category) => <span className="credential-category" key={category}>{category}</span>)}
    </div>
    {item.credentialId && <p className="credential-id"><strong>Credential ID:</strong> <span>{item.credentialId}</span></p>}
    {item.skills.length > 0 && <p className="credential-skills">{item.skills.join(' · ')}</p>}
    <div className="credential-actions">
      <CertificatePreview title={item.title} image={image} imageAlt={item.imageAlt} pdf={pdf} buttonLabel="View Certificate" />
      {verificationUrl && <ExternalLink className="credential-verify" href={verificationUrl} aria-label={`Verify ${item.title}`}>Verify Credential <ArrowUpRight size={15} aria-hidden="true" /></ExternalLink>}
    </div>
  </article>;
}

function issuerFallback(issuer: string) {
  if (issuer.includes('AWS')) return 'aws';
  if (issuer.includes('Deloitte')) return 'D';
  if (issuer.includes('Tata')) return 'TATA';
  if (issuer.includes('NPTEL')) return 'NPTEL';
  return '★';
}
