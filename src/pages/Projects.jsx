const projects = [
  {
    title: 'Whisker Woods Cafe',
    description:
      'A 2D pixel-art cafe game built in Unity, with gameplay mechanics and systems implemented in C#.'
  },
  {
    title: 'DuoPotter',
    description:
      'A Harry Potter-themed Android application using the Wizard World API, strengthening mobile development and API integration skills.'
  },
  {
    title: 'Salesforce Flow Migration',
    description:
      'A CRM automation project migrating workflow rules and process builders into efficient Salesforce Flows with testing documentation.'
  },
  {
    title: 'Moodle Course Redesign',
    description:
      'Accessible, student-centered Moodle course layouts redesigned through faculty consultation and instructional technology support.'
  }
];

export default function Projects() {
  return (
    <section className="content-section page-transition">
      <div className="section-heading">
        <p className="eyebrow">Selected Work</p>
        <h1>Projects</h1>
        <p>
          A blend of games, mobile applications, CRM automation, and educational
          technology work.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-tag">Bayansulu</div>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <a href="#" aria-label={`View details for ${project.title}`}>
              View details
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
