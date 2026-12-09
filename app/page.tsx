export default function Home() {
  const skills = [
    "Product design",
    "UI/UX",
    "Design systems",
    "Git and GitHub",
    "Linux basics",
  ];

  return (
    <main
      style={{
        maxWidth: "40rem",
        margin: "0 auto",
        padding: "3rem 1.5rem",
        fontFamily: "sans-serif",
        lineHeight: 1.6,
      }}
    >
      <h1>Hello, I am Tolulope</h1>
      <p>Product designer learning DevOps in public.</p>

      <h2>What I am learning</h2>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <p>
        <a href="https://github.com/Ghajy">See my projects on GitHub</a>
      </p>
    </main>
  );
}
