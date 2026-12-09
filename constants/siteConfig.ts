export const SITE_CONFIG = {
  brandFirst: 'SEU',
  brandSecond: 'Logotipo',
  brandFull: 'SEU Logotipo',
  copyright: '© 2025 Dileno Nunes Tavares. Todos os direitos reservados.',
  whatsapp: {
    phone: '5591985605052',
    displayPhone: '(91) 98560-5052',
    message: 'Olá, quero saber mais sobre a venda do site',
    url: 'https://wa.me/5591985605052?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20a%20venda%20do%20site',
  },
  contact: {
    emails: ['contato@seuemail.com.br', 'juridico@seuemail.com.br'],
    phones: ['(91) 99999-9999', '(91) 3333-3333'],
    addressLine1: 'PSG. Rosa Vermelha, 2027 - Guanabara',
    addressLine2: 'Ananindeua - PA, 67010-320',
    addressFull: 'PSG. Rosa Vermelha, 2027 - Guanabara - Ananindeua - PA, 67010-320',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/dileno-n-tavares-32336ba7/?skipRedirect=true',
    instagram: 'https://www.instagram.com/dilenotavares/',
    facebook: 'https://www.facebook.com/profile.php?id=100092165346174',
  },
  navLinks: [
    { name: 'Home', href: 'index.html', key: 'home' },
    { name: 'Sobre', href: 'sobre.html', key: 'sobre' },
    { name: 'Serviços', href: 'servicos.html', key: 'servicos' },
    { name: 'Depoimentos', href: 'depoimentos.html', key: 'depoimentos' },
    { name: 'Contato', href: 'contato.html', key: 'contato' },
  ] as const,
};

export type PageKey = (typeof SITE_CONFIG.navLinks)[number]['key'];
