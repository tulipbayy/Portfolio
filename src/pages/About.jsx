const currentSkills = [
  'Python',
  'Java',
  'JavaScript',
  'HTML/CSS',
  'C#',
  'Unity',
  'Git/GitHub',
  'R/RStudio',
  'Android Studio',
  'Kotlin',
  'Machine Learning',
  'SQL',
  'Russian',
  'Kazakh',
  'French'
];

const forgeSkills = [
  'React',
  'GitHub',
  'HTML',
  'CSS',
  'JavaScript'
];

const experiences = [
  {
    role: 'CRM Intern, IT Services',
    organization: 'Smith College',
    date: 'September 2025 - Present',
    details:
      'Migrates 30+ workflow rules and process builders into Salesforce Flows, writes user stories and flowcharts, and executes 50+ manual test scripts.'
  },
  {
    role: 'President, IGDA Game Dev',
    organization: 'Smith College',
    date: 'September 2025 - Present',
    details:
      'Leads a chartered IGDA student chapter, organizes workshops and panels for 100+ members, hosts game jams, and develops a 2D pixel-art cafe game in Unity.'
  },
  {
    role: 'ITS Intern, IT Services',
    organization: 'Smith College',
    date: 'May 2025 - August 2025',
    details:
      'Supported Moodle course redesign and Salesforce automation development through faculty consultation, accessible layouts, and Flow Builder testing.'
  },
  {
    role: 'Secretary & Social Chair, Smithies in CS',
    organization: 'Smith College',
    date: 'February 2025 - Present',
    details:
      'Maintains club records, coordinates events and LeetCode sessions, and creates promotional materials reaching 800+ viewers per post.'
  },
  {
    role: 'All-Campus Senator',
    organization: 'Student Government Association',
    date: 'September 2023 - May 2024',
    details:
      'Participated in Senate meetings, supported campus-wide initiatives, and reviewed student organization eligibility for SGA applications.'
  }
];

const activities = [
  'Hackathons',
  'Dance',
  'Choreography',
  'Piano',
  'Audio Production',
  'Rubik\'s Cubes',
  'Board Games',
  'Jewelry Making',
  'Poetry'
];

export default function About() {
  return (
    <section className="about-layout page-transition">
      <div className="section-heading">
        <p className="eyebrow">Background</p>
        <h1>About Me</h1>
        <p>
          Born and raised in Astana, Kazakhstan, Bayansulu is a junior at Smith
          College double-majoring in Computer Science and Statistical & Data
          Sciences. She is passionate about ethical, human-centered technology
          that empowers creativity through user-facing applications, mobile
          platforms, games, and thoughtful data-driven tools.
        </p>
      </div>

      <div className="about-columns">
        <article className="info-panel">
          <h2>Education</h2>
          <p>
            Smith College, Class of 2027. Double majoring in Computer Science
            and Statistical & Data Sciences.
          </p>
        </article>

        <article className="info-panel">
          <h2>Leadership</h2>
          <p>
            President of Game Development Club and Secretary of Smithies in CS,
            bringing collaborative leadership, community care, and creative
            momentum to technical teams.
          </p>
        </article>
      </div>

      <div className="experience-list">
        {experiences.map((experience) => (
          <article className="experience-item" key={experience.role}>
            <div>
              <h2>{experience.role}</h2>
              <p className="experience-meta">
                {experience.organization} · {experience.date} · Northampton, MA
              </p>
            </div>
            <p>{experience.details}</p>
          </article>
        ))}
      </div>

      <div className="skills-block">
        <h2>Current Skills</h2>
        <ul className="skill-list">
          {currentSkills.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>

      <div className="skills-block">
        <h2>Skills In Training</h2>
        <p className="training-note">
          Bayansulu will be trained in these skills for 160+ hours by Forge
          before internships begin.
        </p>
        <ul className="skill-list soft">
          {forgeSkills.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>

      <div className="skills-block">
        <h2>Activities & Achievements</h2>
        <ul className="skill-list peach">
          {activities.map((activity) => (
            <li key={activity}>{activity}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
