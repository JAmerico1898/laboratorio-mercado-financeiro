export interface AnimationInfo {
  file: string;
  title: string;
  description: string;
  icon: string;
}

export const animations: AnimationInfo[] = [
  {
    file: "FIDC.html",
    title: "Como funciona um FIDC",
    description:
      "Securitização passo a passo: estrutura do fundo, subordinação absorvendo a inadimplência e a comparação FIDC × empréstimo.",
    icon: "account_tree",
  },
  {
    file: "BaaS.html",
    title: "Como funciona o BaaS",
    description:
      "Uma empresa não financeira oferece conta, cartão e crédito com a própria marca usando a licença de uma instituição autorizada pelo Banco Central.",
    icon: "hub",
  },
  {
    file: "basileia_indice.html",
    title: "O Índice de Basileia",
    description:
      "Como juros do crédito, perdas e uma crise de liquidez movem o capital do banco em relação à meta regulatória.",
    icon: "account_balance",
  },
];
