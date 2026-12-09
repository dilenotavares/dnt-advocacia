import React from 'react';
import Layout from '../components/Layout';
import PageBanner from '../components/PageBanner';
import Contact from '../components/Contact';
import { SITE_CONFIG } from '../constants/siteConfig';

const ContactPage: React.FC = () => {
  return (
    <Layout activePage="contato">
      <PageBanner
        eyebrow="Fale Conosco"
        title="Entre em Contato"
        subtitle="Atendimento ágil, sigiloso e personalizado para analisar o seu caso."
        currentPage="Contato"
        backgroundImage="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1600&q=80"
      />

      <Contact />

      {/* Horários e Localização */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-brand-light rounded-lg border border-gray-200">
              <div className="w-12 h-12 bg-brand-dark text-brand-gold rounded-lg flex items-center justify-center text-xl mb-4">
                <i className="fa-solid fa-clock"></i>
              </div>
              <h3 className="text-xl font-playfair font-bold text-brand-dark mb-2">
                Horário de Atendimento
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Segunda a Sexta: 08h30 às 18h00
                <br />
                Plantão 24h para urgências criminais via WhatsApp.
              </p>
            </div>

            <div className="p-8 bg-brand-light rounded-lg border border-gray-200">
              <div className="w-12 h-12 bg-brand-dark text-brand-gold rounded-lg flex items-center justify-center text-xl mb-4">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <h3 className="text-xl font-playfair font-bold text-brand-dark mb-2">
                Sede do Escritório
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {SITE_CONFIG.contact.addressFull}
              </p>
            </div>

            <div className="p-8 bg-brand-light rounded-lg border border-gray-200">
              <div className="w-12 h-12 bg-brand-dark text-brand-gold rounded-lg flex items-center justify-center text-xl mb-4">
                <i className="fa-brands fa-whatsapp"></i>
              </div>
              <h3 className="text-xl font-playfair font-bold text-brand-dark mb-2">
                Atendimento Direto
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Converse diretamente pelo WhatsApp {SITE_CONFIG.whatsapp.displayPhone}.
              </p>
              <a
                href={SITE_CONFIG.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-gold font-bold text-sm hover:underline inline-flex items-center gap-1"
              >
                Iniciar conversa <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
