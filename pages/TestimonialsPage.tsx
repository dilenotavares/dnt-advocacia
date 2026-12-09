import React from 'react';
import Layout from '../components/Layout';
import PageBanner from '../components/PageBanner';
import { SITE_CONFIG } from '../constants/siteConfig';

const TestimonialsPage: React.FC = () => {
  const testimonials = [
    {
      text: 'Profissionalismo impecável. O Dr. e sua equipe me deram todo o suporte necessário em um momento muito delicado. O resultado superou minhas expectativas.',
      author: 'Carlos Mendes',
      role: 'Empresário',
    },
    {
      text: 'A atenção aos detalhes e a clareza nas explicações fizeram toda a diferença. Senti segurança do início ao fim do processo. Recomendo de olhos fechados.',
      author: 'Fernanda Souza',
      role: 'Médica',
    },
    {
      text: 'Dedicação total ao caso. Fui tratado com dignidade e respeito. A estratégia jurídica adotada foi brilhante e fundamental para a minha absolvição.',
      author: 'Roberto Silva',
      role: 'Engenheiro',
    },
    {
      text: 'Atendimento ágil e extremamente transparente. Sempre soubemos exatamente o andamento de cada petição e audiência, o que nos trouxe muita tranquilidade.',
      author: 'Mariana Costa',
      role: 'Diretora Comercial',
    },
    {
      text: 'Nossa empresa passou a contar com uma assessoria preventiva sólida e segura. Evitamos diversos riscos contratuais graças à orientação precisa da equipe.',
      author: 'Eduardo Almeida',
      role: 'Administrador',
    },
    {
      text: 'Competência técnica aliada a um trato humano raro. Em situações urgentes, estiveram disponíveis prontamente para defender nossos direitos.',
      author: 'Patrícia Lima',
      role: 'Arquiteta',
    },
  ];

  return (
    <Layout activePage="depoimentos">
      <PageBanner
        eyebrow="Depoimentos"
        title="O Que Dizem Nossos Clientes"
        subtitle="A confiança de quem já contou com nossa defesa e assessoria jurídica estratégica."
        currentPage="Depoimentos"
        backgroundImage="https://images.unsplash.com/photo-1676181739859-08330dea8999?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Grid de Depoimentos */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="bg-slate-800 p-8 rounded-lg relative border border-slate-700 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-5xl text-brand-gold opacity-50 font-playfair leading-none">
                      &ldquo;
                    </span>
                    <div className="flex gap-1 text-brand-gold text-xs">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </div>
                  </div>

                  <p className="text-gray-300 italic mb-6 leading-relaxed">"{item.text}"</p>
                </div>

                <div className="flex items-center gap-4 border-t border-slate-700 pt-4">
                  <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center text-brand-dark font-bold text-lg">
                    {item.author.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-gold">{item.author}</h5>
                    <span className="text-xs text-gray-400 uppercase tracking-wide">
                      {item.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-2 text-sm">
            Sua Segurança Jurídica
          </h4>
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-brand-dark mb-6">
            Conte com uma Defesa Dedicada ao Seu Caso
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Entre em contato hoje mesmo e agende uma conversa sigilosa com nossa equipe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={SITE_CONFIG.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gold hover:bg-yellow-600 text-white font-bold py-4 px-8 rounded shadow-lg transition-all inline-flex items-center justify-center gap-2"
            >
              <i className="fa-brands fa-whatsapp text-xl"></i>
              Falar pelo WhatsApp
            </a>
            <a
              href="contato.html"
              className="bg-brand-dark hover:bg-gray-800 text-white font-bold py-4 px-8 rounded shadow-lg transition-all text-center"
            >
              Ir para Contato
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TestimonialsPage;
