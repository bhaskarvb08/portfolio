import "../styles/Skills.css";

function SkillCard({ name, image }) {
  return (
    <div className="skill-card">
      <img src={image} alt={name} />
      <p>{name}</p>
    </div>
  );
}

function SkillSection({ heading, skills, showDivider }) {
  return (
    <section className="skill-section">
      <h2>{heading}</h2>

      <div className="skills-container">
        {skills.map((skill) => (
          <SkillCard key={skill.name} name={skill.name} image={skill.image} />
        ))}
      </div>

      {showDivider && <div className="section-divider" />}
    </section>
  );
}

export default function Skills() {
  const frontendSkills = [
    {
      name: "HTML",
      image: "/skills/html.png",
    },
    {
      name: "CSS",
      image: "/skills/css.png",
    },
    {
      name: "JavaScript",
      image: "/skills/javascript.png",
    },
    {
      name: "React",
      image: "/skills/react.png",
    },
  ];

  return (
    <main className="skills-page">
      <SkillSection
        showDivider
        heading="Frontend Development"
        skills={frontendSkills}
      />
    </main>
  );
}
