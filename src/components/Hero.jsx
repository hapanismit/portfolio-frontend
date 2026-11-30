export default function Hero({ profile }) {
  return (
    <section id="about" className="hero">
      <div className="hero-text">
        <p className="eyebrow">Hi, I'm</p>
        <h1>{profile.name}</h1>
        <h2>{profile.title}</h2>
        <p className="summary">{profile.summary}</p>
        <div className="actions">
          <a className="btn primary" href="#contact">Get in touch</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <img className="avatar" src="/profile.jpeg" alt={`Photo of ${profile.name}`} width="240" height="240" />
    </section>
  );
}
