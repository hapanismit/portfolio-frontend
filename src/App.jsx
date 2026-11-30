import { useEffect, useState } from 'react';
import { fetchPortfolio } from './api.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPortfolio().then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) {
    return (
      <div className="status">
        <p>{error}</p>
        <p className="muted">Is the Spring Boot backend running on port 8080?</p>
      </div>
    );
  }
  if (!data) return <div className="status">Loading…</div>;

  return (
    <>
      <Navbar name={data.profile.name} />
      <main>
        <Hero profile={data.profile} />
        <Skills skills={data.skills} />
        <Experience experience={data.experience} />
        <Education education={data.education} publications={data.publications} />
        <Contact profile={data.profile} />
      </main>
      <footer>© {new Date().getFullYear()} {data.profile.name} · Built with Spring Boot & React</footer>
    </>
  );
}
