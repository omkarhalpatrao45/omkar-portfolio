import type { Project } from '../../types';

const steps = [
  { key: 'situation', marker: 'S', heading: 'Situation — The Challenge' },
  { key: 'task', marker: 'T', heading: 'Task — The Objective' },
  { key: 'action', marker: 'A', heading: 'Action — The Approach' },
  { key: 'result', marker: 'R', heading: 'Result — The Outcome' },
] as const;

export function STARCaseStudy({ project }: { project: Project }) {
  return <div className="star-case-study" aria-label={`${project.title} STAR case study`}>
    {steps.map(({ key, marker, heading }) => {
      const content = project.star[key];
      return <section className={`star-step star-step-${key}`} key={key}>
        <span className="star-marker" aria-hidden="true">{marker}</span>
        <div><h4>{heading}</h4>{Array.isArray(content) ? <ul>{content.map((item) => <li key={item}>{item}</li>)}</ul> : <p>{content}</p>}</div>
      </section>;
    })}
    {project.limitations?.length ? <section className="star-limitations"><h4>Known limitations</h4><ul>{project.limitations.map((item) => <li key={item}>{item}</li>)}</ul></section> : null}
    {project.architecture?.length ? <section className="star-architecture"><h4>Architecture</h4><ul>{project.architecture.map((item) => <li key={item}>{item}</li>)}</ul></section> : null}
  </div>;
}
