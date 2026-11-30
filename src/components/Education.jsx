export default function Education({ education, publications }) {
  return (
    <section id="education">
      <h3 className="section-title">Education</h3>
      <div className="grid">
        {education.map((e) => (
          <div className="card" key={e.school}>
            <h4>{e.degree}</h4>
            <p>{e.school}, {e.location}</p>
            <p className="muted">{e.period}</p>
          </div>
        ))}
      </div>

      {publications?.length > 0 && (
        <>
          <h3 className="section-title small">Publications</h3>
          {publications.map((p) => (
            <p key={p.title}>
              <a href={p.url} target="_blank" rel="noreferrer">“{p.title}”</a>{' '}
              <span className="muted">— {p.venue}</span>
            </p>
          ))}
        </>
      )}
    </section>
  );
}
