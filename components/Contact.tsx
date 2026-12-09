import React, { useState } from 'react';
import { SITE_CONFIG } from '../constants/siteConfig';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contato" className="py-20 bg-brand-blue/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Formulário */}
          <div className="bg-white p-8 md:p-10 rounded-lg shadow-xl">
            <h3 className="text-2xl font-playfair font-bold text-brand-dark mb-6">Envie sua Mensagem</h3>
            {submitted && (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded text-sm">
                Mensagem enviada com sucesso! Entraremos em contato em breve.
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-slate-50"
                    placeholder="Seu nome"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-slate-50"
                      placeholder="seu@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-slate-50"
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-slate-50 resize-none"
                    placeholder="Descreva brevemente o seu caso..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-dark hover:bg-gray-800 text-white font-bold py-4 rounded shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
                >
                  Enviar Solicitação
                </button>
              </div>
            </form>
          </div>

          {/* Informações de Contato */}
          <div className="flex flex-col justify-center">
            <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-2 text-sm">Fale Conosco</h4>
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-brand-dark mb-8">
              Estamos prontos para defender você.
            </h2>
            <p className="text-gray-600 mb-10 text-lg">
              Entre em contato agora mesmo para agendar uma consulta inicial. Garantimos sigilo absoluto e atendimento prioritário.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-gold rounded-lg flex items-center justify-center text-white text-xl shadow-lg">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div className="ml-6">
                  <h5 className="text-lg font-bold text-brand-dark">Endereço</h5>
                  <p className="text-gray-600">
                    {SITE_CONFIG.contact.addressLine1}
                    <br />
                    {SITE_CONFIG.contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-gold rounded-lg flex items-center justify-center text-white text-xl shadow-lg">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="ml-6">
                  <h5 className="text-lg font-bold text-brand-dark">Telefone</h5>
                  <p className="text-gray-600">
                    {SITE_CONFIG.contact.phones[0]}
                    <br />
                    {SITE_CONFIG.contact.phones[1]}
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-gold rounded-lg flex items-center justify-center text-white text-xl shadow-lg">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="ml-6">
                  <h5 className="text-lg font-bold text-brand-dark">Email</h5>
                  <p className="text-gray-600">
                    {SITE_CONFIG.contact.emails[0]}
                    <br />
                    {SITE_CONFIG.contact.emails[1]}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <a
                href={SITE_CONFIG.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-brand-gold hover:bg-yellow-600 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all transform hover:-translate-y-1"
              >
                <i className="fa-brands fa-whatsapp text-2xl"></i>
                Atendimento via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
