import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, BarChart3, BrainCircuit, BriefcaseBusiness, CalendarDays, Check, Code2, Copy, Database, ExternalLink as ExternalLinkIcon, Github, Linkedin, Mail, PanelsTopLeft, Server, Wrench } from 'lucide-react';
import { Reveal } from '../components/common/Reveal';
import { ExternalLink as SafeExternalLink } from '../components/common/ExternalLink';
import { CertificationShowcase } from '../components/certifications/CertificationShowcase';
import { ProjectGallery } from '../components/projects/ProjectGallery';
import { STARCaseStudy } from '../components/projects/STARCaseStudy';
import { profile } from '../data/profile';
import { contactInformation } from '../data/contact';
import { projects } from '../data/projects';
import { professionalCapabilities, skills } from '../data/skills';
import { education } from '../data/education';
import { certifications } from '../data/certifications';
import { achievements } from '../data/achievements';
import { siteConfiguration } from '../data/site';
import type { Project, SkillCategory } from '../types';

const skillCategories: { name: SkillCategory; icon: typeof Code2 }[] = [
  { name: 'Programming & Query Languages', icon: Code2 },
  { name: 'Data Analytics & Visualization', icon: BarChart3 },
  { name: 'Frontend Development', icon: PanelsTopLeft },
  { name: 'Backend & API Development', icon: Server },
  { name: 'Database Management', icon: Database },
  { name: 'Artificial Intelligence & Machine Learning', icon: BrainCircuit },
  { name: 'Development & Testing Tools', icon: Wrench },
];

export function HomePage() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [emailCopyFailed, setEmailCopyFailed] = useState(false);
  const featuredProjects = siteConfiguration.featuredProjectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project));

  const copyEmail = async () => {
    if (!contactInformation.email) return;
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(contactInformation.email);
      else {
        const field = document.createElement('textarea');
        field.value = contactInformation.email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.append(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Clipboard copy failed');
      }
      setEmailCopied(true);
      setEmailCopyFailed(false);
    } catch { setEmailCopied(false); setEmailCopyFailed(true); }
  };

  return <div className="home-page">
    <Reveal immediate variant="pop"><section className="home-hero" id="top" data-reveal-group>
      <div className="hero-copy" data-reveal-side="left">
        <p className="hero-kicker"><span className="status-dot" /> {profile.availability}</p>
        <p className="hero-greeting">Hello, I'm <span>{profile.displayName}.</span></p>
        <h1>Turning data into insights.<br /><em>Turning ideas into solutions.</em></h1>
        <p className="hero-tagline">Data Analytics <span>·</span> Business Analytics <span>·</span> Software Development</p>
        <p className="hero-introduction">I'm a final-year MCA student who combines analytical thinking, business understanding and software development to solve real-world problems and build meaningful technology solutions.</p>
        <div className="hero-actions"><a className="button button-primary" href="#projects">Explore My Work <ArrowDown size={16} /></a></div>
        <div className="hero-socials">
          <SafeExternalLink href={contactInformation.githubUrl} aria-label="Visit Omkar on GitHub"><Github size={17} /> GitHub</SafeExternalLink>
          {contactInformation.linkedInUrl && <SafeExternalLink href={contactInformation.linkedInUrl} aria-label="Connect with Omkar on LinkedIn"><Linkedin size={17} /> LinkedIn</SafeExternalLink>}
          {contactInformation.email && <a href={`mailto:${contactInformation.email}`} aria-label="Email Omkar"><Mail size={17} /> Email</a>}
        </div>
      </div>
      <div className="hero-portrait-wrap" data-reveal-side="right" aria-label="Profile photograph or identity placeholder">
        {profile.profileImage && !photoFailed ? <img className="hero-portrait" src={profile.profileImage} alt={profile.displayName} onError={() => setPhotoFailed(true)} /> : <div className="hero-portrait-placeholder"><span>OH</span><i className="portrait-orbit orbit-one" /><i className="portrait-orbit orbit-two" /><small>{profile.fullName}</small></div>}
      </div>
      <span className="hero-index" data-reveal-side="right" aria-hidden="true">01 / 06</span>
    </section></Reveal>

    <Reveal><section className="home-section about-section" id="about">
      <SectionIntro index="01" eyebrow="About me" title={<>One perspective across<br /><em>data, business and technology.</em></>} description="I enjoy working at the intersection of data, business and technology. My approach involves understanding a problem, analyzing available information and developing practical solutions. Through my academic journey and hands-on projects, I have explored business process automation, data analysis, full-stack application development and AI-powered systems." />
      <div className="about-education" data-reveal-side="right"><CalendarDays size={17} aria-hidden="true" /><span>Final-year MCA · MET Institute of Computer Science, Bandra · University of Mumbai</span></div>
    </section></Reveal>

    <Reveal><section className="home-section skills-section" id="skills">
      <SectionIntro index="02" eyebrow="Toolkit" title={<>Skills <em>&amp; Technologies</em></>} description="Technologies I use to analyze information, understand business requirements and develop practical solutions." />
      <div className="skill-groups" data-reveal-group>{skillCategories.map(({ name, icon: Icon }) => {
        const items = skills.filter((skill) => skill.category === name);
        if (!items.length) return null;
        return <section className="skill-group" key={name} data-reveal-side={skillCategories.findIndex((category) => category.name === name) % 2 === 0 ? 'left' : 'right'} aria-labelledby={`skill-${items[0].id}`}><h3 id={`skill-${items[0].id}`}><Icon size={19} aria-hidden="true" />{name}</h3><ul data-reveal-stagger>{items.map((skill) => <li key={skill.id} title={skill.experience === 'Experience not specified' ? 'Experience level not specified' : skill.experience}>{skill.name}</li>)}</ul></section>;
      })}</div>
      <section className="capabilities-section" aria-labelledby="capabilities-title" data-reveal-side="right"><h3 id="capabilities-title"><BriefcaseBusiness size={19} aria-hidden="true" />Business &amp; Analytical Capabilities</h3><ul data-reveal-stagger>{professionalCapabilities.map((capability) => <li key={capability.id}>{capability.name}</li>)}</ul></section>
    </section></Reveal>

    <Reveal><section className="home-section projects-section" id="projects">
      <SectionIntro index="03" eyebrow="Selected work" title={<>Featured <em>Projects</em></>} description="A collection of projects where I combine data, business understanding and technology to solve practical problems." />
      <div className="featured-projects">{featuredProjects.map((project, index) => <FeaturedProject key={project.id} project={project} index={index} reverse={index % 2 === 1} />)}</div>
      <section className="more-projects-section" aria-labelledby="more-projects-title">
        <p className="section-eyebrow" data-reveal-side="left">Further work</p><h3 id="more-projects-title" data-reveal-side="right">More Projects</h3>
        <p data-reveal-side="left">Other applications, analytical projects and experiments developed throughout my learning journey.</p>
        <div className="more-projects-grid">
          {projects.filter((project) => !project.featured).sort((a, b) => a.displayOrder - b.displayOrder).map((project, index) => <Reveal key={project.id} direction={index % 2 === 0 ? 'left' : 'right'} className="more-project-reveal"><MoreProjectCard project={project} /></Reveal>)}
          {!projects.some((project) => !project.featured) && <p className="projects-verification-note">I’m reviewing the remaining project records and adding them when their source details can be verified.</p>}
        </div>
      </section>
    </section></Reveal>

    <Reveal><section className="home-section journey-section" id="education">
      <SectionIntro index="04" eyebrow="Journey" title={<>Education, credentials<br /><em>&amp; community.</em></>} description="Academic foundations, continued learning and contributions beyond coursework." />
      <ol className="journey-timeline" data-reveal-group>{education.filter((item) => ['mca', 'bsc'].includes(item.id)).map((item, index) => <li className="journey-item" key={item.id} data-reveal-side={index % 2 === 0 ? 'left' : 'right'}><span className="journey-marker">0{index + 1}</span><div className="journey-content"><p className="section-eyebrow">{item.period ?? item.completionYear}</p><h3>{item.qualification}</h3><p>{item.institution}{item.university ? ` · ${item.university}` : ''}</p>{item.status && <span className="journey-status">{item.status}</span>}{item.result && <strong className="journey-result">{item.result}</strong>}</div></li>)}</ol>
      <CertificationShowcase items={certifications} />
      <section className="achievements-section" aria-labelledby="achievements-title"><p className="section-eyebrow" data-reveal-side="left">Leadership &amp; sport</p><h3 id="achievements-title" data-reveal-side="right">Contributing beyond the classroom</h3><ul data-reveal-group>{achievements.map((item, index) => <li key={item.id}><div data-reveal-side={index % 2 === 0 ? 'left' : 'right'}><strong>{item.title}</strong><span>{item.category}</span>{item.description && <p>{item.description}</p>}</div>{item.photos.length > 0 && <div className="achievement-gallery" data-reveal-side={index % 2 === 0 ? 'right' : 'left'}><ProjectGallery images={item.photos} projectTitle={item.title} /></div>}</li>)}</ul></section>
    </section></Reveal>

    <Reveal><section className="home-section contact-section" id="contact">
      <SectionIntro index="05" eyebrow="Get in touch" title={<>Let's Connect.<br /><em>Good work starts here.</em></>} description="I'm open to opportunities in Data Analytics, Business Analytics and Software Development. If you're interested in my profile, projects, or would like a copy of my resume, feel free to connect with me through LinkedIn or email." />
      <div className="contact-strip" data-reveal-group>
        {contactInformation.githubUrl && <SafeExternalLink href={contactInformation.githubUrl} aria-label="Visit GitHub" data-reveal-side="left"><Github size={19} /><span>GitHub</span><ExternalLinkIcon size={14} /></SafeExternalLink>}
        {contactInformation.linkedInUrl && <SafeExternalLink href={contactInformation.linkedInUrl} aria-label="Connect on LinkedIn" data-reveal-side="right"><Linkedin size={19} /><span>LinkedIn</span><ExternalLinkIcon size={14} /></SafeExternalLink>}
        {contactInformation.email && <><a href={`mailto:${contactInformation.email}`} aria-label={`Email ${contactInformation.email}`} data-reveal-side="left"><Mail size={19} /><span>Email</span><ArrowRight size={14} /></a><button className="copy-email-button" data-reveal-side="right" type="button" onClick={copyEmail} aria-label="Copy email address">{emailCopied ? <Check size={18} /> : <Copy size={18} />}<span>{emailCopied ? 'Email copied' : emailCopyFailed ? 'Copy failed' : 'Copy email'}</span></button><span className="visually-hidden" aria-live="polite">{emailCopied ? 'Email address copied to clipboard.' : emailCopyFailed ? 'Could not copy the email address.' : ''}</span></>}
      </div>
    </section></Reveal>
    <Reveal direction="right"><footer className="home-footer"><a href="#top" className="footer-mark" aria-label="Back to top">OH<span>.</span></a><div className="footer-socials">{contactInformation.githubUrl && <SafeExternalLink href={contactInformation.githubUrl} aria-label="GitHub"><Github size={17} /></SafeExternalLink>}{contactInformation.linkedInUrl && <SafeExternalLink href={contactInformation.linkedInUrl} aria-label="LinkedIn"><Linkedin size={17} /></SafeExternalLink>}{contactInformation.email && <a href={`mailto:${contactInformation.email}`} aria-label="Email"><Mail size={17} /></a>}</div><p>© {new Date().getFullYear()} {profile.displayName}</p><a href="#top" className="back-to-top">Back to top ↑</a></footer></Reveal>
  </div>;
}

function SectionIntro({ index, eyebrow, title, description }: { index: string; eyebrow: string; title: ReactNode; description: string }) {
  return <div className="section-intro" data-reveal-side="left"><span className="section-index">{index}</span><div><p className="section-eyebrow">{eyebrow}</p><h2>{title}</h2><p className="section-description">{description}</p></div></div>;
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.githubUrl && !project.liveDemoUrl) return null;
  return <div className="project-links">
    {project.githubUrl && <SafeExternalLink className="button button-quiet project-github-button" href={project.githubUrl} aria-label={`Open ${project.title} GitHub repository in a new tab`}><Github size={17} /> GitHub Repository <ExternalLinkIcon size={14} /></SafeExternalLink>}
    {project.liveDemoUrl && <SafeExternalLink className="button button-quiet" href={project.liveDemoUrl}>Live Demo <ExternalLinkIcon size={14} /></SafeExternalLink>}
  </div>;
}

function ProjectThumbnail({ project, revealSide }: { project: Project; revealSide?: 'left' | 'right' }) {
  const image = project.coverImage ?? project.thumbnail ?? project.thumbnailImage ?? project.screenshots[0];
  const [primaryImageFailed, setPrimaryImageFailed] = useState(false);
  return <div className="project-visual" data-reveal-side={revealSide}>{image && !primaryImageFailed ? <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" onError={() => setPrimaryImageFailed(true)} /> : <div className="project-visual-placeholder"><strong>{project.title}</strong></div>}</div>;
}

function FeaturedProject({ project, index, reverse }: { project: Project; index: number; reverse: boolean }) {
  const imageSide = reverse ? 'right' : 'left';
  const infoSide = reverse ? 'left' : 'right';
  return <article className={`featured-project ${reverse ? 'is-reversed' : ''}`} data-reveal-group>
    <ProjectThumbnail project={project} revealSide={imageSide} />
    <div className="project-story" data-reveal-side={infoSide}>
      <p className="project-number">PROJECT {String(index + 1).padStart(2, '0')}</p>
      <p className="section-eyebrow">{project.projectContext}</p>
      <h3>{project.title}</h3>
      <p className="project-summary">{project.shortDescription}</p>
      <ProjectHighlights items={project.keyFeatures} />
      <p className="project-tech-label">Technology</p><div className="project-tech-list">{project.technologies.slice(0, 5).map((technology) => <span key={technology}>{technology}</span>)}</div>
      {project.outcomes?.length ? <p className="project-outcome">{project.outcomes.join(' ')}</p> : null}
      <div className="project-actions"><ProjectLinks project={project} /></div>
      <details className="project-case-details"><summary>View Case Study</summary>
        {project.detailedDescription && <p className="case-study-intro">{project.detailedDescription}</p>}
        <STARCaseStudy project={project} />
        {project.technicalDetails?.length ? <><h4>Additional technologies</h4><ul className="project-detail-list">{project.technicalDetails.map((item) => <li key={item}>{item}</li>)}</ul></> : null}
        {project.screenshots.length > 0 && <ProjectGallery images={project.screenshots} projectTitle={project.title} />}
        {project.architectureDiagram && <ProjectGallery images={[project.architectureDiagram]} projectTitle={`${project.title} architecture`} />}
      </details>
    </div>
  </article>;
}

function MoreProjectCard({ project }: { project: Project }) {
  const galleryImages = [...(project.coverImage ? [project.coverImage] : []), ...project.screenshots];
  return <article className="more-project-card">
    <ProjectThumbnail project={project} />
    <div className="more-project-card-content"><p className="section-eyebrow">{project.category}</p><h4>{project.title}</h4><p className="project-summary">{project.shortDescription}</p>
      <ProjectHighlights items={project.keyFeatures} />
      <div className="project-tech-list">{project.technologies.slice(0, 5).map((technology) => <span key={technology}>{technology}</span>)}</div>
      <ProjectLinks project={project} />
      <details className="project-case-details"><summary>View Details</summary>
        {project.detailedDescription && <p className="case-study-intro">{project.detailedDescription}</p>}
        <STARCaseStudy project={project} />
        {project.technicalDetails?.length ? <><h4>Additional technologies</h4><ul className="project-detail-list">{project.technicalDetails.map((item) => <li key={item}>{item}</li>)}</ul></> : null}
        {galleryImages.length > 0 && <ProjectGallery images={galleryImages} projectTitle={project.title} />}
      </details>
    </div>
  </article>;
}

function ProjectHighlights({ items }: { items: string[] }) {
  return <ul className="project-feature-list">{items.map((item) => <li key={item}><ArrowRight size={14} aria-hidden="true" /><span>{item}</span></li>)}</ul>;
}
