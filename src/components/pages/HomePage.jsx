import '../home/home.css';
import { useState } from 'react';
import ClientWork from '../home/ClientWork';
import Contact from '../home/Contact';
import Developer from '../home/Developer';
import Hero from '../home/Hero';
import LatestWork from '../home/LatestWork';
import Numbers from '../home/Numbers';
import { HowWeWork, Questions } from '../home/Process';
import Reviews from '../home/Reviews';
import Services, { DESIGN_INTRO } from '../home/Services';
import { PAGES } from '../../data/pageMeta';
import usePageMeta from '../../data/usePageMeta';
import Footer from '../layouts/Footer';
import Header from '../layouts/Header';

const HomePage = () => {
  usePageMeta(PAGES.home);
  const [form, setForm] = useState({ need: 'A new site', name: '', email: '', message: '' });

  // "Ask for a price": pick the option, and add or remove the design line without losing what was typed
  const ask = ({ need, intro }) => {
    setForm((current) => {
      const typed = current.message.startsWith(DESIGN_INTRO)
        ? current.message.slice(DESIGN_INTRO.length).trimStart()
        : current.message;
      return { ...current, need, message: intro ? `${intro} ${typed}` : typed };
    });
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Numbers />
        <ClientWork />
        <Reviews />
        <Services onAsk={ask} />
        <Developer />
        <LatestWork />
        <HowWeWork />
        <Questions />
        <Contact form={form} setForm={setForm} />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
