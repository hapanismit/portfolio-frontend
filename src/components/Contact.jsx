export default function Contact({ profile }) {
  return (
    <section id="contact">
      <h3 className="section-title">Contact</h3>
      <div className="contact">
        <p>Open to conversations about backend engineering, Java/Spring and trading technology.</p>
        <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <p><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
      </div>
    </section>
  );
}
