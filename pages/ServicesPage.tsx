import React from 'react';
import Layout from '../components/Layout';
import PageBanner from '../components/PageBanner';
import FAQ from '../components/FAQ';
import { SITE_CONFIG } from '../constants/siteConfig';

const ServicesPage: React.FC = () => {
  const practiceAreas = [
    {
      icon: 'fa-gavel',
      title: 'Direito Penal',
      description:
        'Defesa especializada em inquéritos policiais e processos criminais, atuando com vigor em todas as instâncias.',
      image:
        'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=1000&q=80',
      topics: [
        'Acompanhamento em delegacias e flagrantes',
        'Habeas Corpus e pedidos de liberdade provisória',
        'Defesa em processos criminais e Tribunal do Júri',
        'Recursos nos Tribunais Estaduais e Superiores',
      ],
    },
    {
      icon: 'fa-scale-balanced',
      title: 'Direito Civil',
      description:
        'Resolução de conflitos contratuais, responsabilidade civil e indenizações, sempre buscando a melhor reparação.',
      image:
        'https://images.unsplash.com/photo-1676181739859-08330dea8999?auto=format&fit=crop&w=1000&q=80',
      topics: [
        'Elaboração, revisão e rescisão de contratos',
        'Ações de indenização por danos morais e materiais',
        'Direito de família, sucessões e inventários',
        'Cobranças judiciais e proteção patrimonial',
      ],
    },
    {
      icon: 'fa-briefcase',
      title: 'Direito Empresarial',
      description:
        'Consultoria preventiva e contenciosa para empresas, visando segurança jurídica e crescimento sustentável.',
      image:
        'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1000&q=80',
      topics: [
        'Assessoria jurídica preventiva para negócios',
        'Contratos societários e acordos comerciais',
        'Gestão de passivos e contencioso estratégico',
        'Compliance e mitigação de riscos corporativos',
      ],
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Análise Inicial',
      text: 'Ouvimos seu relato e analisamos toda a documentação com sigilo absoluto.',
    },
    {
      number: '02',
      title: 'Estratégia Personalizada',
      text: 'Traçamos a melhor tese jurídica, preventiva ou contenciosa, para o seu caso.',
    },
    {
      number: '03',
      title: 'Atuação e Acompanhamento',
      text: 'Executamos a defesa com agilidade e mantemos você informado em cada etapa.',
    },
  ];

  return (
    <Layout activePage="servicos">
      <PageBanner
        eyebrow="O Que Fazemos"
        title="Áreas de Atuação"
        subtitle="Soluções jurídicas completas, técnicas e estratégicas para proteger seus direitos e seu patrimônio."
        currentPage="Serviços"
        backgroundImage="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Áreas Detalhadas */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {practiceAreas.map((area, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-gray-100"
            >
              <div className={`lg:col-span-5 h-64 lg:h-auto ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={area.image}
                  alt={area.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-brand-blue/20 rounded-full flex items-center justify-center">
                    <i className={`fa-solid ${area.icon} text-xl text-brand-dark`}></i>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-playfair font-bold text-brand-dark">
                    {area.title}
                  </h2>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6 text-lg">{area.description}</p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {area.topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <i className="fa-solid fa-check text-brand-gold mt-1"></i>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <div>
                  <a
                    href={SITE_CONFIG.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-brand-gold hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded shadow transition-all"
                  >
                    <i className="fa-brands fa-whatsapp text-lg"></i>
                    Consultar Especialista
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-2 text-sm">
              Metodologia
            </h4>
            <h2 className="text-3xl md:text-4xl font-playfair font-bold">
              Como Funciona Nosso Atendimento
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-slate-800 p-8 rounded-lg border border-slate-700"
              >
                <span className="text-4xl font-playfair font-bold text-brand-gold block mb-4">
                  {step.number}
                </span>
                <h3 className="text-xl font-playfair font-bold mb-3">{step.title}</h3>
                <p className="text-gray-300 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
    </Layout>
  );
};

export default ServicesPage;
