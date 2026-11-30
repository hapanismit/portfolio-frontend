export default function Experience({ experience }) {
  return (
    <section id="experience">
      <h3 className="section-title">Experience</h3>
      <div className="timeline">
        {experience.map((job) => (
          <article className="card job" key={job.company}>
            <h4>{job.company} <span className="muted">· {job.location}</span></h4>
            {job.roles.map((r) => (
              <p className="role" key={r.title}>
                <strong>{r.title}</strong> <span className="muted">{r.period}</span>
              </p>
            ))}
            <ul>
              {job.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
