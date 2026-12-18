// Equipe exibida no site. Nomes, funções e registros: site atual (/o-instituto-aldo-saltini/), lido em 04/12/2026.
// Só entra quem tem função e registro confirmados. Ficam de fora até o cliente enviar os dados:
// Raquel Fróes (função e registro), Vitória Caroline Verás Gabriel (CRN) e Adriana Saltini.

export type Membro = { nome: string; funcao: string; registro: string; foto: string };

export const EQUIPE: Membro[] = [
  { nome: 'Dr. Aldo Saltini', funcao: 'Cirurgião-dentista', registro: 'CRO-GO 6.655', foto: 'aldo-saltini.jpg' },
  { nome: 'Dra. Camilla Pina Rocha', funcao: 'Cirurgiã-dentista', registro: 'CRO-GO 17.895', foto: 'camilla-pina.jpg' },
  { nome: 'Dra. Kallita Ferreira', funcao: 'Endodontista', registro: 'CRO-GO 14.873', foto: 'kallita-ferreira.jpg' },
];
