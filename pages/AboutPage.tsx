import React from 'react';
import Layout from '../components/Layout';
import PageBanner from '../components/PageBanner';
import { SITE_CONFIG } from '../constants/siteConfig';
import escritorioImg from '../assets/escritorio-adv.jpg';

const AboutPage: React.FC = () => {
  const pillars = [
    {
      icon: 'fa-shield-halved',
      title: 'Ética e Sigilo Absoluto',
      description:
        'Atuação pautada na transparência, integridade profissional e proteção total das informações de cada cliente.',
    },
    {
      icon: 'fa-award',
      title: 'Excelência Técnica',
      description:
        'Atualização jurídica constante e rigor técnico na elaboração de teses defensivas e pareceres estratégicos.',
    },
    {
      icon: 'fa-handshake',
      title: 'Atendimento Humanizado',
      description:
        'Escuta ativa e acompanhamento próximo em todas as etapas, garantindo clareza e segurança ao cliente.',
    },
  ];

  return (
    <Layout activePage="sobre">
      <PageBanner
        eyebrow="Sobre Nós"
        title="Tradição, Ética e Defesa Estratégica"
        subtitle={`Conheça a história e os valores que consolidaram a ${SITE_CONFIG.brandFull} como referência em advocacia de alto padrão.`}
        currentPage="Sobre"
        backgroundImage="https://images.unsplash.com/photo-1589216532372-1c2a367900d9?auto=format&fit=crop&w=1600&q=80"
      />

      {/* História */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-4 border-brand-blue rounded-lg z-0 hidden md:block"></div>
              <img
                src={escritorioImg}
                alt="Escritório de Advocacia"
                className="relative z-10 rounded-lg shadow-2xl w-full h-auto object-cover"
              />
            </div>

            <div className="w-full lg:w-1/2">
              <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-2 text-sm">
                Nossa História
              </h4>
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-brand-dark mb-6">
                Experiência e Dedicação <br /> em Cada Caso
              </h2>
              <div className="w-20 h-1 bg-brand-blue mb-8"></div>

              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                Com mais de 15 anos de atuação, a <strong>{SITE_CONFIG.brandFull}</strong> consolidou-se como referência em direito criminal e defesa estratégica. Entendemos que por trás de cada processo existe uma vida, uma família e uma reputação a ser preservada.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Nossa abordagem combina conhecimento técnico profundo com um atendimento humanizado e personalizado. Não somos apenas advogados; somos seus parceiros na busca pela justiça.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200">
                <div>
                  <span className="block text-3xl font-playfair font-bold text-brand-gold">+15</span>
                  <span className="text-xs uppercase tracking-wider text-gray-500">Anos de Atuação</span>
                </div>
                <div>
                  <span className="block text-3xl font-playfair font-bold text-brand-gold">100%</span>
                  <span className="text-xs uppercase tracking-wider text-gray-500">Sigilo e Ética</span>
                </div>
                <div>
                  <span className="block text-3xl font-playfair font-bold text-brand-gold">Brasil</span>
                  <span className="text-xs uppercase tracking-wider text-gray-500">Atuação Nacional</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pilares */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-2 text-sm">
              Nossos Valores
            </h4>
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-brand-dark">
              Pilares da Nossa Atuação
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="bg-white p-10 rounded-lg shadow-lg border-b-4 border-brand-gold"
              >
                <div className="w-16 h-16 bg-brand-blue/20 rounded-full flex items-center justify-center mb-6">
                  <i className={`fa-solid ${pillar.icon} text-2xl text-brand-dark`}></i>
                </div>
                <h3 className="text-xl font-playfair font-bold text-brand-dark mb-4">
                  {pillar.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estrutura / CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-dark rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 md:p-14 flex flex-col justify-center text-white">
              <span className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-3">
                Atendimento Personalizado
              </span>
              <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
                Precisa de Orientação Jurídica Especializada?
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                Nossa equipe está preparada para analisar seu caso com agilidade, discrição e estratégia sólida, presencialmente ou de forma online.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={SITE_CONFIG.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-gold hover:bg-yellow-600 text-white font-bold py-4 px-7 rounded shadow-lg transition-all text-center flex items-center justify-center gap-2"
                >
                  <i className="fa-brands fa-whatsapp text-xl"></i>
                  Falar no WhatsApp
                </a>
                <a
                  href="contato.html"
                  className="border-2 border-white hover:bg-white hover:text-brand-dark text-white font-bold py-4 px-7 rounded transition-all text-center"
                >
                  Agendar Consulta
                </a>
              </div>
            </div>
            <div className="h-72 lg:h-auto">
              <img
                src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80"
                alt="Consultoria jurídica estratégica"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
