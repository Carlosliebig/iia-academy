import Head from 'next/head';
import Navbar      from '../components/Navbar';
import Hero        from '../components/Hero';
import Ticker      from '../components/Ticker';
import Modelo      from '../components/Modelo';
import Cursos      from '../components/Cursos';
import Diferencial from '../components/Diferencial';
import LeadForm    from '../components/LeadForm';
import Footer      from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>I+I+A — Formación profesional práctica y aplicable</title>
        <meta
          name="description"
          content="Desarrolla las habilidades que el mercado exige hoy. Formación profesional interactiva, inmediata y accesible."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:title"       content="I+I+A — Formación profesional práctica y aplicable" />
        <meta property="og:description" content="Aprendizaje práctico, directo y aplicable desde el primer módulo." />
        <meta property="og:type"        content="website" />
      </Head>

      <div className="bg-white min-h-screen font-roboto">
        <Navbar />
        <main>
          <Hero />
          <Ticker />
          <Modelo />
          <Cursos />
          <Diferencial />
          <LeadForm />
        </main>
        <Footer />
      </div>
    </>
  );
}
