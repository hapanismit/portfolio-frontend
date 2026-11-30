export default function Skills({ skills }) {
  return (
    <section id="skills">
      <h3 className="section-title">Skills</h3>
      <div className="grid">
        {skills.map((group) => (
          <div className="card" key={group.category}>
            <h4>{group.category}</h4>
            <ul className="tags">
              {group.items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
