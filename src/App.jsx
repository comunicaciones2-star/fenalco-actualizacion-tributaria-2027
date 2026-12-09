import { useState, useEffect } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Temario from './components/Temario.jsx';
import Expertos from './components/Expertos.jsx';
import Modalidades from './components/Modalidades.jsx';
import Pasos from './components/Pasos.jsx';
import Footer from './components/Footer.jsx';
import Inscripcion from './components/Inscripcion.jsx';

function useHashRoute() {
  const read = () => window.location.hash.replace(/\?.*$/, '') || '#/';
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onHash = () => { const r = read(); setRoute(r); if (r.startsWith('#/')) window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

function Landing() {
  return (
    <div className="bg-deep min-h-screen text-white overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Temario />
        <Expertos />
        <Modalidades />
        <Pasos />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const route = useHashRoute();
  if (route === '#/inscripcion') return <Inscripcion />;
  return <Landing />;
}
