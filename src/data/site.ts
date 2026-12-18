// Dados institucionais e de contato.
// Fonte: site atual (institutoaldosaltini.com.br/contato/ e /o-instituto-aldo-saltini/), lido em 04/12/2026.
// O que o cliente ainda não confirmou fica FORA do site (lista no CLAUDE.md, "Pendências do cliente").

export const SITE = {
  nome: 'Instituto Aldo Saltini',
  url: 'https://institutoaldosaltini.com.br',
  cidade: 'Goiânia',
  uf: 'GO',
  responsavel: {
    nome: 'Dr. Aldo Saltini',
    titulo: 'Cirurgião-dentista',
    cro: 'CRO-GO 6.655',
  },
} as const;

const WHATS_NUMERO = '5562982430770';

export const CONTATO = {
  whatsapp: {
    exibicao: '(62) 98243-0770',
    numero: WHATS_NUMERO,
  },
  telefones: [
    { exibicao: '(62) 3097-4440', tel: '+556230974440' },
    { exibicao: '(62) 3097-4441', tel: '+556230974441' },
    { exibicao: '(62) 98334-1221', tel: '+5562983341221' },
  ],
  email: 'contato@institutoaldosaltini.com.br',
  // Unidade Goiânia: ficha do Google (Ed. Santorini), informada pelo Thales em 10/12/2026.
  // Aparecida de Goiânia: horário ainda não confirmado, por isso não aparece.
  horario: { unidade: 'Goiânia', texto: 'Segunda a sexta, das 8h às 18h', fechado: 'Sábado e domingo: fechado' },
  redes: {
    instagram: 'https://www.instagram.com/gruposaltini/',
    facebook: 'https://www.facebook.com/institutoaldosaltini/',
  },
} as const;

export const UNIDADES = [
  {
    nome: 'Goiânia',
    predio: 'Ed. Santorini',
    endereco: 'Av. T-13, nº 711, Setor Bueno',
    cidade: 'Goiânia, GO',
    cep: '74230-050',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Av.+T-13+711+Setor+Bueno+Goi%C3%A2nia+GO+74230-050',
  },
  {
    nome: 'Aparecida de Goiânia',
    predio: 'Ed. Manhattan',
    endereco: 'Av. Rio Verde, s/n, Qd. 3B, S. 36, Cidade Empresarial',
    cidade: 'Aparecida de Goiânia, GO',
    cep: '74934-620',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Ed.+Manhattan+Av.+Rio+Verde+Cidade+Empresarial+Aparecida+de+Goi%C3%A2nia',
  },
] as const;

/** Link de WhatsApp com mensagem pronta. Toda mensagem começa com "Olá! Vi o site e" para identificar a origem do lead. */
export const whats = (msg = 'Olá! Vi o site e gostaria de agendar uma avaliação.') =>
  `https://wa.me/${WHATS_NUMERO}?text=${encodeURIComponent(msg)}`;

export const NAV = [
  { rotulo: 'O Instituto', href: '/o-instituto-aldo-saltini/' },
  { rotulo: 'Tratamentos', href: '/tratamentos/' },
  { rotulo: 'Co-working', href: '/coworking/' },
  { rotulo: 'Blog', href: '/blog/' },
  { rotulo: 'Contato', href: '/contato/' },
] as const;
