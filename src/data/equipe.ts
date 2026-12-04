// Equipe. Nomes, funções e registros: site atual (/o-instituto-aldo-saltini/), lido em 04/12/2026.
// A copy nova diz "[aguardando as informações do resto da equipe]": confirmar com o cliente.

export type Membro = { nome: string; funcao: string; registro?: string; foto: string };

export const EQUIPE: Membro[] = [
  { nome: 'Dr. Aldo Saltini', funcao: 'Cirurgião-dentista', registro: 'CRO-GO 6655', foto: 'aldo-saltini.jpg' },
  { nome: 'Dra. Camilla Pina Rocha', funcao: 'Cirurgiã-dentista', registro: 'CRO-GO 17.895', foto: 'camilla-pina.jpg' },
  { nome: 'Dra. Kallita Ferreira', funcao: 'Endodontista', registro: 'CRO-GO 14.873', foto: 'kallita-ferreira.jpg' },
  { nome: 'Raquel Fróes', funcao: '[PENDENTE: função e registro]', foto: 'raquel-froes.jpg' },
  { nome: 'Vitória Caroline Verás Gabriel', funcao: 'Nutricionista', registro: '[PENDENTE: CRN]', foto: 'vitoria.jpg' },
  { nome: 'Adriana Saltini', funcao: 'Esteticista e massoterapeuta', foto: 'adriana-saltini.jpg' },
];
