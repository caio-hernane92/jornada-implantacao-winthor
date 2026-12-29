(function(){
  'use strict';

  const root = document.getElementById('winthor-app');
  if (!root) return;

  const $id = (id) => root.querySelector('#' + id);
  let previousBodyOverflow = null;

  function scrollAppTop(){
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

// ══════════════════════════════════════════════════
// ÍCONES SVG (estilo Feather/Lucide, stroke currentColor)
// ══════════════════════════════════════════════════
const ICONS = {
  search:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  close:       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  filePlus:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>',
  dollar:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  fileText:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  trendDown:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>',
  trendUp:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
  clipboard:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="15" y2="16"/></svg>',
  xCircle:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  undo:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
  gift:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C9 2 12 7 12 7z"/></svg>',
  bookmark:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  gear:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  clock:       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  arrowIn:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>',
  arrowOut:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
  bulb:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 2z"/></svg>',
  play:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  book:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  info:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  link:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  shuffle:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
  creditCard:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
  layers:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  phone:       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  grid:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  shield:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  database:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  users:       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  mapPin:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  truck:       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  briefcase:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  package:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  target:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  landmark:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7 12 2"/></svg>',
  percent:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
  checkSquare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  lock:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  edit:        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  scissors:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
  check:       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  chevronRight:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'
};
function ic(name){ return ICONS[name] || ''; }

// ══════════════════════════════════════════════════
// CERTIFICAÇÕES / NÍVEIS
// ══════════════════════════════════════════════════
const NIVEIS = {
  ASSOCIATE:    { label: "Certificação HCT ASSOCIATE - TOTVS Winthor",    chip: "ASSOCIATE" },
  PROFESSIONAL: { label: "Certificação HCT PROFESSIONAL - TOTVS Winthor", chip: "PROFESSIONAL" }
};

const CATEGORIAS = {
  verbas: { label: "Verbas e Bonificações", col: "#B45309", lt: "#FEF3C7", icon: "gift" },
  cadastros_sistema: { label: "Cadastros de Sistema e Segurança", col: "#0F766E", lt: "#CCFBF1", icon: "shield" },
  cadastros_comercial: { label: "Cadastros Comerciais e Logísticos", col: "#1D4ED8", lt: "#DBEAFE", icon: "truck" },
  cadastros_clientes: { label: "Cadastros de Clientes e Fornecedores", col: "#BE185D", lt: "#FCE7F3", icon: "users" },
  cadastros_produto: { label: "Cadastros de Produto", col: "#4D7C0F", lt: "#ECFCCB", icon: "package" },
  cadastros_financeiro: { label: "Cadastros Financeiros", col: "#0369A1", lt: "#E0F2FE", icon: "landmark" },
  cadastros_fiscal: { label: "Cadastros Fiscais e Tributários", col: "#B91C1C", lt: "#FEE2E2", icon: "percent" },
  compras: { label: "Compras", col: "#166534", lt: "#DCFCE7", icon: "filePlus" },
  precificacao: { label: "Precificação", col: "#7E22CE", lt: "#F3E8FF", icon: "dollar" },
  vendas: { label: "Vendas", col: "#1E40AF", lt: "#DBEAFE", icon: "filePlus" },
  expedicao: { label: "Expedição", col: "#C2410C", lt: "#FFEDD5", icon: "truck" },
  faturamento: { label: "Faturamento", col: "#0E7490", lt: "#CFFAFE", icon: "fileText" },
  devolucoes: { label: "Devoluções de Cliente", col: "#9A3412", lt: "#FFEDD5", icon: "undo" },
  acerto: { label: "Acerto de Carga", col: "#334155", lt: "#E2E8F0", icon: "creditCard" },
  contas_receber: { label: "Contas a Receber", col: "#15803D", lt: "#DCFCE7", icon: "dollar" },
  comissoes: { label: "Comissões", col: "#A16207", lt: "#FEF9C3", icon: "dollar" },
  contas_pagar: { label: "Contas a Pagar", col: "#7C2D12", lt: "#FFEDD5", icon: "creditCard" },
  financeiro_numerario: { label: "Financeiro / Numerário", col: "#065F46", lt: "#D1FAE5", icon: "landmark" },
  estoque_inventario: { label: "Estoque e Inventário", col: "#4338CA", lt: "#E0E7FF", icon: "package" },
  atualizacoes_sistema: { label: "Atualizações do Sistema", col: "#57534E", lt: "#F5F5F4", icon: "database" },
  metas_desempenho: { label: "Metas, Giro e Desempenho Comercial", col: "#BE123C", lt: "#FFE4E6", icon: "target" },
  condicoes_comerciais: { label: "Condições Comerciais Avançadas", col: "#6D28D9", lt: "#EDE9FE", icon: "percent" },
  credito_cobranca: { label: "Crédito, Cobrança e Comissões Avançadas", col: "#B45309", lt: "#FEF3C7", icon: "phone" },
  adiantamento_emprestimo: { label: "Adiantamento e Empréstimos", col: "#164E63", lt: "#CFFAFE", icon: "landmark" },
  estoque_avancado: { label: "Movimentações de Estoque Avançadas", col: "#3F6212", lt: "#ECFCCB", icon: "package" },
  relatorios_gerenciais: { label: "Relatórios Gerenciais e Indicadores", col: "#0F172A", lt: "#E2E8F0", icon: "trendUp" },
  modulo_contabil: { label: "Módulo Contábil", col: "#1E3A8A", lt: "#DBEAFE", icon: "book" },
  modulo_importacao: { label: "Módulo de Importação", col: "#155E75", lt: "#CFFAFE", icon: "truck" },
  central_beneficiamento: { label: "Central de Beneficiamento", col: "#92400E", lt: "#FEF3C7", icon: "gear" },
  ativo_imobilizado: { label: "Ativo Imobilizado", col: "#3730A3", lt: "#E0E7FF", icon: "briefcase" },
  comodato: { label: "Comodato", col: "#0E7490", lt: "#CFFAFE", icon: "shuffle" }
};

// ══════════════════════════════════════════════════
// DADOS — conteúdo real extraído das transcrições
// ══════════════════════════════════════════════════
const ROTINAS = [
  {
    numero: "1801", nome: "Incluir Verba", nivel: "PROFESSIONAL", categoria: "verbas", icon: "filePlus",
    summ: "Cria manualmente uma verba de fornecedor — o primeiro passo do ciclo de verbas (inclusão → baixa → aplicação).",
    oque: "Rotina usada para criar manualmente <strong>verbas de fornecedores</strong>. <strong>Verba</strong> é todo valor em dinheiro ou mercadoria concedido pelo fornecedor para ações comerciais ou de marketing (descontos, campanhas de RCA, margem adicional, etc). O ciclo de uma verba tem três etapas: <strong>inclusão</strong> (débito a receber do fornecedor), <strong>baixa</strong> (recebimento efetivo) e <strong>aplicação</strong> (destino do valor — rebaixa de custo, rebaixa de CMV ou receita). Essas etapas podem ocorrer em ordens diferentes conforme o cenário do cliente.",
    passos: [
      "Acesse a rotina <strong>1801</strong> e clique no botão <q>Incluir</q>.",
      "Selecione o <strong>Tipo de Verba</strong> (Rebaixa de Custo, Rebaixa de CMV Valor Definido, Rebaixa de CMV Valor a Apurar, Outras ou Avaria) e informe <strong>Fornecedor</strong> e <strong>Filial</strong>.",
      "Preencha a <strong>Data de Vencimento</strong> e o <strong>Valor da Verba</strong>.",
      "Selecione a <strong>Forma de Pagamento</strong> (Dinheiro ou Mercadoria) e preencha o <strong>Histórico</strong> (previamente cadastrado na rotina 536).",
      "Clique em <q>Confirmar</q>. O sistema exibe <em>“Verba Incluída com Sucesso”</em> e pergunta se deseja emitir o contrato de fornecimento (rotina 1802)."
    ],
    quando: "Use a rotina 1801 sempre que o fornecedor conceder um valor de verba — por exemplo, ao negociar uma campanha, um desconto retroativo, uma bonificação por meta atingida ou o ressarcimento de uma avaria. É o <strong>ponto de partida obrigatório</strong> do ciclo de verbas: sem a inclusão (manual aqui, ou automática via pedido de compra/devolução), não existe saldo para baixar ou aplicar depois.\n\n<em>Exceção:</em> se a verba já nasce vinculada a um pedido de compra (rotina 220) ou a uma devolução a fornecedor (rotina 1302), ela é criada <strong>automaticamente</strong> por essas rotinas, e não precisa ser incluída manualmente na 1801.",
    inputs: ["Fornecedor", "Filial", "Tipo de verba", "Valor da verba", "Forma de pagamento", "Data de vencimento", "Histórico"],
    outputs: ["Verba criada com saldo a receber e a aplicar", "Contrato de fornecimento de verba (opcional, via rotina 1802)"],
    dicas: ["Registrar a aplicação da verba no sistema — e não só usar o valor fora dele — é <strong>essencial</strong> para o controle gerencial. Muitos clientes pulam essa etapa e perdem rastreabilidade."],
    fonte: "https://www.youtube.com/watch?v=ci_UZk0t2EQ",
    tdn: "https://centraldeatendimento.totvs.com/hc/pt-br/articles/360026235171-WINT-Como-funciona-a-rotina-1801"
  },
  {
    numero: "1803", nome: "Baixa Verba Fornecedor em Dinheiro", nivel: "PROFESSIONAL", categoria: "verbas", icon: "dollar",
    summ: "Registra o recebimento (baixa) de uma verba paga pelo fornecedor em dinheiro ou depósito bancário.",
    oque: "Registra a <strong>baixa</strong> (recebimento) de verbas pagas pelo fornecedor em dinheiro ou depósito.",
    passos: [
      "Acesse a rotina <strong>1803</strong> e preencha os filtros desejados (filial, fornecedor, comprador, intervalo de valor, número da verba, data de vencimento ou período de emissão).",
      "Clique em <q>Pesquisar</q> — a rotina lista todas as verbas com saldo a receber conforme os filtros.",
      "Selecione a verba desejada e clique em <q>Baixar</q>.",
      "Informe o valor da baixa: <strong>total</strong> (botão <q>Aplicar Valor Crédito</q> preenche automaticamente o saldo disponível) ou <strong>parcial</strong>.",
      "Informe o <strong>banco/caixa</strong> de destino, o tipo de recebimento (Dinheiro, Cheque, etc.), a moeda e o <strong>histórico</strong> da baixa (obrigatório).",
      "Clique em <q>Confirmar</q> e confirme a pergunta <em>“Confirma Baixa da(s) Verba(s)?”</em>. A verba é baixada e o comprovante pode ser impresso."
    ],
    quando: "Use quando o fornecedor <strong>efetivamente pagar</strong> a verba em dinheiro — por depósito, transferência ou outro meio equivalente. É a forma mais direta de zerar o saldo a receber de uma verba.\n\nSe o fornecedor preferir compensar o valor em uma fatura já em aberto, em vez de depositar dinheiro, use a rotina <strong>1804</strong> (desconto financeiro) no lugar desta.",
    inputs: ["Número da verba", "Valor a baixar", "Banco/caixa de destino", "Tipo de recebimento", "Histórico"],
    outputs: ["Verba baixada (saldo a receber reduzido)", "Lançamento automático no caixa/banco (rotina 604)", "Movimentação no boletim financeiro (rotina 117)", "Comprovante de baixa"],
    dicas: ["A baixa aparece automaticamente na <strong>conciliação bancária</strong> (rotina 604) — use isso para bater com o extrato do banco."],
    fonte: "https://www.youtube.com/watch?v=EzKekDhAZww",
    tdn: "https://centraldeatendimento.totvs.com/hc/pt-br/articles/360025789152-WINT-Como-utilizar-a-rotina-1803-Baixar-Verba-Fornecedor-em-Dinheiro"
  },
  {
    numero: "1804", nome: "Baixar Verbas em Desconto Financeiro", nivel: "PROFESSIONAL", categoria: "verbas", icon: "fileText",
    summ: "Recebe a verba como desconto financeiro aplicado diretamente em um título a pagar do fornecedor.",
    oque: "Alternativa à baixa em dinheiro: a verba é recebida na forma de <strong>desconto financeiro</strong>, abatido de um título a pagar já em aberto do fornecedor.",
    passos: [
      "Acesse a rotina <strong>1804</strong> e informe <strong>Filial</strong> e <strong>Fornecedor</strong> (ou marque a pesquisa pelo fornecedor principal).",
      "Clique em <q>Pesquisar</q> para listar as verbas com saldo disponível.",
      "Selecione a verba e clique em <q>Baixar</q>.",
      "Informe o valor a utilizar da verba (total ou parcial).",
      "Clique em <q>Pesquisar Título</q> e selecione, na caixa <strong>Contas a Pagar</strong>, o título em aberto do fornecedor que receberá o desconto.",
      "Confirme — o sistema lança o desconto financeiro no título, reduzindo o valor líquido a pagar (visível na rotina 750)."
    ],
    quando: "Use quando o fornecedor <strong>não vai depositar dinheiro</strong>, mas sim conceder a verba como abatimento em uma fatura ou título que a empresa já tem a pagar para ele. É comum em rebaixa de CMV com valor definido, quando o fornecedor prefere compensar diretamente na próxima fatura em vez de fazer um pagamento à parte.",
    inputs: ["Número da verba", "Título a pagar do fornecedor", "Valor do desconto"],
    outputs: ["Verba baixada", "Título a pagar com desconto financeiro lançado (valor líquido reduzido)"],
    dicas: ["Confira o título <strong>antes e depois</strong> na rotina 750 para confirmar que o desconto foi aplicado corretamente."],
    fonte: "https://www.youtube.com/watch?v=T5FmIFqjbgs",
    tdn: "https://centraldeatendimento.totvs.com/hc/pt-br/articles/360026656553-WINT-Quais-as-formas-de-zerar-o-saldo-a-receber-de-uma-verba-listada-na-rotina-1809"
  },
  {
    numero: "1806", nome: "Aplicar Verba para Rebaixa de Custo", nivel: "PROFESSIONAL", categoria: "verbas", icon: "trendDown",
    summ: "Aplica uma verba do tipo “rebaixa de custo” para reduzir o custo de aquisição de produtos.",
    oque: "Aplica uma verba classificada como <strong>rebaixa de custo</strong>, reduzindo o custo de produtos. Exige que a verba já tenha sido criada na rotina 1801 com essa finalidade — a conta gerencial é preenchida <strong>automaticamente</strong> conforme o parâmetro 1435 (conta de rebaixa de custo) da rotina 132, Parâmetros da Presidência.",
    passos: [
      "Garanta que a verba já foi criada na rotina 1801 com o tipo <q>Rebaixa de Custo</q>.",
      "Acesse a rotina <strong>1806</strong>, informe o número da verba no campo <q>Nº Verba</q> e clique em <q>Avançar</q>.",
      "Preencha o campo <q>Valor Aplicação</q> com o valor a usar na rebaixa (total ou parcial).",
      "Na aba <q>F6 – Produtos Disponíveis</q>, clique em <q>Pesquisar</q> e dê duplo clique no produto desejado.",
      "Na tela <q>Item para Aplicar Verba</q>, informe o valor de aplicação para aquele item (parcial ou total do disponível) e confirme.",
      "Na tela <q>Dados para Aplicação para Rebaixa</q>, clique em <q>Confirmar</q> e confirme a mensagem <em>“Confirma a Rebaixa do Custo?”</em>."
    ],
    quando: "Use quando a empresa quer reduzir diretamente o <strong>custo de aquisição</strong> de produtos específicos, usando o valor de uma verba do tipo rebaixa de custo.\n\n<strong>Atenção:</strong> rebaixas feitas por esta rotina <strong>não podem ser estornadas</strong> — para reverter, é preciso alterar manualmente o custo do produto na rotina 1103. Confira bem os produtos e valores antes de confirmar. O fluxo recomendado é receber a verba antes de aplicá-la, mas o sistema permite inverter essa ordem conforme parametrização na rotina 530.",
    inputs: ["Verba criada como rebaixa de custo (rotina 1801)", "Valor a aplicar", "Produto(s) a receber a rebaixa"],
    outputs: ["Rebaixa de custo aplicada aos produtos selecionados", "Saldo da verba reduzido"],
    dicas: ["Rebaixas aplicadas por esta rotina <strong>não têm estorno automático</strong> — use a rotina 1826 (Extrato de Verbas) para consultar valores anteriores antes de qualquer correção manual."],
    fonte: "https://www.youtube.com/watch?v=srI9pMOfPEk",
    tdn: "https://centraldeatendimento.totvs.com/hc/pt-br/articles/360027054111-WINT-Como-realizar-aplica%C3%A7%C3%A3o-de-verba-pela-rotina-1806"
  },
  {
    numero: "1807", nome: "Aplicar Verba Lançando como Receita", nivel: "PROFESSIONAL", categoria: "verbas", icon: "trendUp",
    summ: "Aplica a verba como receita — campanhas de venda, merchandising, marketing e outras finalidades além de rebaixa de custo/CMV.",
    oque: "Aplica a verba lançando-a como <strong>receita</strong>: cobre aplicações para campanhas de venda, merchandising, marketing e qualquer finalidade que <strong>não</strong> seja rebaixa de custo ou rebaixa de CMV.",
    passos: [
      "Garanta que a verba já foi incluída na rotina 1801 (ou gerada via pedido de compra, rotina 220) com o tipo <q>Outras</q>.",
      "Acesse a rotina <strong>1807</strong> e informe o número da verba, ou pesquise por fornecedor/período.",
      "Selecione a verba e clique fora do campo para carregar seus dados (saldo disponível, conta de origem).",
      "Informe a <strong>conta de aplicação</strong> (ex.: campanhas, promoção e incentivos, merchandising, marketing).",
      "Informe o valor a aplicar (total ou parcial) e uma observação.",
      "Clique em <q>Processar</q>. O sistema confirma a aplicação e permite imprimir o relatório/autorização."
    ],
    quando: "Use para qualquer aplicação de verba que <strong>não</strong> seja rebaixa de custo ou rebaixa de CMV — como campanhas de venda, merchandising ou marketing.\n\nSe a permissão <q>2 - Aplicar verba somente com valor recebido</q> estiver marcada na rotina 530 para a 1807, só será possível aplicar depois que o fornecedor já tiver pago a verba. Para desfazer uma aplicação feita por engano, use a rotina <strong>1830</strong> (Estornar Aplicação Gerada como Receita) antes de aplicar novamente.",
    inputs: ["Número da verba", "Conta de aplicação", "Valor", "Observação"],
    outputs: ["Aplicação registrada", "Lançamentos contábil-gerenciais espelhados na rotina 124 (Balancete)", "Relatório de aplicação/autorização para impressão"],
    dicas: ["A movimentação contábil da verba é <strong>gerencial</strong> — a despesa só se torna real quando o financeiro lança o contas a pagar correspondente.", "O acompanhamento do recebimento/aplicação pode ser cruzado nas rotinas 1809 (Relação de Verbas) e 117 (Boletim Financeiro)."],
    fonte: "https://www.youtube.com/watch?v=EzKekDhAZww",
    tdn: "https://centraldeatendimento.totvs.com/hc/pt-br/articles/360026272191-WINT-Como-realizar-a-aplica%C3%A7%C3%A3o-da-verba-efetuando-seu-lan%C3%A7amento-como-receita-na-rotina-1807"
  },
  {
    numero: "1809", nome: "Relação de Verbas por Fornecedor", nivel: "PROFESSIONAL", categoria: "verbas", icon: "clipboard",
    summ: "Relatório de saldos e movimentações de verbas por fornecedor — principal ferramenta de consulta e auditoria do módulo.",
    oque: "Gera relatórios de saldo e movimentação de verbas por fornecedor. É a <strong>principal ferramenta de consulta e auditoria</strong> de todo o módulo de verbas.",
    passos: [
      "Acesse a rotina <strong>1809</strong> e informe a <strong>Filial</strong> (campo obrigatório).",
      "Preencha os filtros desejados: fornecedor (ou fornecedor principal), número/período de verba, tipo de verba, status (com saldo a receber, a aplicar, canceladas, todas) e forma de pagamento.",
      "Na aba <q>Opções</q>, marque <q>Exibir informações crédito/débito verbas</q> se quiser o detalhamento completo dos lançamentos.",
      "Na aba <q>Ordenação</q>, defina como o relatório deve ser organizado (por fornecedor, número, data de vencimento ou valor).",
      "Clique em <q>Imprimir</q> e escolha o relatório padrão."
    ],
    quando: "Use sempre que precisar saber a <strong>posição de verbas</strong> de um fornecedor: quanto ainda falta receber, quanto já foi aplicado, quanto ainda pode ser aplicado. É a rotina de consulta e auditoria mais usada do módulo, e também serve de referência antes de outras operações — por exemplo, conferir o saldo disponível antes de tentar aplicar (1806/1807) ou cancelar (1812) uma verba.",
    inputs: ["Filial", "Fornecedor / fornecedor principal (opcional)", "Período (opcional)", "Tipo e status da verba (opcional)"],
    outputs: ["Relatório de verbas com saldos a receber e a aplicar, por fornecedor"],
    dicas: ["Mostra rapidamente quais verbas ainda têm saldo pendente — <strong>consulte antes</strong> de tentar cancelar ou aplicar uma verba específica."],
    fonte: "https://www.youtube.com/watch?v=C8goWAwAZk8",
    tdn: "https://centraldeatendimento.totvs.com/hc/pt-br/articles/360025788132-WINT-Como-funciona-a-rotina-1809-Rela%C3%A7%C3%A3o-de-verbas-por-fornecedor"
  },
  {
    numero: "1812", nome: "Cancelar Verbas", nivel: "PROFESSIONAL", categoria: "verbas", icon: "xCircle",
    summ: "Cancela uma verba ou a lança como perda, com regras rígidas de validação de saldo e origem.",
    oque: "Cancela uma verba ou permite lançá-la como <strong>perda</strong>. Regras: não é possível cancelar verbas sem saldo disponível para receber/aplicar, nem verbas geradas por devolução a fornecedor (rotina 1302) ou por pedido de compra (rotina 220) — essas só se cancelam nas rotinas de origem (<strong>1327</strong> e <strong>275</strong>, respectivamente).",
    passos: [
      "Acesse a rotina <strong>1812</strong> e escolha a aba correspondente: <q>Cancelamento</q> ou <q>Perda</q>.",
      "No cancelamento, informe o número da verba e um histórico explicando o motivo.",
      "Clique em <q>Confirmar</q> — o sistema valida automaticamente as regras de negócio.",
      "Se a verba já tiver sido totalmente aplicada, totalmente recebida sem saldo, ou tiver origem em devolução (1302) ou pedido de compra (220), o cancelamento é <strong>recusado</strong> com mensagem explicativa.",
      "Para lançar como perda em vez de cancelar, use a aba <q>Perda</q> — exige que a verba ainda tenha saldo a receber."
    ],
    quando: "Use quando uma verba foi criada por engano ou não vai mais ser utilizada, sempre respeitando as regras de saldo e origem.\n\nSe a verba já tiver sido aplicada, primeiro estorne a aplicação (rotina 1830, para aplicações como receita) antes de tentar cancelar — verbas <strong>totalmente aplicadas não podem ser canceladas</strong> diretamente. Verbas geradas por devolução a fornecedor ou por pedido de compra têm cancelamento próprio nas rotinas 1327 e 275, e <strong>não podem</strong> ser canceladas pela 1812.",
    inputs: ["Número da verba", "Histórico do cancelamento/perda"],
    outputs: ["Verba cancelada ou lançada como perda", "Ou rejeição com mensagem explicando o motivo, quando a regra de negócio não permite"],
    dicas: ["Consulte antes o saldo a receber/aplicar da verba na rotina 1809 — evita tentar um cancelamento que o sistema vai <strong>recusar</strong>."],
    fonte: "https://www.youtube.com/watch?v=Fi3L-aliOO4",
    tdn: "https://centraldeatendimento.totvs.com/hc/pt-br/articles/360026531791-WINT-O-que-fazer-para-cancelar-uma-verba-com-aplica%C3%A7%C3%A3o"
  },
  {
    numero: "1822", nome: "Estornar Baixa de Verbas", nivel: "PROFESSIONAL", categoria: "verbas", icon: "undo",
    summ: "Desfaz (estorna) uma baixa de verba lançada pela rotina 1803, sempre de forma total.",
    oque: "Estorna uma baixa de verba feita pela rotina 1803, ou um lançamento avulso relacionado. O estorno é <strong>sempre total</strong> — não é possível estornar apenas parte do valor.",
    passos: [
      "Acesse a rotina <strong>1822</strong> e filtre por filial, fornecedor, comprador, número de verba ou período de lançamento/vencimento.",
      "Clique em <q>Pesquisar</q> para listar as movimentações de baixa já realizadas.",
      "Selecione a movimentação a ser desfeita e clique em <q>Estornar</q>.",
      "Confira os dados na subtela (número, fornecedor, valor do estorno — <strong>sempre</strong> o valor total da baixa).",
      "Ajuste o banco de destino se necessário (a menos que a rotina 530 restrinja essa alteração) e informe o histórico do estorno.",
      "Clique em <q>Confirmar</q>. O estorno reflete automaticamente na conciliação bancária (rotina 604) e no boletim financeiro (rotina 117)."
    ],
    quando: "Use quando uma baixa de verba foi lançada com erro — banco errado, valor errado ou verba errada.\n\nComo o estorno desfaz <strong>sempre o valor total</strong> da baixa, se só uma parte estiver errada: estorne tudo e lance a baixa novamente com os valores corretos. Também serve para estornar créditos avulsos lançados pela rotina 1803 (deixando o campo <q>Verba</q> em branco na pesquisa).",
    inputs: ["Número da verba/movimentação", "Histórico do estorno"],
    outputs: ["Baixa estornada", "Saldo a receber da verba restaurado", "Reflexo automático na conciliação (604) e no boletim financeiro (117)"],
    dicas: ["A rotina 530 pode restringir a alteração do banco no estorno — se o campo estiver bloqueado, é <strong>parametrização proposital</strong>, não erro do sistema."],
    fonte: "https://www.youtube.com/watch?v=BFeqOTC1wEY",
    tdn: "https://centraldeatendimento.totvs.com/hc/pt-br/articles/360028128471-WINT-Como-estornar-cr%C3%A9dito-avulso-lan%C3%A7ado-pela-rotina-1803"
  },
  {
    numero: "1805", nome: "Conciliar Baixa de Verbas", nivel: "PROFESSIONAL", categoria: "verbas", icon: "link",
    summ: "Concilia lançamentos de débito (criação) e crédito (recebimento) de verbas, batendo o que foi criado com o que foi efetivamente recebido.",
    oque: "Realiza a <strong>conciliação</strong> das movimentações de verba — o pareamento entre lançamentos de débito (criação da verba) e de crédito (recebimento). Tem duas abas: <q>Conciliação</q> e <q>Estorno da Conciliação</q>.",
    passos: [
      "Acesse a rotina <strong>1805</strong>, aba <q>Conciliação</q>, e informe Filial e Período.",
      "Clique em <q>Pesquisar</q> — a rotina lista as movimentações do período: em preto os débitos (criação de verba) e em vermelho os créditos (recebimento).",
      "Dê duplo clique sobre os lançamentos correspondentes (débito e crédito) que deseja conciliar — a rotina os marca em azul com um traço, indicando conciliação.",
      "Confira os totais na parte inferior: saldo de débitos pendentes, saldo de créditos pendentes e saldo conciliado total.",
      "Para desfazer, acesse a aba <q>Estorno da Conciliação</q> e localize os lançamentos já conciliados no período."
    ],
    quando: "Use periodicamente para bater as movimentações de verba com o controle financeiro real — como uma conciliação bancária, mas para verbas. <strong>Não existe uma regra fixa</strong> de quando conciliar: cada empresa define a cadência que melhor se encaixa no seu processo (diária, semanal, etc.).",
    inputs: ["Filial", "Período", "Lançamentos de débito e crédito a parear"],
    outputs: ["Movimentações marcadas como conciliadas", "Saldo conciliado total atualizado"],
    dicas: ["Sem regra fixa de periodicidade — a frequência de conciliação deve seguir o processo interno de cada empresa."],
    fonte: "https://www.youtube.com/watch?v=w4iRfim8rng",
    tdn: null
  },
  {
    numero: "1808", nome: "Extrato Conta Corrente Fornecedor", nivel: "PROFESSIONAL", categoria: "verbas", icon: "book",
    summ: "Mostra o extrato de débitos e créditos de verbas por fornecedor, separado entre conciliados e pendentes, com opção de recálculo de saldos.",
    oque: "Apresenta as movimentações de débito e crédito de verbas de um fornecedor, divididas entre <strong>conciliadas</strong> (rotina 1805) e <strong>pendentes</strong>, e permite recalcular os saldos quando necessário.",
    passos: [
      "Acesse a rotina <strong>1808</strong> e informe Filial, Fornecedor (ou fornecedor principal) e o Período.",
      "Clique em <q>Pesquisar</q>. A aba <q>Conciliados</q> mostra as verbas já conciliadas na rotina 1805 no período, com saldo inicial e final.",
      "Veja a aba <q>Pendentes</q> para as movimentações ainda não conciliadas.",
      "Para recalcular saldos, vá à aba <q>Recálculo</q>, escolha o fornecedor (todos, o principal ou um específico) e o tipo de saldo (conciliado ou pendente).",
      "Clique em <q>Processar</q> e confirme <em>“Será calculado para o fornecedor? Deseja continuar?”</em>."
    ],
    quando: "Use para consultar rapidamente a posição de conta corrente de verbas de um fornecedor, separando o que já está batido (conciliado) do que ainda está em aberto (pendente). O recálculo é útil quando os saldos parecem inconsistentes após ajustes manuais no sistema.",
    inputs: ["Filial", "Fornecedor", "Período"],
    outputs: ["Extrato de débito/crédito por fornecedor (conciliados e pendentes)", "Saldos recalculados, quando solicitado"],
    dicas: ["Lançamentos em preto são débitos (criação de verba); em vermelho, créditos (recebimento) — use a legenda da própria tela para não confundir os saldos."],
    fonte: "https://www.youtube.com/watch?v=4lcx9Zvxdsc",
    tdn: null
  },
  {
    numero: "1815", nome: "Transferir Verbas entre Fornecedores", nivel: "PROFESSIONAL", categoria: "verbas", icon: "shuffle",
    summ: "Transfere o saldo de uma verba de um fornecedor/filial para outro fornecedor/filial, respeitando regras de origem e saldo.",
    oque: "Realiza a transferência de verbas entre fornecedores — na mesma filial ou entre filiais diferentes.",
    passos: [
      "Acesse a rotina <strong>1815</strong> e informe o <strong>Fornecedor de Origem</strong> (com a filial onde está a verba) e o <strong>Fornecedor de Destino</strong> (filial e fornecedor que vão receber).",
      "Informe o <strong>Número da Verba</strong> a transferir — o Valor Saldo Verba e o Valor Saldo Aplicar são carregados automaticamente.",
      "A <strong>Data da Transferência</strong> é sempre a data do dia (não editável).",
      "Preencha o <strong>Histórico</strong> da transferência.",
      "Confirme a operação."
    ],
    quando: "Use quando o saldo de uma verba precisa ser movido para outro fornecedor ou outra filial — por exemplo, em caso de fusão de cadastros de fornecedor ou reorganização entre filiais.\n\n<strong>Restrições importantes:</strong> não é possível transferir verbas que já tiveram todo o saldo recebido ou todo o saldo aplicado, nem verbas originadas de pedido de compra (rotina 220), de devolução a fornecedor (rotina 1302) ou de diferença de preço — essas já entram como aplicadas no sistema.",
    inputs: ["Fornecedor/filial de origem", "Fornecedor/filial de destino", "Número da verba", "Histórico"],
    outputs: ["Verba transferida com saldo preservado no novo fornecedor/filial"],
    dicas: ["Confira o Valor Saldo Verba e o Valor Saldo Aplicar antes de transferir — a rotina bloqueia a operação se algum desses saldos já estiver zerado."],
    fonte: "https://www.youtube.com/watch?v=KU1dvYOBnGc",
    tdn: null
  },
  {
    numero: "1818", nome: "Estornar Baixa de Verbas em Desconto Financeiro", nivel: "PROFESSIONAL", categoria: "verbas", icon: "undo",
    summ: "Desfaz uma baixa de verba que foi recebida como desconto financeiro na rotina 1804.",
    oque: "Estorna as baixas de verba feitas como desconto financeiro pela rotina 1804, incluindo lançamentos avulsos de desconto.",
    passos: [
      "Acesse a rotina <strong>1818</strong> e filtre por filial, fornecedor, comprador, número de verba, número da transação ou período de lançamento/vencimento.",
      "Use a opção <q>Somente lançamento de desconto financeiro avulso</q> se quiser isolar os lançamentos feitos de forma avulsa na 1804.",
      "Clique em <q>Pesquisar</q> — a rotina lista as movimentações de recebimento como desconto financeiro.",
      "Selecione a verba/movimentação a estornar.",
      "Clique em <q>Estornar</q>, informe o histórico do estorno e confirme."
    ],
    quando: "Use quando um desconto financeiro lançado pela rotina 1804 precisar ser desfeito — por exemplo, se o título errado foi vinculado ou o valor do desconto estava incorreto. Depois do estorno, o valor líquido a pagar do título volta ao valor original.",
    inputs: ["Número da verba/transação", "Histórico do estorno"],
    outputs: ["Baixa em desconto financeiro estornada", "Valor líquido do título a pagar restaurado (rotina 750)"],
    dicas: ["Depois de estornar, confira o título na rotina 750 para confirmar que o valor líquido a pagar voltou ao valor cheio."],
    fonte: "https://www.youtube.com/watch?v=EdripciUtUU",
    tdn: null
  },
  {
    numero: "1823", nome: "Alterar Forma de Pagamento de Verbas", nivel: "PROFESSIONAL", categoria: "verbas", icon: "creditCard",
    summ: "Altera a data de vencimento e/ou a forma de pagamento (dinheiro ↔ mercadoria) de uma verba já existente.",
    oque: "Permite alterar a forma de pagamento e a data de vencimento de uma verba já criada.",
    passos: [
      "Acesse a rotina <strong>1823</strong> e informe o Fornecedor (com a opção de exibir só verbas com saldo a receber maior que zero, se desejar).",
      "Clique em <q>Pesquisar</q>.",
      "Dê duplo clique sobre a verba que deseja alterar — a rotina abre a aba de edição.",
      "Altere a <strong>Data de Vencimento</strong> e/ou a <strong>Forma de Pagamento</strong> (Dinheiro ↔ Mercadoria) conforme necessário.",
      "Clique em <q>Confirmar</q>."
    ],
    quando: "Use quando a forma de pagamento combinada com o fornecedor mudar depois que a verba já foi criada. Se a verba já teve parte do valor recebida, o sistema avisa: <em>“Atenção, existem baixas para esta verba. Deseja continuar?”</em> — a alteração ainda é permitida, mas vale conferir o histórico de baixas antes (rotina 1809).",
    inputs: ["Número da verba", "Nova data de vencimento e/ou forma de pagamento"],
    outputs: ["Verba atualizada com os novos dados"],
    dicas: ["Antes de alterar uma verba que já teve baixa parcial, consulte a rotina 1809 para entender quanto já foi recebido."],
    fonte: "https://www.youtube.com/watch?v=di498eWMUzc",
    tdn: null
  },
  {
    numero: "1824", nome: "Desdobramento de Verbas", nivel: "PROFESSIONAL", categoria: "verbas", icon: "layers",
    summ: "Permite alterar filial, fornecedor, valor, tipo e outros dados de uma verba já criada, dentro de regras específicas.",
    oque: "Realiza o <strong>desdobramento</strong> (edição) de uma verba já lançada — permite alterar filial, data de vencimento, fornecedor, valor, tipo (apenas entre Rebaixa de Custo, Rebaixa de CMV e Outras), observação, dados do representante e forma de pagamento.",
    passos: [
      "Verifique na rotina 530 se as permissões necessárias estão habilitadas — a rotina 1824 exige permissões específicas para alterar filial, fornecedor ou tipo da verba.",
      "Acesse a rotina <strong>1824</strong> e filtre por filial, número de verba ou fornecedor.",
      "Clique em <q>Pesquisar</q> — a legenda mostra em vermelho as verbas sem saldo disponível para desdobramento e em verde as que podem ser desdobradas.",
      "Selecione a verba e edite os campos permitidos.",
      "Confirme as alterações."
    ],
    quando: "Use quando dados de uma verba já criada precisarem de correção ou ajuste — filial errada, fornecedor errado, valor a corrigir.\n\n<strong>Não é permitido desdobrar:</strong> verbas geradas por devolução a fornecedor (rotina 1302) ou vinculadas à conta do parâmetro 2827 (grupo avaria); verbas geradas por pedido de compra (rotina 220); verbas sem saldo a receber e sem saldo a aplicar; e verbas de fornecedores diferentes selecionadas em conjunto.",
    inputs: ["Número da verba", "Campos a alterar (filial, fornecedor, valor, tipo, forma de pagamento etc.)"],
    outputs: ["Verba atualizada conforme as permissões e regras aplicáveis"],
    dicas: ["As permissões da rotina 530 controlam especificamente o que pode ser alterado — se um campo não abrir para edição, o problema costuma ser permissão, não bug."],
    fonte: "https://www.youtube.com/watch?v=_MAhzzC_6Zw",
    tdn: null
  },
  {
    numero: "1825", nome: "Relatório de Débito e Crédito de Fornecedor", nivel: "PROFESSIONAL", categoria: "verbas", icon: "fileText",
    summ: "Relatório detalhado (analítico, sintético ou customizável) das movimentações de débito e crédito de verbas por fornecedor.",
    oque: "Demonstra as movimentações de débito (criação de verbas) e crédito (recebimento de verbas) de fornecedores, em três formatos de relatório: <strong>analítico</strong>, <strong>sintético</strong> ou <strong>customizável</strong>.",
    passos: [
      "Acesse a rotina <strong>1825</strong> e preencha os filtros: filial, fornecedor, comprador, conta gerencial e período.",
      "Marque as opções desejadas: <q>Emitir total de verbas vencidas e a vencer</q>, <q>Incluir saldo final das filiais sem movimentação</q>, <q>Lançamentos de aplicações automáticas</q> (verbas multifilial), entre outras.",
      "Na aba <q>Tipo Relatório/Ordenação</q>, escolha entre Analítico, Sintético ou Customizável, e defina o agrupamento.",
      "Se escolher Customizável, vá à aba correspondente e clique em <q>Novo</q> para montar o layout do relatório (só disponível nesse tipo).",
      "Clique em <q>Pesquisar</q> e depois em <q>Imprimir</q>."
    ],
    quando: "Use para uma visão detalhada de débito/crédito de verbas de um fornecedor específico, indo além do resumo da rotina 1809 — útil em prestações de contas mais formais ou quando é preciso um layout de relatório sob medida (opção customizável).",
    inputs: ["Filial", "Fornecedor", "Período", "Tipo de relatório (analítico/sintético/customizável)"],
    outputs: ["Relatório de débito e crédito no formato escolhido"],
    dicas: ["A opção “Somente fornecedor com saldo a receber maior que zero” só fica disponível quando o tipo de relatório é Sintético."],
    fonte: "https://www.youtube.com/watch?v=Qd2B6UCrrh8",
    tdn: null
  },
  {
    numero: "1826", nome: "Extrato de Verbas", nivel: "PROFESSIONAL", categoria: "verbas", icon: "book",
    summ: "Extrato completo das movimentações de verbas, com filtros por tipo, status e origem — inclusive itens/custos aplicados.",
    oque: "Apresenta o <strong>extrato das movimentações de verbas</strong>, com diversos filtros: fornecedor, comprador, conta gerencial, datas de lançamento/vencimento/aplicação, status (com saldo a aplicar, já aplicadas ou todas) e tipo de verba (rebaixa de custo, rebaixa de CMV valor definido/apurar, outras, avaria ou todas).",
    passos: [
      "Acesse a rotina <strong>1826</strong> e informe os filtros desejados (filial, fornecedor, período, tipo e status da verba).",
      "Marque as flags úteis: <q>Agrupar pelo código do fornecedor principal</q>, <q>Imprimir itens/produtos aplicados à verba</q>, <q>Imprimir custos dos produtos aplicados</q>, <q>Não imprimir verbas geradas pelo resgate do fundo multifilial</q>.",
      "Defina a ordenação (por fornecedor: código ou alfabética; por verba: número ou data de vencimento).",
      "Clique em <q>Imprimir</q> e escolha o relatório padrão.",
      "Analise o saldo a receber geral por fornecedor — valores negativos indicam que o fornecedor já pagou mais do que tem de verbas criadas."
    ],
    quando: "Use quando precisar do detalhamento mais completo de movimentações de verba, incluindo quais produtos e custos foram beneficiados pela aplicação — é o relatório mais granular do módulo, indo além da posição simples da rotina 1809.",
    inputs: ["Filial", "Fornecedor (opcional)", "Período", "Tipo e status da verba"],
    outputs: ["Extrato detalhado de verbas, com opção de detalhar itens e custos aplicados"],
    dicas: ["Um saldo a receber geral negativo não é erro — significa que o fornecedor já pagou mais do que o saldo de verbas criado, ou seja, está em crédito com a empresa."],
    fonte: "https://www.youtube.com/watch?v=g1Rjr2_FWoQ",
    tdn: null
  },
  {
    numero: "1827", nome: "Aplicar Rebaixa de CMV Retroativo", nivel: "PROFESSIONAL", categoria: "verbas", icon: "trendDown",
    summ: "Aplica uma verba para recuperar ou aumentar a margem de vendas que já aconteceram, reduzindo o CMV retroativamente.",
    oque: "Aplica a verba como <strong>rebaixa de CMV retroativa</strong> — recupera ou aumenta a margem de lucro de vendas que já aconteceram, refletindo diretamente na apuração de resultado (rotina 111) e no balancete gerencial (rotina 124).",
    passos: [
      "Crie a verba na rotina 1801 com o tipo <q>Rebaixa de CMV, Valor Definido</q> (a conta gerencial é preenchida automaticamente conforme o parâmetro 1541 da rotina 132).",
      "Informe fornecedor, comprador, data de vencimento, o valor da verba (já precisa ser informado, diferente da rebaixa \"valor a apurar\") e a forma de pagamento.",
      "Confirme a criação da verba.",
      "Acesse a rotina <strong>1827</strong>, informe o número da verba e aplique o valor para reduzir o CMV das vendas já realizadas.",
      "Confira o efeito na rotina 111 (aumento do percentual/valor de lucro) e na rotina 124 (aumento do saldo bruto de resultado)."
    ],
    quando: "Use quando a empresa precisa reconhecer, depois do fato, uma redução de custo negociada com o fornecedor sobre vendas que já ocorreram — a aplicação reduz o CMV dessas vendas e aumenta a margem apurada. O ideal é receber a verba antes de aplicá-la (entrada da receita antes da saída da despesa), embora o sistema permita inverter essa ordem conforme parametrização.",
    inputs: ["Verba criada como rebaixa de CMV valor definido (rotina 1801)", "Valor a aplicar"],
    outputs: ["CMV das vendas já realizadas reduzido", "Margem de lucro recalculada (visível nas rotinas 111 e 124)"],
    dicas: ["Acompanhe o recebimento da verba de perto quando a aplicação acontecer antes do recebimento — é um cenário mais arriscado de descasamento entre receita e despesa."],
    fonte: "https://www.youtube.com/watch?v=naouWvao1Ww",
    tdn: null
  },
  {
    numero: "1828", nome: "Relatório de Verbas", nivel: "PROFESSIONAL", categoria: "verbas", icon: "clipboard",
    summ: "Relatório com saldo corrente (débito/crédito) por fornecedor, em formato de extrato simplificado ou resumo mensal.",
    oque: "Apresenta as movimentações de débito e crédito de verbas por fornecedor, linha a linha com saldo corrente, em dois formatos: <strong>extrato simplificado</strong> e <strong>resumo mensal do período</strong>.",
    passos: [
      "Acesse a rotina <strong>1828</strong> e informe Filial, Fornecedor e Período (ex.: acumulado do ano).",
      "Marque a flag <q>Não apresentar alterações e cancelamentos da verba</q>, se desejar um relatório mais limpo.",
      "Escolha o tipo de relatório: <q>Extrato Simplificado</q> (movimentação linha a linha com saldo corrente) ou <q>Resumo Mensal do Período</q> (totais mês a mês).",
      "Clique em <q>Imprimir</q> e escolha o relatório padrão.",
      "No extrato simplificado, acompanhe o saldo sendo recalculado a cada movimentação; no final, confira os totais de verbas a vencer, vencidas e saldo total a aplicar."
    ],
    quando: "Use o extrato simplificado quando quiser acompanhar, movimentação por movimentação, como o saldo de verbas de um fornecedor foi se formando ao longo do tempo. Use o resumo mensal quando o objetivo é uma visão gerencial mais rápida, mês a mês, sem entrar no detalhe de cada lançamento.",
    inputs: ["Filial", "Fornecedor", "Período", "Tipo de relatório (simplificado ou resumo mensal)"],
    outputs: ["Relatório com saldo corrente por movimentação, ou resumo mensal com totais de débito/crédito"],
    dicas: ["Um saldo final negativo (mostrado como crédito) significa que o fornecedor recebeu mais verba do que o valor total criado — vale investigar antes de gerar novas verbas para ele."],
    fonte: "https://www.youtube.com/watch?v=tr2cDYNPCpY",
    tdn: null
  },
  {
    numero: "1829", nome: "Baixar Verbas com Crédito já Lançado", nivel: "PROFESSIONAL", categoria: "verbas", icon: "link",
    summ: "Baixa verbas usando créditos avulsos que já foram lançados anteriormente no sistema, sem precisar de novo recebimento.",
    oque: "Faz a baixa de <strong>créditos avulsos</strong> já lançados no sistema — provenientes de recebimentos avulsos na rotina 1803, descontos financeiros avulsos na rotina 1804, ou bonificações que entraram sem vínculo com nenhuma verba específica.",
    passos: [
      "Acesse a rotina <strong>1829</strong> e informe a verba (ou pesquise pelo fornecedor).",
      "Clique em <q>Pesquisar</q> — verbas em vermelho não têm saldo disponível; em preto, têm saldo disponível; em verde, são pedidos vinculados a uma verba (gerados na rotina 220).",
      "Selecione a verba a ser baixada (duplo clique, ou selecionar + <q>Confirmar</q>).",
      "A tela mostra fornecedor, conta gerencial, histórico, valor da verba e saldo disponível a receber. Clique em <q>Pesquisar</q> novamente para listar os créditos avulsos já lançados no cadastro do fornecedor.",
      "Selecione o crédito a vincular e confirme a baixa — o sistema pede confirmação (<em>“Deseja realmente fazer a baixa da verba?”</em>)."
    ],
    quando: "Use quando já existir um crédito avulso no sistema (de um recebimento anterior sem vínculo com verba específica) e você precisar vinculá-lo formalmente a uma verba com saldo a receber — evita ter que fazer um novo lançamento de recebimento do zero.",
    inputs: ["Número da verba (ou fornecedor)", "Crédito avulso já lançado a vincular"],
    outputs: ["Verba baixada usando o crédito já existente", "Saldo a receber da verba reduzido"],
    dicas: ["Créditos gerados por diferença de preço na entrada de mercadoria (rotina 131) também aparecem aqui como opção de baixa."],
    fonte: "https://www.youtube.com/watch?v=gMfSNkm2w9A",
    tdn: null
  },
  {
    numero: "1830", nome: "Estornar Aplicação Gerada como Receita", nivel: "PROFESSIONAL", categoria: "verbas", icon: "undo",
    summ: "Desfaz uma aplicação de verba feita como receita, margem adicional ou fundo de reserva pela rotina 1807.",
    oque: "Estorna aplicações realizadas na rotina 1807 — como receita, margem adicional, fundo de reserva ou qualquer outro tipo de aplicação de despesa feita por lá.",
    passos: [
      "Acesse a rotina <strong>1830</strong> e informe o número da verba aplicada que deseja estornar, e pressione Enter.",
      "A rotina mostra os dados da verba: filial, razão social, datas de lançamento e vencimento, fornecedor, conta gerencial, valor da verba, valor aplicado e saldo disponível de aplicação.",
      "Confira também o número da aplicação gerada originalmente na rotina 1807.",
      "Clique em <q>Estornar</q> e confirme.",
      "Verifique na rotina 1809 que o saldo a aplicar da verba voltou a ficar disponível."
    ],
    quando: "Use quando uma aplicação feita na rotina 1807 precisar ser desfeita — por exemplo, aplicação na conta errada, valor errado, ou necessidade de reclassificar o destino da verba antes de aplicar de novo corretamente.",
    inputs: ["Número da verba aplicada"],
    outputs: ["Aplicação estornada", "Saldo a aplicar da verba restaurado (visível na rotina 1809)"],
    dicas: ["Depois do estorno, a verba volta a ficar disponível para uma nova aplicação — não é preciso recriá-la."],
    fonte: "https://www.youtube.com/watch?v=0-V9HJY9zbE",
    tdn: null
  },
  {
    numero: "1831", nome: "Preparar Verba Aplicação Rebaixa CMV", nivel: "PROFESSIONAL", categoria: "verbas", icon: "gear",
    summ: "Prepara uma verba de rebaixa de CMV com valor a apurar, definindo em quais vendas/clientes/produtos ela vai incidir antes da apuração final.",
    oque: "Prepara verbas do tipo <strong>Rebaixa de CMV, Valor a Apurar</strong>, para posterior apuração na rotina 1832. Diferente da rebaixa com valor definido, aqui o valor da verba nasce zerado e só é calculado depois, com base nas vendas que realmente aconteceram.",
    passos: [
      "Crie a verba na rotina 1801 com o tipo <q>Rebaixa de CMV, Valor a Apurar</q> — o valor nasce automaticamente zerado.",
      "Acesse a rotina <strong>1831</strong>, opção <q>CMV a Apurar</q>, e informe o número da verba criada.",
      "Clique em <q>Avançar</q> — a rotina mostra número da verba, filial, vencimento, fornecedor e valor disponível (zero, até a apuração).",
      "Defina se a preparação vale para um único cliente ou para múltiplos clientes (marcando a caixa de seleção correspondente).",
      "Filtre os produtos que vão participar (por produto, departamento, seção, entrada de mercadoria, entre outros) e confirme a preparação."
    ],
    quando: "Use quando o valor exato da verba só puder ser calculado depois que as vendas acontecerem — é o caso de acordos com fornecedor por valor unitário vendido, sem previsão fechada de quantidade. Depois de preparada aqui, a verba é efetivamente calculada na rotina 1832.",
    inputs: ["Verba criada como rebaixa de CMV valor a apurar (rotina 1801)", "Cliente(s) e produtos que vão participar da aplicação"],
    outputs: ["Verba preparada, pronta para apuração na rotina 1832"],
    dicas: ["Entender bem o cálculo do CMV do Winthor (custo financeiro, descontos, impostos, comissão, frete etc.) ajuda a explicar por que o valor final apurado pode variar."],
    fonte: "https://www.youtube.com/watch?v=_tEnI3MHttw",
    tdn: null
  },
  {
    numero: "1832", nome: "Apurar Verba Rebaixa CMV", nivel: "PROFESSIONAL", categoria: "verbas", icon: "trendDown",
    summ: "Fecha o cálculo de uma verba de rebaixa de CMV com valor a apurar, depois que ela foi preparada na rotina 1831.",
    oque: "Realiza a <strong>apuração final</strong> das verbas de rebaixa de CMV com valor a apurar — o último passo do fluxo iniciado na 1801 (criação) e continuado na 1831 (preparação).",
    passos: [
      "Confirme que a verba já foi criada na rotina 1801 (tipo rebaixa de CMV valor a apurar) e preparada na rotina 1831.",
      "Acesse a rotina <strong>1832</strong> e informe a verba a apurar.",
      "A rotina calcula o valor com base nas vendas efetivamente realizadas dos produtos/clientes preparados.",
      "Confirme a apuração — o valor antes zerado da verba passa a refletir o valor real calculado.",
      "Consulte a rotina 1809 para conferir o valor final apurado."
    ],
    quando: "Use como etapa final do fluxo de rebaixa de CMV com valor a apurar, sempre depois da preparação na rotina 1831 — sem os dois passos anteriores (criação na 1801 e preparo na 1831), não há o que apurar aqui.",
    inputs: ["Verba preparada na rotina 1831"],
    outputs: ["Valor da verba apurado e disponibilizado para consulta/aplicação"],
    dicas: ["Se o valor apurado parecer estranho, revise os filtros de produto/cliente usados na preparação (rotina 1831) — é lá que a base de cálculo é definida."],
    fonte: "https://www.youtube.com/watch?v=tEoWpNQs4qA",
    tdn: null
  },
  {
    numero: "1836", nome: "Acompanhar Cobrança de Verbas do Fornecedor", nivel: "PROFESSIONAL", categoria: "verbas", icon: "phone",
    summ: "Registra o histórico de contatos de cobrança feitos junto ao fornecedor sobre verbas vencidas.",
    oque: "Permite registrar e acompanhar os contatos de cobrança realizados junto a fornecedores sobre verbas — funciona como um controle de cobrança de verbas.",
    passos: [
      "Acesse a rotina <strong>1836</strong> e informe a filial e os filtros desejados (transação, pedido, período de vencimento, período do próximo contato, fornecedor, conta gerencial, forma de pagamento, origem da verba).",
      "Clique em <q>Pesquisar</q> — a rotina lista verbas vencidas e ainda não recebidas do fornecedor.",
      "Selecione a(s) verba(s) — sempre do <strong>mesmo fornecedor</strong> (não é permitido misturar fornecedores diferentes no mesmo acompanhamento).",
      "Registre o contato realizado e defina a data do próximo contato de cobrança.",
      "Salve o registro — ele fica disponível para consulta futura por período do próximo contato."
    ],
    quando: "Use como ferramenta de acompanhamento de cobrança de verbas vencidas — útil para times de compras/financeiro que precisam manter um histórico organizado de quando e como cada fornecedor foi cobrado, e quando cobrar de novo.",
    inputs: ["Filial", "Verba(s) de um único fornecedor", "Registro do contato e próxima data de cobrança"],
    outputs: ["Histórico de cobrança registrado, consultável por período do próximo contato"],
    dicas: ["A rotina bloqueia o acompanhamento conjunto de verbas de fornecedores diferentes — organize a cobrança fornecedor por fornecedor."],
    fonte: "https://www.youtube.com/watch?v=HU5qvN_57q8",
    tdn: null
  },
  {
    numero: "1840", nome: "Cadastro Fundo Multifilial", nivel: "PROFESSIONAL", categoria: "verbas", icon: "grid",
    summ: "Migra o processo antigo de verbas para o modelo de Fundo Multifilial, permitindo compartilhar saldo de aplicação entre filiais e fornecedores.",
    oque: "Conduz toda a <strong>migração do processo de verbas</strong> do modelo antigo (por verba individual) para o novo modelo de <strong>Fundo Multifilial</strong>, no qual o saldo a aplicar de várias verbas é concentrado em um fundo comum, compartilhável entre filiais de um mesmo grupo.",
    passos: [
      "Atualize todas as rotinas do processo de verbas para a versão 31 do Winthor ou superior (pré-requisito técnico).",
      "Na rotina <strong>1840</strong>, clique em <q>Incluir</q> para cadastrar o fundo: informe a filial padrão, um nome para o fundo e uma conta gerencial nova (cadastrada previamente na rotina 570, como conta de receita).",
      "Ainda na 1840, use a opção <q>Manutenção Verba</q> para migrar o saldo a aplicar das verbas antigas (rebaixa de custo, rebaixa de CMV ou outras) para o novo fundo — o saldo a receber não é alterado, só o saldo a aplicar.",
      "Na rotina 132, marque o parâmetro 4239 (<q>Utilizar verba multifilial</q>) como <q>Sim</q> — isso muda o layout das rotinas de aplicação (1806, 1807, 1827, 1831) para trabalhar por filial/fornecedor/comprador em vez de por número de verba individual.",
      "Vincule as filiais que vão compartilhar o fundo, para que possam movimentar receitas e despesas de verba entre si.",
      "Confira o novo comportamento das rotinas de recebimento (1803/1804): a forma de pagamento deixa de ser exclusiva — é possível receber uma verba de mercadoria como dinheiro e vice-versa, e receber em filial diferente da original, desde que dentro do mesmo grupo de fundo."
    ],
    quando: "Use uma única vez, no momento da <strong>migração</strong> do processo de verbas para o modelo multifilial — geralmente conduzido com apoio de um consultor, dado o impacto em várias rotinas do módulo. Depois de migrado, o fundo passa a concentrar o controle de receita das verbas, enquanto as contas de aplicação (parametrizadas na rotina 132) continuam recebendo só as despesas.",
    inputs: ["Rotinas do sistema atualizadas para a versão 31+", "Filial padrão do fundo", "Conta gerencial nova (rotina 570)", "Verbas antigas com saldo a migrar", "Parâmetro 4239 na rotina 132"],
    outputs: ["Fundo multifilial cadastrado e vinculado às filiais do grupo", "Saldo a aplicar das verbas migradas, compartilhável entre filiais/fornecedores/compradores"],
    dicas: ["Depois da migração, o saldo passa a ficar disponível por filial + fornecedor + comprador em vez de por número de verba — isso muda a forma de consultar saldo nas rotinas de aplicação."],
    fonte: "https://www.youtube.com/watch?v=x9uHrOuci9g",
    tdn: null
  },
  {
    numero: "532", nome: "Cadastrar Parâmetro do Sistema", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "gear", habilita: "base",
    summ: "Cadastra os dados gerais da empresa e os numeradores sequenciais usados por processos em todo o sistema (pedidos, notas, lotes etc.).",
    oque: "Reúne dois grupos de configuração: os <strong>dados da empresa</strong> (razão social, CNPJ, inscrição estadual, endereço) — hoje usados só em alguns relatórios, já que o cadastro multifilial passou para outra rotina — e os <strong>numeradores</strong>, sequenciais únicos usados por diversos processos do sistema (próximo número de pedido de venda, orçamento, transação, bônus, lote, contas a pagar/receber, verba, código de cliente/fornecedor/vendedor/produto, entre outros).",
    passos: [
      "Acesse a rotina <strong>532</strong> — por padrão os dados aparecem apenas para leitura.",
      "Clique no botão de habilitar edição.",
      "Na aba <q>Dados da Empresa</q>, ajuste razão social, CNPJ, inscrição estadual e endereço, se necessário.",
      "Na aba de numeradores, localize o sequencial que precisa ajustar (ex.: próximo número de pedido de venda).",
      "Altere com cuidado e confirme."
    ],
    quando: "Use principalmente na implantação do sistema, para definir os numeradores iniciais. Alterações posteriores exigem <strong>muito cuidado</strong>: se um numerador for reduzido para um valor já utilizado, o sistema retorna erro de chave duplicada assim que encontrar, ao incrementar, uma numeração que já existe.",
    inputs: ["Dados da empresa (razão social, CNPJ, endereço)", "Valores dos numeradores sequenciais"],
    outputs: ["Numeradores e dados da empresa atualizados"],
    dicas: ["Alguns numeradores têm validação do sistema e <strong>não podem ser diminuídos</strong> livremente — tenha cautela redobrada antes de qualquer ajuste manual em produção."],
    fonte: "https://www.youtube.com/watch?v=XkDqYcbJSdk",
    tdn: null
  },
  {
    numero: "535", nome: "Cadastrar Filiais", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "grid", habilita: "base",
    summ: "Cadastra todas as empresas/filiais gerenciadas pelo sistema — mesmo grupo econômico ou empresas com CNPJs independentes.",
    oque: "Apesar do nome, a rotina não cadastra <strong>apenas</strong> filiais no sentido tradicional — ela cadastra todas as empresas que serão gerenciadas pelo Winthor, tenham ou não a mesma raiz de CNPJ.",
    passos: [
      "Acesse a rotina <strong>535</strong> — a aba \"Filiais\" traz a grade com tudo que já está cadastrado.",
      "Clique em \"Acrescentar\" para uma nova filial, ou selecione uma existente para ver a aba \"Detalhes\".",
      "Preencha código, status, CNPJ, inscrição estadual, cidade, UF, CEP e código IBGE da cidade.",
      "Confirme o cadastro.",
      "Após cadastrar a filial, complete o cadastro dela também como cliente (rotina 302) e como fornecedor (rotina 202)."
    ],
    quando: "Use na implantação e sempre que uma nova empresa/filial passar a operar no sistema. A base padrão do Winthor já vem com a filial 1 e a <strong>filial 99</strong>, que precisa ser mantida — várias rotinas usam a filial 99 como referência para \"todas as filiais\" do grupo econômico.",
    inputs: ["Dados cadastrais da empresa/filial (CNPJ, IE, endereço, cidade)"],
    outputs: ["Filial cadastrada e disponível para uso em todas as rotinas do sistema"],
    dicas: ["Nunca exclua a filial 99 — ela é referência estrutural para operações que envolvem o grupo econômico inteiro.", "Depois de cadastrar a filial aqui, não esqueça de também cadastrá-la como cliente (302) e fornecedor (202) — é um passo facilmente esquecido."],
    fonte: "https://www.youtube.com/watch?v=9FCBhmB4m7w",
    tdn: null
  },
  {
    numero: "528", nome: "Cadastrar Funcionário/Setor", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "users", habilita: "base",
    summ: "Cadastra setores e usuários (funcionários) do sistema, incluindo comportamento de venda, dados financeiros, expedição e segurança da senha.",
    oque: "Cadastra <strong>setores</strong> e os <strong>usuários</strong> vinculados a eles. Junto com as rotinas 530 e 131, forma o conjunto de rotinas responsável pelas definições de acesso e segurança do sistema.",
    passos: [
      "Acesse a rotina <strong>528</strong> e clique em \"Pesquisar\" (pode ser feito com ou sem filtro de filial).",
      "Navegue pelos setores listados para ver, na grade inferior, os usuários cadastrados em cada um.",
      "Para criar um setor novo, posicione o cursor na última linha da grade e pressione a seta para baixo — informe código e descrição.",
      "Para editar um usuário, abra o cadastro e percorra as abas: Dados Pessoais, Vendas (comportamento da venda assistida, tipo de venda padrão na 316), Financeiro (contas a pagar/receber, crédito e cobrança), Expedição (campos de WMS) e Outros (biometria, idioma, expiração de senha, conexões simultâneas).",
      "Confirme para salvar as alterações."
    ],
    quando: "Use sempre que um novo funcionário precisar de acesso ao sistema, ou quando o comportamento padrão de vendas, financeiro ou expedição de um usuário precisar ser ajustado. Setores usados em parametrizações da rotina 132 (Parâmetros da Presidência) merecem atenção redobrada: renomear ou reorganizar um setor sem checar a 132 pode gerar distorções nos processos que dependem dele.",
    inputs: ["Código e descrição do setor", "Dados pessoais, de vendas, financeiro e expedição do usuário"],
    outputs: ["Setor e/ou usuário cadastrado, pronto para receber permissões nas rotinas 530 e 131"],
    dicas: ["Usuários cadastrados sem filial específica só aparecem em pesquisas feitas sem informar filial — se um usuário some da lista ao filtrar por filial, verifique esse detalhe primeiro.", "Há também aqui os botões para desbloquear um usuário travado (comum após queda de conexão) e para gerar ou limpar senha."],
    fonte: "https://www.youtube.com/watch?v=3uj56rG2YTk",
    tdn: null
  },
  {
    numero: "530", nome: "Permitir Acesso a Rotina", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "shield", habilita: "base",
    summ: "Define quais rotinas cada usuário pode acessar e quais ações (controles) ele pode executar dentro delas.",
    oque: "Define, rotina por rotina, se o usuário tem <strong>acesso</strong> e, quando aplicável, quais são os <strong>controles de permissão</strong> específicos dentro dela (o que exatamente ele pode fazer).",
    passos: [
      "Acesse a rotina <strong>530</strong> e pesquise o usuário (por nome, matrícula, login AD, incluindo opção de mostrar inativos ou filtrar por módulo).",
      "Clique em \"Exibir\" — a rotina carrega, à esquerda, a árvore de rotinas disponíveis (idêntica à estrutura do menu) e marca as permissões já concedidas.",
      "Use a barra de pesquisa para localizar uma rotina específica pelo código.",
      "Marque a caixa de acesso da rotina: caixas duplas indicam que, além do acesso, existem controles específicos a marcar; caixas simples só definem entra/não entra.",
      "Para replicar permissões, use \"Copiar para outro usuário\" ou \"Copiar para outro setor\" — escolhendo se a cópia soma permissões ou substitui completamente as do destino."
    ],
    quando: "Use sempre que um usuário precisar ganhar ou perder acesso a rotinas específicas do sistema — na admissão, mudança de função, ou revisão periódica de segurança. A cópia de permissões entre usuários/setores é útil para padronizar o acesso de toda uma equipe de uma vez.",
    inputs: ["Usuário", "Rotinas e controles a conceder ou revogar"],
    outputs: ["Permissões de acesso do usuário atualizadas"],
    dicas: ["<q>Marcar todas as opções</q> não significa necessariamente liberar tudo sem critério — revise os controles específicos de cada rotina antes de aplicar em massa.", "A rotina 560 permite consultar diretamente no banco quais controles estão realmente gravados para um usuário — útil para auditorias mais profundas."],
    fonte: "https://www.youtube.com/watch?v=mr1ePm1ehMM",
    tdn: null
  },
  {
    numero: "131", nome: "Permitir Acesso a Dados", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "shield", habilita: "base",
    summ: "Define quais dados (filiais, departamentos, fornecedores, bancos etc.) cada usuário pode visualizar e manipular.",
    oque: "Complementa a rotina 530: enquanto a 530 define <strong>quais rotinas</strong> o usuário acessa, a 131 define <strong>quais dados</strong> ele pode visualizar e manipular dentro delas — segmentado por agrupadores como filial, departamento, fornecedor, banco, moeda, grupo de contas, supervisor, cobrança, centro de custo, plano de contas contábil e depósito.",
    passos: [
      "Acesse a rotina <strong>131</strong> e pesquise o usuário.",
      "Escolha o agrupador desejado (ex.: Filial) — a coluna da esquerda mostra todos os itens disponíveis, e a da direita, os já concedidos ao usuário.",
      "Para conceder acesso, selecione o(s) item(ns) à esquerda e use a seta para movê-los à direita (ou dois cliques individuais).",
      "Para revogar, faça o caminho inverso.",
      "Use \"Copiar Acesso\" para replicar as permissões de dados de um usuário de origem para outro de destino."
    ],
    quando: "Use junto com a rotina 530 sempre que for necessário restringir o que um usuário enxerga — por exemplo, limitar um usuário a ver apenas os dados de determinadas filiais, ou apenas de um centro de custo específico.",
    inputs: ["Usuário", "Agrupador (filial, departamento, fornecedor etc.) e itens a conceder/revogar"],
    outputs: ["Permissões de dados do usuário atualizadas por agrupador"],
    dicas: ["Estar na coluna \"acessos disponíveis\" (direita) já representa que o usuário tem permissão para aquele dado — não é preciso nenhuma confirmação adicional além de mover o item."],
    fonte: "https://www.youtube.com/watch?v=ou2RBWTghTY",
    tdn: null
  },
  {
    numero: "132", nome: "Parâmetros da Presidência", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "gear", habilita: "base",
    summ: "Configura o comportamento de praticamente todos os processos e regras de negócio do Winthor, por meio de parâmetros gerais ou por filial.",
    oque: "Uma das rotinas mais importantes do sistema — reúne os <strong>parâmetros que definem o comportamento</strong> de diversos processos e regras de negócio. Exige critério rígido na hora de conceder acesso, dado o alcance das configurações.",
    passos: [
      "Acesse a rotina <strong>132</strong> e use o filtro de palavra, escolhendo onde pesquisar: número, título ou nome do parâmetro, dica, ou nome do assunto.",
      "Navegue pelos \"Assuntos\" na área inferior para agrupar parâmetros por área de negócio.",
      "Selecione um parâmetro para ver, à direita, sua dica, tipo de dado, nome e assuntos relacionados.",
      "Escolha entre a aba <q>Parâmetros Gerais</q> (valem para todas as empresas) ou <q>Parâmetros por Filial</q>.",
      "Altere o valor do parâmetro conforme necessário e confirme.",
      "Use \"Consultar Log de Alterações\" para auditar quem alterou o quê, quando e em qual filial."
    ],
    quando: "Use sempre que um comportamento de processo precisar ser ajustado — contas gerenciais padrão de verba, regras de força de senha, setores responsáveis por determinadas atividades, e centenas de outras configurações espalhadas por todo o sistema. Muitos treinamentos de rotinas específicas (como as de verba) fazem referência direta a parâmetros configurados aqui.",
    inputs: ["Palavra-chave ou número do parâmetro a localizar", "Novo valor do parâmetro"],
    outputs: ["Comportamento do processo correspondente alterado", "Log de alteração registrado"],
    dicas: ["Há uma caixa de pesquisa de rotinas que permite abrir diretamente a rotina relacionada a um parâmetro — útil para conferir o efeito da configuração na prática.", "Sempre que renomear ou reorganizar um setor na rotina 528, verifique se ele está referenciado em algum parâmetro da 132, para não gerar distorção nos processos."],
    fonte: "https://www.youtube.com/watch?v=0m6PGZVigeA",
    tdn: null
  },
  {
    numero: "560", nome: "Atualizar Banco de Dados", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "database", habilita: "base",
    summ: "Atualiza tabelas, campos e índices do banco de dados do Winthor.",
    oque: "Uma das rotinas responsáveis pela atualização dos objetos de banco de dados — no caso, <strong>tabelas, campos e índices</strong>.",
    passos: [
      "Acesse a rotina <strong>560</strong> — os objetos ficam organizados por ordem alfabética em abas.",
      "Use o botão \"Localizar\", escolha o tipo de objeto e digite o nome para encontrá-lo rapidamente.",
      "Selecione o(s) objeto(s) a atualizar (tabelas, campos ou índices).",
      "Clique em \"Confirmar\" — se índices forem selecionados, o sistema alerta que eles serão recriados, o que pode consumir bastante processamento.",
      "Acompanhe o processamento na aba \"Controle de Atualização\" até a mensagem de finalização."
    ],
    quando: "Use como parte da atualização de versão do sistema ou aplicação de correções que exigem mudança de estrutura no banco. Recriação de índices em tabelas grandes pode gerar lentidão perceptível.",
    inputs: ["Objetos selecionados (tabelas, campos, índices)"],
    outputs: ["Objetos de banco de dados atualizados", "Relatório de status ao final (erros ou alertas, se houver)"],
    dicas: ["<strong>Execute fora do horário de operação da empresa</strong> — evita que algum objeto em atualização esteja sendo usado por outra rotina ao mesmo tempo, o que pode travar o banco."],
    fonte: "https://www.youtube.com/watch?v=EgKVkxCZyeo",
    tdn: null
  },
  {
    numero: "500", nome: "Atualizar Procedure", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "database", habilita: "base",
    summ: "Atualiza procedures e functions do banco de dados do Winthor.",
    oque: "Semelhante à rotina 560, mas voltada à atualização de <strong>procedures e functions</strong> do banco de dados, organizadas em abas (Essenciais, Acessórios, DBA).",
    passos: [
      "Acesse a rotina <strong>500</strong> e use \"Localizar\" para encontrar uma opção pela descrição.",
      "Use Ctrl (na aba ativa) ou Ctrl+T (em todas as abas) para inverter a seleção rapidamente.",
      "Marque as opções a atualizar — a legenda mostra as áreas selecionadas.",
      "Clique em atualizar e confirme.",
      "Acompanhe o resultado do processamento; ao final, emita o relatório-resumo se desejar."
    ],
    quando: "Use como parte da manutenção/atualização do sistema. Uma observação importante: opções que ficaram desabilitadas aqui foram <strong>movidas para a rotina 814</strong> (WTA) a partir da versão 30.03 — se não encontrar uma opção esperada aqui, procure na 814.",
    inputs: ["Objetos (procedures/functions) selecionados"],
    outputs: ["Procedures e functions atualizadas"],
    dicas: ["Assim como a 560, deve ser executada <strong>fora do horário de operação</strong>, sem nenhum usuário logado."],
    fonte: "https://www.youtube.com/watch?v=C7n66ajsuMA",
    tdn: null
  },
  {
    numero: "300", nome: "Atualizar Funções de Venda", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "database", habilita: "vendas",
    summ: "Atualiza objetos de banco de dados referentes às funções de venda, incluindo a pesquisa dinâmica usada pela rotina 316.",
    oque: "Atualiza objetos do banco de dados relacionados às <strong>funções de venda</strong>, organizados por módulo em abas (módulo de vendas, força de vendas, integradora, controle de atualização).",
    passos: [
      "Acesse a rotina <strong>300</strong> e escolha a aba/módulo desejado.",
      "Marque a opção \"Dropar objetos antes de criar\", se quiser forçar a recriação completa do objeto.",
      "Marque a opção de pesquisa dinâmica, para configurar esse recurso usado na rotina 316.",
      "Selecione as opções desejadas e clique em \"Confirmar\".",
      "Aguarde o processamento — o ícone de conclusão aparece ao lado de cada opção finalizada."
    ],
    quando: "Use na atualização de versão ou quando a pesquisa dinâmica da rotina 316 precisar ser reconfigurada.",
    inputs: ["Objetos/módulos selecionados"],
    outputs: ["Funções de venda atualizadas no banco de dados", "Pesquisa dinâmica da rotina 316 configurada"],
    dicas: ["Mesma recomendação das demais rotinas de atualização: <strong>execute fora do horário de operação</strong>."],
    fonte: "https://www.youtube.com/watch?v=rstYwJga4YE",
    tdn: null
  },
  {
    numero: "1400", nome: "Atualizar Procedures de Faturamento", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "database", habilita: "faturamento",
    summ: "Atualiza os objetos de banco de dados usados no faturamento de pedidos, cancelamento de NF e lançamento de corte.",
    oque: "Rotina de poucas opções, mas essencial: atualiza os objetos de banco de dados referentes ao <strong>processo de faturamento</strong> — faturar pedido de venda, cancelamento de nota fiscal e lançamento de corte de mercadoria em carregamento.",
    passos: [
      "Acesse a rotina <strong>1400</strong>.",
      "Marque \"Dropar objetos antes de criar\", se necessário.",
      "Selecione uma ou mais opções (ou use \"Selecionar Todos\").",
      "Clique em \"Atualizar\" e aguarde o processamento.",
      "Confirme pelo ícone de finalização ao lado de cada opção processada."
    ],
    quando: "Use na atualização de versão do sistema, sempre que o processo de faturamento (rotinas 1402/1406/1409, etc.) precisar ter seus objetos de banco recriados ou corrigidos.",
    inputs: ["Objetos referentes ao faturamento selecionados"],
    outputs: ["Objetos de banco de dados do faturamento atualizados"],
    dicas: ["<strong>Execute fora do horário de operação</strong> — mesma recomendação das demais rotinas de atualização de banco."],
    fonte: "https://www.youtube.com/watch?v=78PswiNUCvM",
    tdn: null
  },
  {
    numero: "1460", nome: "Pré-Cadastro de NF-e", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "fileText", habilita: "faturamento",
    summ: "Atualiza objetos de banco de dados usados na geração de documentos fiscais eletrônicos (NF-e, CT-e, carta de correção).",
    oque: "Atualiza os objetos de banco de dados relacionados à geração de <strong>documentos fiscais eletrônicos</strong>: tabelas de cidades, estados e países, mensagens de contingência, controle de número de CT-e, funções de CT-e, NF-e, carta de correção e códigos de cancelamento.",
    passos: [
      "Acesse a rotina <strong>1460</strong> e escolha a aba: <q>Documento Eletrônico</q> ou <q>Acessórios</q>.",
      "Selecione as funções a atualizar na aba \"Documento Eletrônico\" primeiro.",
      "Clique em atualizar e aguarde o processamento.",
      "Repita o processo na aba \"Acessórios\" (functions, triggers, views e procedures).",
      "Confira o status de cada ação ao final."
    ],
    quando: "Use na atualização de versão do sistema, quando os objetos relacionados a NF-e/CT-e precisarem ser recriados ou corrigidos. Nota: o controle de número de nota fiscal migrado já foi movido para a rotina 814.",
    inputs: ["Funções/objetos de documento eletrônico selecionados"],
    outputs: ["Objetos de banco de dados para documentos fiscais atualizados"],
    dicas: ["<strong>Execute fora do horário de operação</strong> — recomendação padrão para todas as rotinas de atualização de objetos de banco."],
    fonte: "https://www.youtube.com/watch?v=5GgPW0UeZ7I",
    tdn: null
  },
  {
    numero: "814", nome: "Atualização de Objeto de Banco de Dados", nivel: "ASSOCIATE", categoria: "cadastros_sistema", icon: "database", habilita: "base",
    summ: "Rotina consolidada (WTA) que substitui gradualmente as rotinas 560, 500, 300, 1400 e 1460 na atualização de objetos de banco.",
    oque: "Evolução das rotinas 560, 500, 300, 1400 e 1460 — com a chegada do <strong>WTA</strong> (Winthor Total Architecture), as atualizações de objetos de banco de dados vêm sendo migradas gradualmente para esta rotina única e centralizada.",
    passos: [
      "Acesse a rotina <strong>814</strong> e escolha a versão do Winthor com a qual deseja trabalhar (ex.: 33).",
      "A rotina mostra todos os objetos disponíveis para essa versão, com legenda distinguindo objetos em produção dos que ainda estão em homologação.",
      "Selecione um ou mais objetos — a rotina sempre mostra as três últimas versões disponíveis de cada objeto para a versão principal escolhida.",
      "Use a opção \"Delta\" para trazer sempre a última versão existente do objeto, independentemente da versão do Winthor selecionada.",
      "Confirme a atualização dos objetos selecionados."
    ],
    quando: "Use como ponto único de atualização de objetos de banco à medida que as demais rotinas (560, 500, 300, 1400, 1460) forem tendo suas funções migradas para cá — hoje já é a rotina preferencial para várias dessas atualizações em versões mais novas do Winthor.",
    inputs: ["Versão do Winthor de referência", "Objetos a atualizar"],
    outputs: ["Objetos de banco de dados atualizados para a versão selecionada"],
    dicas: ["Se um objeto não aparecer para a versão mais recente escolhida, é porque ele ainda não foi atualizado para aquela versão — use a opção \"Delta\" para trazer a última versão disponível de qualquer forma."],
    fonte: "https://www.youtube.com/watch?v=oAgeWKrKLcw",
    tdn: null
  },
  {
    numero: "520", nome: "Cadastrar Rotas de Entrega", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "truck", habilita: "expedicao",
    summ: "Cadastra as rotas que organizam sequencialmente as praças por onde as entregas passam, usadas na expedição e no cálculo de prazo.",
    oque: "As <strong>rotas</strong> organizam, de forma sequencial ou não, as praças por onde as entregas de uma distribuidora passam — trazendo eficiência ao transporte. Mesmo empresas que trabalham com transportadoras terceirizadas continuam usando rotas para organizar a montagem do carregamento na expedição.",
    passos: [
      "Acesse a rotina <strong>520</strong> e clique no botão de novo registro.",
      "Preencha o campo <strong>Dias de Entrega</strong> — o sistema soma essa quantidade à data do pedido para calcular a data prevista de entrega.",
      "Informe Código e Descrição (únicos campos obrigatórios da rotina).",
      "Defina se a rota é rastreada, o tipo de comissão (percentual ou valor), quilometragem, diárias e o valor mínimo de carregamento.",
      "Confirme o cadastro."
    ],
    quando: "Use ao estruturar a logística de entregas — cada praça pode ser vinculada a uma rota (e também a uma região, na rotina 519). O campo Dias de Entrega é usado automaticamente pelo sistema para prometer prazo de entrega ao cliente, então mantê-lo atualizado impacta diretamente a experiência de compra.",
    inputs: ["Código, descrição e dias de entrega da rota", "Tipo de comissão, quilometragem, diárias, valor mínimo de carregamento"],
    outputs: ["Rota cadastrada, disponível para vincular praças (rotina 572) e montar carregamentos (rotina 901)"],
    dicas: ["O valor mínimo de carregamento ajuda a evitar o envio de cargas pequenas demais para justificar o custo da rota."],
    fonte: "https://www.youtube.com/watch?v=BP58WgVe7rg",
    tdn: null
  },
  {
    numero: "572", nome: "Cadastrar Praças", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "mapPin", habilita: "vendas",
    summ: "Agrupa clientes por critério geográfico e vincula cada praça a uma região (tabela de preço) e a uma rota de entrega.",
    oque: "A <strong>praça</strong> agrupa clientes — geralmente por critério geográfico (bairro, conjunto de bairros, cidade ou conjunto de cidades). Toda praça está ligada simultaneamente a uma <strong>região</strong> (rotina 519) e a uma <strong>rota</strong> (rotina 520): ao vincular um cliente a uma praça, ele automaticamente herda a tabela de preço da região e passa a fazer parte da rota de entrega correspondente.",
    passos: [
      "Acesse a rotina <strong>572</strong> e use os filtros (código, descrição, região, rota, praça principal, status) para localizar praças existentes.",
      "Clique em \"Incluir\" para uma nova praça.",
      "Informe código, descrição, a região e a rota às quais essa praça pertence.",
      "Confirme o cadastro.",
      "Use as opções \"Emitir por Região\", \"Emitir Região/Rota\" ou \"Emitir por Rota\" para relatórios de conferência."
    ],
    quando: "Use ao estruturar a base geográfica de clientes — antes de cadastrar clientes em massa, vale ter praças, regiões e rotas já definidas, já que o vínculo é feito no cadastro do cliente (rotina 302) através da praça.",
    inputs: ["Código, descrição da praça", "Região e rota vinculadas"],
    outputs: ["Praça cadastrada, pronta para ser vinculada a clientes"],
    dicas: ["O conceito de região como tabela de preço só se aplica quando o sistema está parametrizado para precificação por região (não por embalagem) — confira o parâmetro 2257 da rotina 132 se o comportamento parecer diferente do esperado."],
    fonte: "https://www.youtube.com/watch?v=Ux5-D3mIQQE",
    tdn: null
  },
  {
    numero: "518", nome: "Cadastrar Motivo de Devolução", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "undo", habilita: "devolucoes",
    summ: "Cadastra os motivos usados em devoluções, ajustes de estoque e outras saídas, com regras de estorno de comissão e bloqueio de cliente.",
    oque: "Apesar do nome, cobre motivos para vários tipos de movimentação: entrada de devolução de cliente, saída de devolução para fornecedor, ajuste de estoque (falta/avaria na conferência), corte na saída, transferência entre carregamentos, entre outros.",
    passos: [
      "Acesse a rotina <strong>518</strong> e pesquise os motivos já cadastrados (a base padrão já vem com alguns).",
      "Dê duplo clique em um motivo para editar, ou inclua um novo.",
      "Informe código e nome do motivo.",
      "Defina se o motivo estorna comissão do vendedor e/ou do motorista, e o percentual de estorno.",
      "Marque se o motivo bloqueia automaticamente o cliente, e se caracteriza \"retorno de venda não entregue ao destinatário\" (impacta a escrituração fiscal).",
      "Confirme o cadastro."
    ],
    quando: "Use ao estruturar o processo de devoluções e ajustes de estoque — motivos bem configurados automatizam decisões importantes, como bloquear um cliente automaticamente quando ele devolve mercadoria por um motivo específico.",
    inputs: ["Código, nome e tipo do motivo", "Percentuais de estorno de comissão (vendedor/motorista)", "Flags de bloqueio de cliente e retorno não entregue"],
    outputs: ["Motivo cadastrado, disponível nas rotinas de devolução, ajuste de estoque e corte"],
    dicas: ["O motivo marcado como \"retorno de venda não entregue ao destinatário\" tem impacto direto na escrituração fiscal — confirme com o setor fiscal antes de usar essa marcação."],
    fonte: "https://www.youtube.com/watch?v=xSAFxe5u1O0",
    tdn: null
  },
  {
    numero: "521", nome: "Cadastrar Veículos", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "truck", habilita: "expedicao",
    summ: "Cadastra os veículos usados na expedição, com dados validados na emissão de MDF-e e CT-e.",
    oque: "Cadastra os veículos que serão usados nos carregamentos de entrega, com dados de transportadora, capacidade, situação (viagem, bloqueado, inativo, oficina, livre) e informações exigidas para emissão de documentos fiscais de transporte.",
    passos: [
      "Acesse a rotina <strong>521</strong> e pesquise (sem filtro traz todos os veículos cadastrados).",
      "Clique em editar ou dê duplo clique para abrir um veículo existente, ou inclua um novo.",
      "Preencha código, nome, localização, transportadora, filial, marca e UF.",
      "Informe <strong>ANTT</strong> e <strong>RNTRC</strong> — obrigatórios se a empresa emite MDF-e e CT-e.",
      "Se o veículo não for próprio, preencha os dados do proprietário na aba \"Dados Adicionais\" (também validado no MDF-e/CT-e).",
      "Confirme o cadastro."
    ],
    quando: "Use ao estruturar a frota de veículos usada na expedição. Os campos \"Viagem\" e \"Livre\" mudam automaticamente durante a operação: ao montar um carregamento (rotina 901), o veículo passa para \"Em Viagem\"; no acerto de carga (rotina 410), há a opção de marcá-lo como \"Livre\" novamente.",
    inputs: ["Dados cadastrais do veículo (placa, marca, capacidade)", "ANTT e RNTRC (se aplicável)", "Dados do proprietário (se veículo não for próprio)"],
    outputs: ["Veículo cadastrado, disponível para vínculo em carregamentos (rotina 901)"],
    dicas: ["Se a empresa não tem sistema de controle de frota, os campos de quilometragem média e consumo podem ficar em branco sem prejuízo à operação básica."],
    fonte: "https://www.youtube.com/watch?v=0hJdYEy2x60",
    tdn: null
  },
  {
    numero: "929", nome: "Cadastrar Motorista", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "users", habilita: "expedicao",
    summ: "Cadastra os motoristas informados junto com os veículos na montagem de carregamento.",
    oque: "Cadastra os motoristas que, no momento da montagem do carregamento (rotina 901), serão informados junto com os veículos.",
    passos: [
      "Acesse a rotina <strong>929</strong> e clique em \"Incluir\".",
      "Informe filial e matrícula (ou use o botão \"Sugestão de Matrícula\", que sugere o primeiro número vago ou o próximo após o maior já cadastrado).",
      "Preencha nome, nome de guerra — o setor já vem preenchido automaticamente a partir do parâmetro 1373 da rotina 132.",
      "Complete data de admissão, sexo, tipo, CNH (categoria, UF, validade, órgão emissor), inscrição no INSS.",
      "Vincule um veículo padrão, se desejar, e defina a situação (ativo/inativo).",
      "Confirme o cadastro."
    ],
    quando: "Use ao cadastrar a equipe de motoristas da distribuidora, especialmente antes de operar a rotina 901 (montagem de carregamento), que exige motorista e veículo vinculados.",
    inputs: ["Filial, matrícula, dados pessoais e da CNH do motorista"],
    outputs: ["Motorista cadastrado, disponível para vínculo em carregamentos"],
    dicas: ["O setor do motorista vem automaticamente do parâmetro 1373 da rotina 132 — se motoristas estiverem aparecendo no setor errado, é ali que se corrige."],
    fonte: "https://www.youtube.com/watch?v=o8rNDdqeFoo",
    tdn: null
  },
  {
    numero: "513", nome: "Cadastrar Departamentos", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "layers", habilita: "compras",
    summ: "Primeiro nível da classificação mercadológica dos produtos — departamento é campo obrigatório no cadastro de produto.",
    oque: "A <strong>classificação mercadológica</strong> do Winthor tem estrutura hierárquica: Departamento → Seção → Categoria → Subcategoria. Departamento e Seção são os únicos níveis <strong>obrigatórios</strong> no cadastro de produto; Categoria e Subcategoria são opcionais.",
    passos: [
      "Acesse a rotina <strong>513</strong> e cadastre um novo departamento — o código é gerado automaticamente ao salvar.",
      "Informe a descrição (ex.: \"Bebidas\").",
      "Escolha o tipo de mercadoria: consumo interno, eletrodoméstico, imobilizado, matéria-prima, embalagem, produção própria, revenda de terceiros ou serviço.",
      "Defina se o departamento atualiza o inventário geral, os campos de autopeças (se aplicável) e se será enviado ao e-commerce.",
      "Salve o departamento."
    ],
    quando: "Use no início da estruturação do catálogo de produtos — a classificação mercadológica organiza produtos para gestão comercial, metas, relatórios e organização física do estoque.",
    inputs: ["Descrição e tipo de mercadoria do departamento"],
    outputs: ["Departamento cadastrado, disponível para vincular seções (rotina 571) e produtos (rotina 203)"],
    dicas: ["Departamento e Seção são obrigatórios no cadastro de produto — planeje essa estrutura antes de cadastrar produtos em massa."],
    fonte: "https://www.youtube.com/watch?v=NBWxqDiLImE",
    tdn: null
  },
  {
    numero: "571", nome: "Cadastrar Seções de cada Departamento", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "layers", habilita: "compras",
    summ: "Segundo nível da classificação mercadológica — cada seção pertence a um departamento.",
    oque: "Cadastra as <strong>seções</strong>, segundo nível da classificação mercadológica, sempre vinculadas a um departamento (rotina 513).",
    passos: [
      "Acesse a rotina <strong>571</strong> e clique em cadastrar nova seção.",
      "Informe o departamento ao qual a seção pertence, a quantidade máxima e o tipo (atacado ou varejo).",
      "Clique em \"Avançar\" e informe a descrição — o código é gerado automaticamente.",
      "Defina se a seção será enviada ao e-commerce.",
      "Clique em \"Concluir\" e confirme."
    ],
    quando: "Use logo após cadastrar os departamentos (rotina 513), estruturando o segundo nível da classificação de produtos.",
    inputs: ["Departamento vinculado, descrição, tipo (atacado/varejo)"],
    outputs: ["Seção cadastrada, disponível para vincular categorias (rotina 549) e produtos"],
    dicas: ["A rotina permite clonar uma seção já cadastrada para agilizar o cadastro de seções semelhantes, e também inativar/reativar seções sem perder o histórico."],
    fonte: "https://www.youtube.com/watch?v=MxaP2UsFytw",
    tdn: null
  },
  {
    numero: "549", nome: "Cadastrar Categoria", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "layers", habilita: "compras",
    summ: "Terceiro nível (opcional) da classificação mercadológica — cada categoria pertence a uma seção.",
    oque: "Cadastra <strong>categorias</strong>, nível opcional da classificação mercadológica, vinculadas a uma seção.",
    passos: [
      "Acesse a rotina <strong>549</strong> e clique em \"Cadastrar Categoria\".",
      "Informe o código da seção à qual a categoria pertence.",
      "Informe código e descrição da categoria.",
      "Clique em \"Avançar\" e defina se será enviada ao e-commerce.",
      "Clique em \"Concluir\" e confirme."
    ],
    quando: "Use quando o nível de detalhamento por seção não for suficiente para a gestão comercial ou para relatórios mais granulares.",
    inputs: ["Seção vinculada, código e descrição da categoria"],
    outputs: ["Categoria cadastrada, disponível para vincular subcategorias (rotina 569) e produtos"],
    dicas: ["Assim como a seção, a categoria pode ser clonada, editada ou excluída diretamente pelo menu de contexto na grade de resultados."],
    fonte: "https://www.youtube.com/watch?v=BW84iIcAnx4",
    tdn: null
  },
  {
    numero: "569", nome: "Cadastrar Subcategoria", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "layers", habilita: "compras",
    summ: "Último nível (opcional) da classificação mercadológica — cada subcategoria pertence a uma categoria.",
    oque: "Cadastra <strong>subcategorias</strong>, último nível da classificação mercadológica, vinculadas a uma seção e a uma categoria.",
    passos: [
      "Acesse a rotina <strong>569</strong> e clique em cadastrar nova subcategoria.",
      "Informe o código da seção e o código da categoria aos quais a subcategoria está vinculada.",
      "Informe código e descrição da subcategoria.",
      "Clique em \"Avançar\" e defina se será enviada ao e-commerce.",
      "Clique em \"Concluir\" e confirme."
    ],
    quando: "Use quando a categoria ainda não for granular o suficiente — é o nível mais fino da classificação mercadológica disponível no Winthor.",
    inputs: ["Seção e categoria vinculadas, código e descrição da subcategoria"],
    outputs: ["Subcategoria cadastrada, disponível para vincular a produtos"],
    dicas: ["Na edição, apenas o campo de descrição pode ser alterado — para mudar seção ou categoria vinculada, é preciso cadastrar uma nova subcategoria."],
    fonte: "https://www.youtube.com/watch?v=YPoQ3MYtta0",
    tdn: null
  },
  {
    numero: "512", nome: "Cadastrar Ramos de Atividade", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "briefcase", habilita: "base",
    summ: "Cadastra os ramos de atividade dos clientes (ex.: farmácia, mercado), usados posteriormente no cadastro de cliente.",
    oque: "Cadastra os <strong>ramos de atividade</strong> conforme os segmentos de atuação da empresa cliente — posteriormente associados ao cadastro de cliente (rotina 302).",
    passos: [
      "Acesse a rotina <strong>512</strong> e pesquise (a base padrão já vem com seis ramos cadastrados).",
      "Clique em \"Incluir\" e informe o código do ramo (não é gerado automaticamente — verifique códigos já existentes antes de escolher um).",
      "Informe a descrição e, opcionalmente, o código do ramo de atividade principal (para criar hierarquia entre ramos).",
      "Informe um percentual de acréscimo ou desconto, se desejar aplicá-lo automaticamente aos pedidos desse ramo (valor positivo = acréscimo; negativo = desconto).",
      "Confirme o cadastro."
    ],
    quando: "Use ao estruturar a segmentação de clientes por tipo de negócio. Vale notar: hoje a rotina 561 (Política de Desconto) oferece uma forma mais flexível e centralizada de gerenciar acréscimos/descontos — usar o percentual direto no ramo de atividade dificulta a auditoria centralizada de descontos.",
    inputs: ["Código (manual) e descrição do ramo", "Ramo principal (opcional)", "Percentual de acréscimo/desconto (opcional)"],
    outputs: ["Ramo de atividade cadastrado, disponível para vincular a clientes"],
    dicas: ["Prefira centralizar descontos na rotina 561 (Política de Desconto) em vez de usar o percentual direto aqui — facilita auditoria e manutenção."],
    fonte: "https://www.youtube.com/watch?v=287r_ebavMU",
    tdn: null
  },
  {
    numero: "555", nome: "Cadastrar Distribuição", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "shuffle", habilita: "compras",
    summ: "Define o tipo de separação (por pedido ou por rua/carregamento), que determina o fluxo da expedição.",
    oque: "O <strong>tipo de separação</strong> escolhido aqui impacta diretamente o fluxo da expedição: separação <strong>por pedido</strong> (cada pedido é separado, tem corte lançado e é faturado individualmente) ou <strong>por rua/carregamento</strong> (vários pedidos são consolidados num mapa único de separação).",
    passos: [
      "Acesse a rotina <strong>555</strong> e clique em \"Incluir\".",
      "Informe o código (alfanumérico) e a descrição da distribuição.",
      "Escolha o tipo de separação: por pedido ou por rua/carregamento.",
      "Confirme o cadastro."
    ],
    quando: "Use ao definir o modelo de expedição da empresa. Separação por pedido: emite mapa na 931, lança corte na 932, monta carregamento na 901 e fatura na 1402. Separação por rua/carregamento: monta carregamento na 901, emite mapa na 902, lança corte na 1401 e fatura na 1402.",
    inputs: ["Código, descrição e tipo de separação"],
    outputs: ["Distribuição cadastrada, definindo o fluxo de expedição a ser seguido"],
    dicas: ["A escolha do tipo de separação não é apenas um detalhe de cadastro — ela determina qual conjunto de rotinas o time de expedição vai usar no dia a dia."],
    fonte: "https://www.youtube.com/watch?v=Dfu96flhl_s",
    tdn: null
  },
  {
    numero: "582", nome: "Cadastrar Gerentes", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "users", habilita: "vendas",
    summ: "Cadastra gerentes (locais, regionais, nacionais) e diretores, com hierarquia entre tipos.",
    oque: "Cadastra os <strong>gerentes</strong> da estrutura comercial, com tipos hierárquicos: gerente local, gerente regional, gerente nacional e diretor.",
    passos: [
      "Acesse a rotina <strong>582</strong> e clique em \"Incluir\" (o código é sequencial automático).",
      "Escolha o tipo (local, regional, nacional ou diretor) e informe o nome do gerente.",
      "Se a empresa trabalha com débito/crédito em conta corrente ou comissão para o gerente, cadastre-o também como RCA (vendedor) e informe o código no campo correspondente, marcando \"Usa Débito e Crédito\".",
      "Informe o gerente superior, se houver (a lista respeita a hierarquia de tipos).",
      "CPF e e-mail são opcionais. Confirme o cadastro."
    ],
    quando: "Use ao estruturar a hierarquia comercial da empresa — a marcação de débito/crédito só fica disponível depois que o gerente também existe como RCA no sistema, então planeje esse vínculo antes de tentar habilitar comissão/conta corrente para ele.",
    inputs: ["Tipo de gerente, nome, gerente superior", "Código de RCA vinculado (se usar débito/crédito ou comissão)"],
    outputs: ["Gerente cadastrado, disponível na hierarquia comercial"],
    dicas: ["Sem um RCA vinculado, não é possível habilitar débito/crédito ou comissão para o gerente — o sistema só gerencia esses conceitos em nível de vendedor/RCA."],
    fonte: "https://www.youtube.com/watch?v=0zgy2ALJLy4",
    tdn: null
  },
  {
    numero: "516", nome: "Cadastrar Supervisores", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "users", habilita: "vendas",
    summ: "Cadastra supervisores de vendas, vinculados a um gerente e, opcionalmente, a um RCA para fins de comissão/conta corrente.",
    oque: "Cadastra <strong>supervisores</strong> de vendas — um nível hierárquico abaixo do gerente. O campo \"Regional\" funciona como uma equipe/time de vendas.",
    passos: [
      "Acesse a rotina <strong>516</strong> e clique em \"Incluir\" (código automático).",
      "Informe o nome do supervisor e a Regional (equipe de vendas).",
      "Se a empresa trabalha com débito/crédito ou comissão para o supervisor, informe o código do RCA vinculado.",
      "Informe o código do gerente ao qual o supervisor está vinculado (e, raramente usado, o código do coordenador).",
      "Preencha data de admissão/demissão, percentual de comissão e tipo (interno/CLT ou pessoa jurídica).",
      "Confirme o cadastro."
    ],
    quando: "Use ao estruturar times de venda com supervisão intermediária entre RCA e gerente. Assim como no cadastro de gerente, débito/crédito e comissão só funcionam vinculados a um código de RCA.",
    inputs: ["Nome, Regional, gerente vinculado", "Código de RCA (se usar débito/crédito ou comissão)"],
    outputs: ["Supervisor cadastrado, disponível na hierarquia comercial"],
    dicas: ["O campo \"Código do Coordenador\" é raramente usado — a hierarquia padrão do Winthor tem só três níveis: gerente, supervisor e RCA."],
    fonte: "https://www.youtube.com/watch?v=9XYVOWPxZt8",
    tdn: null
  },
  {
    numero: "517", nome: "Cadastrar Vendedores (RCA)", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "users", habilita: "vendas",
    summ: "Cadastra os vendedores/RCAs — uma das rotinas mais importantes do setor comercial, com várias abas de configuração.",
    oque: "Cadastra os <strong>vendedores (RCA)</strong> — código não é gerado automaticamente, então precisa ser definido manualmente. É uma das rotinas mais ricas do setor comercial, com abas de informações básicas, dados bancários, endereços, numeradores, venda, comissão, força de venda, informações adicionais, conexões, filial e financeiro.",
    passos: [
      "Acesse a rotina <strong>517</strong> e clique em \"Incluir\".",
      "Informe o código do RCA, nome e o supervisor ao qual está vinculado.",
      "Selecione o monitor de venda (área de atuação: atacado, distribuidor, farmacêutico, hospitalar etc.) e, se aplicável, a distribuição (rotina 555).",
      "Preencha dados cadastrais (pessoa física/jurídica, regime tributário para PJ).",
      "Defina o status de bloqueio (e o motivo, se bloqueado) e se o RCA será exportado para o autoatendimento/força de vendas.",
      "Confirme o cadastro."
    ],
    quando: "Use ao contratar ou remanejar vendedores — o cadastro correto do RCA é pré-requisito para praticamente todo o fluxo de vendas (pedidos, comissão, força de vendas).",
    inputs: ["Código, nome, supervisor, monitor de venda, distribuição, dados cadastrais"],
    outputs: ["RCA cadastrado, disponível para digitar pedidos, apurar comissão e usar a força de vendas"],
    dicas: ["A rotina permite transferir RCA entre supervisores diretamente por aqui, sem precisar editar cada cadastro individualmente."],
    fonte: "https://www.youtube.com/watch?v=v6Xzadq-cxg",
    tdn: null
  },
  {
    numero: "523", nome: "Cadastrar Planos de Pagamento (Cliente)", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "creditCard", habilita: "vendas",
    summ: "Cadastra os planos de pagamento oferecidos aos clientes: à vista, parcelado, dia fixo ou variável.",
    oque: "Cadastra os <strong>planos de pagamento</strong> disponíveis para os clientes, em quatro tipos: <strong>à vista</strong>, <strong>parcelado</strong> (por quantidade de dias entre parcelas), <strong>dia fixo</strong> (vencimento sempre no mesmo dia do mês, com dias de carência) e <strong>variável</strong> (o vendedor escolhe as datas dentro de regras pré-definidas).",
    passos: [
      "Acesse a rotina <strong>523</strong> e clique em \"Incluir\" (código não é automático — verifique códigos já usados).",
      "Informe a descrição do plano e escolha o tipo (à vista, parcelado, dia fixo ou variável).",
      "Para parcelado: informe a quantidade de dias entre cada parcela (o sistema calcula o prazo médio automaticamente).",
      "Para dia fixo: informe a data de vencimento (dia do mês), quantidade de parcelas e dias de carência (funciona como o fechamento de fatura de cartão de crédito).",
      "Para variável: estabeleça os parâmetros que limitam as datas que o vendedor pode escolher.",
      "Defina se o plano é restrito a uma filial ou multifilial, e confirme."
    ],
    quando: "Use ao estruturar as condições de pagamento oferecidas aos clientes. <strong>Não altere os planos \"À Vista\" e \"Bonificação\"</strong> pré-cadastrados — eles são usados internamente pelo sistema e precisam ser mantidos.",
    inputs: ["Descrição, tipo de plano, dias/parcelas/carência conforme o tipo escolhido", "Filial ou multifilial"],
    outputs: ["Plano de pagamento cadastrado, disponível na digitação de pedidos de venda (rotina 316)"],
    dicas: ["No dia fixo, dias de carência funciona como corte de fatura de cartão: vendas antes do corte vencem no próximo ciclo; depois do corte, vencem no ciclo seguinte."],
    fonte: "https://www.youtube.com/watch?v=K81bE_q1K88",
    tdn: null
  },
  {
    numero: "256", nome: "Cadastrar Parcelas de Pagamento (Fornecedor)", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "creditCard", habilita: "compras",
    summ: "Cadastra os planos de pagamento de fornecedores (equivalente à rotina 523, mas para o lado de compras).",
    oque: "Cadastra os planos de pagamento de <strong>fornecedores</strong> — o equivalente à rotina 523, mas para o contas a pagar em vez do contas a receber. Depois de cadastrados aqui, os planos são vinculados ao fornecedor na rotina 202.",
    passos: [
      "Acesse a rotina <strong>256</strong> e clique em \"Incluir\" (código automático).",
      "Informe a descrição e escolha o tipo: <strong>à vista</strong>, <strong>prazo fixo</strong> ou <strong>prazo determinado</strong>.",
      "Para prazo fixo: informe a quantidade de parcelas e o dia-base (ex.: 5 parcelas, todas vencendo no dia 15 dos meses seguintes).",
      "Para prazo determinado: informe a quantidade de parcelas e, na caixa lateral, o intervalo de dias e o peso (%) de cada parcela — a soma dos pesos deve totalizar 100%.",
      "Defina se a diferença de arredondamento entre parcelas é lançada na primeira ou na última parcela.",
      "Confirme o cadastro."
    ],
    quando: "Use ao negociar e formalizar as condições de pagamento com um fornecedor — o plano cadastrado aqui será vinculado ao fornecedor específico na rotina 202.",
    inputs: ["Descrição, tipo de plano (à vista/prazo fixo/prazo determinado)", "Quantidade de parcelas, dia-base ou intervalo e peso de cada parcela"],
    outputs: ["Plano de pagamento de fornecedor cadastrado, disponível para vínculo na rotina 202"],
    dicas: ["No prazo determinado, confira sempre se a soma dos pesos das parcelas fecha em 100% — é um erro comum de digitação."],
    fonte: "https://www.youtube.com/watch?v=0s6hKbG0etU",
    tdn: null
  },
  {
    numero: "519", nome: "Cadastrar Regiões de Venda", nivel: "ASSOCIATE", categoria: "cadastros_comercial", icon: "mapPin", habilita: "vendas",
    summ: "Define regiões que funcionam tanto como área logística quanto como tabela de preço, vinculadas a clientes através das praças.",
    oque: "A <strong>região</strong> tem duplo papel: <strong>logístico</strong> (área geográfica que agrupa clientes, através das praças) e <strong>comercial</strong> (funciona como tabela de preço) — mas o papel comercial só vale quando o sistema está parametrizado para precificação por região, e não por embalagem (parâmetro 2257 da rotina 132).",
    passos: [
      "Acesse a rotina <strong>519</strong> e visualize como os clientes estão vinculados às regiões, através das praças.",
      "Clique em \"Incluir\" para uma nova região e informe código e descrição.",
      "Vincule a região à tabela de preço correspondente, se a precificação por região estiver ativa.",
      "Confirme o cadastro.",
      "Vincule praças a essa região na rotina 572."
    ],
    quando: "Use ao estruturar a base logística e comercial de clientes por área geográfica. Ao montar um carregamento para atender uma região, o sistema identifica a qual região o cliente pertence através da sua praça — e, se a precificação for por região, aplica a tabela de preço correspondente automaticamente.",
    inputs: ["Código, descrição da região", "Tabela de preço vinculada (se precificação por região)"],
    outputs: ["Região cadastrada, disponível para vincular praças (rotina 572)"],
    dicas: ["Confirme o parâmetro 2257 da rotina 132 antes de assumir que a região está funcionando como tabela de preço — se o sistema estiver configurado para precificação por embalagem, a região atua só no papel logístico."],
    fonte: "https://www.youtube.com/watch?v=laXcJug-wYQ",
    tdn: null
  },
  {
    numero: "302", nome: "Cadastrar Clientes", nivel: "ASSOCIATE", categoria: "cadastros_clientes", icon: "users", habilita: "vendas",
    summ: "Cadastra os clientes, incluindo o conceito de cliente principal para formar grupos econômicos com bloqueio e limite de crédito compartilhados.",
    oque: "Cadastra os clientes da empresa. Um conceito importante aqui é o <strong>cliente principal</strong>: ao eleger um cliente como principal, todos os demais vinculados a ele passam a formar um <strong>grupo econômico</strong>, com comportamentos configuráveis de bloqueio e limite de crédito compartilhado.",
    passos: [
      "Acesse a rotina <strong>302</strong> e clique em novo registro — o código do cliente costuma ser gerado automaticamente (parâmetro 1423 da rotina 132).",
      "Informe razão social, nome fantasia, tipo de pessoa (física/jurídica) e CNPJ/CPF.",
      "Informe rede de clientes (opcional, cadastrada aqui ou na rotina 345) e o ramo de atividade (rotina 512).",
      "Se este cliente fizer parte de um grupo econômico, informe o cliente principal.",
      "Complete os demais dados cadastrais e confirme."
    ],
    quando: "Use ao cadastrar um novo cliente. Se a empresa trabalha com grupos econômicos, vale configurar antes os parâmetros da rotina 132: o <strong>2845</strong> bloqueia automaticamente os clientes vinculados quando o cliente principal é bloqueado; o <strong>3908</strong> estende o bloqueio a todo o grupo quando qualquer cliente dele é bloqueado; e o <strong>2553</strong> permite considerar o limite de crédito do cliente principal e dos vinculados em conjunto.",
    inputs: ["Razão social, nome fantasia, CNPJ/CPF, ramo de atividade", "Cliente principal (se aplicável)"],
    outputs: ["Cliente cadastrado, disponível para pedidos de venda, análise de crédito e faturamento"],
    dicas: ["<strong>Não exclua</strong> os cadastros \"Consumidor Final 1, 2 e 3\" — são usados internamente pela operação de autoatendimento.", "A partir do menu de ações do cliente é possível cadastrar contatos, sócios, referências comerciais, tabela de preço, múltiplos RCAs vinculados e muito mais — vale explorar essas opções conforme a necessidade."],
    fonte: "https://www.youtube.com/watch?v=3tl9q0ue7Q4",
    tdn: null
  },
  {
    numero: "1203", nome: "Extrato de Cliente / Alterar Limite de Crédito", nivel: "ASSOCIATE", categoria: "cadastros_clientes", icon: "clipboard", habilita: "vendas",
    summ: "Apresenta o histórico financeiro completo do cliente e permite alterar limite de crédito, plano de pagamento e cobrança.",
    oque: "Rotina complementar ao cadastro de cliente, muito usada pelo setor de crédito e cobrança — apresenta todo o <strong>histórico financeiro</strong> do cliente (financeiro, extrato, histórico de alterações, cobrança, cheques devolvidos, perdas, vendas dos últimos 12 meses, entre outras abas) e permite alterar limite de crédito, plano de pagamento e cobrança.",
    passos: [
      "Acesse a rotina <strong>1203</strong> e informe a Filial (campo obrigatório — várias informações do cliente são vinculadas à filial).",
      "Use os demais filtros conforme necessário: supervisor, RCA, cidade, apenas clientes com solicitação de análise de crédito, apenas com cheque devolvido, apenas com bloqueio na Serasa/CENPROT, entre outros.",
      "Clique em \"Pesquisar\" — a legenda de cores indica: vermelho (solicitação de análise de crédito), azul (cheques devolvidos em aberto), lilás (excluídos), verde (bloqueados), preto (normal).",
      "Selecione o cliente e clique em \"Visualizar Dados do Cliente\" para abrir o detalhamento.",
      "Para alterar o limite: clique em \"Alterar Limite\" — é possível desbloquear manualmente o cliente (respeitando as permissões da rotina 530) e ajustar o limite de crédito, plano de pagamento e cobrança."
    ],
    quando: "Use como ferramenta central do setor de crédito e cobrança — tanto para consultar o histórico completo de um cliente antes de uma decisão comercial, quanto para ajustar limite, plano de pagamento ou cobrança quando a condição do cliente mudar.",
    inputs: ["Filial (obrigatório)", "Filtros de cliente (supervisor, RCA, cidade, status)"],
    outputs: ["Extrato financeiro completo do cliente", "Limite de crédito, plano de pagamento e cobrança atualizados"],
    dicas: ["O bloqueio automático de um cliente pode vir de regras de inadimplência, quantidade de cheques devolvidos ou período de inatividade — antes de desbloquear manualmente, vale entender qual regra disparou o bloqueio."],
    fonte: "https://www.youtube.com/watch?v=DN4qy59_jyY",
    tdn: null
  },
  {
    numero: "308", nome: "Cadastrar Condições Comerciais do Cliente", nivel: "ASSOCIATE", categoria: "cadastros_clientes", icon: "creditCard", habilita: "vendas",
    summ: "Define desconto comercial, desconto financeiro (com três formas de concessão) e prazo adicional por cliente.",
    oque: "Parametriza condições comerciais específicas por cliente: <strong>desconto comercial</strong> (aparece na NF e no contas a receber), <strong>desconto financeiro</strong> (só no contas a receber, com três formas de concessão) e <strong>prazo adicional</strong> (dias somados a todas as parcelas geradas no faturamento).",
    passos: [
      "Acesse a rotina <strong>308</strong> e pesquise por código do cliente, CNPJ, supervisor, RCA ou praça.",
      "Selecione o cliente na grade de resultados.",
      "Informe o percentual de desconto comercial (sai na NF e no contas a receber).",
      "Informe o percentual de desconto financeiro e escolha a forma de concessão: só no pagamento à vista (mesma data do vencimento), até a data de vencimento (pagamento antecipado), ou com X dias antes/depois do vencimento (valor positivo = depois, negativo = antes).",
      "Informe o prazo adicional em dias, se aplicável, e confirme."
    ],
    quando: "Use ao negociar condições comerciais diferenciadas para um cliente específico. O prazo adicional é cumulativo: se o cliente tem parcelas de 7/14/21 dias e um prazo adicional de 3 dias, as parcelas passam a vencer em 10/17/24 dias.",
    inputs: ["Cliente", "Percentual de desconto comercial e/ou financeiro", "Forma de concessão do desconto financeiro", "Prazo adicional (dias)"],
    outputs: ["Condições comerciais do cliente atualizadas, aplicadas automaticamente nos próximos pedidos"],
    dicas: ["Desconto comercial reduz o valor da NF; desconto financeiro reduz só o contas a receber — confirme com o time comercial qual dos dois é o combinado antes de configurar, para não gerar divergência fiscal."],
    fonte: "https://www.youtube.com/watch?v=hGK-gM2Ztlo",
    tdn: null
  },
  {
    numero: "3324", nome: "Cadastrar Endereço de Entrega", nivel: "ASSOCIATE", categoria: "cadastros_clientes", icon: "mapPin", habilita: "vendas",
    summ: "Cadastra múltiplos endereços de entrega para um mesmo cliente, além do endereço único da rotina 302.",
    oque: "Complementa a rotina 302 — enquanto o cadastro de cliente tem apenas um campo de endereço, esta rotina permite cadastrar <strong>vários endereços de entrega</strong> para o mesmo cliente.",
    passos: [
      "Acesse a rotina <strong>3324</strong> e clique em cadastrar novo endereço.",
      "Informe nome e e-mail do recebedor, o código do cliente e, opcionalmente, o código da praça.",
      "Digite o CEP e clique no botão de busca — a rotina preenche o endereço automaticamente.",
      "Complete complemento, código da cidade e demais campos (opcionais).",
      "Clique em \"Concluir\" e confirme."
    ],
    quando: "Use quando um cliente recebe mercadoria em mais de um endereço. Atenção ao parâmetro <strong>3922</strong> da rotina 132 (\"Utilizar tributação por endereço de entrega\"): marcado como \"Sim\", a tributação do pedido considera a UF do endereço de entrega cadastrado aqui; marcado como \"Não\", considera a UF do cadastro principal do cliente (rotina 302).",
    inputs: ["Cliente", "Dados do endereço de entrega (CEP, complemento, cidade)"],
    outputs: ["Endereço de entrega cadastrado, disponível para seleção nos pedidos de venda"],
    dicas: ["Se a tributação do pedido parecer estar considerando a UF errada, o primeiro lugar a checar é o parâmetro 3922 da rotina 132."],
    fonte: "https://www.youtube.com/watch?v=OWj-YJ6ZbXM",
    tdn: null
  },
  {
    numero: "313", nome: "Conferir Lista de Clientes por RCA", nivel: "ASSOCIATE", categoria: "cadastros_clientes", icon: "clipboard", habilita: "vendas",
    summ: "Relatório de clientes com diversos filtros de status, atividade e vínculo com RCA/região/rota, para conferência e auditoria da carteira.",
    oque: "Rotina de relatório que cruza informações de clientes e seus RCAs, com muitos filtros: bloqueio, status de atividade (ativos, inativos, sem compra), tipo de contribuinte, tipo de pessoa, cobrança, região, praça, rota, ramo de atividade, entre outros.",
    passos: [
      "Acesse a rotina <strong>313</strong> e configure os filtros desejados nas abas F3 e F4 (tipo de bloqueio, status de atividade, tipo de contribuinte, supervisor, RCA, região, praça, rota, ramo de atividade).",
      "Defina a ordenação do relatório (sequência de entrega, UF, razão social, nome fantasia, endereço, cidade, bairro).",
      "Escolha o tipo de relatório baseado nas seleções feitas.",
      "Clique em \"Imprimir\"."
    ],
    quando: "Use para conferir e auditar a carteira de clientes de um RCA, ou para identificar clientes inativos (sem pedido no período) versus clientes \"sem compra\" (com pedido, mas cancelado) — uma distinção importante para ações comerciais direcionadas.",
    inputs: ["Filtros de status, atividade, RCA, região, rota etc."],
    outputs: ["Relatório de clientes por RCA, no formato e ordenação escolhidos"],
    dicas: ["\"Cliente inativo\" (sem nenhum pedido no período) é diferente de \"cliente sem compra\" (teve pedido, mas foi cancelado) — use essa distinção para direcionar ações comerciais diferentes."],
    fonte: "https://www.youtube.com/watch?v=jRuF9g5LI7I",
    tdn: null
  },
  {
    numero: "202", nome: "Cadastrar Fornecedor/Transportadora", nivel: "ASSOCIATE", categoria: "cadastros_clientes", icon: "briefcase", habilita: "compras",
    summ: "Cadastro completo de fornecedores, com seções de informações gerais, compras, financeiro e tributos que alimentam automaticamente o pedido de compra.",
    oque: "Cadastra fornecedores (e transportadoras), organizados em grupos de campos: <strong>Informações Gerais</strong>, <strong>Compras</strong>, <strong>Financeiro</strong> e <strong>Tributos</strong> — cada grupo dividido em seções. Os dados da seção \"Pedido de Compra\" são lidos automaticamente pela rotina 220 ao selecionar o fornecedor.",
    passos: [
      "Acesse a rotina <strong>202</strong> e clique em \"Cadastrar Fornecedor\" (o código costuma ser gerado automaticamente, conforme o parâmetro 385 da rotina 132).",
      "Em \"Informações Gerais\": preencha razão social, tipo de pessoa, CNPJ/CPF, nome fantasia, inscrição estadual, endereço, contato (telefone obrigatório) e dados bancários. Informe também o comprador vinculado (classificação).",
      "Em \"Compras\": configure se os pedidos são emitidos na unidade de venda ou master, regime Simples Nacional, entrega antecipada, fator de conversão, geração de pedido a partir de XML, tipo de frete padrão, prazo de entrega (usado no cálculo de sugestão de compra) e plano de pagamento.",
      "Em \"Tributos\": preencha, com apoio do setor fiscal, as configurações de devolução, crédito presumido, ICMS/IPI na entrada, contas gerenciais para retenções e parâmetros de PIS/COFINS, CFAS, substituição tributária e Suframa.",
      "Em \"Parâmetros\": defina se os tributos de PIS/COFINS e ICMS virão da rotina 212, usados na entrada automática de XML (rotina 1321).",
      "Confirme o cadastro."
    ],
    quando: "Use ao cadastrar um novo fornecedor ou transportadora — é pré-requisito para emitir pedidos de compra (rotina 220) e para a entrada automática de NF por XML (rotina 1321), já que vários campos daqui alimentam esses processos automaticamente.",
    inputs: ["Dados cadastrais, bancários e fiscais do fornecedor", "Configurações de pedido de compra e tributação"],
    outputs: ["Fornecedor cadastrado, disponível para pedidos de compra e entrada de mercadoria"],
    dicas: ["Preencha a seção \"Pedido de Compra\" com atenção — prazo de entrega e valor mínimo de pedido alimentam diretamente o cálculo de sugestão de compra (rotina 220).", "Os campos de tributos devem ser preenchidos com apoio do setor fiscal — erros aqui se propagam para todas as entradas de mercadoria desse fornecedor."],
    fonte: "https://www.youtube.com/watch?v=bEMv0AovOEI",
    tdn: null
  },
  {
    numero: "204", nome: "Cadastrar Unidades", nivel: "ASSOCIATE", categoria: "cadastros_produto", icon: "package", habilita: "compras",
    summ: "Cadastra as unidades de medida vinculadas aos produtos — sigla e descrição precisam ser diferentes para evitar erro no SPED.",
    oque: "Cadastra as <strong>unidades de medida</strong> usadas pelo sistema, vinculadas aos produtos e representando como a empresa compra, armazena e vende (unidade, caixa, quilo, litro etc.).",
    passos: [
      "Acesse a rotina <strong>204</strong> e clique em novo registro.",
      "Informe a sigla, a descrição e a unidade de medida para emissão de CT-e.",
      "Confirme o cadastro.",
      "Use \"Manutenção de Registro\" e pesquise sem filtro para ver todas as unidades já cadastradas (a base padrão já vem com várias)."
    ],
    quando: "Use ao criar uma nova unidade de medida que ainda não existe na base. <strong>Atenção:</strong> sigla e descrição precisam ser diferentes entre si — se forem iguais, o sistema pode apresentar problemas na geração do SPED.",
    inputs: ["Sigla, descrição e unidade de medida para CT-e"],
    outputs: ["Unidade de medida cadastrada, disponível para vincular a produtos (rotina 203)"],
    dicas: ["Antes de criar uma unidade nova, confira a lista já cadastrada — a base padrão do Winthor já cobre a maioria dos casos comuns."],
    fonte: "https://www.youtube.com/watch?v=dNlVnrPRvjA",
    tdn: null
  },
  {
    numero: "559", nome: "Cadastrar Linha de Produtos", nivel: "ASSOCIATE", categoria: "cadastros_produto", icon: "layers", habilita: "compras",
    summ: "Segmenta o mix de produtos por linha, usada em campanhas comerciais, políticas de desconto e relatórios.",
    oque: "Cadastro auxiliar ao cadastro de produto — a <strong>linha</strong> é uma das formas de segmentar o mix, usada na criação de campanhas comerciais, campanhas de desconto e relatórios de gestão.",
    passos: [
      "Acesse a rotina <strong>559</strong> e clique em novo registro (o código é gerado automaticamente).",
      "Informe a descrição da linha de produto.",
      "Vincule a uma filial específica, se aplicável, e defina o prazo máximo de pagamento para vendas dessa linha.",
      "Adicione observação, se necessário, e salve."
    ],
    quando: "Use ao estruturar segmentações de mix por linha de produto — útil quando a empresa quer criar políticas comerciais ou relatórios específicos por linha, além da classificação mercadológica padrão (departamento/seção/categoria/subcategoria).",
    inputs: ["Descrição da linha, filial (opcional), prazo máximo de pagamento"],
    outputs: ["Linha de produto cadastrada, disponível para vincular a produtos"],
    dicas: ["Linha de produto é uma segmentação independente da classificação mercadológica (departamento/seção) — pode ser combinada com ela para relatórios mais ricos."],
    fonte: "https://www.youtube.com/watch?v=_GGvDsmodIM",
    tdn: null
  },
  {
    numero: "564", nome: "Cadastrar Marcas de Produtos", nivel: "ASSOCIATE", categoria: "cadastros_produto", icon: "bookmark", habilita: "compras",
    summ: "Segmenta o mix de produtos por marca, usada em relatórios e políticas comerciais, com campos de integração para e-commerce.",
    oque: "Cadastra <strong>marcas</strong> de produtos, usadas para segmentar o mix em relatórios e políticas comerciais. Os três primeiros campos da tela são usados na integração com e-commerce.",
    passos: [
      "Acesse a rotina <strong>564</strong> e clique em novo registro.",
      "Informe o código da marca — não é gerado automaticamente.",
      "Informe a descrição e defina se a marca está ativa ou não.",
      "Salve o cadastro."
    ],
    quando: "Use ao estruturar a segmentação de produtos por marca, especialmente se a empresa opera e-commerce (os primeiros campos da tela alimentam essa integração).",
    inputs: ["Código (manual) e descrição da marca", "Status ativo/inativo"],
    outputs: ["Marca cadastrada, disponível para vincular a produtos"],
    dicas: ["Como o código não é automático, verifique códigos já usados antes de cadastrar uma marca nova, para evitar conflito."],
    fonte: "https://www.youtube.com/watch?v=i332grCi8ow",
    tdn: null
  },
  {
    numero: "203", nome: "Cadastrar Produto", nivel: "ASSOCIATE", categoria: "cadastros_produto", icon: "package", habilita: "compras",
    summ: "Uma das rotinas mais importantes do sistema — cadastro completo de produtos, com grupos de campos gerais, compra/venda, tributos e logística.",
    oque: "Rotina central de <strong>cadastro e manutenção de produtos</strong>. A tela de cadastro é dividida em grupos (Informações Gerais, Compra e Venda, Tributos e Logística), cada um subdividido em seções (descrição, embalagem, peso etc.).",
    passos: [
      "Acesse a rotina <strong>203</strong> — use os botões de Ativos/Inativos/Todos ou a caixa de busca (que filtra em todos os campos exibidos, diferenciando maiúsculas de minúsculas) para localizar produtos.",
      "Clique em \"Cadastrar Produto\" para um novo registro — o código pode ser automático (parâmetro 1386 da rotina 132, sequencial da rotina 532) ou manual.",
      "Preencha o grupo \"Informações Gerais\": descrição, peso bruto/líquido, NCM, códigos de barra (unidade tributável, venda e master), código de fábrica, código do produto master e código do produto principal (usado para formar famílias de produtos com mesmo custo/preço, mas características diferentes).",
      "Avance para \"Compra e Venda\": múltiplo de venda, venda bonificada, envio à força de vendas, permissão de venda fracionada (se marcada, configure o parâmetro 1430 da rotina 132 para casas decimais no estoque).",
      "Complete \"Tributos\" e \"Logística\", clicando em \"Avançar\" a cada grupo — a rotina bloqueia o avanço se algum campo obrigatório do grupo atual não estiver preenchido.",
      "Confirme o cadastro. Produtos só podem ser inativados se não tiverem mais estoque."
    ],
    quando: "Use ao cadastrar qualquer novo produto no sistema — é pré-requisito para compra, venda, estoque e praticamente todos os processos operacionais. As \"Ações Relacionadas\" no cadastro dão acesso rápido a rotinas complementares: 238 (dados por filial), 286 (consulta), 282 (endereçamento), 297 (produtos similares), 3332 (controle de venda) e 284 (palavras-chave).",
    inputs: ["Descrição, peso, NCM, códigos de barra", "Dados de compra/venda, tributação e logística"],
    outputs: ["Produto cadastrado, disponível para compra, venda e controle de estoque"],
    dicas: ["Se código do produto master e código do produto principal não forem informados, o sistema repete automaticamente o próprio código do produto nesses dois campos — normal na maioria dos casos, só diferem em cenários de conversão de embalagem ou família de produtos."],
    fonte: "https://www.youtube.com/watch?v=6xUHZHVvl0w",
    tdn: null
  },
  {
    numero: "282", nome: "Informar Dados Logísticos do Produto", nivel: "ASSOCIATE", categoria: "cadastros_produto", icon: "truck", habilita: "compras",
    summ: "Complementa o cadastro de produto com dados de armazenagem: endereçamento (WMS), paletização e ponto de reposição.",
    oque: "Rotina complementar à 203 — <strong>não permite cadastrar produto novo</strong>, apenas complementar produtos já existentes com dados logísticos: código de fábrica, peso, ponto de reposição, uso de WMS, endereçamento (unidade de apanha e unidade master) e paletização.",
    passos: [
      "Acesse a rotina <strong>282</strong> e use \"Manutenção de Registro\" — pesquisar sem filtro traz todos os produtos.",
      "Dê duplo clique no produto desejado para abrir a tela de alteração.",
      "Preencha peso bruto, ponto de reposição, uso de WMS, endereçamento da unidade de apanha e da unidade master, e dados de paletização.",
      "Salve — se o endereço de apanha já estiver ocupado por outro produto (e o parâmetro 1892 da rotina 132 estiver marcado como \"Sim\"), o sistema recusa e avisa.",
      "Se o endereço ainda não existir, cadastre-o antes na rotina 1133."
    ],
    quando: "Use ao estruturar a operação logística/WMS de um produto — código, descrição, embalagem e unidade de venda não podem ser alterados aqui (só na rotina 203).",
    inputs: ["Produto já cadastrado (rotina 203)", "Dados de peso, endereçamento e paletização"],
    outputs: ["Dados logísticos do produto atualizados"],
    dicas: ["Se o sistema recusar um endereço por já estar ocupado, verifique o parâmetro 1892 da rotina 132 — ele controla se a validação de endereço duplicado está ativa."],
    fonte: "https://www.youtube.com/watch?v=wb9-D6yYwOs",
    tdn: null
  },
  {
    numero: "292", nome: "Cadastrar Embalagem", nivel: "ASSOCIATE", categoria: "cadastros_produto", icon: "package", habilita: "compras",
    summ: "Cadastra embalagens de venda por produto e filial (ex.: caixa com 12 unidades), com fator de conversão para baixa de estoque.",
    oque: "Rotina importante para o segmento de varejo — cadastra <strong>embalagens de venda</strong> por produto, sempre vinculadas a uma filial específica (o mesmo produto pode ter embalagens diferentes em filiais diferentes).",
    passos: [
      "Acesse a rotina <strong>292</strong> e clique em \"Incluir\".",
      "Informe a filial, o código do produto e a descrição da embalagem (ex.: \"Caixa com 12 unidades\").",
      "Informe a unidade de venda e o <strong>fator de conversão</strong> — quantas unidades de estoque saem quando a embalagem é vendida (ex.: 12, para uma caixa com 12 unidades).",
      "Preencha descrição resumida para cupom fiscal (se em branco, usa a descrição do produto), peso bruto/líquido e código de barra (manual ou gerado automaticamente pelo padrão escolhido).",
      "Defina as origens de venda onde a embalagem fica disponível (telemarketing, balcão, frente de caixa, força de vendas, pronta entrega), tipo de embalagem (peso ou unidade) e se permite multiplicar quantidade no checkout.",
      "Confirme o cadastro."
    ],
    quando: "Use ao estruturar as unidades de venda de um produto para o varejo — o fator de conversão é o coração da rotina: ele garante que o estoque baixe corretamente independentemente da embalagem vendida no PDV. Se a operação usa frente de caixa com balança e etiquetas de preço, veja também a rotina 2014.",
    inputs: ["Filial, produto, descrição da embalagem", "Unidade de venda e fator de conversão", "Origens de venda habilitadas"],
    outputs: ["Embalagem cadastrada, disponível nas rotinas de venda/PDV (2075) para aquele produto e filial"],
    dicas: ["Errar o fator de conversão é um dos problemas mais comuns de divergência de estoque no varejo — sempre confira esse valor com atenção redobrada."],
    fonte: "https://www.youtube.com/watch?v=jqwRpkGaw6E",
    tdn: null
  },
  {
    numero: "2014", nome: "Cadastrar Embalagens (Autosserviço)", nivel: "ASSOCIATE", categoria: "cadastros_produto", icon: "package", habilita: "compras", segmentos: ["varejo"],
    summ: "Cadastro de embalagens do canal autosserviço/varejo — gera código de barras (EAN13/EAN8), integra com balança e frente de caixa, complementando a 292 nesse canal.",
    oque: "Cadastro de <strong>embalagens específico do canal autosserviço (varejo)</strong> — complementa a rotina 292 quando a operação usa frente de caixa, balança de pesagem e etiquetas de preço. Além do fator de conversão, permite gerar automaticamente o código de barras (padrão EAN13, EAN8 ou 6 dígitos aleatórios), definir o layout de etiqueta usado pela rotina 2012 e configurar o envio de dados para a balança (rotina 2045).",
    passos: [
      "Acesse a rotina <strong>2014 - Cadastrar Embalagens</strong> e clique em \"Incluir\".",
      "Informe a filial no campo Cód. Filial, o código do produto e um nome para a embalagem.",
      "Selecione a Unidade (Kg, UN, etc.) e informe o <strong>Fator de Conversão</strong> — quantidade de unidades dentro da embalagem.",
      "Preencha a Descrição PDV, usada quando a embalagem for vinculada a um plano de pagamento específico na rotina 2075.",
      "Se necessário, informe o Layout de Etiqueta que será usado pela rotina 2012 — exige um layout correspondente na pasta de layouts de etiqueta do módulo.",
      "Informe o Cód. Auxiliar (código de barras) manualmente ou marque \"Gerar Código Auxiliar Automático\" para o sistema gerar pelo padrão EAN13, EAN8 ou 6 dígitos aleatórios; se preciso, marque a validação de código EAN13/EAN8/DUN14.",
      "Configure as opções de frente de caixa (multiplicar quantidade no checkout), replicação de preço entre filiais, origem de venda e, se a filial usa balança, o envio de descrição, prazo de validade e informação nutricional para a rotina 2045.",
      "Clique em \"Gravar\"."
    ],
    quando: "Use no lugar (ou em complemento) da rotina 292 quando o cliente é do <strong>segmento varejo/autosserviço</strong> — principalmente se a operação usa frente de caixa, balança de pesagem ou etiquetas de preço, já que a 2014 concentra recursos que a 292 não oferece, como geração automática de código de barras e integração com balança.",
    inputs: ["Filial, produto e nome da embalagem", "Unidade e fator de conversão", "Configurações de código de barras, etiqueta, balança e frente de caixa"],
    outputs: ["Embalagem cadastrada para o canal autosserviço, pronta para uso nas rotinas 2075 (venda), 2012 (etiquetas) e 2045 (balança), quando aplicável"],
    dicas: [
      "Se a operação não usa balança nem os recursos de frente de caixa do autosserviço, a 292 costuma ser suficiente — reserve a 2014 para quando esses recursos entram em jogo.",
      "Antes de usar a geração automática de código de barras, confira o parâmetro 2262 da rotina 132 (recalcular dígito verificador no cadastro de produto), que interfere nesse comportamento."
    ],
    fonte: null,
    tdn: "https://centraldeatendimento.totvs.com/hc/pt-br/articles/4570383682199-WINT-Como-incluir-cadastrar-embalagem-na-rotina-2014"
  },
  {
    numero: "515", nome: "Cadastrar Concorrente", nivel: "ASSOCIATE", categoria: "cadastros_produto", icon: "target", habilita: "precificacao",
    summ: "Cadastra concorrentes usados nos processos de cotação e pesquisa de preço.",
    oque: "Cadastra <strong>concorrentes</strong>, usados tanto no processo de cotação de compra quanto na pesquisa de preço de venda.",
    passos: [
      "Acesse a rotina <strong>515</strong> e clique em \"Incluir\".",
      "Informe a descrição do concorrente, telefone e se está ativo.",
      "Confirme o cadastro.",
      "Para editar, pesquise, dê duplo clique no concorrente e grave as alterações."
    ],
    quando: "Use ao estruturar a base de concorrentes que serão referenciados em pesquisas de preço de mercado ou processos de cotação de compra.",
    inputs: ["Descrição, telefone e status do concorrente"],
    outputs: ["Concorrente cadastrado, disponível para uso em cotações e pesquisas de preço"],
    dicas: ["Cadastro simples e rápido — vale manter atualizado o status ativo/inativo para não poluir relatórios de pesquisa de preço com concorrentes que já saíram do mercado."],
    fonte: "https://www.youtube.com/watch?v=QVWORijvRy4",
    tdn: null
  },
  {
    numero: "1122", nome: "Montar Produtos (Cesta Básica/KIT)", nivel: "ASSOCIATE", categoria: "cadastros_produto", icon: "package", habilita: "compras",
    summ: "Rotina de produção para montar kits e cestas básicas a partir de uma formulação, e para particionar carnes (boi casado).",
    oque: "Rotina de produção que permite montar <strong>cestas básicas e kits</strong> a partir de uma formulação de produtos, realizar o <strong>particionamento de carnes</strong> (boi casado) e fazer conversão de embalagens.",
    passos: [
      "Para cestas/kits: acesse a rotina <strong>1122</strong>, opção \"Fórmulas e Receitas\", informe filial e código do produto acabado.",
      "Adicione os produtos que compõem a cesta/kit na aba de tabela de produtos, definindo a quantidade de cada item necessária para produzir uma unidade do produto acabado.",
      "Use \"Montar Cesta\" para efetivar a produção: informe filial, tipo, código do produto e quantidade a produzir — o sistema confirma item a item o consumo de estoque de cada componente e dá entrada no produto acabado.",
      "Para particionamento (boi casado): acesse a opção correspondente, informe o produto cadastrado como tipo \"Boi Casado\" na rotina 203, e crie a formulação — aqui a lógica é inversa: para cada unidade do item particionado, quantas unidades de cada item resultante serão produzidas.",
      "Confirme o particionamento — o sistema gera a nota fiscal de entrada correspondente e permite ajustar manualmente a quantidade produzida conforme o rendimento real do corte (a diferença vira perda ou rendimento)."
    ],
    quando: "Use para produção interna de kits, cestas básicas ou desmembramento de carnes — comum em supermercados e açougues. O custo de mão de obra pode ser agregado manualmente ao custo unitário do produto acabado.",
    inputs: ["Formulação/receita (produtos componentes e quantidades)", "Filial", "Quantidade a produzir ou a particionar"],
    outputs: ["Produto acabado com entrada de estoque", "Baixa de estoque dos componentes utilizados", "Nota fiscal de entrada gerada (no particionamento)"],
    dicas: ["No particionamento, a diferença entre a soma das quantidades produzidas e a quantidade de entrada do item principal pode ser lançada como perda ou rendimento — acompanhe esse indicador para avaliar a eficiência do corte."],
    fonte: "https://www.youtube.com/watch?v=fue6w-MpsSA",
    tdn: null
  },
  {
    numero: "524", nome: "Cadastrar Caixas e Contas Bancárias", nivel: "ASSOCIATE", categoria: "cadastros_financeiro", icon: "landmark", habilita: "financeiro_numerario",
    summ: "Cadastra bancos (contas de movimento, garantida, aplicações) e caixas internos onde a empresa mantém numerário.",
    oque: "Cadastra <strong>caixas e bancos</strong> — qualquer local, dentro ou fora da empresa, onde sejam armazenados numerários. Bancos representam contas bancárias (movimento, garantida, aplicações financeiras); caixas são locais internos (tesouraria, cofre, caixa de recebimento de motorista etc.).",
    passos: [
      "Acesse a rotina <strong>524</strong> e clique em cadastrar novo caixa/banco.",
      "Escolha o tipo: banco, caixa, conta para empréstimo, multa ou cobrança de desconto.",
      "Informe o código (sequencial numérico) e os dados da conta ou do caixa.",
      "Confirme o cadastro."
    ],
    quando: "Use ao estruturar os locais onde a empresa mantém numerário. <strong>Boa prática:</strong> crie caixas apenas onde realmente há armazenamento de dinheiro — caixas temporários demais oneram a conciliação bancária (rotina 604) e podem distorcer a representação do ativo na rotina 117.",
    inputs: ["Tipo (banco/caixa/outro), código, dados cadastrais"],
    outputs: ["Caixa ou banco cadastrado, disponível para lançamentos financeiros e conciliação"],
    dicas: ["Evite criar caixas \"temporários\" só para organizar um lançamento pontual — cada caixa criado precisa ser conciliado periodicamente na rotina 604."],
    fonte: "https://www.youtube.com/watch?v=TgIgNRerqpU",
    tdn: null
  },
  {
    numero: "525", nome: "Cadastrar Ocorrências Bancárias", nivel: "ASSOCIATE", categoria: "cadastros_financeiro", icon: "fileText", habilita: "financeiro_numerario",
    summ: "Cadastra os códigos de ocorrência de cada banco, usados para interpretar o arquivo de retorno de cobrança magnética.",
    oque: "Cadastra as <strong>ocorrências bancárias</strong> — cada banco tem sua própria tabela de códigos que, no arquivo de retorno de cobrança, informa o que aconteceu com cada título (confirmado, liquidado, protestado etc.).",
    passos: [
      "Obtenha a tabela de ocorrências do banco desejado (disponível no portal do próprio banco).",
      "Acesse a rotina <strong>525</strong> — ela lista os bancos e caixas cadastrados (ocorrência só se cadastra em banco).",
      "Dê duplo clique no banco — o sistema já traz as principais ocorrências pré-cadastradas.",
      "Confira e ajuste as descrições conforme o manual do banco.",
      "Confirme os ajustes."
    ],
    quando: "Use ao configurar a integração com um novo banco para cobrança magnética, ou sempre que o banco atualizar sua tabela de ocorrências. Conferir esses códigos evita que o relatório de processamento do arquivo de retorno saia incoerente com o manual do banco.",
    inputs: ["Banco selecionado", "Código e descrição de cada ocorrência (conforme manual do banco)"],
    outputs: ["Tabela de ocorrências do banco atualizada, usada no processamento do arquivo de retorno de cobrança"],
    dicas: ["Nem toda ocorrência gera baixa do título — por exemplo, \"entrada confirmada\" é só um aviso, não uma liquidação. Confira o efeito de cada ocorrência antes de assumir que ela baixa o título automaticamente."],
    fonte: "https://www.youtube.com/watch?v=2SPOXSPYj_4",
    tdn: null
  },
  {
    numero: "526", nome: "Cadastrar Grupo de Conta Gerencial", nivel: "ASSOCIATE", categoria: "cadastros_financeiro", icon: "layers", habilita: "financeiro_numerario",
    summ: "Agrupa contas gerenciais por natureza — grupos internos (100s), despesas operacionais (200-899) e totalizadores (900+).",
    oque: "Agrupa as <strong>contas gerenciais</strong> por natureza. A base padrão já vem com grupos pré-cadastrados: grupos até 104 são internos (usados pelo próprio sistema para operações como entrada de mercadoria e lançamentos de imposto); grupos de 200 a 899 são despesas operacionais (fixas ou variáveis); grupos a partir de 900 são totalizadores internos.",
    passos: [
      "Acesse a rotina <strong>526</strong> e pesquise para ver os grupos já cadastrados.",
      "Para um grupo novo, informe código e descrição.",
      "Defina se o grupo restringe algum comportamento específico (conforme a necessidade).",
      "Confirme o cadastro."
    ],
    quando: "Use ao criar novos agrupamentos de despesas operacionais (grupos 200-899). <strong>Evite alterar ou excluir</strong> os grupos internos (até 104) e os totalizadores (900+) — o sistema usa essas contas para controle interno.",
    inputs: ["Código e descrição do grupo"],
    outputs: ["Grupo de conta gerencial cadastrado, disponível para vincular contas (rotina 570)"],
    dicas: ["Se não tiver certeza se um grupo é \"seguro\" para editar, verifique a faixa numérica: 1-104 e 900+ são de uso interno do sistema — evite mexer neles."],
    fonte: "https://www.youtube.com/watch?v=m8bQLOQjwdo",
    tdn: null
  },
  {
    numero: "570", nome: "Cadastrar Conta Gerencial", nivel: "ASSOCIATE", categoria: "cadastros_financeiro", icon: "book", habilita: "financeiro_numerario",
    summ: "Cadastra as contas que recebem todos os lançamentos financeiros do sistema (entradas, devoluções, receitas, despesas).",
    oque: "Cadastra as <strong>contas gerenciais</strong> que recebem todos os lançamentos que afetam o resultado da empresa: entrada de mercadoria, devolução, receitas, despesas.",
    passos: [
      "Acesse a rotina <strong>570</strong> e pesquise para ver as contas padrão já cadastradas.",
      "Para uma conta nova, informe o código (por convenção, os três primeiros dígitos costumam repetir o grupo ao qual pertence — não é regra, é convenção).",
      "Informe a descrição, o código reduzido da conta contábil (se houver integração com módulo contábil) e o grupo de conta gerencial (rotina 526).",
      "Marque as parametrizações aplicáveis: se gera provisão de lançamento contábil, se é conta de investimento (aparece na rotina 117), conta de verba, ou conta de prestação de contas.",
      "Confirme o cadastro."
    ],
    quando: "Use ao criar uma nova conta gerencial para categorizar um tipo de lançamento ainda não coberto pelas contas padrão. É pré-requisito para vários processos — por exemplo, verbas (módulo 18xx) exigem contas gerenciais específicas parametrizadas na rotina 132.",
    inputs: ["Código, descrição, grupo de conta gerencial vinculado", "Parametrizações (provisão contábil, investimento, verba, prestação de contas)"],
    outputs: ["Conta gerencial cadastrada, disponível para lançamentos financeiros"],
    dicas: ["Se a empresa tem módulo contábil integrado, preencha o código reduzido da conta contábil — sem ele, a integração pode não conseguir mapear o lançamento corretamente."],
    fonte: "https://www.youtube.com/watch?v=eZre6D1rH4g",
    tdn: null
  },
  {
    numero: "527", nome: "Cadastrar Moedas", nivel: "ASSOCIATE", categoria: "cadastros_financeiro", icon: "dollar", habilita: "financeiro_numerario",
    summ: "Define a moeda (saldo) de bancos e caixas, incluindo o conceito de moedas transitórias para lançamentos ainda não identificados.",
    oque: "A <strong>moeda</strong> representa o saldo financeiro de um banco ou caixa — normalmente a \"moeda D\" (dinheiro). O sistema também trabalha com <strong>moedas transitórias</strong>: saldos separados para lançamentos cuja origem ainda não foi identificada na conciliação (ex.: um crédito de R$ 5.000 que pode ser pagamento de cliente, verba ou adiantamento).",
    passos: [
      "Acesse a rotina <strong>527</strong> e pesquise as moedas já cadastradas.",
      "Para uma moeda nova, informe código e descrição.",
      "Confirme o cadastro."
    ],
    quando: "Use moedas transitórias quando um lançamento aparecer no extrato bancário sem origem imediatamente reconhecível — elas seguram o valor separado até que outro setor identifique a que se refere, evitando que a conciliação (rotina 604) fique travada.",
    inputs: ["Código e descrição da moeda"],
    outputs: ["Moeda cadastrada, disponível para representar saldos de bancos/caixas"],
    dicas: ["Não confunda \"cobrança\" (rotina 522, meio de pagamento) com \"moeda\" (representação de saldo) — mesmo tendo nomes parecidos como \"Dinheiro\", são conceitos diferentes."],
    fonte: "https://www.youtube.com/watch?v=Skw9rhsTZeA",
    tdn: null
  },
  {
    numero: "522", nome: "Cadastrar Cobrança", nivel: "ASSOCIATE", categoria: "cadastros_financeiro", icon: "creditCard", habilita: "contas_receber",
    summ: "Cadastra os meios de pagamento do contas a receber (boleto, cartão, cheque, dinheiro, Pix), com dezenas de parametrizações de comportamento.",
    oque: "Cadastra os <strong>tipos de cobrança</strong> — os meios pelos quais os clientes efetuam o pagamento (diferente do plano de pagamento da rotina 523, que define os prazos). Cobre boleto, cartão de crédito, cheque, dinheiro, Pix, entre outros, com muitas parametrizações de comportamento.",
    passos: [
      "Acesse a rotina <strong>522</strong> e pesquise as cobranças já cadastradas (a base padrão já traz várias).",
      "Para editar, dê duplo clique — navegue pelas abas: Dados Cadastrais, Cartão de Crédito, Relacionamento Cobrança/Plano de Pagamento, Carteira Digital (habilitadas conforme parametrização).",
      "Configure ordem de hierarquia na vinculação ao cliente, número de dias para liberação de crédito, dados de cobrança magnética (banco, nosso número, prazo para protesto), dias de carência para cálculo de juros.",
      "Configure flags de comportamento: exibir na devolução de cliente, se é boleto bancário, exibir no acerto de caixa (410), bloqueio automático em atraso, se permite alteração no desdobramento, se valida limite de crédito no autoatendimento, entre várias outras.",
      "Se necessário, vincule a cobrança a um plano de pagamento específico na aba de relacionamento — mas com cautela.",
      "Confirme o cadastro."
    ],
    quando: "Use ao configurar os meios de pagamento aceitos. <strong>Cuidado especial</strong> ao vincular uma cobrança diretamente a um plano de pagamento específico: isso passa a impedir qualquer outro plano para essa cobrança, o que pode gerar inconsistências inesperadas nas rotinas de venda (316, 4116) se o vendedor não souber dessa restrição.",
    inputs: ["Código e descrição da cobrança", "Dezenas de flags de comportamento (crédito, protesto, juros, PDV, autoatendimento etc.)"],
    outputs: ["Cobrança cadastrada, disponível para vincular a clientes e usar em pedidos de venda"],
    dicas: ["Vincular uma cobrança a um plano de pagamento específico (aba de relacionamento) é uma fonte comum de inconsistência nas vendas — documente bem essa configuração se usá-la."],
    fonte: "https://www.youtube.com/watch?v=agkbPKFg2sA",
    tdn: null
  },
  {
    numero: "536", nome: "Cadastrar Histórico Padrão", nivel: "ASSOCIATE", categoria: "cadastros_financeiro", icon: "fileText", habilita: "financeiro_numerario",
    summ: "Cadastra textos padronizados para uso nos lançamentos financeiros, trazendo agilidade e consistência.",
    oque: "Cadastra <strong>históricos padronizados</strong> para uso em lançamentos financeiros — traz agilidade e padronização às descrições usadas no dia a dia.",
    passos: [
      "Acesse a rotina <strong>536</strong> e clique em \"Incluir\" (código automático).",
      "Preencha a descrição do histórico.",
      "Marque se deve ser exportado para a força de vendas e escolha o tipo do histórico.",
      "Clique em \"Gravar\"."
    ],
    quando: "Use ao padronizar as descrições usadas em lançamentos financeiros — evita que cada usuário escreva um texto diferente para o mesmo tipo de operação, facilitando auditoria e relatórios.",
    inputs: ["Descrição e tipo do histórico"],
    outputs: ["Histórico padrão cadastrado, disponível para seleção em lançamentos financeiros"],
    dicas: ["A base padrão do Winthor já vem com vários históricos pré-cadastrados — confira antes de criar um novo para não duplicar."],
    fonte: "https://www.youtube.com/watch?v=prp72Y0-16U",
    tdn: null
  },
  {
    numero: "2044", nome: "Cadastrar Caixa (Checkout/PDV)", nivel: "ASSOCIATE", categoria: "cadastros_financeiro", icon: "landmark", habilita: "vendas",
    summ: "Cadastra os checkouts (caixas físicos) usados no PDV do varejo, com dados fiscais, banco de sangria/suprimento e controle de posição.",
    oque: "Cadastra os <strong>checkouts</strong> (caixas físicos de PDV), fundamental para operação de varejo — cada caixa tem filial, número, dados fiscais (SAT/NFC-e) e banco de referência para sangrias e suprimentos.",
    passos: [
      "Acesse a rotina <strong>2044</strong> e clique em \"Incluir\".",
      "Informe filial, número e descrição do caixa. Se preencher a \"Data de Fim\", o sistema considera o caixa inativo.",
      "Informe o funcionário logado no caixa e, se a empresa usa precificação por região, o número da região.",
      "Preencha o número do caixa fiscal (ECF) e o número de série da NFC-e.",
      "Informe o banco para onde o caixa envia sangrias e de onde recebe suprimentos (geralmente tesouraria central ou caixa de frente de loja).",
      "Confirme o cadastro."
    ],
    quando: "Use ao estruturar os pontos de venda físicos (PDV) da operação de varejo — pré-requisito para abrir caixa na rotina 2075. A posição do caixa (aberto/fechado) é controlada automaticamente pela rotina 2075.",
    inputs: ["Filial, número e descrição do caixa", "Dados fiscais (ECF/NFC-e)", "Banco de sangria/suprimento"],
    outputs: ["Checkout cadastrado, disponível para abertura de caixa na rotina 2075"],
    dicas: ["A parte inferior da tela mostra quantos caixas estão ativos, disponíveis e liberados pela licença — útil para planejar a abertura de novos pontos de venda sem estourar o limite contratado."],
    fonte: "https://www.youtube.com/watch?v=TYrS_ICYVcA",
    tdn: null
  },
  {
    numero: "1520", nome: "Manter Dados de Integração Bancária", nivel: "ASSOCIATE", categoria: "cadastros_financeiro", icon: "landmark", habilita: "contas_pagar",
    summ: "Complementa o cadastro de contas bancárias (rotina 524) com dados específicos para emissão de boleto e geração de arquivo de remessa.",
    oque: "Complementa os cadastros de contas bancárias feitos na rotina 524, adicionando os dados necessários para <strong>emissão de boletos</strong> e <strong>geração de arquivo de remessa</strong> para o banco.",
    passos: [
      "Acesse a rotina <strong>1520</strong> — ela lista os bancos já cadastrados na rotina 524, mostrando quais são homologados na rotina 1504.",
      "Selecione um banco — os dados básicos (agência, conta, dígito verificador) já vêm carregados da rotina 524.",
      "Na aba de configuração bancária, preencha os numeradores (próximo número de remessa, custódia, pagamento, ECF), tipo de cobrança (normalmente \"registrada\"), faixa de nosso número, dados de convênio e código do cedente.",
      "Informe o layout de remessa (vinculado à rotina 1521), extensão do arquivo e valor mínimo para envio a protesto.",
      "Confirme."
    ],
    quando: "Use logo após cadastrar uma conta bancária na rotina 524, sempre que a empresa for emitir boletos ou trocar arquivos de remessa/retorno com aquele banco.",
    inputs: ["Conta bancária já cadastrada (rotina 524)", "Numeradores, dados de convênio e layout de remessa"],
    outputs: ["Integração bancária configurada, pronta para gerar boletos e arquivos de remessa"],
    dicas: ["Confira se o banco aparece como homologado na rotina 1504 antes de configurar aqui — bancos não homologados podem exigir ajustes adicionais de layout."],
    fonte: "https://www.youtube.com/watch?v=fN2BL0MdT_Y",
    tdn: null
  },
  {
    numero: "1521", nome: "Layout de Integração Bancária", nivel: "ASSOCIATE", categoria: "cadastros_financeiro", icon: "fileText", habilita: "contas_pagar",
    summ: "Cadastra o layout técnico (colunas, tipos de campo, posições) usado na geração do arquivo de remessa bancária.",
    oque: "Cadastra os <strong>layouts</strong> usados na geração do arquivo de remessa — a estrutura técnica (linhas de cabeçalho, detalhe e trailer, com colunas e tipos de campo) que cada banco exige.",
    passos: [
      "Acesse a rotina <strong>1521</strong> e clique em novo layout.",
      "Escolha o tipo de integração: cobrança, custódia de cheque pré-datado, custódia de cheque à vista ou depósito.",
      "Informe a versão do arquivo, tipo de documento, número do banco (padrão FEBRABAN) e nome do layout.",
      "Escolha entre gerar o layout a partir de um arquivo XML já exportado (\"Full\") ou montar manualmente, definindo cada linha e coluna (tipo C para texto fixo, tipo V para variável, com tamanho de campo).",
      "Confirme o cadastro."
    ],
    quando: "Use ao configurar a integração com um banco pela primeira vez, ou quando o banco alterar a especificação técnica do arquivo de remessa. Normalmente é feito uma única vez por banco/tipo de integração, servindo de base para a rotina 1520.",
    inputs: ["Tipo de integração, número do banco, nome do layout", "Estrutura de linhas/colunas (se montagem manual)"],
    outputs: ["Layout de remessa cadastrado, disponível para vincular na rotina 1520"],
    dicas: ["Se o banco fornecer um arquivo de exemplo em XML, usar a opção \"Full\" para importar poupa bastante trabalho comparado a montar o layout campo a campo manualmente."],
    fonte: "https://www.youtube.com/watch?v=tmGUCtFr8Wo",
    tdn: null
  },
  {
    numero: "543", nome: "Cadastrar CFOP (Código Fiscal)", nivel: "ASSOCIATE", categoria: "cadastros_fiscal", icon: "fileText", habilita: "compras",
    summ: "Cadastra os CFOPs (Código Fiscal de Operações e Prestações), que determinam se a nota recolhe imposto e movimenta estoque/financeiro.",
    oque: "O <strong>CFOP</strong> é um código do sistema tributário brasileiro, definido pelo governo, informado em notas fiscais, declarações, guias e livros fiscais. Ele determina se a operação recolhe impostos e se movimenta estoque e financeiro.",
    passos: [
      "Acesse a rotina <strong>543</strong> e clique em \"Incluir\".",
      "Informe o código do CFOP, o CFOP master e o CFOP inverso (usado por algumas rotinas para trazer a operação inversa da que está sendo informada).",
      "Informe a descrição e o tipo de operação — esse campo determina em quais telas do sistema esse CFOP vai aparecer como opção (várias rotinas filtram CFOPs conforme a operação sendo feita).",
      "Marque se o CFOP participa do processo de estoque em trânsito, e preencha observações e mensagens para a nota fiscal, por UF de origem.",
      "Confirme o cadastro."
    ],
    quando: "Use ao cadastrar um CFOP ainda não existente na base — geralmente a base padrão já cobre a maioria dos códigos oficiais, então isso costuma ser necessário apenas em cenários fiscais específicos, sempre com apoio do setor fiscal.",
    inputs: ["Código do CFOP, CFOP master e inverso, descrição, tipo de operação"],
    outputs: ["CFOP cadastrado, disponível para uso em cenários de tributação de entrada/saída"],
    dicas: ["O tipo de operação filtra em quais rotinas o CFOP aparece como opção — se um CFOP não aparecer onde esperado, confira esse campo primeiro."],
    fonte: "https://www.youtube.com/watch?v=YK-bEnJ1hzA",
    tdn: null
  },
  {
    numero: "580", nome: "Cadastrar NCM", nivel: "ASSOCIATE", categoria: "cadastros_fiscal", icon: "layers", habilita: "compras",
    summ: "Cadastra a Nomenclatura Comum do Mercosul, com suporte a códigos de exceção para tributação diferenciada dentro do mesmo NCM.",
    oque: "Cadastra o <strong>NCM</strong> (Nomenclatura Comum do Mercosul), código que classifica cada tipo de mercadoria. Suporta um <strong>código de exceção</strong>, que permite criar variações do mesmo NCM com tributação diferenciada — muito usado na tributação por NCM/figura tributária (rotina 212).",
    passos: [
      "Acesse a rotina <strong>580</strong> e clique em novo registro.",
      "Informe o código do NCM <strong>sem máscara</strong> (sem pontos e traços), o código de exceção (se aplicável) e a descrição.",
      "O campo \"NCM + Exceção\" e o \"Capítulo\" (dois primeiros dígitos do NCM) são preenchidos automaticamente.",
      "Clique em \"Salvar\"."
    ],
    quando: "Use ao cadastrar um NCM ainda não existente, ou uma exceção de NCM para tratar tributação diferenciada dentro da mesma categoria de mercadoria. A rotina também oferece utilitários para importar NCM de planilha Excel e para refatorar NCMs em massa.",
    inputs: ["Código do NCM (sem máscara), código de exceção (opcional), descrição"],
    outputs: ["NCM cadastrado, disponível para vincular a produtos e usar na tributação (rotina 212)"],
    dicas: ["Use o utilitário de importação por Excel ao migrar uma base grande de NCMs — evita digitação manual código por código."],
    fonte: "https://www.youtube.com/watch?v=BpCgFKTEEK8",
    tdn: null
  },
  {
    numero: "4004", nome: "Cadastrar CEST", nivel: "ASSOCIATE", categoria: "cadastros_fiscal", icon: "layers", habilita: "compras",
    summ: "Cadastra o Código Especificador da Substituição Tributária, vinculando um ou mais NCMs e permitindo exceções por CFOP/movimentação.",
    oque: "O <strong>CEST</strong> uniformiza a identificação de mercadorias sujeitas a substituição tributária e antecipação de recolhimento de ICMS. Um mesmo código CEST pode estar vinculado a <strong>vários NCMs</strong> — é um comportamento normal do cadastro.",
    passos: [
      "Acesse a rotina <strong>4004</strong> e clique em \"Incluir\".",
      "Informe o código CEST, a descrição e o NCM ao qual está vinculado (repita o cadastro para cada NCM adicional do mesmo CEST).",
      "Na aba \"Exceções à Regra\", crie exceções baseadas em tipo de movimentação, CFOP, ou ambos combinados, quando o comportamento padrão não se aplicar.",
      "Confirme o cadastro."
    ],
    quando: "Use ao cadastrar produtos sujeitos a substituição tributária que exigem CEST — comum em diversos segmentos de varejo e distribuição. Crie exceções quando um CFOP ou tipo de movimentação específico exigir tratamento diferente do padrão do CEST.",
    inputs: ["Código CEST, descrição, NCM(s) vinculado(s)", "Exceções por CFOP/tipo de movimentação (se aplicável)"],
    outputs: ["CEST cadastrado, disponível para vincular a produtos sujeitos a substituição tributária"],
    dicas: ["Ver múltiplos NCMs vinculados ao mesmo CEST não é erro — é o comportamento esperado, já que vários produtos diferentes podem compartilhar o mesmo código de substituição tributária."],
    fonte: "https://www.youtube.com/watch?v=ajdi4V44wfc",
    tdn: null
  },
  {
    numero: "3328", nome: "Cadastrar Tributos por Filial/NCM", nivel: "ASSOCIATE", categoria: "cadastros_fiscal", icon: "percent", habilita: "compras",
    summ: "Cadastra o percentual aproximado de tributos por filial/NCM, atendendo à Lei da Transparência (12.741), para exibição na nota fiscal.",
    oque: "Atende à <strong>Lei 12.741 (Lei da Transparência)</strong>, que exige que documentos fiscais (NF-e, NFC-e) exibam o valor aproximado dos tributos incidentes na operação. O Winthor permite parametrizar esse valor tanto aqui quanto na rotina 514.",
    passos: [
      "Acesse a rotina <strong>3328</strong> e clique em \"Cadastrar\".",
      "Informe o código da filial e o código do NCM.",
      "Preencha os percentuais de cada tributo listado na tela.",
      "Clique em \"Concluir\" e confirme."
    ],
    quando: "Use para cumprir a exigência legal de exibir o valor aproximado de tributos na nota fiscal, por filial e NCM. Se a empresa marcar o parâmetro <strong>2940</strong> da rotina 132 (\"Calcular tributos incidentes somente para clientes cadastrados como consumidor final\"), o cálculo só se aplica a esse perfil de cliente.",
    inputs: ["Filial, NCM, percentuais de cada tributo"],
    outputs: ["Percentual de tributos cadastrado, exibido automaticamente na nota fiscal"],
    dicas: ["Essa parametrização é alternativa/complementar à da rotina 514 — confirme com o setor fiscal qual das duas a empresa usa como fonte principal, para não haver conflito de informação na nota."],
    fonte: "https://www.youtube.com/watch?v=xFZNE2QYC50",
    tdn: null
  },
  {
    numero: "212", nome: "Cadastrar Tributação de Entrada", nivel: "ASSOCIATE", categoria: "cadastros_fiscal", icon: "percent", habilita: "compras",
    summ: "Motor completo de tributação de entrada (e devolução a fornecedor), com quatro modelos possíveis: por produto, por estado, por NCM+figura ou por produto+figura.",
    oque: "Estrutura toda a <strong>tributação de entrada</strong> — inclusive a devolução a fornecedor, que apesar de ser fiscalmente uma saída, é parametrizada aqui por fazer parte do processo de compra. Existem quatro tipos de tributação: <strong>por produto</strong> (parâmetros direto no cadastro do produto — mais simples, porém menos flexível), <strong>por estado</strong>, <strong>por NCM + figura tributária</strong> e <strong>por produto + figura tributária</strong> (as duas últimas oferecem mais flexibilidade).",
    passos: [
      "Verifique o parâmetro <strong>1533</strong> da rotina 132 (\"Tipo de tributação de entrada\") — ele define qual dos quatro modelos está ativo e em qual tabela o sistema busca a tributação.",
      "Acesse a rotina <strong>212</strong> — a parte inferior mostra qual modelo está parametrizado.",
      "Para o modelo NCM/figura: cadastre as <strong>figuras tributárias</strong> (conjuntos de alíquotas de ICMS, PIS, COFINS, IPI, CST, frete etc.) e depois os <strong>cenários de entrada</strong>, vinculando NCM + UF origem/destino + tipo de fornecedor a uma figura.",
      "Use <strong>NCM de exceção</strong> quando produtos do mesmo NCM tiverem parâmetros fiscais diferentes entre si (ex.: valores de pauta distintos por produto dentro do mesmo NCM de substituição tributária).",
      "Crie exceções de PIS/COFINS quando o CFOP da entrada alterar o comportamento padrão (ex.: entrada bonificada vs. entrada normal para revenda).",
      "Sempre valide os parâmetros com o setor fiscal e contábil antes de replicar em produção."
    ],
    quando: "Use ao estruturar ou revisar a tributação de compras. É uma configuração de alto impacto: erros aqui afetam diretamente o cálculo de custo, crédito de ICMS/PIS/COFINS e a escrituração fiscal — nunca configure sem validação do setor fiscal.",
    inputs: ["Parâmetro 1533 da rotina 132 (modelo de tributação)", "Figuras tributárias e cenários (NCM, UF origem/destino, tipo de fornecedor)"],
    outputs: ["Tributação de entrada parametrizada, aplicada automaticamente no lançamento de NF de compra (rotina 1301)"],
    dicas: ["Os quatro modelos de tributação ficam em tabelas diferentes do banco — trocar o parâmetro 1533 muda de onde o sistema lê a tributação, então uma migração de modelo exige recriar toda a parametrização no novo modelo escolhido."],
    fonte: "https://www.youtube.com/watch?v=kE-JJxEeapU",
    tdn: null
  },
  {
    numero: "4001", nome: "Cadastrar Tributação de PIS/COFINS (Saída)", nivel: "ASSOCIATE", categoria: "cadastros_fiscal", icon: "percent", habilita: "vendas",
    summ: "Cadastra as figuras tributárias de saída para PIS/COFINS — independentes das figuras de entrada, mesmo usando o mesmo conceito.",
    oque: "Primeira rotina do bloco de <strong>tributação de saída</strong>. Cadastra as figuras tributárias de PIS/COFINS para operações de saída (venda, remessa etc.) — <strong>completamente independentes</strong> das figuras de entrada (rotina 212), ainda que usem o mesmo conceito de \"figura tributária\".",
    passos: [
      "Acesse a rotina <strong>4001</strong>.",
      "Cadastre a figura tributária de saída com as alíquotas de PIS e COFINS e o CST correspondente.",
      "Vincule essa figura aos cenários de saída nas rotinas 574 (por estado) ou 271 (por região)."
    ],
    quando: "Use ao estruturar a tributação de vendas — lembrando que produtos tributados para entrada não ficam automaticamente tributados para saída (e vice-versa): as duas cadeias são construídas de forma independente.",
    inputs: ["Alíquotas de PIS/COFINS e CST para a operação de saída"],
    outputs: ["Figura tributária de saída (PIS/COFINS) cadastrada, disponível para os cenários das rotinas 574/271"],
    dicas: ["Não assuma que a tributação de entrada de um produto implica tributação de saída (ou o contrário) — são cadeias de configuração totalmente separadas no Winthor."],
    fonte: "https://www.youtube.com/watch?v=WrANcCcYgfA",
    tdn: null
  },
  {
    numero: "514", nome: "Cadastrar Tipo de Tributação (Saída)", nivel: "ASSOCIATE", categoria: "cadastros_fiscal", icon: "percent", habilita: "vendas",
    summ: "Cadastra as figuras tributárias completas de saída (ICMS, ST, DIFAL, transferência), complementando o PIS/COFINS da rotina 4001.",
    oque: "Cadastra as <strong>figuras tributárias de saída</strong> com todos os parâmetros fiscais além de PIS/COFINS (que ficam na 4001): ICMS, CST, alíquotas, redução de base de cálculo, substituição tributária, regras de transferência e <strong>DIFAL</strong> (diferencial de alíquota para vendas interestaduais a consumidor final ou não contribuinte).",
    passos: [
      "Acesse a rotina <strong>514</strong> e pesquise as figuras já cadastradas (a base padrão já traz algumas).",
      "Para uma nova figura: informe código (automático) e uma descrição que identifique claramente os principais parâmetros fiscais.",
      "Na aba de Venda, configure ICMS, CST e demais alíquotas relacionadas à composição do CMV.",
      "Na aba de Substituição Tributária, configure tipo de cálculo da GNRE, percentual de MVA/IVA, alíquotas interna/externa e redução de base de cálculo.",
      "Na aba de Transferência, configure CMV de transferência, alíquotas e CFOPs de entrada/saída para operações entre filiais.",
      "Para DIFAL: configure as alíquotas interna e interestadual necessárias para o cálculo do diferencial, usado em vendas interestaduais para consumidor final."
    ],
    quando: "Use para estruturar ou revisar a tributação completa de saída — é uma das configurações fiscais mais ricas do sistema, sempre feita em conjunto com o setor fiscal e contábil.",
    inputs: ["Descrição da figura", "Parâmetros de ICMS, ST, transferência e DIFAL"],
    outputs: ["Figura tributária de saída cadastrada, disponível para os cenários das rotinas 574/271"],
    dicas: ["Capriche na descrição da figura — como o cadastro cresce rapidamente, uma descrição que resuma os parâmetros principais economiza muito tempo na hora de localizar a figura certa depois."],
    fonte: "https://www.youtube.com/watch?v=HbdpDmAjEIA",
    tdn: null
  },
  {
    numero: "574", nome: "Cadastrar Tributação de Produtos por Estado", nivel: "ASSOCIATE", categoria: "cadastros_fiscal", icon: "percent", habilita: "vendas",
    summ: "Cria os cenários de tributação de saída vinculando filial, UF de destino, produto e as figuras tributárias das rotinas 514 e 4001.",
    oque: "Cria os <strong>cenários de tributação de saída por estado</strong>, vinculando filial de origem, UF de destino, produto e as figuras tributárias cadastradas nas rotinas 514 (ICMS/ST/DIFAL) e 4001 (PIS/COFINS). Alternativa: tributação por região (rotina 271) — controlada pelo parâmetro <strong>1092</strong> da rotina 132.",
    passos: [
      "Verifique o parâmetro 1092 da rotina 132 — se \"Sim\", o sistema usa a tributação da rotina 574 (por estado); se \"Não\", usa a rotina 271 (por região).",
      "Acesse a rotina <strong>574</strong>, informe a filial de origem e a UF de destino, e clique em \"Inserir\".",
      "Confirme a inclusão da tributação para os produtos filtrados.",
      "Vincule cada produto às figuras tributárias correspondentes (514 e 4001)."
    ],
    quando: "Use quando a empresa trabalha com tributação de saída segmentada por estado de destino — típico de operações de distribuição com abrangência nacional, onde a alíquota interestadual varia por UF.",
    inputs: ["Filial de origem, UF de destino, produtos", "Figuras tributárias das rotinas 514 e 4001"],
    outputs: ["Cenário de tributação de saída por estado cadastrado, aplicado automaticamente na emissão de NF de venda"],
    dicas: ["Confirme sempre o parâmetro 1092 da rotina 132 antes de configurar — se a empresa usa tributação por região (271), qualquer esforço aqui na 574 não terá efeito."],
    fonte: "https://www.youtube.com/watch?v=EkNCm6aHzpA",
    tdn: null
  },
  {
    numero: "271", nome: "Cadastrar Tributação de Produtos por Região", nivel: "ASSOCIATE", categoria: "cadastros_fiscal", icon: "percent", habilita: "vendas",
    summ: "Alternativa à rotina 574 — vincula a figura tributária de saída diretamente ao produto em cada região de venda, com opção de replicação em massa.",
    oque: "Alternativa à rotina 574: realiza a <strong>tributação de saída por região</strong>, vinculando a figura tributária diretamente ao produto em cada região de venda (em vez de por UF de destino).",
    passos: [
      "Acesse a rotina <strong>271</strong> e filtre por fornecedor, comprador, região, filial ou código de tributação.",
      "Clique em \"Pesquisar\" — a rotina mostra os produtos filtrados e, para cada um, as regiões cadastradas (rotina 519).",
      "Selecione o produto e, para cada região, informe o código da figura tributária da rotina 514 e o código da figura da rotina 4001.",
      "Use a opção de replicação para aplicar a mesma tributação a outros produtos/regiões de uma vez, quando o sistema perguntar \"Deseja replicar esta tributação?\"."
    ],
    quando: "Use quando a empresa trabalha com tributação de saída por região de venda (em vez de por UF), conforme o parâmetro 1092 da rotina 132 estiver marcado como \"Não\".",
    inputs: ["Produto, região de venda", "Figuras tributárias das rotinas 514 e 4001"],
    outputs: ["Tributação de saída por região cadastrada para o produto, aplicada na emissão de NF de venda"],
    dicas: ["A opção de replicação é uma boa forma de agilizar o cadastro quando muitos produtos compartilham a mesma tributação em uma região — use com atenção para não replicar por engano para produtos que precisam de tratamento diferente."],
    fonte: "https://www.youtube.com/watch?v=XvfX7wHyrfM",
    tdn: null
  },
  {
    numero: "220", nome: "Digitar Pedido de Compra", nivel: "ASSOCIATE", categoria: "compras", icon: "filePlus",
    summ: "Rotina central de compras — calcula sugestão de compra, valida cenário tributário e registra o pedido negociado com o fornecedor.",
    oque: "Rotina onde é feita a negociação entre a empresa e o fornecedor: preços, condições comerciais, quantidades e verbas. É o <strong>primeiro passo</strong> do macroprocesso de distribuição, que segue com recebimento (1301), conferência, devolução (se houver), precificação, venda, expedição, faturamento e acerto de carga.",
    passos: [
      "Acesse a rotina <strong>220</strong>, clique em novo pedido, informe a filial e o fornecedor que vai faturar a nota.",
      "Revise os parâmetros do pedido (impostos, unidade master/venda, entrega antecipada) — a maioria vem da rotina 202 e pode ser ajustada pontualmente aqui, mas volta ao padrão da 202 no próximo pedido.",
      "Clique em pesquisar produtos — o campo \"fornecedor\" na busca filtra pelo cadastro do produto (rotina 203), mas <strong>é possível comprar qualquer produto de qualquer fornecedor</strong> desde que exista um cenário de tributação de entrada compatível.",
      "Analise a sugestão de compra calculada pelo sistema (baseada em giro, prazo de entrega e tempo de reposição) — produtos com giro zerado sempre geram sugestão negativa (excesso de estoque).",
      "Insira os itens, ajuste quantidades/preços conforme a negociação, e use o botão \"Aplicações\" para replicar parâmetros (ex.: IPI na base do ICMS) em vários itens de uma vez.",
      "Confirme o pedido. Para editar depois, pesquise o pedido na 220 e use o botão de editar — após inserir o primeiro item, alterações de parâmetros tributários exigem o botão \"Aplicar\"."
    ],
    quando: "Use sempre que negociar uma compra com fornecedor — para produtos de revenda ou para gerar entradas bonificadas (que também exigem pedido prévio). Se um produto não aparecer na busca, a rotina explica os possíveis motivos (validação de produto x fornecedor x filial) em vez de deixar a busca simplesmente vazia.",
    inputs: ["Filial, fornecedor", "Produtos, quantidades, preços negociados", "Parâmetros tributários e condições comerciais"],
    outputs: ["Pedido de compra registrado, disponível para recebimento de mercadoria (rotina 1301)"],
    dicas: ["Se um ajuste de parâmetro tributário precisa valer para todos os pedidos futuros do fornecedor, faça a mudança na rotina 202 — ajustar só no pedido é temporário."],
    fonte: "https://www.youtube.com/watch?v=yVSXiY1AShc",
    tdn: null
  },
  {
    numero: "211", nome: "Consultar Pedido de Compra", nivel: "ASSOCIATE", categoria: "compras", icon: "clipboard",
    summ: "Consulta pedidos com status de entrega (não entregue, parcial, total), com opção de converter embalagem entre unidade master e de venda.",
    oque: "Consulta pedidos de compra com indicação de status de entrega — não entregue, entrega parcial, entrega total, ou pedidos de fornecedor bloqueado.",
    passos: [
      "Acesse a rotina <strong>211</strong> e use os filtros disponíveis (ou pesquise sem filtro para ver todos os pedidos).",
      "Selecione um pedido para ver seus itens, contas a pagar, parcelas, notas fiscais já lançadas e verbas vinculadas.",
      "Use o botão \"Converter Item\" para trocar a embalagem do pedido entre unidade de venda e unidade master (útil quando o cadastro do produto tem fator de conversão entre as duas)."
    ],
    quando: "Use para acompanhar o status de entrega de pedidos em aberto, ou para consultar rapidamente o histórico financeiro/fiscal vinculado a um pedido específico.",
    inputs: ["Filtros de pedido (filial, fornecedor, período, status)"],
    outputs: ["Detalhamento do pedido: itens, contas a pagar, notas fiscais, verbas"],
    dicas: ["A legenda de cores identifica rapidamente pedidos de fornecedores bloqueados — vale checar antes de tentar receber mercadoria desses pedidos."],
    fonte: "https://www.youtube.com/watch?v=eYsLqSiTPX0",
    tdn: null
  },
  {
    numero: "217", nome: "Pedidos Pendentes", nivel: "ASSOCIATE", categoria: "compras", icon: "clock",
    summ: "Relatório de pedidos com produtos ainda não entregues, com filtros por fornecedor, período e opção de mostrar só entregas parciais.",
    oque: "Relatório de todos os pedidos que possuem produtos <strong>ainda não entregues</strong>.",
    passos: [
      "Acesse a rotina <strong>217</strong> e filtre por filial, fornecedor, comprador, linha/marca/categoria de produto, e período (previsão de entrega ou emissão).",
      "Nas opções, marque se quer exibir itens do pedido, contas a pagar previsto, apenas pedidos com entrega parcial, quantidade de pallets, entre outras.",
      "Escolha a ordenação do cabeçalho e dos itens.",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para acompanhar compras em atraso ou parcialmente entregues — importante para cobrar fornecedores e prever impacto no contas a pagar.",
    inputs: ["Filial, fornecedor, período, filtros de produto"],
    outputs: ["Relatório de pedidos pendentes, com quantidade pedida/entregue/pendente por item"],
    dicas: ["Marque \"exibir apenas pedidos com entrega parcial\" quando quiser focar só nos casos que já começaram a ser atendidos, mas ainda faltam itens — separado dos que ainda não tiveram nenhuma entrega."],
    fonte: "https://www.youtube.com/watch?v=zAucbDJa51g",
    tdn: null
  },
  {
    numero: "275", nome: "Cancelar Pedido de Compra", nivel: "ASSOCIATE", categoria: "compras", icon: "xCircle",
    summ: "Cancela um pedido de compra inteiro ou apenas itens específicos dele.",
    oque: "Cancela pedidos de compra — total ou parcialmente (apenas alguns itens).",
    passos: [
      "Acesse a rotina <strong>275</strong> e pesquise o pedido pelos filtros disponíveis.",
      "Selecione o pedido e escolha \"Excluir Item\" (para remover itens específicos) ou \"Excluir\" (para cancelar o pedido inteiro).",
      "Informe o motivo do cancelamento.",
      "Confirme."
    ],
    quando: "Use quando um pedido de compra (ou parte dele) precisar ser cancelado antes de ter mercadoria recebida — por exemplo, negociação desfeita ou item substituído.",
    inputs: ["Pedido e itens a cancelar", "Motivo do cancelamento"],
    outputs: ["Pedido ou itens cancelados, valor do pedido recalculado"],
    dicas: ["Não é preciso cancelar o pedido inteiro para corrigir um item errado — a exclusão por item resolve sem afetar o restante do pedido."],
    fonte: "https://www.youtube.com/watch?v=QJPPn8Aw6Io",
    tdn: null
  },
  {
    numero: "1301", nome: "Receber Mercadoria", nivel: "ASSOCIATE", categoria: "compras", icon: "arrowIn",
    summ: "Registra a entrada física e fiscal da mercadoria — normal, bonificada, parcial e vários outros tipos, sempre a partir de um pedido de compra.",
    oque: "Rotina central de <strong>recebimento de mercadoria</strong> — todo produto cujo estoque é gerenciado pelo sistema, ou que exige escrituração fiscal, precisa entrar por aqui. Cobre entrada normal, bonificada, entrega futura, simples remessa, consignação, remessa triangular, entre outros tipos.",
    passos: [
      "Acesse a rotina <strong>1301</strong> e clique em \"Novo\".",
      "Informe filial e tipo de entrada (normal, bonificada, simples remessa etc.) — entradas normais e bonificadas exigem pedido de compra prévio.",
      "Preencha data de emissão/saída da NF, número, série e fornecedor — o sistema avisa se há atraso em relação ao prazo de entrega negociado (calculável para carta de prorrogação do contas a pagar).",
      "Localize o pedido do fornecedor e inclua os itens (individualmente ou todos de uma vez). Para produtos com controle de lote, informe número, quantidade, datas de fabricação e validade de cada lote.",
      "Para entradas parciais, informe apenas a quantidade efetivamente recebida por item — a legenda de cores marca produtos com entrega parcial.",
      "Use o botão \"Aplicações\" (igual ao da rotina 220) para replicar ajustes tributários em vários itens de uma vez, e configure o parcelamento do contas a pagar gerado."
    ],
    quando: "Use sempre que uma mercadoria física chegar à empresa — é o ponto que conecta o pedido de compra ao estoque e ao contas a pagar. Sem essa entrada, o produto não existe no estoque gerenciado nem na escrituração fiscal.",
    inputs: ["Pedido de compra vinculado", "Dados da nota fiscal do fornecedor (número, série, data)", "Quantidades recebidas (totais ou parciais) e lotes, se aplicável"],
    outputs: ["Estoque atualizado (+)", "Título de contas a pagar gerado", "Base para conferência e eventual devolução"],
    dicas: ["A mensagem de atraso na entrega ao selecionar o fornecedor é calculada automaticamente (data de entrada − data de emissão do pedido − prazo de entrega) — útil para decidir se vale emitir carta de prorrogação junto ao contas a pagar."],
    fonte: "https://www.youtube.com/watch?v=quR-MWS2sKk",
    tdn: null
  },
  {
    numero: "1313", nome: "Emitir Espelho da NF de Entrada", nivel: "ASSOCIATE", categoria: "compras", icon: "fileText",
    summ: "Emite um espelho completo de uma nota fiscal de entrada já lançada, com itens, tributação, contas a pagar e verbas vinculadas.",
    oque: "Emite um <strong>espelho</strong> (documento de conferência) de notas fiscais de entrada já lançadas na rotina 1301, com todas as informações da entrada.",
    passos: [
      "Acesse a rotina <strong>1313</strong> e filtre por filial, número de nota, pedido, fornecedor, comprador, transportadora ou produto.",
      "Opcionalmente, selecione uma moeda e data de cotação para emitir os valores convertidos.",
      "Clique em \"Pesquisar\" — a grade superior lista as notas e a inferior detalha itens, contas a pagar, tributação, fretes e verbas.",
      "Selecione a nota e clique em \"Imprimir\"."
    ],
    quando: "Use para conferência interna ou para disponibilizar ao fornecedor/auditoria um resumo completo de uma entrada específica já processada.",
    inputs: ["Filtros de nota, pedido ou fornecedor"],
    outputs: ["Espelho da nota fiscal de entrada, com itens, tributação e financeiro"],
    dicas: ["A opção de moeda/cotação é útil para conferências em operações com fornecedores no exterior ou referência em moeda estrangeira."],
    fonte: "https://www.youtube.com/watch?v=zW-30dZXDY4",
    tdn: null
  },
  {
    numero: "218", nome: "Relatório de Entrada de Mercadoria", nivel: "ASSOCIATE", categoria: "compras", icon: "clipboard",
    summ: "Relatório com oito formatos possíveis (analítico/sintético, por nota ou por fornecedor) de todas as entradas realizadas.",
    oque: "Relatório de todas as <strong>entradas de mercadoria</strong> realizadas, com oito formatos de apresentação disponíveis (analítico ou sintético, por nota fiscal ou por fornecedor, entre outras combinações).",
    passos: [
      "Acesse a rotina <strong>218</strong> e filtre por filial, número/transação de nota, período de entrada ou emissão, tipo de entrada, fornecedor, departamento, comprador ou produto.",
      "Escolha a ordenação desejada.",
      "Nas opções, escolha o formato do relatório (um dos oito disponíveis).",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para análises de compras por período, fornecedor ou produto — desde conferências detalhadas nota a nota até resumos gerenciais por fornecedor.",
    inputs: ["Filial, período, tipo de entrada, filtros de produto/fornecedor"],
    outputs: ["Relatório de entradas no formato escolhido, incluindo contas a pagar gerados"],
    dicas: ["O relatório analítico por nota fiscal traz até os lançamentos individuais do contas a pagar gerados por aquela entrada — útil para reconciliação financeira detalhada."],
    fonte: "https://www.youtube.com/watch?v=CDPynney25M",
    tdn: null
  },
  {
    numero: "1307", nome: "Cancelar NF de Entrada", nivel: "ASSOCIATE", categoria: "compras", icon: "xCircle",
    summ: "Cancela uma nota fiscal de entrada já lançada, validando se há estoque físico e contábil suficiente para reverter.",
    oque: "Cancela uma <strong>nota fiscal de entrada</strong> já lançada na rotina 1301.",
    passos: [
      "Acesse a rotina <strong>1307</strong> e pesquise por filial, transação, número, série, fornecedor ou período de entrada.",
      "Observe a legenda de cores: itens em azul têm estoque físico insuficiente para o cancelamento; em vermelho, estoque contábil insuficiente (provavelmente já houve saída desses produtos).",
      "Selecione uma nota com estoque suficiente e clique em \"Cancelar NF\".",
      "Confirme, mesmo diante do aviso de que os custos dos produtos podem ter sido recalculados por média ponderada após a entrada."
    ],
    quando: "Use quando uma NF de entrada foi lançada incorretamente e ainda há saldo de estoque suficiente para reverter. Se o produto já teve saída (venda, transferência), o cancelamento pode ser bloqueado — nesse caso, avalie estorno via outros meios com o setor fiscal/contábil.",
    inputs: ["Nota fiscal de entrada a cancelar"],
    outputs: ["NF de entrada cancelada, estoque e custo recalculados"],
    dicas: ["Se o fechamento diário já foi feito, os custos recalculados por média ponderada já estão gravados nos históricos fiscais — o cancelamento pode ter efeitos em cascata sobre o custo de outros produtos, avalie com cautela."],
    fonte: "https://www.youtube.com/watch?v=5yi8JKDDtHU",
    tdn: null
  },
  {
    numero: "1106", nome: "Manutenção de Bônus de Recebimento de Mercadoria", nivel: "ASSOCIATE", categoria: "compras", icon: "checkSquare",
    summ: "Confere a contagem física do recebimento contra a nota fiscal, identificando divergências de quantidade, validade e avarias.",
    oque: "Confere se a <strong>contagem física</strong> do que foi recebido é igual à quantidade faturada pelo fornecedor. Organizada em abas que representam cada etapa: montagem do bônus, digitação da conferência e relatório de divergências.",
    passos: [
      "Acesse a rotina <strong>1106</strong>, aba \"Montar Bônus\", filtre e pesquise as notas fiscais de entrada do período.",
      "Clique em \"Novo\" e dê duplo clique nas notas que farão parte do bônus (elas ficam destacadas em azul).",
      "Confirme — a rotina mostra totalizadores (quantidade de notas, peso, valor).",
      "Digite a contagem física conferida item a item.",
      "Consulte o \"Relatório de Divergências\" para ver produtos com quantidade, data de validade ou fabricação diferentes do informado na nota."
    ],
    quando: "Use como etapa de controle de qualidade do recebimento — antes de armazenar definitivamente a mercadoria. Conceito importante: <strong>avaria lançada corretamente não é divergência</strong> — divergência é quando a quantidade contada não bate com o que a nota informa (fora do que já foi identificado como avaria).",
    inputs: ["Notas fiscais de entrada agrupadas no bônus", "Contagem física por item"],
    outputs: ["Bônus de conferência registrado", "Relatório de divergências (quantidade, validade, fabricação)"],
    dicas: ["Não confunda avaria com divergência: se a quantidade total bate (produto bom + produto avariado = quantidade da nota), não há divergência — só o registro da avaria."],
    fonte: "https://www.youtube.com/watch?v=4eO2Ob5jHlI",
    tdn: null
  },
  {
    numero: "1302", nome: "Devolução a Fornecedor", nivel: "ASSOCIATE", categoria: "compras", icon: "undo",
    summ: "Devolve mercadoria a um fornecedor, vinculada a uma entrada já lançada (devolução normal) ou não (devolução avulsa).",
    oque: "Realiza a <strong>devolução</strong> de notas de entrada de mercadoria ao fornecedor. Suporta devolução normal (vinculada a uma entrada existente), de entrega futura, comodato, consignação, avaria/trocas, remessa, e uma modalidade especial: <strong>devolução avulsa</strong>, para casos em que a entrada original não foi lançada no Winthor (comum logo após um go-live, quando a entrada aconteceu no sistema legado).",
    passos: [
      "Acesse a rotina <strong>1302</strong>, clique em \"Novo\", informe filial e tipo de devolução.",
      "Informe o fornecedor — <strong>importante:</strong> ele precisa estar cadastrado também como cliente, pois a devolução usa o código de fornecedor no papel de cliente.",
      "Para devolução normal: a rotina localiza as entradas do fornecedor no período informado; selecione a nota e os itens a devolver.",
      "Para devolução avulsa: acesse a aba correspondente e pesquise os produtos diretamente (por código, código de fábrica, embalagem etc.), já que não há uma nota de entrada de referência no sistema.",
      "Confirme a devolução, gerando ou não NF conforme o cenário."
    ],
    quando: "Use ao devolver mercadoria por avaria, divergência ou não conformidade. A modalidade avulsa é o caminho certo quando não existe entrada correspondente lançada no Winthor.",
    inputs: ["Fornecedor (cadastrado também como cliente)", "Nota de entrada original (ou pesquisa direta, na avulsa)", "Itens e quantidades a devolver"],
    outputs: ["NF de devolução gerada (quando aplicável)", "Estoque revertido", "C/Pagar ajustado"],
    dicas: ["Se a devolução não encontrar a nota de entrada esperada, confirme antes se aquela entrada foi realmente lançada no Winthor — pode ser um caso legítimo para devolução avulsa."],
    fonte: "https://www.youtube.com/watch?v=pa2P_ImALI0",
    tdn: null
  },
  {
    numero: "1348", nome: "Espelho da NF de Devolução a Fornecedor", nivel: "ASSOCIATE", categoria: "compras", icon: "fileText",
    summ: "Emite o espelho de notas de devolução (normal ou avulsa) a fornecedor, com cabeçalho, itens e tributação.",
    oque: "Emite o <strong>espelho</strong> de notas fiscais de devolução a fornecedor — tanto de devoluções normais quanto avulsas.",
    passos: [
      "Acesse a rotina <strong>1348</strong> e filtre por transação de saída, número de nota, nota fiscal de origem, período, fornecedor ou valor.",
      "Clique em \"Pesquisar\" e selecione a devolução desejada.",
      "Clique em \"Imprimir\"."
    ],
    quando: "Use para conferência ou registro documental de uma devolução já emitida — inclusive para devoluções avulsas, sem nota de entrada original vinculada.",
    inputs: ["Filtros de nota, período ou fornecedor"],
    outputs: ["Espelho da nota de devolução, com itens, totalizadores e tributação"],
    dicas: ["Funciona igualmente para devoluções normais e avulsas — não é preciso rotina separada para cada modalidade."],
    fonte: "https://www.youtube.com/watch?v=l7ASyQKQIYM",
    tdn: null
  },
  {
    numero: "1327", nome: "Cancelar NF de Devolução a Fornecedor", nivel: "ASSOCIATE", categoria: "compras", icon: "xCircle",
    summ: "Cancela uma nota fiscal de devolução a fornecedor ainda não impressa (ou com confirmação explícita, mesmo já impressa).",
    oque: "Cancela notas fiscais de <strong>devolução a fornecedor</strong> já emitidas.",
    passos: [
      "Acesse a rotina <strong>1327</strong> e filtre por filial, número, transação, período ou fornecedor (como cliente).",
      "Selecione a nota de devolução e clique em \"Cancelar NF\".",
      "Se a nota ainda não foi impressa, a rotina avisa e pede confirmação para prosseguir mesmo assim.",
      "Informe o motivo e confirme."
    ],
    quando: "Use quando uma devolução foi lançada por engano ou precisa ser refeita — funciona tanto para devoluções normais quanto avulsas.",
    inputs: ["Nota de devolução a cancelar", "Motivo do cancelamento"],
    outputs: ["Nota de devolução cancelada"],
    dicas: ["A rotina avisa se a nota ainda não foi impressa — vale considerar se isso é esperado no seu processo antes de confirmar o cancelamento."],
    fonte: "https://www.youtube.com/watch?v=ba7xkH1Q5Cg",
    tdn: null
  },
  {
    numero: "1328", nome: "Relatório de Devolução a Fornecedor", nivel: "ASSOCIATE", categoria: "compras", icon: "clipboard",
    summ: "Relatório sintético ou analítico de devoluções a fornecedor, com produtos, quantidades, avarias e motivo.",
    oque: "Emite relatórios de <strong>devolução a fornecedor</strong>, no formato sintético ou analítico.",
    passos: [
      "Acesse a rotina <strong>1328</strong> e filtre por filial, intervalo de datas, tipo de devolução, fornecedor, estado de origem, motivo ou forma de pagamento.",
      "Escolha entre relatório sintético ou analítico.",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para análise gerencial de devoluções — identificar fornecedores com mais devoluções, motivos recorrentes ou impacto financeiro. O analítico detalha produto, lote, quantidade devolvida/avariada/comprada; o sintético foca no resumo por nota.",
    inputs: ["Filial, período, filtros de fornecedor/motivo/forma de pagamento"],
    outputs: ["Relatório de devoluções a fornecedor no formato escolhido"],
    dicas: ["Cruzar esse relatório por motivo de devolução (rotina 518) ajuda a identificar se um fornecedor específico tem um padrão recorrente de avaria ou erro de expedição."],
    fonte: "https://www.youtube.com/watch?v=NrwLENfuLgw",
    tdn: null
  },
  {
    numero: "201", nome: "Precificar Produtos", nivel: "ASSOCIATE", categoria: "precificacao", icon: "dollar", segmentos: ["dist"],
    summ: "Rotina central de precificação por região — calcula CMV, margem e preço sugerido, permitindo aplicar preços futuros por produto/região.",
    oque: "Rotina de precificação para <strong>venda por região</strong> (a alternativa por embalagem é a rotina 2017). O preço de venda se decompõe em <strong>CMV</strong> (custo da mercadoria vendida) + <strong>margem</strong>. O CMV é sempre calculado a partir do <strong>custo financeiro</strong> (custo médio ponderado da entrada, rotina 1301), ainda que o sistema também guarde custo real, contábil e da última entrada.",
    passos: [
      "Acesse a rotina <strong>201</strong> e informe a Filial (único filtro obrigatório — necessário porque o custo financeiro é sempre por filial).",
      "Use os demais filtros opcionais: departamento, fornecedor, região de venda, comprador, marca, linha, NCM ou até o número da transação de entrada (para precificar só os produtos de uma nota específica).",
      "Clique em \"Pesquisar\" — a grade mostra produtos com custo base (financeiro ou real, conforme o parâmetro 1907 da rotina 132 ou configuração específica no produto), margem ideal e preço sugerido.",
      "Preencha \"Margem Futura\" ou \"Preço Futuro\" — os dois campos são conectados: informar um calcula o outro automaticamente.",
      "Use o botão \"Aplicar Preço Sugerido\" para transferir o preço sugerido ao preço futuro (com opções de aplicar em todas as regiões/produtos listados, ou só nos com margem/preço zerados).",
      "Aplique o preço para venda externa quando estiver pronto — isso move o valor de \"preço futuro\" para \"preço atual\", tornando-o efetivo."
    ],
    quando: "Use diariamente, após o recebimento de novas entradas de mercadoria (a variação de custo pede revisão de preço), ou periodicamente para revisar margens. As sete colunas de \"preço futuro/atual\" correspondem aos sete parâmetros de acréscimo configuráveis na rotina 132, que podem ser vinculados a planos de pagamento específicos (rotina 523).",
    inputs: ["Filial (obrigatório)", "Filtros de produto/região (opcionais)", "Margem futura ou preço futuro"],
    outputs: ["Preço sugerido calculado", "Preço futuro/atual aplicado, visível na rotina 316 e no PDV"],
    dicas: ["Produtos com preço atual abaixo do CMV estão sendo vendidos com prejuízo — revise a grade regularmente em busca desses casos antes de aplicar o preço para venda externa."],
    fonte: "https://www.youtube.com/watch?v=rKkx8xSorZM",
    tdn: null
  },
  {
    numero: "3314", nome: "Cadastrar Tabela de Preço do Cliente", nivel: "ASSOCIATE", categoria: "precificacao", icon: "users", segmentos: ["dist"],
    summ: "Vincula um cliente diretamente a uma região de preço, sem alterar sua praça (que continua definindo a logística de entrega).",
    oque: "Por padrão, a tabela de preço do cliente vem da região vinculada à sua praça (rotina 519). Esta rotina permite <strong>vincular o cliente diretamente a uma região de preço diferente</strong>, sem alterar a praça (que continua controlando a logística/roteirização de entrega).",
    passos: [
      "Acesse a rotina <strong>3314</strong> e informe o cliente.",
      "Selecione a região de preço específica que deseja vincular a esse cliente.",
      "Confirme o vínculo."
    ],
    quando: "Use quando um cliente específico (ex.: uma grande rede de supermercados) precisa de uma tabela de preço diferente da região geográfica onde está fisicamente localizado, mas sem mexer na sua praça — que segue controlando a rota de entrega.",
    inputs: ["Cliente", "Região de preço a vincular"],
    outputs: ["Cliente vinculado a uma região de preço específica, preservando sua praça de origem"],
    dicas: ["Use esse vínculo para redes/clientes com acordo comercial próprio — evita ter que criar uma praça nova só para diferenciar preço, quando a logística de entrega continua a mesma."],
    fonte: "https://www.youtube.com/watch?v=FuBeteyJDPM",
    tdn: null
  },
  {
    numero: "266", nome: "Bloquear/Desbloquear Produtos no Estoque", nivel: "ASSOCIATE", categoria: "precificacao", icon: "lock", segmentos: ["dist","varejo"],
    summ: "Bloqueia ou desbloqueia manualmente produtos para venda, com filtros ricos por transação de entrada, bônus de conferência ou endereço.",
    oque: "Apesar do nome, serve tanto para <strong>bloquear quanto desbloquear</strong> estoque. Complementa o bloqueio/desbloqueio automático feito por outras rotinas (1301, 1303, 1360, 1181) com uma interface manual e bastante flexível.",
    passos: [
      "Acesse a rotina <strong>266</strong> e filtre por filial, fornecedor, motivo de devolução, produto, classificação mercadológica, quantidade de estoque, situação (avariado/bloqueado) ou por uma lista de produtos salva.",
      "Use os filtros adicionais: comprador, número de transação de entrada (desbloqueia só a quantidade daquela entrada específica), código de fabricante, período, código de barras ou número de bônus de conferência (desbloqueia só o que foi conferido naquele bônus).",
      "Escolha a fórmula de cálculo do estoque disponível (padrão de vendas, padrão de compras, ou padrão de vendas desconsiderando estoque pendente).",
      "Selecione os produtos e execute o bloqueio ou desbloqueio."
    ],
    quando: "Use para gestão manual e pontual da disponibilidade de produtos — por exemplo, liberar apenas a quantidade de uma entrada específica, ou bloquear um produto com problema de qualidade identificado fora do fluxo automático de conferência.",
    inputs: ["Filtros de produto/entrada/bônus/endereço", "Fórmula de cálculo do estoque disponível"],
    outputs: ["Produtos bloqueados ou desbloqueados para venda, conforme os filtros aplicados"],
    dicas: ["Informar o número da transação de entrada ou do bônus de conferência permite liberar exatamente aquele lote — mais preciso do que desbloquear o produto inteiro."],
    fonte: "https://www.youtube.com/watch?v=iLHEMJ5vJZs",
    tdn: null
  },
  {
    numero: "552", nome: "Atualizar Tabela de Preços e Estoque", nivel: "ASSOCIATE", categoria: "precificacao", icon: "database", segmentos: ["dist","varejo"],
    summ: "Aplica em lote os preços futuros definidos na rotina 201/2017, atualiza custos ST da última entrada e libera entradas bloqueadas.",
    oque: "Parte do conjunto de rotinas de atualização do sistema (junto com 504 diária e 506 mensal). Cobre <strong>aplicação em lote do preço de venda</strong> (o mesmo efeito de aplicar preço na 201/2017, porém para vários produtos/regiões de uma vez), atualização de custos de ST da última entrada, e <strong>liberação de entradas bloqueadas</strong>.",
    passos: [
      "Acesse a rotina <strong>552</strong>.",
      "Marque a opção 1 (atualização de preço de venda) e informe o período de alteração e, se desejar, uma região específica (em branco, aplica a todas).",
      "Marque a opção 1.2 para atualizar custos de ST da última entrada, com filtros de fornecedor/produto/filial/período.",
      "Marque a opção 3 para liberar entradas bloqueadas — escolha filial (ou todas), se libera todos os produtos, e se restringe a um fornecedor/período específico.",
      "Confirme o processamento."
    ],
    quando: "Use como rotina de lote para aplicar precificação em massa (mais eficiente que aplicar produto a produto na 201) e para liberar entradas bloqueadas de forma centralizada. Também tem uma versão de execução semanal, que soma fechamentos e consolidações (giro-dia, tabela de situação tributária) conforme o parâmetro 1909 da rotina 132.",
    inputs: ["Período, região (opcional)", "Filtros de fornecedor/produto/filial para custos ST", "Filtros para liberação de entradas bloqueadas"],
    outputs: ["Preços de venda aplicados em lote", "Custos ST atualizados", "Entradas bloqueadas liberadas"],
    dicas: ["A versão semanal desta rotina também atualiza a tabela de situação tributária das regiões sempre que há mudança em figuras tributárias — se uma figura mudou e o preço não refletiu, rode essa atualização."],
    fonte: "https://www.youtube.com/watch?v=Sc_V0IEkvA0",
    tdn: null
  },
  {
    numero: "274", nome: "Relatório de Produtos Bloqueados", nivel: "ASSOCIATE", categoria: "precificacao", icon: "lock", segmentos: ["dist","varejo"],
    summ: "Relatório de produtos com estoque bloqueado, com opção de detalhar avarias e escolher qual tipo de custo exibir.",
    oque: "Emite relatórios dos produtos com <strong>estoque bloqueado</strong>, com diversas opções de filtro e de custo a exibir.",
    passos: [
      "Acesse a rotina <strong>274</strong> e filtre por filial, departamento, seção, fornecedor, categoria, subcategoria, marca, linha ou comprador.",
      "Marque as opções de exibição: produtos com quantidade indenizável (avaria), informações da última entrada, quantidade em unidade master.",
      "Escolha o tipo de custo a exibir (real, financeiro, última entrada, real + ICMS, ou valor da entrada) e o tipo de quebra do relatório (por departamento, seção, fornecedor ou sintético por fornecedor).",
      "Clique em \"Imprimir\"."
    ],
    quando: "Use para monitorar o volume de estoque parado por bloqueio — seja avaria, seja bloqueio manual — e seu impacto financeiro, segmentado por diferentes critérios de custo.",
    inputs: ["Filial, filtros de produto/fornecedor", "Tipo de custo e tipo de quebra do relatório"],
    outputs: ["Relatório de produtos bloqueados com quantidade e valor (estoque bloqueado e avaria)"],
    dicas: ["Rode esse relatório periodicamente para identificar estoque parado que está gerando custo sem gerar venda — é um bom indicador para revisar bloqueios antigos."],
    fonte: "https://www.youtube.com/watch?v=pbi_hlirNKQ",
    tdn: null
  },
  {
    numero: "503", nome: "Emitir Tabela de Preço", nivel: "ASSOCIATE", categoria: "precificacao", icon: "fileText", segmentos: ["dist","varejo"],
    summ: "Emite a tabela de preços impressa dos produtos, em diversos layouts (por código, departamento, fornecedor) e formatos de impressora.",
    oque: "Emite a <strong>tabela de preço</strong> dos produtos, com layout adaptado ao tipo de impressora (laser ou matricial) e diferentes formatos de organização.",
    passos: [
      "Acesse a rotina <strong>503</strong> e informe a data de emissão, filial e região (múltipla seleção permitida).",
      "Filtre por departamento, seção, marca, fornecedor (ou fornecedor principal), distribuição ou linha de produto.",
      "Escolha o tipo de tabela (por código do produto, descrição, departamento etc.) — cada tipo usa um layout de relatório diferente.",
      "Para impressora matricial, escolha o layout específico; para arquivo de texto, a rotina gera um TXT.",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para gerar tabelas de preço físicas ou em arquivo para consulta de equipe de vendas, clientes ou parceiros — as colunas de preço (à vista, 7, 14, 21, 28 dias) refletem os planos de pagamento configurados nas rotinas 132/201/523.",
    inputs: ["Data de emissão, filial, região, filtros de produto"],
    outputs: ["Tabela de preço emitida (impressa ou em arquivo TXT), no layout escolhido"],
    dicas: ["Se a distribuição da tabela for digital, prefira a opção de arquivo de texto — mais fácil de compartilhar e integrar com outras ferramentas do que o layout de impressão matricial."],
    fonte: "https://www.youtube.com/watch?v=QrQdqbfMk5g",
    tdn: null
  },
  {
    numero: "2017", nome: "Precificar por Embalagem (Varejo)", nivel: "ASSOCIATE", categoria: "precificacao", icon: "package", segmentos: ["varejo"],
    summ: "Define o preço de venda por unidade de embalagem (caixa, fardo, pack) — a rotina de precificação usada no varejo, alternativa à 201 (por produto).",
    oque: "Rotina de precificação específica do <strong>varejo</strong>, onde o produto é comercializado por <strong>embalagem</strong> (caixa, fardo, pack) e não por unidade avulsa como no distribuidor. Calcula preço e margem por embalagem, derivando automaticamente o preço unitário. É a alternativa à rotina 201 quando a unidade de negociação do cliente é a embalagem, não o produto isolado.",
    passos: [
      "Acesse a rotina <strong>2017</strong> e selecione o produto.",
      "Selecione a embalagem — a unidade de venda no varejo (cadastrada previamente nas rotinas 203 e 2014).",
      "Analise o custo por embalagem exibido pela rotina.",
      "Informe o preço de venda desejado por embalagem — o sistema calcula automaticamente o preço unitário e a margem correspondente.",
      "Confirme e publique o novo preço nas tabelas de venda."
    ],
    quando: "Use para definir preços de produtos vendidos por embalagem no canal varejo. <strong>Não use a rotina 201 para esse cenário</strong> — ela precifica por produto/região e não reflete corretamente a lógica de embalagem do varejo.",
    inputs: ["Produto", "Tipo de embalagem (rotinas 203 e 2014)", "Custo por embalagem", "Margem desejada"],
    outputs: ["Preço de venda por embalagem publicado na tabela", "Preço unitário calculado automaticamente"],
    dicas: [
      "Confira se o múltiplo de embalagem está correto no cadastro do produto (rotina 203) antes de precificar — um múltiplo errado distorce o preço unitário calculado.",
      "A margem por embalagem pode parecer diferente da margem por unidade — sempre analise na mesma unidade de negociação usada com o cliente.",
      "Para promoções de embalagem com vigência definida, combine com a rotina 2011 — o preço original volta automaticamente ao fim do período."
    ],
    fonte: null,
    tdn: null
  },
  {
    numero: "316", nome: "Digitar Pedido de Venda", nivel: "ASSOCIATE", categoria: "vendas", icon: "filePlus", segmentos: ["dist","varejo"],
    summ: "Rotina central de vendas para distribuição — pedido só inicia com F10, com origem de venda, tipo de venda e conceitos de posição do pedido.",
    oque: "Rotina central de digitação de pedidos para o canal de distribuição, construída para máxima produtividade via <strong>teclas de atalho</strong>. O comportamento do pedido varia conforme a <strong>origem da venda</strong> (balcão, balcão reserva, telemarketing) e o <strong>tipo de venda</strong> (TV1 normal, TV5 bonificada, TV7/TV8 entrega futura etc., parametrizados por cliente na rotina 308).",
    passos: [
      "Acesse a rotina <strong>316</strong> — a tela inicial é de pesquisa de cliente (código, razão social, nome fantasia ou CPF); use F9 para localizar, F8/F7 para navegar entre resultados.",
      "Selecione a Origem da Venda (balcão, balcão reserva, telemarketing) e pressione <strong>F10</strong> — único jeito de iniciar o pedido, não há botão para isso.",
      "Preencha o cabeçalho: tipo de venda, se é pedido agrupado, e demais dados.",
      "Na aba de itens (F5): digite o código do produto e Enter, informe quantidade e desconto (percentual ou valor — um calcula o outro automaticamente) e confirme com a seta verde. Todo desconto precisa estar previamente autorizado/cadastrado.",
      "Use a aba de tabela de produtos (F6) para pesquisar itens por outros critérios quando não souber o código de cor.",
      "Na aba F7 (Total): revise observações do pedido/entrega, endereço de entrega (rotina 3324) e confirme."
    ],
    quando: "Use para todo pedido do canal de distribuição. <strong>Atenção com venda balcão:</strong> ela fatura automaticamente no momento em que o pedido é gravado — não há corte posterior possível; qualquer ajuste exige devolução ou cancelamento total. Se o parâmetro 3922 da rotina 132 estiver ativo, trocar o endereço de entrega após inserir itens pode mudar a tributação de saída.",
    inputs: ["Cliente, origem e tipo de venda", "Itens, quantidades e descontos", "Endereço de entrega (se aplicável)"],
    outputs: ["Pedido de venda registrado, em alguma posição (liberado, montado, bloqueado, pendente)", "Estoque reservado", "Comissão calculada"],
    dicas: ["O número do pedido é formado pelo código do RCA + sequencial — útil para saber rapidamente quem digitou, só olhando o número."],
    fonte: "https://www.youtube.com/watch?v=yWNTVW-w6g4",
    tdn: null
  },
  {
    numero: "301", nome: "Autorizar Preço de Venda", nivel: "ASSOCIATE", categoria: "vendas", icon: "checkSquare", segmentos: ["dist"],
    summ: "Gera autorizações de uso único para vender abaixo do preço de tabela, quando não há desconto/política previamente cadastrado.",
    oque: "Sempre que o preço de venda for menor que o preço de tabela e não houver desconto cadastrado, política de preço fixo ou de desconto que justifique automaticamente, é preciso uma <strong>autorização de preço de venda</strong>. Cada autorização é de <strong>uso único</strong> — depois de aplicada em um pedido, uma nova precisa ser criada para o próximo desconto.",
    passos: [
      "Para criar previamente: acesse a rotina <strong>301</strong>, informe o produto, o preço/desconto autorizado e o período de validade (pode incluir faixa de quantidade mínima).",
      "Alternativa: crie a autorização no ato da digitação — na rotina 316, ao inserir um item com preço abaixo da tabela, o sistema alerta \"preço inválido\" e pergunta se deseja gerar autorização sob supervisão de senha.",
      "Se confirmar, um usuário com permissão informa a senha e a autorização é criada e já aplicada ao item.",
      "Confira em \"Origem de Preço\" no pedido: número da autorização, percentual de desconto, período de validade."
    ],
    quando: "Use quando precisar vender abaixo do preço de tabela sem uma política de desconto ou preço fixo já configurada. Lembre-se: é sempre uso único — para o próximo pedido com o mesmo desconto, gera-se outra autorização.",
    inputs: ["Produto, preço/desconto, período de validade (e faixa de quantidade, se aplicável)"],
    outputs: ["Autorização de preço de venda criada, consumida no primeiro pedido que a utilizar"],
    dicas: ["Se um desconto é recorrente para um grupo de clientes ou produtos, considere migrar para uma política de desconto (rotina 561) em vez de gerar autorizações uma a uma — menos trabalho manual repetido."],
    fonte: "https://www.youtube.com/watch?v=eCuJ9ZsrE4w",
    tdn: null
  },
  {
    numero: "336", nome: "Alterar Pedido de Venda", nivel: "ASSOCIATE", categoria: "vendas", icon: "edit", segmentos: ["dist"],
    summ: "Altera pedidos ainda não faturados e libera pedidos bloqueados (financeiro/comercial) ou pendentes por falta de estoque.",
    oque: "Altera pedidos de venda <strong>ainda não faturados</strong>, libera pedidos bloqueados (por motivo financeiro ou comercial) e libera pedidos pendentes por falta de estoque. <strong>Não mostra</strong> pedidos faturados nem cancelados — para isso, use a rotina 335.",
    passos: [
      "Acesse a rotina <strong>336</strong> e filtre por filial, tipo de venda, período, percentual de lucro, posição do pedido (bloqueado, pendente, liberado, montado), status/crédito do cliente, entre outros.",
      "Clique em \"Pesquisar\" — a grade superior lista pedidos, a inferior mostra os itens do pedido selecionado (legenda de cores indica posição).",
      "Use os botões de ação conforme o contexto do pedido: motivo de bloqueio, alterar data de previsão de faturamento, alterar plano de pagamento (pode gerar estorno de autorização de preço e recálculo do valor), marcar/desmarcar agrupamento.",
      "Para liberar um pedido bloqueado por limite de crédito excedido: dê duplo clique — a liberação manual depende de permissão específica na rotina 528 (percentual para exceder limite de crédito) ou de autorização prévia na rotina 381."
    ],
    quando: "Use para ajustar pedidos digitados antes do faturamento, ou para destravar pedidos bloqueados/pendentes. Ao trocar o plano de pagamento, fique atento: como o plano influencia coluna de preço (rotina 132), o valor do pedido pode ser recalculado — a permissão 85 da rotina 530 permite manter o preço original mesmo trocando o plano.",
    inputs: ["Filtros de pedido (filial, posição, período, cliente)", "Ação desejada (liberar, alterar data, trocar plano de pagamento etc.)"],
    outputs: ["Pedido alterado ou liberado, pronto para seguir o fluxo (montagem, faturamento)"],
    dicas: ["Antes de liberar manualmente um pedido bloqueado por crédito, considere se o caminho correto não seria a rotina 381 (autorização formal de limite) — liberar via permissão de usuário é mais informal e menos rastreável."],
    fonte: "https://www.youtube.com/watch?v=QZG_fITBCys",
    tdn: null
  },
  {
    numero: "381", nome: "Autorizar Limite de Crédito", nivel: "ASSOCIATE", categoria: "vendas", icon: "checkSquare", segmentos: ["dist"],
    summ: "Complementa formalmente o limite de crédito de um cliente, liberando pedidos bloqueados por excesso de limite (ou antecipando a liberação).",
    oque: "Complementa o <strong>limite de crédito</strong> de um cliente — geralmente para liberar um pedido já bloqueado por limite excedido, ou preventivamente, para que o próximo pedido já entre liberado.",
    passos: [
      "Acesse a rotina <strong>381</strong> e pesquise por número de autorização, período, cliente, RCA, funcionário, status de utilização ou origem do pedido.",
      "Para autorizar: inclua uma nova autorização informando cliente e valor complementar de crédito.",
      "O pedido bloqueado por limite (visível na rotina 336, motivo \"limite de crédito excedido\") passa a poder ser liberado usando essa autorização."
    ],
    quando: "Use como alternativa formal e rastreável à liberação manual via permissão de usuário (rotina 528) — mais indicada quando o processo de crédito da empresa exige aprovação documentada. Se o usuário responsável pela liberação já tem permissão de exceder limite configurada na 528, o sistema pode nem exigir essa autorização.",
    inputs: ["Cliente, valor de crédito adicional autorizado"],
    outputs: ["Autorização de limite de crédito registrada, disponível para liberar pedidos bloqueados"],
    dicas: ["Use o log de autorizações (utilizadas/não utilizadas) para auditar concessões de crédito extra — bom indicador de risco por cliente ao longo do tempo."],
    fonte: "https://www.youtube.com/watch?v=PgU2hkTvvm8",
    tdn: null
  },
  {
    numero: "329", nome: "Cancelar Pedido de Venda", nivel: "ASSOCIATE", categoria: "vendas", icon: "xCircle", segmentos: ["dist"],
    summ: "Cancela pedidos de venda inteiros ou item a item, com registro obrigatório do motivo e opção de notificar o RCA.",
    oque: "Cancela pedidos de venda feitos na rotina 316 — total ou por item específico.",
    passos: [
      "Acesse a rotina <strong>329</strong>, aba \"Cancelamento de Pedidos\", e filtre por período, número do pedido, RCA, origem, posição ou tipo de agrupamento.",
      "Clique em \"Pesquisar\" — selecione o pedido na grade superior e o item na inferior.",
      "Clique em \"Cancelar Item\" (ou cancele o pedido inteiro), informe o motivo e confirme.",
      "Escolha se deseja notificar o RCA sobre o cancelamento."
    ],
    quando: "Use para desfazer um pedido ou item específico antes do faturamento. <strong>Atenção:</strong> se o pedido tiver apenas um item e ele for cancelado, o pedido inteiro é cancelado automaticamente.",
    inputs: ["Pedido/item a cancelar", "Motivo do cancelamento"],
    outputs: ["Pedido ou item cancelado", "Notificação opcional ao RCA"],
    dicas: ["Ao cancelar o único item de um pedido, o sistema cancela o pedido inteiro — não é necessário (nem possível) cancelar as duas coisas separadamente nesse caso."],
    fonte: "https://www.youtube.com/watch?v=9U9jzB7aWSY",
    tdn: null
  },
  {
    numero: "317", nome: "Emitir Pedido de Venda", nivel: "ASSOCIATE", categoria: "vendas", icon: "fileText", segmentos: ["dist"],
    summ: "Imprime pedidos ou orçamentos em oito modelos diferentes, com opções de mostrar comissão, falta de estoque, endereço de entrega e mais.",
    oque: "Emite a impressão de pedidos ou orçamentos em um dos <strong>oito modelos</strong> disponíveis.",
    passos: [
      "Acesse a rotina <strong>317</strong> e filtre por filial, período/data, tipo de documento (pedido ou orçamento), tipo de venda, carregamento, cliente, cobrança, região, supervisor ou RCA.",
      "Escolha a ordenação (cliente, número do pedido, praça, rota, nota fiscal — esta última só é precisa para pedidos já faturados).",
      "Nas opções, marque o que deseja incluir na impressão: percentual de comissão, acréscimo de preço, itens com falta de estoque, data de vencimento, conversão para unidade master, endereço de entrega, número de vias etc.",
      "Selecione o modelo de impressão e clique em \"Emitir\"."
    ],
    quando: "Use para gerar a via impressa/digital de um pedido — para o cliente, para conferência interna ou para arquivo.",
    inputs: ["Filtros de pedido/orçamento", "Modelo de impressão e opções de conteúdo"],
    outputs: ["Pedido ou orçamento impresso, no modelo e formato escolhidos"],
    dicas: ["Ordenar por número de nota fiscal só funciona corretamente para pedidos já faturados — para pedidos ainda em aberto, prefira outra ordenação."],
    fonte: "https://www.youtube.com/watch?v=WvlgVEhfM4s",
    tdn: null
  },
  {
    numero: "364", nome: "Consultar Tabela de Preço", nivel: "ASSOCIATE", categoria: "vendas", icon: "clipboard", segmentos: ["dist","varejo"],
    summ: "Consulta preços por região/plano de pagamento, com simulação de acréscimo/desconto sem alterar o preço real dos produtos.",
    oque: "Consulta a tabela de preço dos produtos, considerando plano de pagamento (que pode ter acréscimo/desconto próprio) e região.",
    passos: [
      "Acesse a rotina <strong>364</strong> e filtre por plano de pagamento, região (múltipla seleção), produto, fornecedor, departamento, seção, princípio ativo ou marca.",
      "Use o campo de percentual de acréscimo/desconto para <strong>simular</strong> um cenário sem alterar os preços reais — o percentual aparece numa coluna própria de \"preço com desconto/acréscimo\".",
      "Escolha o critério de estoque (disponível ou total), seleção de produtos (todos ou só ofertas) e se considera preço fixo.",
      "Pesquise e analise os resultados."
    ],
    quando: "Use para consultas rápidas do setor comercial — tanto para responder um cliente sobre preço quanto para simular o efeito de um acréscimo/desconto hipotético antes de aplicá-lo de fato (rotina 201).",
    inputs: ["Plano de pagamento, região, filtros de produto", "Percentual de simulação (opcional)"],
    outputs: ["Consulta de preços, com ou sem simulação de acréscimo/desconto"],
    dicas: ["Use o percentual de simulação para testar cenários de campanha antes de aplicar de verdade na rotina 201 — evita mexer no preço real só para conferir o impacto."],
    fonte: "https://www.youtube.com/watch?v=SrWPBDfmNjo",
    tdn: null
  },
  {
    numero: "335", nome: "Consultar Pedidos", nivel: "ASSOCIATE", categoria: "vendas", icon: "clipboard", segmentos: ["dist"],
    summ: "Consulta todos os pedidos, incluindo faturados e cancelados (diferente da rotina 336), com relatórios sintético/analítico.",
    oque: "Consulta pedidos de venda em qualquer posição — <strong>diferente da rotina 336</strong>, aqui aparecem também pedidos faturados, cortados totalmente e cancelados.",
    passos: [
      "Acesse a rotina <strong>335</strong> e use os filtros (ramo de atividade, praça, rota, emitente, transportadora, departamento, cobrança, pedidos com brinde/agrupados, código de rateio de frete).",
      "Nas restrições, escolha a posição do pedido a incluir (todos, exceto cancelados/cortados, montados, liberados, bloqueados, pendentes, faturados, cortados totalmente, cancelados).",
      "Escolha o tipo de relatório: sintético, analítico, por produto ou por produtos substituídos.",
      "Clique em \"Pesquisar\" ou emita o relatório."
    ],
    quando: "Use quando precisar de uma visão completa do histórico de pedidos — incluindo os já faturados ou cancelados, que a rotina 336 não mostra.",
    inputs: ["Filtros de pedido (posição, cliente, período, praça/rota)"],
    outputs: ["Consulta ou relatório de pedidos em qualquer posição, incluindo faturados e cancelados"],
    dicas: ["Quando precisar confirmar se um pedido específico foi faturado ou cancelado (e a 336 não o mostrar), lembre-se que é exatamente esse o papel da 335."],
    fonte: "https://www.youtube.com/watch?v=r55rcp1PIf8",
    tdn: null
  },
  {
    numero: "219", nome: "Emitir Relatório de Venda Perdida", nivel: "ASSOCIATE", categoria: "vendas", icon: "clipboard", segmentos: ["dist"],
    summ: "Relatório de faltas de estoque ocorridas na digitação/liberação de pedidos, quantificado por produto em unidades e valor.",
    oque: "Mostra todos os lançamentos de <strong>falta de estoque</strong> ocorridos durante a digitação e liberação de pedidos de venda — a chamada \"venda perdida\".",
    passos: [
      "Acesse a rotina <strong>219</strong> e filtre por filial, período de venda, fornecedor, comprador, departamento, cliente, RCA, classe de venda/produto, carregamento.",
      "Nos filtros adicionais, use posição do pedido e status do produto (ativo/fora de linha).",
      "Escolha o agrupamento (fornecedor, comprador, departamento, cliente, rota, RCA), tipo de relatório (analítico/sintético) e ordenação.",
      "Clique em \"Pesquisar\" — a grade superior mostra o total de falta por produto (quantidade de pedidos afetados, valor financeiro, percentual); a inferior detalha cada lançamento."
    ],
    quando: "Use para identificar produtos com ruptura frequente de estoque e seu impacto financeiro nas vendas — informação valiosa para o time de compras priorizar reposição.",
    inputs: ["Filial, período, filtros de produto/cliente/RCA"],
    outputs: ["Relatório de venda perdida, com quantidade e valor de falta por produto"],
    dicas: ["Cruze este relatório com o giro/sugestão de compra (rotina 220/104) para priorizar reposição dos produtos que mais geram venda perdida."],
    fonte: "https://www.youtube.com/watch?v=zWP-45101dU",
    tdn: null
  },
  {
    numero: "2596", nome: "Receber Pedidos via Força de Vendas", nivel: "ASSOCIATE", categoria: "vendas", icon: "clipboard", segmentos: ["dist","medicamentos"],
    summ: "Recebe, valida e integra ao fluxo normal os pedidos digitados pelos RCAs em campo através do app de força de vendas mobile.",
    oque: "Recebe e processa os pedidos gerados pelos RCAs em campo através de dispositivos móveis/aplicativos de força de vendas, integrando-os ao fluxo normal da rotina 316 (análise de crédito → expedição → faturamento). Usada tanto no canal distribuidor quanto no segmento de medicamentos.",
    passos: [
      "Acesse a rotina <strong>2596</strong>.",
      "Visualize os pedidos transmitidos pelo aplicativo de força de vendas, filtrando por período e RCA.",
      "Confirme o processamento dos pedidos — a partir daqui, seguem o fluxo normal de venda (crédito, expedição, faturamento)."
    ],
    quando: "Use sempre que os RCAs utilizarem força de vendas mobile — recomenda-se monitorar diariamente, já que pedidos acumulados e não processados representam venda parada.",
    inputs: ["Pedidos transmitidos pelo app de força de vendas", "Período e código do RCA"],
    outputs: ["Pedidos integrados e processados no sistema", "Continuidade no fluxo normal de venda (rotina 316)"],
    dicas: ["Monitore a rotina 2596 diariamente — pedidos acumulados sem processar significam vendas que ainda não entraram no fluxo de crédito e expedição."],
    fonte: null,
    tdn: null
  },
  {
    numero: "4116", nome: "Venda Assistida (MAT / Home Center)", nivel: "ASSOCIATE", categoria: "vendas", icon: "checkSquare", segmentos: ["mat"],
    summ: "Venda no balcão integrada ao WMS, com geração automática da Ordem de Separação — rotina central do segmento de Materiais de Construção e Home Center.",
    oque: "Rotina de <strong>Venda Assistida</strong> integrada ao WMS do Winthor, própria do segmento de Materiais de Construção e Home Center. Permite registrar a venda diretamente no ponto de atendimento, com separação automatizada dos produtos no armazém — o cliente não sai com o pedido, a mercadoria é separada e entregue a partir da ordem gerada.",
    passos: [
      "Acesse a rotina <strong>4116</strong> e identifique o cliente.",
      "Adicione os produtos por código de barras ou código interno.",
      "Aplique descontos conforme a política comercial vigente.",
      "Selecione a forma de pagamento e o plano.",
      "Confirme — a Ordem de Separação é gerada automaticamente no WMS.",
      "A equipe do armazém separa e entrega os produtos ao cliente a partir da ordem gerada."
    ],
    quando: "Use para todas as vendas de balcão no segmento de materiais de construção e home center.",
    inputs: ["Cliente", "Produtos (código ou código de barras)", "Quantidades", "Forma de pagamento e plano"],
    outputs: ["Pedido registrado no sistema", "Ordem de Separação gerada automaticamente no WMS", "NF-e emitida na confirmação da entrega", "Estoque baixado"],
    dicas: [
      "A rotina 4116 verifica o estoque em tempo real durante o atendimento — o cliente não sai com o que não existe em estoque.",
      "É integrada a coletores de dados no armazém, permitindo separação imediata sem papel."
    ],
    fonte: null,
    tdn: null
  },
  {
    numero: "2075", nome: "Frente de Caixa / PDV (Auto Serviço)", nivel: "ASSOCIATE", categoria: "vendas", icon: "creditCard", segmentos: ["varejo"],
    summ: "Módulo de PDV do Winthor — abertura de caixa, venda com emissão de Cupom Fiscal (ECF/NFC-e/SAT) e importação de pedidos pré-digitados na rotina 316.",
    oque: "A rotina 2075 (Winthor Auto Serviço) é o módulo de <strong>PDV</strong> do Winthor, usado no canal varejo. Emite Cupom Fiscal via ECF, NFC-e ou SAT. A <strong>abertura de caixa</strong> é obrigatória antes de qualquer venda. Também permite importar e faturar como cupom fiscal um pedido que o cliente já fez pela televendas (rotina 316) — comum quando o cliente pede por telefone e retira/paga no caixa.",
    passos: [
      "<strong>Abertura de caixa:</strong> acesse a rotina 2075, informe usuário e senha do fiscal de caixa (F5), clique em <q>Abertura de Caixa</q> e informe o código do operador — o sistema carrega os dados do servidor e o caixa fica pronto.",
      "<strong>Venda comum:</strong> pressione <q>A</q> para iniciar (ou <q>C</q> para identificar o cliente antes), passe o código de barras de cada produto, pressione <q>F1</q> para totalizar e selecione a forma de pagamento (Dinheiro, Cartão POS, TEF, Boleto etc.).",
      "<strong>Importar pedido da rotina 316:</strong> sem venda aberta, pressione <q>F7</q>, informe o número do pedido, cliente ou período, selecione o pedido e escolha se abre como Cupom Fiscal (preço atual) ou Nota Fiscal — depois finalize normalmente."
    ],
    quando: "Use para toda venda no caixa do varejo, e para faturar como cupom fiscal um pedido que o cliente já fez pela televendas.",
    inputs: ["Código de barras do produto", "Quantidade", "Forma de pagamento", "Número do pedido (quando importado da rotina 316)"],
    outputs: ["Cupom Fiscal emitido automaticamente (ECF, NFC-e ou SAT)", "Estoque baixado", "Contas a Receber gerado (se crediário ou boleto)"],
    dicas: [
      "Somente o ÚLTIMO cupom emitido pode ser cancelado — pressione F5 sem venda aberta.",
      "Cupom com transação TEF não pode ser cancelado sem cancelar a transação primeiro.",
      "Ao importar um pedido da rotina 316 e pressionar Enter, o sistema aplica o preço ATUAL da tabela, não o preço original do pedido — fique atento se houve reajuste entre a digitação e a retirada."
    ],
    fonte: null,
    tdn: null
  },
  {
    numero: "2316", nome: "Digitar Pedido de Medicamentos", nivel: "ASSOCIATE", categoria: "vendas", icon: "filePlus", segmentos: ["medicamentos"],
    summ: "Rotina de venda específica para distribuição farmacêutica, com controles de rastreabilidade e validações regulatórias (ANVISA/SNGPC).",
    oque: "Rotina de venda própria do segmento de <strong>distribuição de medicamentos</strong>, com controles de rastreabilidade por lote e validações exigidas pela regulação farmacêutica (ANVISA, SNGPC) — informações obrigatórias na NF-e que não existem no fluxo padrão da rotina 316.",
    passos: [
      "Acesse a rotina <strong>2316</strong> e confirme que o cliente possui a habilitação farmacêutica necessária cadastrada.",
      "Digite o pedido seguindo fluxo semelhante ao da rotina 316, com os campos adicionais de rastreabilidade por lote.",
      "Valide as informações regulatórias obrigatórias exigidas para a NF-e do segmento."
    ],
    quando: "Use para todo pedido de venda no segmento de distribuição farmacêutica. Este segmento exige suporte de um especialista para configuração — não implante sem apoio especializado, dadas as particularidades de SNGPC/ANVISA.",
    inputs: ["Cliente farmacêutico com habilitação cadastrada", "Produtos com rastreabilidade farmacêutica", "Plano de pagamento"],
    outputs: ["Pedido registrado com controles farmacêuticos", "NF-e com informações regulatórias obrigatórias"],
    dicas: [
      "Verifique com o especialista de medicamentos da equipe quais validações de SNGPC e ANVISA estão habilitadas antes de operar este fluxo com um cliente novo.",
      "Combine com a rotina 2596 para acompanhar pedidos recebidos via força de vendas do segmento farmacêutico."
    ],
    fonte: null,
    tdn: null
  },
  {
    numero: "901", nome: "Montar Carga", nivel: "ASSOCIATE", categoria: "expedicao", icon: "truck",
    summ: "Monta o carregamento com os pedidos liberados, define destino e vincula veículo — ponto de partida da separação por carregamento/rua.",
    oque: "Monta o <strong>carregamento</strong> que será entregue. É o ponto de partida do fluxo quando a separação é <strong>por carregamento/rua</strong>; quando é por pedido, exige que os mapas já tenham sido emitidos antes (rotina 931) — sem isso, os pedidos nem aparecem aqui para seleção.",
    passos: [
      "Acesse a rotina <strong>901</strong> e escolha: gerar novo carregamento, manter carregamento ainda não faturado, ou simular montagem.",
      "Filtre e selecione os pedidos liberados que vão compor o carregamento.",
      "Informe o destino (campo livre — costuma-se usar o nome da rota), observações e informações de carga perigosa, se aplicável.",
      "Selecione o veículo — só aparecem veículos com status \"Livre\"; ao vincular, o veículo passa automaticamente para \"Em Viagem\" e some da lista de disponíveis.",
      "Confirme a montagem do carregamento."
    ],
    quando: "Use após os pedidos estarem liberados (e, no caso de separação por pedido, com mapa já emitido) para agrupá-los fisicamente em uma carga com veículo definido.",
    inputs: ["Pedidos liberados (com mapa emitido, se aplicável)", "Destino/rota", "Veículo disponível (status \"Livre\")"],
    outputs: ["Carregamento montado, pedidos passam para posição \"Montado\"", "Veículo em status \"Em Viagem\""],
    dicas: ["Se um veículo esperado não aparece na lista, confira se ele já não está vinculado a outro carregamento em aberto — o status \"Em Viagem\" o remove automaticamente da seleção."],
    fonte: "https://www.youtube.com/watch?v=t6PkZ1pkMAU",
    tdn: null
  },
  {
    numero: "930", nome: "Atribuição de Lote", nivel: "ASSOCIATE", categoria: "expedicao", icon: "layers",
    summ: "Define quais lotes de um produto com controle de lote acompanham cada pedido, antes da separação física.",
    oque: "Define quais <strong>lotes</strong> de um produto (com controle de lote habilitado na rotina 203) seguirão em cada pedido.",
    passos: [
      "Acesse a rotina <strong>930</strong> e filtre por filial, carregamento, número do pedido, período, RCA, cliente ou produto.",
      "Clique em \"Pesquisar\" — só aparecem pedidos com produtos de controle de lote.",
      "Selecione o pedido e o item; atribua o(s) lote(s) que serão separados para aquela quantidade.",
      "Use \"Substituir Lote\" para trocar uma atribuição já feita, ou \"Desassociar Lotes\" para remover."
    ],
    quando: "Use como etapa prévia à separação física, sempre que o pedido contiver produtos com controle de lote — garante rastreabilidade de qual lote específico foi entregue a qual cliente.",
    inputs: ["Pedido com produtos de controle de lote", "Lote(s) a atribuir por item"],
    outputs: ["Lotes atribuídos ao pedido, prontos para a separação física"],
    dicas: ["Pedidos sem nenhum item de controle de lote simplesmente não aparecem na pesquisa — não é preciso pular manualmente, a rotina já filtra por você."],
    fonte: "https://www.youtube.com/watch?v=9s5owJ4E9y4",
    tdn: null
  },
  {
    numero: "902", nome: "Emitir Mapa de Separação por Carregamento", nivel: "ASSOCIATE", categoria: "expedicao", icon: "clipboard",
    summ: "Emite o mapa de separação com os produtos de todos os pedidos de um carregamento já montado, consolidados para separação única.",
    oque: "Emite o mapa de separação quando o sistema trabalha com <strong>separação por carregamento/rua</strong> — os produtos de todos os pedidos do carregamento aparecem <strong>consolidados</strong> em um único mapa.",
    passos: [
      "Acesse a rotina <strong>902</strong> (após o carregamento já ter sido montado na 901) e filtre por filial, número de carregamento, número de pedido ou período de montagem.",
      "Nas opções, marque conforme necessário: usar nome do cliente para venda balcão/balcão reserva no campo destino, incluir carga de venda balcão, listar itens de carregamento broker, filtrar por turno de entrega.",
      "Nas opções de relatório, escolha o formato de impressão (mapa por embalagem, por peso etc.).",
      "Clique em \"Emitir\"."
    ],
    quando: "Use logo após montar o carregamento (rotina 901), como próximo passo do fluxo de separação por carregamento — antes da separação física propriamente dita.",
    inputs: ["Carregamento já montado"],
    outputs: ["Mapa de separação consolidado, pronto para orientar a equipe de separação"],
    dicas: ["Se a empresa trabalha com separação por pedido, esta rotina não se aplica — use a 931 no lugar."],
    fonte: "https://www.youtube.com/watch?v=fFP7RsM0J00",
    tdn: null
  },
  {
    numero: "931", nome: "Emitir Mapa de Separação por Pedido", nivel: "ASSOCIATE", categoria: "expedicao", icon: "clipboard",
    summ: "Emite o mapa de separação individualmente por pedido, primeiro passo do fluxo quando a separação é por pedido (antes da montagem de carga).",
    oque: "Emite o mapa de separação <strong>individualmente por pedido</strong> — usado quando o modelo de separação da empresa é \"por pedido\" (rotina 555). Nesse modelo, o mapa é emitido <strong>antes</strong> da montagem do carregamento (que só acontece depois, na 901).",
    passos: [
      "Acesse a rotina <strong>931</strong> (pedidos já digitados e liberados na 316) e use os filtros principais/secundários: filial (ou filial retira), número do pedido, entre outros.",
      "Configure as opções de relatório, impressão e ordenação.",
      "Clique em \"Pesquisar\" e depois em emitir o mapa para os pedidos selecionados."
    ],
    quando: "Use como primeiro passo da expedição quando o modelo de separação é por pedido — antes de incluir os pedidos em um carregamento (rotina 901).",
    inputs: ["Pedidos liberados (rotina 316)"],
    outputs: ["Mapa de separação por pedido, pronto para a equipe separar fisicamente"],
    dicas: ["Não confunda com a 902 (separação por carregamento) — a ordem das etapas se inverte entre os dois modelos, então vale confirmar qual modelo a empresa usa (parâmetro na rotina 555) antes de cobrar a sequência certa da equipe."],
    fonte: "https://www.youtube.com/watch?v=aRRHuF9MoqU",
    tdn: null
  },
  {
    numero: "938", nome: "Emitir Mapa de Separação de Pedido por Rua", nivel: "ASSOCIATE", categoria: "expedicao", icon: "clipboard",
    summ: "Imprime o mapa de um pedido específico dentro de um carregamento já montado no modelo de separação por rua.",
    oque: "Situação híbrida: quando a separação é <strong>por carregamento/rua</strong>, mas é preciso imprimir o mapa de um <strong>pedido específico</strong> dentro desse carregamento (em vez do mapa consolidado da 902).",
    passos: [
      "Acesse a rotina <strong>938</strong> e filtre por filial, número de carregamento, número do pedido, se é balcão reserva, ou período de montagem/pedido.",
      "Escolha o tipo de impressão (mapa completo ou resumo), quebra (por pedido ou departamento), ordenação e se imprime quantidade em marcha/fracionada.",
      "Clique em \"Pesquisar\" e emita o mapa do pedido desejado."
    ],
    quando: "Use quando precisar isolar o mapa de um único pedido dentro de um carregamento consolidado — por exemplo, para reimprimir a separação de apenas um cliente sem gerar o mapa do carregamento inteiro novamente.",
    inputs: ["Carregamento já montado, pedido específico dentro dele"],
    outputs: ["Mapa de separação do pedido individual, dentro do contexto do carregamento por rua"],
    dicas: ["Útil para reimpressão pontual sem precisar reemitir o mapa do carregamento inteiro na rotina 902."],
    fonte: "https://www.youtube.com/watch?v=fcQGBlevHwc",
    tdn: null
  },
  {
    numero: "1401", nome: "Lançar Corte (por Carregamento)", nivel: "ASSOCIATE", categoria: "expedicao", icon: "scissors",
    summ: "Retira do carregamento a quantidade de um produto que não pôde ser separada (falta, extravio, validade vencida).",
    oque: "Registra o <strong>corte</strong> de produtos no carregamento quando a quantidade separada fisicamente é menor que a do pedido (falta, extravio, validade vencida etc.).",
    passos: [
      "Emita o mapa de separação do carregamento (após a separação física ter identificado o problema).",
      "Acesse a rotina <strong>1401</strong> e informe o número do carregamento e o código do produto.",
      "Informe o motivo do corte — a rotina mostra a quantidade em estoque por filial.",
      "Informe a <strong>quantidade separada</strong> (não a quantidade a cortar — o sistema calcula o corte pela diferença)."
    ],
    quando: "Use no fluxo de separação por carregamento, sempre que a equipe de separação não conseguir atender a quantidade total pedida de um produto.",
    inputs: ["Carregamento, produto, motivo do corte", "Quantidade efetivamente separada"],
    outputs: ["Corte lançado no carregamento; quantidade não atendida sai do pedido"],
    dicas: ["Preencha sempre a quantidade separada, não a quantidade de corte — é um erro comum de interpretação que gera cortes errados."],
    fonte: "https://www.youtube.com/watch?v=_Y_dTnQPRC4",
    tdn: null
  },
  {
    numero: "932", nome: "Lançar Corte por Pedido de Venda", nivel: "ASSOCIATE", categoria: "expedicao", icon: "scissors",
    summ: "Equivalente à rotina 1401, mas para o fluxo de separação por pedido — lança o corte diretamente no pedido individual.",
    oque: "Equivalente à rotina 1401, mas usada no fluxo de <strong>separação por pedido</strong> — após o mapa (931) e a separação física, o corte é lançado diretamente no pedido.",
    passos: [
      "Acesse a rotina <strong>932</strong> e informe o número do pedido.",
      "Clique em \"Pesquisar\" — a rotina traz cliente, RCA e itens do pedido.",
      "Clique em \"Iniciar\" e dê duplo clique no item a cortar.",
      "Informe o motivo e a <strong>quantidade separada</strong> (não a de corte).",
      "Repita para outros itens e clique em \"Finalizar\" para efetivar o corte."
    ],
    quando: "Use no fluxo de separação por pedido, sempre que a separação física não atender à quantidade total pedida de algum item.",
    inputs: ["Pedido, item, motivo do corte", "Quantidade efetivamente separada"],
    outputs: ["Corte lançado no pedido, refletido na consulta da rotina 335"],
    dicas: ["A coluna \"quantidade de origem\" fica visível como referência durante o lançamento — use-a para conferir o corte antes de finalizar."],
    fonte: "https://www.youtube.com/watch?v=55IeQF3Mpa4",
    tdn: null
  },
  {
    numero: "946", nome: "Emitir Etiquetas para Pedidos", nivel: "ASSOCIATE", categoria: "expedicao", icon: "package",
    summ: "Imprime etiquetas de identificação por pedido, com quantidade calculada por volumes, embalagem master ou quebra de caixa.",
    oque: "Emite <strong>etiquetas</strong> para pedidos, facilitando a organização e identificação na área de separação do depósito.",
    passos: [
      "Acesse a rotina <strong>946</strong> e informe filial e número do pedido (ou pesquise por cliente).",
      "Preencha dados complementares e informação de transportadora.",
      "Escolha o tipo de impressora e a forma de calcular a quantidade de etiquetas: por quantidade de volumes (rotina 949), por quantidade de embalagem master (rotina 203) ou por quebra de caixa informada na conferência.",
      "Ajuste o intervalo de etiquetas a imprimir, se necessário, e clique em \"Imprimir\"."
    ],
    quando: "Use após a separação física e conferência, para identificar volumes antes do carregamento no veículo — reduz erro de expedição, principalmente em cargas com múltiplos pedidos.",
    inputs: ["Pedido, transportadora, critério de cálculo de volumes"],
    outputs: ["Etiquetas impressas, uma por volume do pedido"],
    dicas: ["Escolha o critério de cálculo de volumes (949, embalagem master, ou quebra de caixa) de acordo com o que a operação já usa como padrão — misturar critérios entre pedidos pode confundir a conferência final."],
    fonte: "https://www.youtube.com/watch?v=AVN06kancLk",
    tdn: null
  },
  {
    numero: "936", nome: "Conferir Separação por Pedido", nivel: "ASSOCIATE", categoria: "expedicao", icon: "checkSquare",
    summ: "Confere a separação física de um pedido individual, opcionalmente exigida antes do faturamento, com leitura por scanner.",
    oque: "Confere a separação física de um pedido, após a emissão do mapa e o lançamento do corte. A conferência <strong>não é obrigatória</strong> por padrão, mas pode ser parametrizada como pré-requisito para faturamento.",
    passos: [
      "Acesse a rotina <strong>936</strong>, aba \"Conferência\", e informe o número do pedido (ou filtre por período, posição, tipo de carga, filial retira, cliente, RCA).",
      "Informe o separador (campo obrigatório).",
      "Confira os produtos por leitura de código de barras (via scanner, configurável na porta de comunicação) ou digitação do código.",
      "Acompanhe a legenda de cores para itens a conferir versus já conferidos.",
      "Use \"Cancelamento de Conferência\" se precisar desfazer uma conferência já feita."
    ],
    quando: "Use como controle de qualidade antes do faturamento — especialmente se a empresa parametrizou o faturamento para exigir pedidos conferidos.",
    inputs: ["Pedido, separador", "Leitura de código de barras ou digitação por item"],
    outputs: ["Pedido marcado como conferido, liberado para as etapas seguintes (romaneio, faturamento)"],
    dicas: ["Os parâmetros de validação (certificado por lote, número de caixa, casas decimais do código de barras) ajudam a evitar erro de leitura — vale revisar essa configuração se a conferência estiver rejeitando códigos válidos com frequência."],
    fonte: "https://www.youtube.com/watch?v=b_qtUExizBE",
    tdn: null
  },
  {
    numero: "960", nome: "Conferir Separação por Carregamento", nivel: "ASSOCIATE", categoria: "expedicao", icon: "checkSquare",
    summ: "Confere a separação de um carregamento inteiro (todos os pedidos consolidados), por produto ou por embalagem.",
    oque: "Confere a separação de um <strong>carregamento inteiro</strong> — equivalente à 936, mas no fluxo de separação por carregamento/rua, após montagem (901), mapa (902) e eventual corte (1401).",
    passos: [
      "Acesse a rotina <strong>960</strong> e informe o número do carregamento — a rotina traz destino e rota principal.",
      "Defina o tipo do carregamento (normal ou agrupado), o tipo de conferência (por produto ou por embalagem) e a ordenação.",
      "Informe o separador (e o embalador, se for o caso).",
      "Confira por código de barras ou código do produto — se a conferência for por embalagem, o código de barras lido é buscado no cadastro de embalagens (rotina 292); se for por produto, no cadastro de produto (rotina 203)."
    ],
    quando: "Use como etapa de controle de qualidade no fluxo de separação por carregamento, antes do faturamento e envio para entrega.",
    inputs: ["Carregamento, separador (e embalador)", "Leitura por código de barras ou produto"],
    outputs: ["Carregamento marcado como conferido, com todos os itens validados"],
    dicas: ["Confirme qual tipo de conferência está configurado (produto ou embalagem) antes de começar — ler um código de embalagem no modo \"produto\" (ou vice-versa) gera erro de \"código não encontrado\" que não é bug, é configuração incompatível."],
    fonte: "https://www.youtube.com/watch?v=bmwKv6Wdig8",
    tdn: null
  },
  {
    numero: "967", nome: "Consultar Carregamento", nivel: "ASSOCIATE", categoria: "expedicao", icon: "truck",
    summ: "Consulta completa de carregamentos — devoluções, notas canceladas, créditos, juros e histórico de transferência.",
    oque: "Consulta detalhada de carregamentos, com abas para devoluções, notas canceladas, créditos, créditos baixados, juros lançados e histórico de transferência.",
    passos: [
      "Acesse a rotina <strong>967</strong> e filtre por filial de venda/NF, número de carregamento, destino, rota, veículo, transportadora ou motorista.",
      "Nos filtros secundários: período de saída, retorno, fechamento ou faturamento; inclusão de vendas de autoatendimento ou cargas de venda balcão; situação (aberto, fechado, cancelado, todos).",
      "Clique em \"Pesquisar\" — visualize data de montagem/fechamento, número, valor total, peso, quantidade de notas e de entregas, motorista, veículo e rota."
    ],
    quando: "Use para acompanhamento gerencial de carregamentos — desde status simples (aberto/fechado) até detalhes financeiros (créditos, juros, devoluções) vinculados a uma carga específica.",
    inputs: ["Filtros de carregamento (número, destino, rota, veículo, período, situação)"],
    outputs: ["Consulta detalhada do(s) carregamento(s), com abas complementares de financeiro e devoluções"],
    dicas: ["Um carregamento \"aberto\" é aquele ainda não fechado na rotina 410 (acerto de carga) — use esse filtro para monitorar cargas que ainda precisam de acerto."],
    fonte: "https://www.youtube.com/watch?v=n09urdxeuDs",
    tdn: null
  },
  {
    numero: "904", nome: "Cancelar Carregamento", nivel: "ASSOCIATE", categoria: "expedicao", icon: "xCircle",
    summ: "Cancela um carregamento montado, devolvendo os pedidos vinculados de \"montado\" para \"liberado\".",
    oque: "Cancela uma carga montada — todos os pedidos vinculados voltam da posição \"montado\" para \"liberado\".",
    passos: [
      "Acesse a rotina <strong>904</strong>, informe o número do carregamento e clique em \"Pesquisar\".",
      "Confira os dados (data, destino, quantidade de notas, valor, entregas, peso, volume) — se necessário, cruze com a rotina 335 (pedidos) ou 967 (consulta) antes de decidir.",
      "Informe o motivo do cancelamento e confirme."
    ],
    quando: "Use quando um carregamento precisa ser desfeito antes do fechamento (rotina 410) — por exemplo, mudança de rota ou problema com o veículo.",
    inputs: ["Número do carregamento", "Motivo do cancelamento"],
    outputs: ["Carregamento cancelado; pedidos retornam à posição \"liberado\""],
    dicas: ["O veículo vinculado só é liberado se não estiver preso a outra carga em aberto — se ficar como \"em viagem\" mesmo após o cancelamento, verifique se ele está vinculado a outro carregamento pendente."],
    fonte: "https://www.youtube.com/watch?v=xTvBTyuiYW8",
    tdn: null
  },
  {
    numero: "1402", nome: "Gerar Faturamento", nivel: "ASSOCIATE", categoria: "faturamento", icon: "fileText",
    summ: "Fatura carregamentos montados na rotina 901 — não cobre pedidos balcão ou balcão reserva, que têm rotinas próprias.",
    oque: "Fatura os <strong>carregamentos</strong> gerados na rotina 901. <strong>Não</strong> fatura pedidos de origem balcão ou balcão reserva — esses seguem por outras rotinas (316 e 1432, respectivamente).",
    passos: [
      "Acesse a rotina <strong>1402</strong> e informe filial, data de emissão e número do carregamento.",
      "Se o veículo vinculado ao motorista no cadastro (rotina 929) for diferente do informado na montagem (rotina 901), o sistema pergunta qual usar — \"Sim\" usa o do cadastro do motorista, \"Não\" mantém o da montagem.",
      "Confira o emitente (usuário logado) e informe o código de cobrança, se precisar migrar pedidos da cobrança genérica \"BK\" para uma cobrança específica.",
      "Confirme o faturamento."
    ],
    quando: "Use como etapa final do fluxo operacional para carregamentos — pedidos de telemarketing/carregamento passam por aqui; pedidos balcão reserva avulsos vão pela 1432, e balcão único pela 1406.",
    inputs: ["Carregamento montado (rotina 901)", "Código de cobrança (se aplicável)"],
    outputs: ["NF-e gerada para os pedidos do carregamento (processamento continua na rotina 1452)"],
    dicas: ["A pergunta sobre qual veículo usar é comum quando a montagem (901) e o cadastro do motorista (929) divergem — decida com base em qual informação é a mais atualizada no momento do faturamento."],
    fonte: "https://www.youtube.com/watch?v=2jLNC4T7bd8",
    tdn: null
  },
  {
    numero: "1432", nome: "Gerar Faturamento do Balcão Reserva", nivel: "ASSOCIATE", categoria: "faturamento", icon: "fileText",
    summ: "Fatura pedidos de origem balcão reserva/call center, que não passam pela rotina 1402 nem estão em carregamento.",
    oque: "Fatura pedidos gerados na rotina 316 com origem <strong>balcão reserva</strong> — não aparecem aqui pedidos de telemarketing nem os que já estão em algum carregamento (rotina 901).",
    passos: [
      "Acesse a rotina <strong>1432</strong> e filtre por origem do pedido (balcão reserva, call center, ou todos), número do pedido, filial, cliente, período de emissão.",
      "Opcionalmente, filtre só pedidos já conferidos no checkout (rotina 936).",
      "Clique em \"Pesquisar\", informe data/hora de saída, entrega, transportador e observação, se necessário.",
      "Selecione o pedido e clique em \"Faturar\". Se a cobrança original for \"BK\" (boleto genérico), a rotina pede para escolher a cobrança de boleto específica."
    ],
    quando: "Use para faturar pedidos de balcão reserva que ainda não foram incluídos em um carregamento — um fluxo de faturamento avulso, separado do faturamento por carregamento (1402).",
    inputs: ["Pedidos de origem balcão reserva/call center"],
    outputs: ["NF-e gerada para o pedido faturado individualmente"],
    dicas: ["Filtrar por \"apenas conferidos no checkout\" ajuda a garantir que só se fature o que já passou pela conferência física (rotina 936)."],
    fonte: "https://www.youtube.com/watch?v=CQZXIxQMkyU",
    tdn: null
  },
  {
    numero: "1406", nome: "Gerar Faturamento por Pedido", nivel: "ASSOCIATE", categoria: "faturamento", icon: "fileText",
    summ: "Fatura um único pedido de telemarketing sem precisar gerar um carregamento inteiro para ele.",
    oque: "Permite faturar um <strong>único pedido</strong> de origem telemarketing, sem a necessidade de criar um carregamento — cobre o que nem a 1402 (carregamentos) nem a 1432 (balcão reserva) resolvem sozinhas.",
    passos: [
      "Acesse a rotina <strong>1406</strong> e filtre por filial, número do pedido, transportadora, cliente, tipo de venda, período de venda/previsão de entrega/faturamento.",
      "Use os filtros de status de importação/exportação e se passou pelo checkout, além de posição e agrupamento.",
      "Clique em \"Pesquisar\" — a legenda de cores indica posição (cinza = liberado, azul = montado em algum carregamento).",
      "Selecione o pedido e execute o faturamento."
    ],
    quando: "Use quando precisar faturar rapidamente um pedido isolado de telemarketing, sem montar um carregamento completo só para ele.",
    inputs: ["Pedido de telemarketing (liberado ou já montado)"],
    outputs: ["NF-e gerada para o pedido individual"],
    dicas: ["A legenda de cores (cinza/azul) ajuda a identificar rapidamente se o pedido já está dentro de um carregamento — o que pode indicar que faturar por aqui é redundante com o faturamento pela 1402."],
    fonte: "https://www.youtube.com/watch?v=JuS8zgKNWEY",
    tdn: null
  },
  {
    numero: "1452", nome: "Emissão de NF-e (Documento Fiscal Eletrônico)", nivel: "ASSOCIATE", categoria: "faturamento", icon: "fileText",
    summ: "Painel central que gerencia todo o ciclo do XML da NF-e: geração, envio à SEFAZ, retorno (aprovação/rejeição) e impressão do DANFE.",
    oque: "Painel central de gerenciamento do <strong>documento fiscal eletrônico</strong> — após o faturamento (rotinas 1402, 1432, 1406 ou 316 balcão), o \"DOC Fiscal\" gera o XML, valida, envia à SEFAZ e processa o retorno (aprovação ou rejeição). Toda essa jornada é acompanhada aqui.",
    passos: [
      "Acesse a rotina <strong>1452</strong> — abas principais: Movimentação de Saída, Movimentação de Entrada, Consulta de NF-e, Dashboard e Configurações.",
      "Na aba de Movimentação de Saída, sub-aba \"Notas a Enviar\": veja as notas já faturadas ainda não enviadas à SEFAZ (envio costuma ser automático).",
      "Use \"Imprimir Notas em Contingência\" quando houver indisponibilidade da SEFAZ.",
      "Na sub-aba \"Esperando Resposta\": acompanhe notas já recebidas pela SEFAZ, ainda em validação.",
      "Na sub-aba \"Notas Aprovadas\": imprima o DANFE das notas já aprovadas (individualmente ou em lote)."
    ],
    quando: "Use como ferramenta central de acompanhamento fiscal do dia a dia — desde verificar se uma nota travou em algum estágio, até reimprimir o DANFE de notas já aprovadas.",
    inputs: ["Notas faturadas nas rotinas 1402/1432/1406/316"],
    outputs: ["XML gerado, transmitido e processado", "DANFE disponível para impressão"],
    dicas: ["Se uma nota parecer \"perdida\", percorra as sub-abas em ordem (a enviar → esperando resposta → aprovadas) para descobrir em qual etapa do ciclo ela está parada."],
    fonte: "https://www.youtube.com/watch?v=6LF1FjtUzLg",
    tdn: null
  },
  {
    numero: "1407", nome: "Romaneio Simplificado", nivel: "ASSOCIATE", categoria: "faturamento", icon: "clipboard",
    summ: "Imprime o romaneio (relação de notas fiscais de um carregamento), em layouts laser, matricial ou minuta simplificada.",
    oque: "Imprime o <strong>romaneio</strong> — documento com a relação de todas as notas fiscais que seguem em um carregamento.",
    passos: [
      "Acesse a rotina <strong>1407</strong> e informe filial e número do carregamento (filtro opcional por tipo de venda).",
      "Confira quantidade de pedidos, peso e valor da carga trazidos automaticamente.",
      "Escolha o tipo de romaneio: laser padrão, laser editável, matricial, minuta laser padrão, minuta editável ou minuta matricial.",
      "Escolha a ordenação das notas (numeração, sequência de entrega, sequência de montagem, cidade, cliente ou cobrança).",
      "Clique em \"Imprimir\"."
    ],
    quando: "Use antes da saída do veículo para entrega — o romaneio acompanha o motorista com todas as informações do carregamento.",
    inputs: ["Carregamento faturado (filial, número)"],
    outputs: ["Romaneio impresso, no layout e ordenação escolhidos"],
    dicas: ["No layout \"laser editável\", o botão \"Editar Layout\" abre o Report Builder para personalizar o modelo — útil se a empresa quiser um romaneio com identidade visual própria."],
    fonte: "https://www.youtube.com/watch?v=2cHfkJ_VUkw",
    tdn: null
  },
  {
    numero: "1504", nome: "Imprimir Boletos Bancários", nivel: "ASSOCIATE", categoria: "faturamento", icon: "creditCard",
    summ: "Gera nosso número, código de barras e linha digitável para títulos de contas a receber, tornando-os aptos ao envio ao banco.",
    oque: "Depois do faturamento e aprovação da NF, o contas a receber é gerado, mas os títulos ainda <strong>não têm</strong> nosso número, código de barras ou linha digitável — essa rotina completa essas informações, usando a configuração da rotina 1520.",
    passos: [
      "Acesse a rotina <strong>1504</strong> e informe filial, cobrança e o banco (obrigatório — é dele que vem a configuração de nosso número, feita na rotina 1520).",
      "Use a aba \"Títulos a Serem Gerados\" para ver os pendentes, e \"Boletos Já Gerados\" para os já processados.",
      "Selecione os títulos e execute a geração do boleto."
    ],
    quando: "Use sempre que houver títulos de cobrança boleto recém-faturados, antes de poder enviá-los efetivamente ao banco (via arquivo de remessa, rotina 1521/1520).",
    inputs: ["Filial, cobrança, banco"],
    outputs: ["Títulos com nosso número, código de barras e linha digitável gerados, prontos para remessa"],
    dicas: ["Se um título não gerar boleto corretamente, confira primeiro a configuração da rotina 1520 para aquele banco — é de lá que vem toda a informação necessária."],
    fonte: "https://www.youtube.com/watch?v=l0Nw9NRC8pk",
    tdn: null
  },
  {
    numero: "1456", nome: "Inutilizar Numeração de NF-e/CT-e", nivel: "ASSOCIATE", categoria: "faturamento", icon: "xCircle",
    summ: "Formaliza junto à SEFAZ a inutilização de uma faixa de numeração de NF-e/CT-e que não chegou a ser usada.",
    oque: "Realiza a <strong>inutilização</strong> formal, junto à SEFAZ, de uma faixa de numeração de NF-e ou CT-e que não será utilizada (por exemplo, números pulados por erro de sistema).",
    passos: [
      "Acesse a rotina <strong>1456</strong> e selecione o tipo de documento a inutilizar.",
      "Confirme o ambiente (produção ou homologação), informe numeração inicial e final, série (a quantidade de documentos por lote é calculada automaticamente).",
      "Informe a justificativa (obrigatória) e clique em \"Inutilizar\"."
    ],
    quando: "Use quando uma faixa de numeração de NF-e/CT-e ficou sem uso — por exemplo, por erro no processo de emissão — e precisa ser formalmente inutilizada perante o Fisco, evitando pendências na escrituração.",
    inputs: ["Tipo de documento, numeração inicial/final, série, justificativa"],
    outputs: ["Inutilização transmitida à SEFAZ (sujeita a certificado digital válido e conectividade)"],
    dicas: ["Para liberar a opção de escolher movimentação de entrada ou saída, o sistema precisa estar parametrizado para numerações independentes por tipo de operação."],
    fonte: "https://www.youtube.com/watch?v=UmMjEScJr6I",
    tdn: null
  },
  {
    numero: "1409", nome: "Cancelar Nota Fiscal", nivel: "ASSOCIATE", categoria: "faturamento", icon: "xCircle",
    summ: "Cancela uma NF de saída junto à SEFAZ e desfaz automaticamente estoque, escrituração fiscal e contas a receber gerados.",
    oque: "Cancela uma nota fiscal de saída junto à SEFAZ. O cancelamento também <strong>desfaz</strong> todas as movimentações decorrentes do faturamento: estoque, escrituração fiscal e contas a receber.",
    passos: [
      "Acesse a rotina <strong>1409</strong> e filtre por filial, número da nota, transação, carregamento, período de emissão, cliente ou vendedor.",
      "Clique em \"Pesquisar\" e selecione a nota.",
      "Clique em \"Cancelar Nota Fiscal\" e confirme."
    ],
    quando: "Use para desfazer uma NF de saída emitida incorretamente. <strong>Exceção importante:</strong> notas de transferência geradas pelas rotinas 1419 e 1436 não devem ser canceladas aqui — elas têm processo de cancelamento próprio.",
    inputs: ["Nota fiscal de saída a cancelar"],
    outputs: ["NF cancelada junto à SEFAZ", "Estoque, fiscal e contas a receber revertidos"],
    dicas: ["Antes de cancelar, é comum consultar a nota na rotina 1400 (manutenção de NF de saída) para confirmar todos os efeitos que serão desfeitos."],
    fonte: "https://www.youtube.com/watch?v=Y38T6naxPlE",
    tdn: null
  },
  {
    numero: "1457", nome: "Consultar Nota Fiscal de Saída", nivel: "ASSOCIATE", categoria: "faturamento", icon: "clipboard",
    summ: "Consulta notas fiscais de saída com detalhamento de itens e contas a receber, com opção de emitir relatório sintético por e-mail.",
    oque: "Consulta notas fiscais de <strong>saída</strong>, com detalhamento de itens e contas a receber vinculado.",
    passos: [
      "Acesse a rotina <strong>1457</strong> e filtre por cliente, RCA, produto, número de nota/pedido, número do caixa/carregamento, ou pesquisa por consumidor final.",
      "Escolha a ordenação (número da nota, data, cliente, vias emitidas).",
      "Clique em \"Pesquisar\" — selecione a nota para ver, na parte inferior, os itens e o contas a receber vinculado.",
      "Emita o relatório sintético (da nota selecionada ou de todas as listadas), com opção de envio por e-mail, ou o espelho da nota."
    ],
    quando: "Use para consultas rápidas de notas já emitidas — conferência de itens, contas a receber gerado, ou reenvio ao cliente por e-mail.",
    inputs: ["Filtros de cliente, RCA, produto, nota ou pedido"],
    outputs: ["Consulta de nota fiscal com itens e contas a receber, relatório sintético ou espelho"],
    dicas: ["A opção de envio do relatório por e-mail é útil quando o cliente pede uma segunda via da nota sem precisar acessar o portal fiscal."],
    fonte: "https://www.youtube.com/watch?v=LZ3yz-bKyDQ",
    tdn: null
  },
  {
    numero: "1303", nome: "Devolução de Cliente", nivel: "ASSOCIATE", categoria: "devolucoes", icon: "undo",
    summ: "Processa a devolução vinculada a uma venda já lançada, com retorno ao estoque, acerto do contas a receber e escrituração fiscal.",
    oque: "Processa a devolução de mercadoria por um cliente, vinculada a uma <strong>venda já lançada</strong> no sistema. Ao concluir, o sistema retorna a mercadoria ao estoque, ajusta o contas a receber e escritura a nota fiscal de devolução — seja ela emitida pelo cliente ou pela própria empresa.",
    passos: [
      "Acesse a rotina <strong>1303</strong> e clique em \"Novo\" (ou carregue uma pré-devolução existente).",
      "Informe filial, tipo de entrada (devolução normal, simples remessa, simples faturamento ou troca/indenização) e o motivo.",
      "Defina se a NF é de emissão do cliente (informe número/série da nota dele, ou importe o XML) ou de emissão própria (o sistema gera a numeração automaticamente).",
      "Selecione a nota de venda original e os itens/quantidades a devolver.",
      "No acerto do contas a receber: escolha entre desconto na duplicata (abate direto do título) ou gerar crédito para o cliente.",
      "Preencha dados de transporte (tipo de frete e número de volumes são obrigatórios) e confirme — a rotina oferece emitir o recibo de devolução e, em seguida, abrir a rotina 1452 para emitir a NF-e."
    ],
    quando: "Use sempre que o cliente devolver mercadoria de uma venda já registrada no Winthor — é o fluxo padrão de devolução, com toda a rastreabilidade da venda original.",
    inputs: ["Nota de venda original", "Itens/quantidades a devolver", "Forma de acerto financeiro (desconto em duplicata ou crédito)"],
    outputs: ["NF de devolução emitida", "Estoque revertido (+)", "Contas a receber ajustado (desconto ou crédito)"],
    dicas: ["O botão \"Histórico\" mostra todas as notas fiscais que contêm o produto selecionado — útil para localizar rapidamente a venda de origem quando o cliente não tem o número da nota em mãos."],
    fonte: "https://www.youtube.com/watch?v=LKwZBioLGdw",
    tdn: null
  },
  {
    numero: "1346", nome: "Devolução de Cliente (Avulsa)", nivel: "ASSOCIATE", categoria: "devolucoes", icon: "undo",
    summ: "Devolução sem vínculo com venda registrada no Winthor — comum logo após go-live, quando a venda original foi feita no sistema legado.",
    oque: "Realiza devolução <strong>sem informar uma venda registrada</strong> no Winthor — situação comum em cenários de pós-go-live, quando a venda original foi feita no sistema legado.",
    passos: [
      "Acesse a rotina <strong>1346</strong> e clique em \"Novo\" (ou importe o XML da NF de devolução emitida pelo cliente).",
      "Informe tipo de entrada, filial de venda, motivo, se gera numeração de NF e o código do cliente.",
      "Diferente da 1303, não há nota de venda para trazer os itens automaticamente — pesquise e selecione os produtos manualmente.",
      "Preencha manualmente quantidade, preço de devolução e demais dados (que na 1303 viriam pré-preenchidos a partir da venda original)."
    ],
    quando: "Use quando a venda original não está lançada no Winthor — tipicamente nos primeiros dias após um go-live, quando ainda há devoluções de vendas feitas no sistema legado.",
    inputs: ["Cliente, produtos e quantidades (preenchimento manual)", "Motivo da devolução"],
    outputs: ["NF de devolução avulsa emitida", "Estoque e financeiro ajustados"],
    dicas: ["Como não há venda de referência, redobre a atenção ao preencher preço e quantidade manualmente — não há checagem automática contra uma venda original para pegar erros de digitação."],
    fonte: "https://www.youtube.com/watch?v=LHKHQYVw_0c",
    tdn: null
  },
  {
    numero: "1316", nome: "Cancelar NF de Devolução de Cliente", nivel: "ASSOCIATE", categoria: "devolucoes", icon: "xCircle",
    summ: "Cancela uma nota de devolução (normal ou avulsa), validando estoque suficiente e oferecendo diferentes tipos de cancelamento.",
    oque: "Cancela notas fiscais de devolução de cliente — tanto as emitidas pelo cliente quanto as geradas pelo próprio sistema (rotinas 1303/1346).",
    passos: [
      "Acesse a rotina <strong>1316</strong> e pesquise por filial, número da nota, transação, período ou cliente.",
      "Selecione a nota — a legenda de cores indica: azul (estoque gerencial insuficiente) e vermelho (estoque contábil/fiscal insuficiente, geralmente porque já houve venda desse produto após a devolução).",
      "Escolha o tipo de cancelamento: simples, de um estorno, de uma nota fiscal complementar, ou de uma nota de estorno emitida pela rotina 1361.",
      "Clique em \"Cancelar NF\", informe o motivo e confirme."
    ],
    quando: "Use quando uma devolução foi lançada incorretamente e ainda há estoque suficiente para reverter a operação.",
    inputs: ["Nota de devolução a cancelar", "Motivo do cancelamento"],
    outputs: ["Nota de devolução cancelada", "Movimentação de estoque e crédito estornadas"],
    dicas: ["Itens em vermelho (estoque contábil insuficiente) geralmente indicam que o produto devolvido já foi vendido de novo — resolver isso pode exigir ajuste manual antes de conseguir cancelar."],
    fonte: "https://www.youtube.com/watch?v=XOmFunnN-DM",
    tdn: null
  },
  {
    numero: "1311", nome: "Relatório de Devolução de Clientes", nivel: "ASSOCIATE", categoria: "devolucoes", icon: "clipboard",
    summ: "Relatório de devoluções de cliente com múltiplos formatos (por RCA, motivo, produto, motorista, rota) e filtros detalhados.",
    oque: "Emite relatórios das devoluções de cliente realizadas no sistema, em diversos formatos de agrupamento.",
    passos: [
      "Acesse a rotina <strong>1311</strong> e informe filial e período (de devolução ou de faturamento).",
      "Escolha o que exibir: carregamento, desconsiderar tipos de venda específicos, mostrar todas as devoluções, só avulsas ou só de venda.",
      "Escolha o tipo de relatório: por motorista, rota, motivo, RCA, produto, departamento, seção, emitente, supervisor, entre outros.",
      "Use os filtros adicionais (motivo, supervisor, cliente, motorista, rota) conforme necessário.",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para análise gerencial de devoluções — identificar padrões por motivo, RCA, produto ou rota, útil tanto para o comercial quanto para logística e qualidade.",
    inputs: ["Filial, período, tipo de relatório e filtros complementares"],
    outputs: ["Relatório de devoluções no formato de agrupamento escolhido"],
    dicas: ["O relatório por RCA e motivo combinados é um bom ponto de partida para identificar se as devoluções estão concentradas em um vendedor ou motivo específico, sugerindo causa raiz a investigar."],
    fonte: "https://www.youtube.com/watch?v=RBjJgyEwgAM",
    tdn: null
  },
  {
    numero: "410", nome: "Acerto de Carga e Caixa", nivel: "ASSOCIATE", categoria: "acerto", icon: "creditCard",
    summ: "Prestação de contas financeira de entregas, checkouts de loja ou vendas balcão reserva — confirma pagamentos e permite desdobrar títulos.",
    oque: "Realiza o <strong>acerto financeiro</strong> de carregamentos (entregas ou retiradas), checkouts de frente de loja (\"acertar caixa\") e vendas balcão reserva (\"acertar carregamento zero\"). Em qualquer uma das três opções, o operador confirma o pagamento/título gerado para cada cliente.",
    passos: [
      "Acesse a rotina <strong>410</strong> e escolha: acertar carregamento, acertar caixa ou acertar carregamento zero.",
      "Informe filial e número do carregamento (ou período, no caso de caixa/carregamento zero) e pesquise.",
      "Na aba de notas fiscais/romaneio, veja todos os títulos gerados para aquele carregamento, incluindo todas as parcelas.",
      "Se o cliente pagou de forma diferente do combinado (ex.: parte em dinheiro, parte em cheque), use o <strong>desdobramento de título</strong>: escolha a cobrança (dinheiro antecipa o vencimento para a data atual, por ser à vista), informe o valor, e a rotina abre a segunda cobrança automaticamente com o saldo restante.",
      "Para cheque de terceiro, informe CPF/CNPJ do emitente (exigido conforme parâmetro configurado) — há também leitura ótica do cheque disponível.",
      "Finalize o acerto: no acerto de carregamento normal, todos os títulos precisam ser acertados para fechar; no carregamento zero (balcão reserva), é possível acertar apenas alguns títulos por vez."
    ],
    quando: "Use ao final da rota (ou do turno de caixa) para conciliar o que foi efetivamente recebido com o que estava previsto. É aqui que divergências de forma de pagamento no ato da entrega são resolvidas.",
    inputs: ["Carregamento, caixa ou período de balcão reserva", "Forma(s) de pagamento efetivamente recebida(s) por título"],
    outputs: ["Títulos baixados/desdobrados conforme o recebimento real", "Veículo liberado para nova viagem (quando aplicável)"],
    dicas: ["No acerto de carregamento (entrega), todos os títulos precisam ser acertados para fechar; já no carregamento zero (balcão reserva), dá para acertar só uma parte e deixar o resto para depois."],
    fonte: "https://www.youtube.com/watch?v=ZtfYcopKgII",
    tdn: null
  },
  {
    numero: "406", nome: "Log de Desdobramento das Duplicatas", nivel: "ASSOCIATE", categoria: "acerto", icon: "clipboard",
    summ: "Audita todos os desdobramentos de título feitos no acerto de carga (rotina 410), mostrando o histórico completo de cada duplicata.",
    oque: "Audita todos os <strong>desdobramentos de duplicata</strong> realizados durante o fechamento da rotina 410 — mostra, para cada título original, todos os desdobramentos gerados a partir dele.",
    passos: [
      "Acesse a rotina <strong>406</strong> e filtre por filial, período do desdobramento, carregamento, duplicata ou cliente.",
      "Clique em \"Pesquisar\" — a grade superior mostra os títulos originais, a inferior os desdobramentos de cada um.",
      "Emita relatório, se necessário."
    ],
    quando: "Use para auditar como um título foi dividido no acerto de caixa — por exemplo, conferir se um título de R$ 56,55 realmente virou dois pagamentos (dinheiro + cheque) exatamente como o motorista reportou.",
    inputs: ["Filial, período, carregamento, duplicata ou cliente"],
    outputs: ["Histórico completo de desdobramentos por duplicata, em tela ou relatório"],
    dicas: ["Use esse relatório quando o valor total de um carregamento não bater no fechamento — ele mostra exatamente onde cada centavo do título original foi parar."],
    fonte: "https://www.youtube.com/watch?v=ZM3fe3XdoYo",
    tdn: null
  },
  {
    numero: "407", nome: "Relatório de Fechamento de Caixa", nivel: "ASSOCIATE", categoria: "acerto", icon: "clipboard",
    summ: "Lista todos os títulos de um período agrupados por cobrança, indicando se cada um já foi acertado ou não.",
    oque: "Emite relatórios de <strong>fechamento de caixa</strong>, mostrando todos os títulos de um carregamento/período, independentemente de já terem sido acertados.",
    passos: [
      "Acesse a rotina <strong>407</strong> e filtre por filial, número de carregamento, período de desdobramento ou de fechamento.",
      "Marque opções adicionais: listar títulos baixados por outras rotinas (ex.: 1207), considerar valor de devoluções no cálculo final, listar títulos cancelados.",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para uma visão consolidada de todos os títulos de um período, agrupados por cobrança — o campo \"Posição\" indica rapidamente se cada título já foi acertado.",
    inputs: ["Filial, número de carregamento, período"],
    outputs: ["Relatório de títulos agrupados por cobrança, com status de acerto (posição)"],
    dicas: ["O campo \"Posição\" é o atalho mais rápido para saber, sem abrir cada título, quais ainda estão pendentes de acerto."],
    fonte: "https://www.youtube.com/watch?v=pXGPs0_er6s",
    tdn: null
  },
  {
    numero: "909", nome: "Relatório de Cargas em Aberto", nivel: "ASSOCIATE", categoria: "acerto", icon: "clock",
    summ: "Lista todos os carregamentos ainda não acertados, com opção sintética (só a carga) ou analítica (carga + títulos vinculados).",
    oque: "Mostra todas as <strong>cargas ainda não acertadas</strong> — essencial para acompanhar o processo de acerto de carregamentos pendentes.",
    passos: [
      "Acesse a rotina <strong>909</strong> e filtre por filial, período de montagem/faturamento/saída do veículo, rota, motorista ou veículo.",
      "Marque as opções desejadas: exibir cargas de venda balcão, incluir cargas de manifesto, canceladas, com valor zero, com/sem transferência, veículos próprios.",
      "Escolha o tipo de relatório: sintético (só os carregamentos) ou analítico (carregamentos + títulos vinculados).",
      "Clique em \"Emitir\"."
    ],
    quando: "Use diariamente para monitorar carregamentos pendentes de acerto — importante para saúde do fluxo de caixa e para cobrar motoristas/lojas com pendências antigas.",
    inputs: ["Filial, período, filtros de rota/motorista/veículo"],
    outputs: ["Relatório de cargas em aberto, sintético ou analítico"],
    dicas: ["Para incluir vendas balcão reserva no relatório, não esqueça de marcar a opção \"Exibir cargas de venda balcão\" — ela vem desmarcada por padrão."],
    fonte: "https://www.youtube.com/watch?v=XhMdSBb26nE",
    tdn: null
  },
  {
    numero: "408", nome: "Cargas Fechadas por Usuário", nivel: "ASSOCIATE", categoria: "acerto", icon: "clipboard",
    summ: "Relatório de carregamentos já fechados, organizado por carregamento, por usuário responsável ou por cobrança.",
    oque: "Relatório de carregamentos <strong>já fechados</strong>, com três formatos: por carregamento, por usuário ou por carregamento e cobrança.",
    passos: [
      "Acesse a rotina <strong>408</strong> e filtre por filial, período de fechamento/faturamento, usuário de fechamento, usuário de baixa ou cobrança.",
      "Escolha o tipo de relatório: por carregamento, por usuário, ou por carregamento e cobrança.",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para auditoria de quem fechou cada carregamento e quando — útil para responsabilização e conferência de processo, especialmente em operações com múltiplos operadores de caixa.",
    inputs: ["Filial, período, usuário ou cobrança"],
    outputs: ["Relatório de fechamentos, no agrupamento escolhido (carregamento/usuário/cobrança)"],
    dicas: ["O relatório \"por usuário\" é útil em auditorias — mostra rapidamente o volume de carregamentos que cada operador fechou num período."],
    fonte: "https://www.youtube.com/watch?v=KqoRMjnehIQ",
    tdn: null
  },
  {
    numero: "1228", nome: "Agrupamento de Contas a Receber", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "layers",
    summ: "Agrupa ou desdobra títulos do contas a receber — automático por agrupamento, manual, automático por desdobramento, ou agendado.",
    oque: "Realiza <strong>agrupamentos e desdobramentos</strong> de títulos do contas a receber, em quatro modalidades: automático por agrupamento, manual, automático por desdobramento e agendado — além de permitir cancelar desdobramentos já feitos.",
    passos: [
      "Acesse a rotina <strong>1228</strong> e escolha a modalidade desejada.",
      "No automático por agrupamento: filtre por data, filial, duplicata, RCA, cliente, cobrança etc., e a rotina sugere combinações de títulos para agrupar.",
      "No manual: selecione livremente vários títulos (independente de cobrança/vencimento) — a rotina valida antes de prosseguir (ex.: não permite agrupar boleto com não-boleto, nem títulos de carregamentos diferentes se algum ainda estiver em aberto).",
      "No automático por desdobramento: defina os campos de agrupamento (filial, cliente, cobrança, vencimento) e o plano de pagamento/cobrança de destino — a rotina localiza os títulos e já aplica o desdobramento conforme o plano escolhido."
    ],
    quando: "Use para consolidar vários títulos pequenos em um só (agrupamento) ou dividir um título em parcelas diferentes (desdobramento) — útil tanto para simplificar cobrança quanto para negociação de pagamento parcelado.",
    inputs: ["Filtros de título (filial, cliente, cobrança, vencimento)", "Plano de pagamento/cobrança de destino (no desdobramento)"],
    outputs: ["Títulos agrupados ou desdobrados conforme a modalidade escolhida"],
    dicas: ["Na opção manual, preste atenção às validações: título de boleto não agrupa com não-boleto, e títulos de carregamentos diferentes só se um deles já estiver fechado na rotina 410."],
    fonte: "https://www.youtube.com/watch?v=dJTQiembifY",
    tdn: null
  },
  {
    numero: "1207", nome: "Baixar Título", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "dollar",
    summ: "Baixa manual de qualquer título do contas a receber — usada tanto para baixas avulsas quanto para corrigir falhas da baixa automática.",
    oque: "Realiza a <strong>baixa manual</strong> de títulos do contas a receber. Mesmo cobranças que normalmente são baixadas automaticamente (boleto via 1502/1512, cartão via 1503) podem ser baixadas manualmente aqui — inclusive quando a baixa automática falha por alguma inconsistência de cadastro.",
    passos: [
      "Acesse a rotina <strong>1207</strong> e filtre por período de emissão/vencimento, fechamento de carga, valor, duplicata, parcela, cobrança, cliente ou RCA.",
      "Selecione o(s) título(s) e clique em \"Baixar\" — para cobranças de cartão, use o botão específico \"Cartões\" (mostra também valor de desconto calculado pela taxa da adquirente, configurada na rotina 522).",
      "Para desdobrar e já baixar todas as parcelas de uma vez: preencha taxa de juros, acréscimos e multa, clique em \"Iniciar Baixa\" e informe um plano de pagamento — a rotina desdobra automaticamente conforme o plano.",
      "Edite ou exclua parcelas individuais se necessário, e finalize com \"Fechar Recebimento\", informando caixa/banco e moeda."
    ],
    quando: "Use para baixas avulsas (dinheiro, depósito) ou quando um título não baixou automaticamente por inconsistência. O botão \"Extras\" oferece simulação de desdobramento e baixa antes de confirmar.",
    inputs: ["Título(s) a baixar", "Taxa de juros/acréscimo/multa (se aplicável)", "Caixa/banco e moeda de destino"],
    outputs: ["Título(s) baixado(s)", "Contas a receber atualizado"],
    dicas: ["A opção \"Cartões\" só fica disponível para títulos cuja cobrança seja cartão de crédito/débito — tentar usá-la em outra cobrança simplesmente não libera a opção."],
    fonte: "https://www.youtube.com/watch?v=KHw0ct6dqA8",
    tdn: null
  },
  {
    numero: "1206", nome: "Incluir Título a Receber", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "filePlus",
    summ: "Lança um título a receber manualmente, sem vínculo com faturamento de nota fiscal — exige definir a contrapartida contábil-gerencial.",
    oque: "Normalmente um título a receber nasce do faturamento de um pedido. Esta rotina permite <strong>incluir um título manualmente</strong>, sem vínculo com faturamento de NF — exigindo que se defina a conta de contrapartida (visível depois no balanço gerencial da rotina 117).",
    passos: [
      "Acesse a rotina <strong>1206</strong> e clique em \"Incluir\" (a rotina gera o número de transação).",
      "Informe filial, código do cliente, RCA e código de cobrança.",
      "Defina a conta de contrapartida da inclusão — determina como esse lançamento vai aparecer no balanço gerencial (rotina 117)."
    ],
    quando: "Use para lançamentos de contas a receber que não vêm de uma venda faturada — por exemplo, ressarcimentos ou acordos financeiros avulsos com o cliente.",
    inputs: ["Filial, cliente, RCA, cobrança", "Conta de contrapartida"],
    outputs: ["Título a receber incluído manualmente"],
    dicas: ["Antes de usar essa rotina, avalie se o lançamento não deveria vir de um processo padrão (venda, verba) — títulos manuais fogem da rastreabilidade automática do faturamento."],
    fonte: "https://www.youtube.com/watch?v=tmSAnY_ZVQM",
    tdn: null
  },
  {
    numero: "1209", nome: "Estornar Baixa de Títulos", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "undo",
    summ: "Desfaz a baixa de um título (manual ou automática), total ou parcialmente.",
    oque: "Estorna a baixa de títulos do contas a receber — sejam eles baixados manualmente (rotina 1207) ou por processos automáticos.",
    passos: [
      "Acesse a rotina <strong>1209</strong> e filtre (ou pesquise sem filtro para ver todos os títulos baixados).",
      "Selecione o título e clique em \"Detalhes\" para conferir informações da duplicata.",
      "Escolha estorno <strong>parcial</strong> ou <strong>total</strong>.",
      "No estorno parcial, informe o valor a estornar (pode manter ou alterar a cobrança original) e complete dados do emitente/observação/cheque, se aplicável."
    ],
    quando: "Use quando uma baixa foi lançada incorretamente — valor errado, cobrança errada, ou pagamento que precisa ser revertido total ou parcialmente.",
    inputs: ["Título já baixado", "Valor do estorno (total ou parcial)"],
    outputs: ["Baixa estornada, título retorna ao saldo a receber (total ou parcialmente)"],
    dicas: ["O estorno parcial é útil quando só uma parte do pagamento precisa ser corrigida, sem desfazer o restante da baixa."],
    fonte: "https://www.youtube.com/watch?v=cGPQYHugSfw",
    tdn: null
  },
  {
    numero: "1231", nome: "Prorrogar Títulos", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "clock",
    summ: "Altera a data de vencimento de um ou mais títulos, distinguindo prorrogação por atraso de entrega de prorrogação por negociação.",
    oque: "Prorroga a <strong>data de vencimento</strong> de um ou mais títulos, com dois motivos possíveis: atraso de entrega ou negociação — cada um com tratamento diferente quanto ao cálculo de juros.",
    passos: [
      "Acesse a rotina <strong>1231</strong> e pesquise os títulos com os filtros disponíveis.",
      "Selecione um ou mais títulos e clique em \"Prorrogar\".",
      "Informe a nova data de vencimento e o tipo de prorrogação (atraso de entrega ou negociação).",
      "Decida se o sistema deve calcular juros (o campo de juros compostos só aparece se habilitado na rotina 132) e informe observações."
    ],
    quando: "Use quando o cliente precisar de um novo prazo — seja por um problema logístico da própria empresa (atraso de entrega, sem juros) ou por negociação comercial (pode incluir juros).",
    inputs: ["Título(s), nova data de vencimento, tipo de prorrogação"],
    outputs: ["Título com vencimento atualizado, com ou sem incidência de juros conforme o motivo"],
    dicas: ["Diferenciar \"atraso de entrega\" de \"negociação\" importa: o primeiro tende a não gerar juros para o cliente (o atraso foi da empresa), o segundo pode gerar."],
    fonte: "https://www.youtube.com/watch?v=jk9H1JDL__0",
    tdn: null
  },
  {
    numero: "1221", nome: "Relatório de Títulos por RCA", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "clipboard",
    summ: "Relatório de contas a receber com foco no RCA, incluindo histórico de cobrança e resumo de inadimplência.",
    oque: "Emite relatórios do contas a receber com <strong>foco no RCA</strong> — inclui histórico de cobrança (rotinas 1211/1215) e resumo de inadimplência.",
    passos: [
      "Acesse a rotina <strong>1221</strong> e filtre por filial, período (vencimento/emissão/estorno/desdobramento), supervisor, RCA (bloqueado/desbloqueado/ambos), cliente, cobrança.",
      "Se a empresa trabalha com roteirização de visita, veja também clientes a visitar na semana.",
      "Escolha usar os juros parametrizados na cobrança ou informar um percentual na emissão.",
      "Escolha o tipo de relatório: por RCA, por profissional, analítico com histórico de cobrança, resumo de inadimplência, ou sintético."
    ],
    quando: "Use para análise de carteira por vendedor — acompanhamento de inadimplência e histórico de cobrança segmentado por RCA.",
    inputs: ["Filial, período, RCA/supervisor, cobrança"],
    outputs: ["Relatório de títulos por RCA, em um dos formatos disponíveis"],
    dicas: ["O resumo de inadimplência por RCA é um bom ponto de partida para reuniões de cobrança direcionadas por vendedor."],
    fonte: "https://www.youtube.com/watch?v=mepZIZfQWiM",
    tdn: null
  },
  {
    numero: "1222", nome: "Relatório de Títulos por Cobrança", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "clipboard",
    summ: "Relatório com foco na cobrança do título — diferente da 1221, mostra também títulos já quitados, não só em aberto.",
    oque: "Emite relatórios do contas a receber com <strong>foco na cobrança</strong> do título. Diferente de outras rotinas de relatório, mostra tanto títulos em aberto quanto <strong>já quitados</strong>.",
    passos: [
      "Acesse a rotina <strong>1222</strong> e filtre por carregamento, nosso número, código de cobrança (atual ou original), período (emissão/alteração/desdobramento/vencimento/fechamento), informações de cheque, status do título.",
      "Marque opções: incluir títulos incluídos manualmente (rotina 1206), somente cartão de crédito, filtro por CPF/CNPJ do cheque.",
      "Desconsidere, se desejar, cobranças específicas (cheque, juros, vale, cancelamento, troco, estorno, bonificação).",
      "Inclua títulos de devolução/crédito se necessário e emita."
    ],
    quando: "Use quando a análise precisar cruzar informações específicas de forma de pagamento — por exemplo, auditoria de todos os títulos de uma cobrança específica, independentemente de já terem sido pagos.",
    inputs: ["Filtros de cobrança, período, status do título"],
    outputs: ["Relatório de títulos por cobrança, incluindo quitados e em aberto"],
    dicas: ["Ao contrário de relatórios focados só em pendências, esta rotina é a certa quando você também precisa ver títulos já quitados de uma cobrança específica."],
    fonte: "https://www.youtube.com/watch?v=eAU2K6umzvI",
    tdn: null
  },
  {
    numero: "1223", nome: "Relatório de Títulos por Cliente", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "clipboard",
    summ: "Relatório de contas a receber agrupado por cliente (ou cliente principal), com totalização por cliente e detalhamento por título.",
    oque: "Emite relatórios do contas a receber com <strong>foco no cliente</strong> — pode agrupar por cliente principal, considerando grupo econômico.",
    passos: [
      "Acesse a rotina <strong>1223</strong> e filtre por filial, cobrança, período de emissão/baixa/vencimento/pagamento, cliente.",
      "Marque se agrupa pelo cliente principal, considera vendas com filial virtual, e usa juros compostos (se habilitado na rotina 132).",
      "Filtre por status (aberto/quitado/ambos) e tipo de pessoa (física/jurídica/ambas).",
      "Escolha a ordenação (total por cliente ou títulos discriminados) e emita."
    ],
    quando: "Use para uma visão consolidada da posição financeira de um cliente (ou grupo econômico inteiro, via cliente principal) — útil para negociações de cobrança ou análise de exposição de crédito.",
    inputs: ["Filial, cobrança, período, cliente"],
    outputs: ["Relatório de títulos por cliente, com totalização e detalhamento"],
    dicas: ["Agrupar por cliente principal é essencial para enxergar a exposição total de um grupo econômico, não só de um CNPJ isolado."],
    fonte: "https://www.youtube.com/watch?v=ZWzWcrQf-cc",
    tdn: null
  },
  {
    numero: "1232", nome: "Relatório de Títulos Alterados", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "edit",
    summ: "Relatório de auditoria de títulos alterados ou estornados, agrupado por cobrança, com valores antes/depois.",
    oque: "Apresenta todos os títulos que sofreram <strong>alteração</strong> dentro dos filtros especificados — inclui também a opção de ver títulos estornados no período.",
    passos: [
      "Acesse a rotina <strong>1232</strong> e filtre por período de inclusão/alteração/estorno, filial, cobrança, supervisor, cliente, praça, rota, RCA ou usuário responsável pela operação.",
      "Clique em \"Emitir\" — os títulos aparecem agrupados por cobrança, com data da operação, cobrança original, valor do documento e valor a receber (e data de desdobramento, se aplicável).",
      "Para ver estornos, ajuste o filtro para o período de estorno."
    ],
    quando: "Use como ferramenta de auditoria — para acompanhar quem alterou títulos, quando e com que impacto de valor, tanto para alterações comuns quanto para estornos.",
    inputs: ["Filial, período (inclusão/alteração/estorno), filtros de cliente/cobrança/usuário"],
    outputs: ["Relatório de títulos alterados/estornados, agrupado por cobrança"],
    dicas: ["Filtrar por usuário responsável pela operação é útil em auditorias que precisam identificar quem fez determinada alteração."],
    fonte: "https://www.youtube.com/watch?v=mtnwNG7aW74",
    tdn: null
  },
  {
    numero: "1219", nome: "Relatório de Títulos por Vencimento", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "clock",
    summ: "Relatório de contas a receber com foco na data de vencimento, com muitos filtros geográficos e opção de cálculo de juros.",
    oque: "Emite relatórios do contas a receber com <strong>foco na data de vencimento</strong> — um dos relatórios mais ricos em filtros do módulo.",
    passos: [
      "Acesse a rotina <strong>1219</strong> e preencha os critérios de pesquisa A (filial, período de emissão/vencimento, dias de atraso, cobrança, RCA, rota, praça, região, ramo de atividade, supervisor, cliente, banco, lote, rede de cliente).",
      "Nos critérios B: intervalo de valor, data-base e percentual de juros, status de supervisor/RCA (ativo/inativo/todos), NSU de cartão, juros compostos (se habilitado na 132), situação de acerto no caixa do motorista, número da semana (roteirização).",
      "Escolha o tipo de relatório (sintético ou analítico) na aba de opções de emissão."
    ],
    quando: "Use para gestão de vencimentos — planejamento de fluxo de caixa a receber, priorização de cobrança por proximidade do vencimento.",
    inputs: ["Filial, período de vencimento, filtros geográficos e de RCA/supervisor"],
    outputs: ["Relatório de títulos por vencimento, sintético ou analítico"],
    dicas: ["Os muitos filtros geográficos (rota, praça, região) tornam essa rotina útil para planejar cobrança combinada com a logística de visita da equipe de vendas."],
    fonte: "https://www.youtube.com/watch?v=25rk_vtdNkQ",
    tdn: null
  },
  {
    numero: "1220", nome: "Relatório de Títulos Recebidos", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "clipboard",
    summ: "Relatório de títulos já baixados/recebidos, com filtros por banco/caixa de baixa, atraso, e opção de ver só inclusões manuais.",
    oque: "Emite o relatório dos títulos que já foram <strong>recebidos</strong> (baixados) no sistema.",
    passos: [
      "Acesse a rotina <strong>1220</strong> e preencha os critérios de pesquisa A: filial, banco/caixa de baixa, intervalo de transação, cobrança, RCA, rota, praça, tipo de portador, períodos (baixa/pagamento/vencimento/emissão/desdobramento/referência).",
      "Nos critérios B: supervisor, cliente principal, cliente, profissional, moeda, funcionário responsável pela baixa; desconsiderar ou incluir tipos específicos de cobrança; filtrar por dias de atraso/antecedência na baixa; ver só títulos incluídos manualmente.",
      "Escolha relatório sintético ou analítico e emita."
    ],
    quando: "Use para conferência de recebimentos — por exemplo, para confirmar o total efetivamente baixado por um caixa/banco em um período, ou para auditar baixas fora do padrão (muito atrasadas ou antecipadas).",
    inputs: ["Filial, banco/caixa, período de baixa, filtros de cliente/RCA"],
    outputs: ["Relatório de títulos recebidos, sintético ou analítico"],
    dicas: ["O filtro de dias de atraso/antecedência na baixa ajuda a identificar rapidamente recebimentos fora do padrão esperado."],
    fonte: "https://www.youtube.com/watch?v=un8CriKJuAE",
    tdn: null
  },
  {
    numero: "1233", nome: "Relatório de Títulos Baixados/Alterados", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "clipboard",
    summ: "Combina os relatórios 1220 (recebidos) e 1232 (alterados) em uma única visão, incluindo também títulos em aberto.",
    oque: "Funciona como a <strong>junção</strong> das rotinas 1220 (títulos recebidos) e 1232 (títulos alterados) — apesar do nome sugerir só baixados, também mostra títulos em aberto, vencidos, ou todos.",
    passos: [
      "Acesse a rotina <strong>1233</strong> e filtre por filial, banco de baixa, moeda, cobrança, transação, duplicata, parcela, nosso número, dados de cheque, valor, período (emissão/baixa/vencimento/pagamento/desdobramento/fechamento).",
      "Filtre também por cliente, supervisor, ramo de atividade, RCA, cobrança principal, status de agrupamento de boleto e situação do título.",
      "Escolha a ordenação e emita."
    ],
    quando: "Use quando precisar de uma visão combinada — títulos baixados E alterados no mesmo relatório — em vez de rodar as rotinas 1220 e 1232 separadamente.",
    inputs: ["Filtros amplos de título, cliente, banco e período"],
    outputs: ["Relatório combinado de títulos baixados e/ou alterados, incluindo abertos"],
    dicas: ["Uma boa forma de economizar tempo quando a análise precisa cruzar baixas e alterações no mesmo período, sem rodar dois relatórios separados."],
    fonte: "https://www.youtube.com/watch?v=1fQoh6-qyiI",
    tdn: null
  },
  {
    numero: "1501", nome: "Gerar Arquivo de Remessa CNAB400", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "landmark",
    summ: "Agrupa os boletos emitidos em um arquivo de remessa no layout CNAB400, para envio ao banco.",
    oque: "Gera o <strong>arquivo de remessa</strong> (layout CNAB400) com os boletos emitidos em um período, para envio ao banco. Faz parte de um fluxo maior: faturamento (1402/1432/1406) → emissão de boleto (1504) → remessa (1501, layout gerado antes na 1520) → banco → retorno processado na 1502.",
    passos: [
      "Confirme que os boletos do período já foram emitidos na rotina 1504, com layout previamente validado na rotina 1520.",
      "Acesse a rotina <strong>1501</strong> e selecione os boletos/período a incluir no arquivo.",
      "Gere o arquivo de remessa.",
      "Envie o arquivo ao banco pelo canal apropriado (internet banking)."
    ],
    quando: "Use após emitir os boletos do período (rotina 1504), como etapa de preparação para o envio formal ao banco.",
    inputs: ["Boletos emitidos (rotina 1504)", "Layout validado (rotina 1520)"],
    outputs: ["Arquivo de remessa CNAB400 gerado, pronto para envio ao banco"],
    dicas: ["Para bancos com layout CNAB240, a rotina equivalente é a 1505 — confirme qual layout seu banco usa antes de gerar o arquivo errado."],
    fonte: "https://www.youtube.com/watch?v=I3y8sB4_slg",
    tdn: null
  },
  {
    numero: "1502", nome: "Baixar Arquivo de Retorno CNAB400", nivel: "ASSOCIATE", categoria: "contas_receber", icon: "landmark",
    summ: "Processa o arquivo de retorno do banco, título a título, aplicando baixas conforme as ocorrências e a parametrização da rotina 1520.",
    oque: "Processa o <strong>arquivo de retorno</strong> (layout CNAB400) que o banco disponibiliza após a compensação bancária — título a título, aplicando (ou não) baixa conforme a ocorrência informada pelo banco.",
    passos: [
      "Baixe o arquivo de retorno no internet banking do seu banco.",
      "Acesse a rotina <strong>1502</strong> e selecione filial, banco e a moeda (necessária para saber em qual moeda o título será baixado, se a ocorrência indicar liquidação).",
      "Selecione o arquivo de retorno, o tipo de relatório desejado e a ordenação.",
      "Processe — a rotina aplica a parametrização de baixa definida na rotina 1520 e gera o relatório de resultado."
    ],
    quando: "Use sempre que o banco disponibilizar um novo arquivo de retorno de cobrança — geralmente diariamente, para manter o contas a receber sincronizado com o que o banco efetivamente processou.",
    inputs: ["Filial, banco, moeda", "Arquivo de retorno CNAB400"],
    outputs: ["Títulos baixados conforme as ocorrências do banco", "Relatório de processamento"],
    dicas: ["Para bancos com layout CNAB240, a rotina equivalente de baixa é a 1512 — confirme o layout antes de processar o arquivo errado na rotina."],
    fonte: "https://www.youtube.com/watch?v=NfcsvIwPmmU",
    tdn: null
  },
  {
    numero: "1249", nome: "Relatório de Comissão por Venda", nivel: "ASSOCIATE", categoria: "comissoes", icon: "dollar",
    summ: "Apura a comissão paga no faturamento da NF de venda — uma das duas modalidades de comissão do sistema (a outra é por liquidez, rotina 1248).",
    oque: "Apura a <strong>comissão por venda</strong> — paga no momento do faturamento da nota fiscal, independentemente de o título já ter sido pago pelo cliente. É uma das duas modalidades de comissão do sistema (a outra é por liquidez, rotina 1248, paga só após o recebimento).",
    passos: [
      "Acesse a rotina <strong>1249</strong> e informe a filial.",
      "Escolha o tipo de período: <strong>faturamento</strong> (data de faturamento do pedido), <strong>fechamento</strong> (títulos já acertados na rotina 410) ou <strong>vendas</strong> (data de emissão do pedido).",
      "Opcionalmente, considere vales emitidos aos vendedores no período; filtre por supervisor, setor, RCA (interno/externo/representante), status de bloqueio e origem da venda.",
      "Escolha o tipo de relatório (sintético, sintético por banco, analítico por NF, por NF e itens, por cliente, com recibo, por supervisor) e se o cálculo de comissão é por produto ou por RCA.",
      "Defina a base de cálculo: valor original do título, valor menos desconto comercial (mais comum), menos desconto financeiro, ou menos ambos."
    ],
    quando: "Use para apurar comissões no modelo \"por venda\" — quando o RCA recebe assim que a nota é faturada, sem esperar o pagamento do cliente. Confira no cadastro do RCA (rotina 517) qual modalidade de comissão está configurada para cada vendedor.",
    inputs: ["Filial, período (faturamento/fechamento/vendas)", "Base de cálculo da comissão", "Filtros de RCA/supervisor"],
    outputs: ["Relatório de comissão por venda, no formato escolhido"],
    dicas: ["A forma mais usada de cálculo é \"valor original menos desconto comercial\" — mas confirme com o financeiro qual base a empresa realmente pratica antes de fechar a folha de comissão."],
    fonte: "https://www.youtube.com/watch?v=p61pVuJkhEs",
    tdn: null
  },
  {
    numero: "1248", nome: "Relatório de Comissão por Liquidez", nivel: "ASSOCIATE", categoria: "comissoes", icon: "dollar",
    summ: "Apura a comissão paga apenas após o recebimento efetivo do título — modalidade alternativa à comissão por venda (rotina 1249).",
    oque: "Apura a <strong>comissão por liquidez</strong> — paga ao vendedor apenas <strong>após o recebimento</strong> do título pela empresa. Funciona de forma semelhante à 1249, mas com foco em títulos efetivamente pagos.",
    passos: [
      "Acesse a rotina <strong>1248</strong> e informe filial e período de liquidez, escolhendo se é <strong>período de baixa</strong> (quando o título foi baixado) ou <strong>período de pagamento</strong> (data informada durante a baixa) — as duas datas podem diferir.",
      "Defina se o cálculo é por produto ou por RCA, e o critério: valor informado na NF ou percentual do título.",
      "Opcionalmente, informe período de faturamento e de emissão de vales, e filtre por supervisor e código do RCA (interno/externo/representante/todos).",
      "Marque se deve respeitar o tipo de comissão cadastrado no RCA (rotina 517) — se o RCA estiver configurado para comissão \"por venda\", ele não aparece neste relatório de liquidez.",
      "Escolha a base de valor (recebido, original, original menos desconto, base da comissão, base menos desconto) e se o relatório é definitivo (conferência) ou apenas prévia."
    ],
    quando: "Use para apurar comissões no modelo \"por liquidez\" — quando o RCA só recebe comissão depois que o cliente efetivamente pagou o título. Fique atento à diferença entre período de baixa e de pagamento, que pode gerar resultados diferentes conforme o processo financeiro da empresa.",
    inputs: ["Filial, período de liquidez (baixa ou pagamento)", "Base de cálculo, filtros de RCA/supervisor"],
    outputs: ["Relatório de comissão por liquidez, definitivo ou prévia"],
    dicas: ["Gere sempre uma versão \"prévia\" antes da definitiva para conferência — evita ter que estornar comissões já fechadas por erro de filtro."],
    fonte: "https://www.youtube.com/watch?v=ALjQnL8CA0I",
    tdn: null
  },
  {
    numero: "749", nome: "Inclusão de Lançamento no Contas a Pagar", nivel: "ASSOCIATE", categoria: "contas_pagar", icon: "filePlus",
    summ: "Lança manualmente títulos a pagar (aluguel, energia, serviços) que não vêm de processos automáticos como entrada de mercadoria.",
    oque: "Complementa os lançamentos automáticos do contas a pagar (entrada de mercadoria na 1301, fretes na 2561, comissões na 1266) com a possibilidade de <strong>inclusão manual</strong> — despesas como aluguel, energia, telefonia, consultoria, viagens.",
    passos: [
      "Acesse a rotina <strong>749</strong> e clique em \"Incluir\" (número e data do lançamento vêm preenchidos por padrão).",
      "Preencha tipo de serviço e forma de pagamento (relevantes se a empresa usa arquivo de pagamento/PagFor/Sispag), moeda, se é nota de serviço, conta de débito e descrição.",
      "Informe número da nota (se houver) e o valor — em lançamentos com <strong>várias parcelas</strong>, informe o valor da <strong>primeira parcela</strong>; a rotina gera as demais automaticamente.",
      "Ajuste data de vencimento e valores de juros, se aplicável, e confirme."
    ],
    quando: "Use para despesas que não têm processo automático de geração no sistema — a inclusão manual é o caminho padrão para esse tipo de lançamento.",
    inputs: ["Filial, tipo de serviço, conta de débito", "Valor (da primeira parcela, se parcelado) e vencimento"],
    outputs: ["Título(s) a pagar incluído(s) manualmente"],
    dicas: ["Ao lançar um título parcelado, lembre-se: o campo de valor é da primeira parcela, não do total — a rotina calcula e gera o restante."],
    fonte: "https://www.youtube.com/watch?v=l49rTJLUe1w",
    tdn: null
  },
  {
    numero: "750", nome: "Consultar/Alterar Título a Pagar", nivel: "ASSOCIATE", categoria: "contas_pagar", icon: "edit",
    summ: "Consulta e altera títulos a pagar (automáticos ou manuais), com restrições para excluir títulos vinculados a processos de origem.",
    oque: "Consulta e altera títulos a pagar já lançados — tanto os gerados <strong>automaticamente</strong> (ex.: entrada de mercadoria) quanto os <strong>manuais</strong> (rotina 749).",
    passos: [
      "Acesse a rotina <strong>750</strong> e preencha os filtros de pesquisa.",
      "Clique em \"Pesquisar\" — selecione o lançamento na grade para ver detalhes.",
      "Use \"Alterar\" ou \"Excluir\" conforme necessário."
    ],
    quando: "Use para consultar posição de um título específico ou corrigir dados de um lançamento manual. <strong>Restrição importante:</strong> títulos vinculados a um processo de origem (ex.: NF de entrada de mercadoria) não podem ser excluídos aqui — o sistema orienta a usar a rotina de origem (ex.: 1307, cancelar NF de entrada) para desfazer o vínculo primeiro.",
    inputs: ["Filtros de título (filial, fornecedor, período, número)"],
    outputs: ["Título consultado, alterado ou excluído (quando permitido)"],
    dicas: ["Se a exclusão for recusada com aviso de nota fiscal vinculada, vá até a rotina de origem daquele processo (por exemplo, cancelamento de NF de entrada) — não adianta insistir aqui."],
    fonte: "https://www.youtube.com/watch?v=1fy-OKhGpZE",
    tdn: null
  },
  {
    numero: "737", nome: "Desdobrar/Agrupar Título a Pagar", nivel: "ASSOCIATE", categoria: "contas_pagar", icon: "layers",
    summ: "Apesar do nome, permite tanto desdobrar quanto agrupar títulos a pagar, além de cancelar desdobramentos anteriores.",
    oque: "Apesar do nome sugerir só desdobramento, permite tanto <strong>desdobrar</strong> quanto <strong>agrupar</strong> títulos a pagar, além de cancelar desdobramentos já feitos.",
    passos: [
      "Acesse a rotina <strong>737</strong> e escolha desdobramento ou agrupamento.",
      "Filtre e selecione os títulos — é possível permitir desdobramento/agrupamento de títulos com datas de lançamento diferentes, e agrupar os números de NF no histórico 2 do lançamento.",
      "Na tela seguinte, informe a nova data de vencimento e o valor — a rotina mostra totalizadores (valor total, desconto financeiro, juros, devolução, prazo médio, valor líquido).",
      "Confirme o processamento."
    ],
    quando: "Use para consolidar vários títulos de um fornecedor em um só pagamento (agrupamento) ou dividir um título grande em parcelas menores (desdobramento).",
    inputs: ["Título(s) a desdobrar/agrupar", "Nova data de vencimento e valor"],
    outputs: ["Título(s) desdobrado(s) ou agrupado(s), refletido na rotina 717"],
    dicas: ["Após o processamento, confira o resultado na rotina 717 (relatório de contas a pagar) para confirmar que o agrupamento/desdobramento saiu como esperado."],
    fonte: "https://www.youtube.com/watch?v=0fSE27eKdW4",
    tdn: null
  },
  {
    numero: "744", nome: "Prorrogar Títulos a Pagar", nivel: "ASSOCIATE", categoria: "contas_pagar", icon: "clock",
    summ: "Altera a data de vencimento de um ou mais títulos a pagar, por data específica ou por quantidade de dias.",
    oque: "Prorroga a data de vencimento de títulos a pagar — individualmente ou em lote.",
    passos: [
      "Acesse a rotina <strong>744</strong> e filtre os títulos.",
      "Selecione um (ou vários) e clique em \"Prorrogar\".",
      "Escolha o tipo: <strong>data específica</strong> (digite a nova data diretamente) ou <strong>quantidade de dias</strong> (a rotina calcula a nova data automaticamente).",
      "Informe o motivo da prorrogação e confirme."
    ],
    quando: "Use quando um pagamento a fornecedor precisar ser adiado — negociação de prazo, problema de caixa, ou correção de data incorreta.",
    inputs: ["Título(s), nova data ou quantidade de dias, motivo"],
    outputs: ["Título(s) com vencimento atualizado"],
    dicas: ["É possível selecionar vários títulos de uma vez e prorrogar todos juntos — útil quando um fornecedor concede prazo estendido para várias parcelas de uma vez."],
    fonte: "https://www.youtube.com/watch?v=UCHuyW7OfSo",
    tdn: null
  },
  {
    numero: "705", nome: "Alterar Próximo Número de Cheque", nivel: "ASSOCIATE", categoria: "contas_pagar", icon: "creditCard",
    summ: "Ajusta o numerador de cheques de uma conta bancária — útil em caso de extravio de folha de cheque.",
    oque: "Ajusta o <strong>numerador de cheque</strong> de uma conta/agência bancária, controlado automaticamente durante a montagem de borderô (rotina 775).",
    passos: [
      "Acesse a rotina <strong>705</strong> e selecione o caixa/banco (agência e conta) a ajustar.",
      "Informe o próximo número de cheque desejado.",
      "Clique em \"Gravar\"."
    ],
    quando: "Use quando houver necessidade de pular numeração de cheque — por exemplo, extravio de uma folha, exigindo salto na sequência.",
    inputs: ["Conta/agência bancária", "Próximo número de cheque"],
    outputs: ["Numerador de cheque atualizado para a conta"],
    dicas: ["A rotina também emite um relatório com todos os bancos/caixas e sua numeração atual de cheque — útil para uma checagem rápida antes de qualquer ajuste."],
    fonte: "https://www.youtube.com/watch?v=CkXRk-x355s",
    tdn: null
  },
  {
    numero: "775", nome: "Gerir Contas a Pagar", nivel: "ASSOCIATE", categoria: "contas_pagar", icon: "creditCard",
    summ: "Motor central de pagamento — monta borderô, cheque ou pagamento direto em caixa/banco, com manutenção, baixa, impressão e estorno.",
    oque: "Rotina central de <strong>baixa do contas a pagar</strong> — realiza pagamentos de lançamentos automáticos e manuais, via <strong>borderô</strong> (lote de boletos, como um \"envelope de pagamento\"), <strong>cheque</strong> ou <strong>caixa/banco</strong> (pagamento direto).",
    passos: [
      "Acesse a rotina <strong>775</strong> e clique em montar novo pagamento.",
      "Filtre os títulos por filial, vencimento, contas gerenciais, fornecedor, forma de pagamento, tipo de serviço etc.",
      "Escolha a forma: <strong>Borderô</strong> (agrupa vários títulos), <strong>Cheque</strong> (a rotina já traz a numeração automática, controlada pela 705) ou <strong>Caixa/Banco</strong> (pagamento direto, sem agendamento).",
      "Selecione os títulos e confirme a montagem do pagamento.",
      "Use \"Manutenção\" para localizar borderôs/cheques já montados (editar, remover título, excluir) e as opções de baixa e estorno de pagamentos já efetivados."
    ],
    quando: "Use como rotina diária de pagamento a fornecedores — desde a montagem do lote até a baixa efetiva e, se necessário, o estorno.",
    inputs: ["Títulos a pagar filtrados", "Forma de pagamento (borderô, cheque ou caixa/banco)"],
    outputs: ["Borderô/cheque/pagamento montado, baixado ou estornado"],
    dicas: ["Consulte o número do borderô diretamente na rotina 750 para ver rapidamente quais títulos compõem aquele lote, sem precisar reabrir a 775."],
    fonte: "https://www.youtube.com/watch?v=EUFp1xkzCMQ",
    tdn: null
  },
  {
    numero: "734", nome: "Relatório de Borderô", nivel: "ASSOCIATE", categoria: "contas_pagar", icon: "clipboard",
    summ: "Relatório de lançamentos que já fazem parte de algum borderô — títulos avulsos (sem borderô) não aparecem aqui.",
    oque: "Emite relatórios dos <strong>borderôs</strong> lançados no sistema — mostra apenas lançamentos que já fazem parte de algum borderô.",
    passos: [
      "Acesse a rotina <strong>734</strong> e filtre por filial, período de emissão/vencimento, intervalo de numeração de borderô, banco, status (baixado/não baixado/cancelado/todos).",
      "Escolha o tipo de relatório: sintético (agrupado por borderô) ou analítico (quebra de página por borderô, com todos os títulos listados).",
      "Clique em \"Pesquisar\"/\"Emitir\"."
    ],
    quando: "Use para conferência e auditoria de pagamentos feitos via borderô — lançamentos que nunca entraram em um borderô não aparecem neste relatório (use a 717 para visão completa).",
    inputs: ["Filial, período, status do borderô"],
    outputs: ["Relatório de borderôs, sintético ou analítico"],
    dicas: ["Se um título não aparecer aqui, verifique se ele realmente foi incluído em algum borderô — títulos avulsos não são cobertos por esta rotina."],
    fonte: "https://www.youtube.com/watch?v=l3TOlS7WvCg",
    tdn: null
  },
  {
    numero: "717", nome: "Relatório do Contas a Pagar", nivel: "ASSOCIATE", categoria: "contas_pagar", icon: "clipboard",
    summ: "Relatório completo de lançamentos do contas a pagar, com filtros ricos incluindo adiantamento em aberto e status de boleto.",
    oque: "Emite relatórios completos dos lançamentos do <strong>contas a pagar</strong>, cobrindo confirmados, provisionados, compras, outras despesas e notas de serviço.",
    passos: [
      "Acesse a rotina <strong>717</strong> e preencha os critérios de pesquisa A: período de vencimento/lançamento/competência, filial, contas gerenciais, comprador, projeto, tipo de lançamento, tipo de parceiro, centro de custo.",
      "Nos critérios B: exibir lançamentos de cheque/borderô não emitidos, destacar fornecedores com adiantamento em aberto, exibir apenas lançamentos com boleto já em posse da empresa, filtrar por moeda estrangeira ou contrato de câmbio.",
      "Clique em \"Pesquisar\"."
    ],
    quando: "Use como visão geral do contas a pagar — desde planejamento de fluxo de caixa até identificação de boletos pendentes de solicitação ao fornecedor.",
    inputs: ["Filial, período, contas gerenciais, tipo de lançamento"],
    outputs: ["Relatório completo de lançamentos do contas a pagar"],
    dicas: ["A opção \"exibir apenas lançamentos com boleto\" ajuda a separar rapidamente o que já está pronto para pagamento do que ainda precisa ser solicitado ao fornecedor."],
    fonte: "https://www.youtube.com/watch?v=q_KXaRVk8ao",
    tdn: null
  },
  {
    numero: "718", nome: "Relatório de Contas Pagas", nivel: "ASSOCIATE", categoria: "contas_pagar", icon: "clipboard",
    summ: "Relatório dos títulos já baixados, com diversos agrupamentos (por data, fornecedor, conta gerencial) e filtros de forma de pagamento.",
    oque: "Emite o relatório dos títulos do contas a pagar que <strong>já foram baixados</strong> (pagos).",
    passos: [
      "Acesse a rotina <strong>718</strong> e preencha os critérios de pesquisa A: filial, vencimento, período de emissão/pagamento/compensação, contas gerenciais, banco, cheque, projeto, borderô, centro de custo, usuário.",
      "Nos critérios B: excluir ajuste de estoque, sobra de caixa, revenda; filtrar só pagos com borderô ou só com cheque, entre outros.",
      "Escolha o tipo de relatório: analítico por data de pagamento, sintético por parceiro, analítico por conta gerencial, entre outros.",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para conferência de pagamentos já realizados — fechamento de período, auditoria por fornecedor ou por conta gerencial.",
    inputs: ["Filial, período de pagamento, filtros de forma de pagamento"],
    outputs: ["Relatório de contas pagas, no agrupamento escolhido"],
    dicas: ["Use o sintético por parceiro quando quiser uma visão rápida de quanto foi pago a cada fornecedor no período, sem entrar no detalhe de cada título."],
    fonte: "https://www.youtube.com/watch?v=VQQKTZWaFnE",
    tdn: null
  },
  {
    numero: "719", nome: "Extrato do Fornecedor", nivel: "ASSOCIATE", categoria: "contas_pagar", icon: "book",
    summ: "Extrato completo de todos os lançamentos de um fornecedor (ou outro tipo de parceiro), incluindo adiantamentos e conciliação.",
    oque: "Emite um <strong>extrato</strong> com todos os lançamentos do contas a pagar efetuados para um fornecedor (ou outro tipo de parceiro: cliente, RCA, motorista etc.).",
    passos: [
      "Acesse a rotina <strong>719</strong> e filtre por período (lançamento/vencimento/pagamento/emissão), tipo de parceiro, status (aberto/quitado/todos), filial, conta gerencial, banco, número de nota.",
      "Filtre adiantamentos (de mercadoria ou de outros fornecedores), se aplicável.",
      "Nos critérios B: desconsidere cancelados, juros/descontos do contas a pagar/receber, desdobramentos, ou inclua lançamentos de adiantamento.",
      "Clique em \"Pesquisar\" — na aba de opções de impressão, inclua histórico 2 e escolha entre extrato de todos os lançamentos, de adiantamentos ou conciliados."
    ],
    quando: "Use para uma visão completa da relação financeira com um fornecedor específico — útil em negociações, conferência de saldo ou auditoria de adiantamentos.",
    inputs: ["Fornecedor (ou parceiro), período, filtros de status"],
    outputs: ["Extrato de lançamentos do parceiro, incluindo adiantamentos"],
    dicas: ["Ao investigar um adiantamento não compensado, use o extrato específico de adiantamentos em vez do extrato geral — é mais direto para essa análise."],
    fonte: "https://www.youtube.com/watch?v=vcHu6g3Yi2Y",
    tdn: null
  },
  {
    numero: "631", nome: "Lançar Despesas ou Receitas", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "filePlus",
    summ: "Registra movimentações financeiras simples (entrada ou saída) em caixa/banco, com contrapartida automática em conta gerencial.",
    oque: "Realiza movimentações financeiras de entrada e saída em caixas internos ou contas bancárias. Ao lançar uma <strong>despesa</strong>, o sistema faz saída financeira no caixa/banco e, simultaneamente, lança a despesa numa conta gerencial de resultado; para <strong>receita</strong>, o processo é o inverso.",
    passos: [
      "Acesse a rotina <strong>631</strong> e clique em \"Incluir\".",
      "Preencha data de lançamento, data de competência, filial, conta gerencial, banco/caixa.",
      "Informe o histórico (digitado ou selecionado dos históricos padrão, rotina 536), complemento, número de documento/negociação, data de emissão e valor.",
      "Escolha o tipo de lançamento: receita ou despesa, e o tipo de parceiro (se aplicável).",
      "Confirme."
    ],
    quando: "Use para lançamentos financeiros simples, fora do fluxo automático de contas a pagar/receber — tarifas bancárias, receitas avulsas, ajustes financeiros pontuais.",
    inputs: ["Filial, conta gerencial, banco/caixa", "Tipo de lançamento (receita/despesa) e valor"],
    outputs: ["Movimentação financeira registrada no caixa/banco e na conta gerencial correspondente"],
    dicas: ["Use históricos padrão (rotina 536) sempre que possível — mantém a descrição consistente entre lançamentos semelhantes feitos por pessoas diferentes."],
    fonte: "https://www.youtube.com/watch?v=evSeT7QsCEY",
    tdn: null
  },
  {
    numero: "615", nome: "Ficha de Lançamento de Despesas/Receitas", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "fileText",
    summ: "Imprime fichas e recibos dos lançamentos feitos na rotina 631, individualmente ou por lote.",
    oque: "Imprime as <strong>fichas</strong> (e os <strong>recibos</strong>) dos lançamentos de receita/despesa realizados na rotina 631.",
    passos: [
      "Acesse a rotina <strong>615</strong> e filtre por banco, moeda, data de lançamento, histórico ou intervalo de numeração de documento/transação.",
      "Clique em \"Ficha\" para visualizar as fichas de lançamento conforme os filtros.",
      "Use a opção de recibo para gerar o comprovante do lançamento.",
      "Informe uma transação específica se quiser emitir apenas uma ficha/recibo individual."
    ],
    quando: "Use para documentar formalmente um lançamento financeiro — seja para arquivo interno, seja para entregar como comprovante à parte envolvida.",
    inputs: ["Filtros de banco/moeda/data/histórico, ou número de transação específico"],
    outputs: ["Ficha e/ou recibo do(s) lançamento(s) de despesa/receita"],
    dicas: ["Se precisar de apenas um recibo específico, informar diretamente o número da transação é mais rápido do que filtrar por data/histórico."],
    fonte: "https://www.youtube.com/watch?v=cue7qHAf2tE",
    tdn: null
  },
  {
    numero: "632", nome: "Transferir Numerários", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "shuffle",
    summ: "Transfere valores entre caixas/bancos (ou entre moedas do mesmo caixa/banco) — base também para gestão de DNI e cheques devolvidos.",
    oque: "Transfere numerários entre caixas ou bancos, inclusive entre <strong>moedas diferentes</strong> dentro do mesmo caixa/banco. Também sustenta processos de gestão de <strong>DNI</strong> (depósito não identificado), <strong>COBS</strong> (cobrança de boleto) e <strong>CHDV</strong> (cheque devolvido), que usam transferência de numerário para acompanhar esses saldos.",
    passos: [
      "Acesse a rotina <strong>632</strong> e informe banco/caixa de origem e moeda de origem.",
      "Informe banco/caixa de destino e moeda de destino.",
      "Selecione ou digite o histórico, e preencha número de identificação/documento, se houver.",
      "Informe o valor e confirme — é possível emitir um cheque simultaneamente, para os casos em que a empresa envia um cheque para desconto no banco."
    ],
    quando: "Use para mover recursos entre contas/caixas da empresa, ou para tratar saldos transitórios (DNI, cobrança, cheque devolvido) até que sua origem seja identificada.",
    inputs: ["Origem e destino (banco/caixa e moeda)", "Valor e histórico"],
    outputs: ["Transferência registrada entre os saldos de origem e destino"],
    dicas: ["Use as moedas transitórias (rotina 527) em conjunto com esta rotina sempre que um valor precisar ficar \"estacionado\" até que sua origem seja identificada."],
    fonte: "https://www.youtube.com/watch?v=mndZvlUaFVY",
    tdn: null
  },
  {
    numero: "616", nome: "Ficha de Transferência de Numerários", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "fileText",
    summ: "Emite fichas com o detalhamento de transferências de numerário já realizadas pela rotina 632.",
    oque: "Emite as <strong>fichas</strong> referentes às transferências de numerário lançadas na rotina 632.",
    passos: [
      "Acesse a rotina <strong>616</strong> e filtre por intervalo de número de transação/documento, data de transferência, banco de origem e moeda.",
      "Clique em \"Emitir\" — a rotina apresenta banco/moeda de origem e destino, número da transação, data, valor, histórico e número de documento."
    ],
    quando: "Use para consultar ou documentar transferências já realizadas — útil para conferência de tesouraria ou para localizar rapidamente o número de uma transação específica antes de um estorno (rotina 639).",
    inputs: ["Filtros de transação, documento, data, banco de origem"],
    outputs: ["Ficha(s) das transferências de numerário realizadas"],
    dicas: ["Use esta rotina para localizar o número de uma transferência antes de estorná-la na rotina 639 — o número de transação é exigido lá."],
    fonte: "https://www.youtube.com/watch?v=PsCVg0OFoK4",
    tdn: null
  },
  {
    numero: "638", nome: "Estornar Lançamentos (Receitas/Despesas)", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "undo",
    summ: "Desfaz um lançamento de receita/despesa da rotina 631, criando um lançamento inverso com o mesmo valor.",
    oque: "Estorna lançamentos feitos pela rotina 631 — na prática, gera um <strong>lançamento inverso</strong> ao original, no mesmo valor.",
    passos: [
      "Consulte o número da transação a estornar (por exemplo, na rotina 615).",
      "Acesse a rotina <strong>638</strong>, digite o número da transação e pressione Tab — a rotina preenche automaticamente data, conta gerencial, histórico, valor, tipo, banco e moeda.",
      "Clique em \"Confirmar\" e confirme o estorno."
    ],
    quando: "Use quando um lançamento de receita/despesa foi feito incorretamente. O estorno fica visível tanto na conciliação (rotina 604) quanto no balancete gerencial (rotina 124), lado a lado com o lançamento original.",
    inputs: ["Número da transação a estornar"],
    outputs: ["Lançamento inverso criado, zerando o efeito do lançamento original"],
    dicas: ["Depois do estorno, confira na rotina 604 (mesmo banco/moeda) para visualizar a saída original e a entrada de estorno lado a lado, confirmando que os valores se anulam."],
    fonte: "https://www.youtube.com/watch?v=DGvvORB5UmM",
    tdn: null
  },
  {
    numero: "639", nome: "Estornar Transferência de Numerários", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "undo",
    summ: "Desfaz uma transferência de numerário da rotina 632, criando a transferência no sentido inverso.",
    oque: "Estorna transferências de numerário feitas na rotina 632 — a partir do número da transação, realiza uma transferência no <strong>sentido inverso</strong>.",
    passos: [
      "Consulte o número da transação de transferência (por exemplo, na rotina 616).",
      "Acesse a rotina <strong>639</strong>, digite o número da transação e pressione Tab — a rotina preenche banco/moeda de origem e destino, valor e histórico (que pode ser complementado).",
      "Clique em \"Confirmar\" e confirme o estorno."
    ],
    quando: "Use quando uma transferência de numerário foi feita com erro — origem/destino trocados ou valor incorreto.",
    inputs: ["Número da transação de transferência a estornar"],
    outputs: ["Transferência inversa realizada, desfazendo a transferência original"],
    dicas: ["A rotina preenche o histórico do estorno automaticamente, mas vale complementar com o motivo específico — facilita auditorias futuras."],
    fonte: "https://www.youtube.com/watch?v=9z2FPY1whmA",
    tdn: null
  },
  {
    numero: "604", nome: "Conciliar", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "checkSquare",
    summ: "Concilia todos os lançamentos que movimentam numerário no sistema — contas a receber/pagar, receitas/despesas, transferências, vales e sangria/suprimento.",
    oque: "Uma das rotinas mais importantes da <strong>tesouraria</strong> — concilia todos os lançamentos que envolvem movimentação de numerário: baixas do contas a receber/pagar, lançamentos de receita/despesa, transferências, vales e sangria/suprimento do autoatendimento.",
    passos: [
      "Acesse a rotina <strong>604</strong> e informe os campos obrigatórios: filial, banco, moeda e período de lançamento.",
      "Use os filtros opcionais (funcionário e outros) para refinar a busca.",
      "Na aba de \"Lançamentos Pendentes\", concilie os itens localizados.",
      "Use a aba \"Já Conciliados\" quando precisar estornar uma conciliação.",
      "Use as abas de atualização/alteração da data de compensação, conforme necessário."
    ],
    quando: "Use regularmente (diária ou semanalmente) para todos os bancos e moedas com movimentação — é o processo que garante que o saldo do sistema bata com o saldo real de cada conta/caixa.",
    inputs: ["Filial, banco, moeda, período de lançamento"],
    outputs: ["Lançamentos conciliados", "Totalizadores de saldo conciliado"],
    dicas: ["Conciliar não é opcional para nenhuma movimentação de numerário — mesmo transferências e vales, que parecem \"internos\", precisam passar pela 604."],
    fonte: "https://www.youtube.com/watch?v=g0NNdZKPVJA",
    tdn: null
  },
  {
    numero: "605", nome: "Extrato de Caixa/Banco", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "book",
    summ: "Emite o extrato de um banco/moeda, com o cuidado essencial de usar sempre data de compensação ao confrontar com o extrato bancário real.",
    oque: "Emite extrato dos lançamentos e movimentações de um banco/moeda — com opção de saldo de <strong>conciliação</strong> ou de <strong>compensação</strong>.",
    passos: [
      "Acesse a rotina <strong>605</strong> e escolha o tipo de saldo: conciliação ou compensação.",
      "Informe o período correspondente ao tipo escolhido, banco e moeda.",
      "Opcionalmente, desconsidere estornos de conciliação.",
      "Clique em \"Pesquisar\" — a rotina mostra lançamentos já conciliados, a conciliar, e um extrato consolidado independente do status."
    ],
    quando: "Use para acompanhar a movimentação de um banco/moeda. <strong>Atenção crítica:</strong> ao confrontar com o extrato bancário real, use sempre a <strong>data de compensação</strong> — a data de conciliação é apenas quando o lançamento foi conciliado no sistema, não necessariamente quando o dinheiro efetivamente movimentou no banco.",
    inputs: ["Banco, moeda, tipo e período de saldo"],
    outputs: ["Extrato de caixa/banco, no tipo de saldo escolhido"],
    dicas: ["Nunca use a data de conciliação para bater com o extrato bancário — só a data de compensação garante consistência entre os dois documentos."],
    fonte: "https://www.youtube.com/watch?v=2MpH4u212iw",
    tdn: null
  },
  {
    numero: "627", nome: "Consultar Transações de Movimento de Numerário", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "clipboard",
    summ: "Relatório de todas as transações de numerário (receitas/despesas), com opção de trazer também contas a pagar/receber vinculados.",
    oque: "Apresenta um relatório com todas as transações de <strong>movimentação de numerário</strong> — despesas, receitas ou ambas —, com filtro por status de conciliação.",
    passos: [
      "Acesse a rotina <strong>627</strong> e filtre por tipo de lançamento, status de conciliação, período (lançamento/conciliação), valor, transação, caixa/banco/moeda, funcionário.",
      "Marque, se desejar, para incluir lançamentos vinculados de contas a pagar e contas a receber.",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para uma visão ampla das movimentações de numerário — combinando, se necessário, com os títulos de contas a pagar/receber que originaram cada uma.",
    inputs: ["Tipo de lançamento, status de conciliação, período, filtros de banco/funcionário"],
    outputs: ["Relatório de transações de numerário, com detalhamento de contas a pagar/receber quando solicitado"],
    dicas: ["Marcar \"somente conciliados\" e incluir contas a pagar/receber é uma boa combinação para fechamento de período, cruzando numerário com os títulos de origem."],
    fonte: "https://www.youtube.com/watch?v=69BT0tUeMV0",
    tdn: null
  },
  {
    numero: "606", nome: "Posição do Saldo", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "landmark",
    summ: "Visão consolidada, numa única tela, dos saldos de todos os bancos, caixas e moedas — só exibe combinações com algum lançamento.",
    oque: "Mostra, numa única tela, os saldos de <strong>vários bancos e moedas</strong> simultaneamente.",
    passos: [
      "Acesse a rotina <strong>606</strong> e filtre por filial, banco/caixa, moeda, tipo (caixa/banco/empréstimo/ativo/todos) e tipo de saldo (conciliação ou compensação).",
      "Filtre também por faixa de saldo (maior, menor ou igual a zero) e escolha o relatório por moeda ou por banco.",
      "Clique em \"Pesquisar\" — a legenda de cores mostra saldo positivo (preto) e negativo (vermelho)."
    ],
    quando: "Use para uma visão rápida da posição financeira geral da empresa, sem precisar abrir banco por banco. Bancos/moedas sem nenhum lançamento simplesmente não aparecem — assim que o primeiro lançamento acontecer, eles passam a ser listados.",
    inputs: ["Filial, banco/caixa, moeda, tipo de saldo, faixa de valor"],
    outputs: ["Posição consolidada de saldo (conciliado e atual) por banco/moeda"],
    dicas: ["Se um banco esperado não aparecer na lista, não é erro — é porque ainda não houve nenhum lançamento nele; ele aparece automaticamente no primeiro movimento."],
    fonte: "https://www.youtube.com/watch?v=aP8a2pUTZY4",
    tdn: null
  },
  {
    numero: "614", nome: "Processo de Vale", nivel: "ASSOCIATE", categoria: "financeiro_numerario", icon: "creditCard",
    summ: "Gerencia vales (adiantamentos a funcionários, motoristas, RCA) com inclusão, edição, baixa, transferência e relatório.",
    oque: "Gerencia <strong>vales</strong> — a forma de registrar saída de numerário para funcionários, motoristas, RCA ou profissionais, geralmente para adiantamento de salário ou de despesas (viagem, hospedagem, combustível). A pessoa que recebe deve prestar contas com comprovantes e devolver o saldo não utilizado.",
    passos: [
      "Acesse a rotina <strong>614</strong> e clique em \"Incluir Vales\".",
      "Defina a natureza: <strong>vale de débito</strong> (saída de numerário para o funcionário/motorista/RCA) ou <strong>vale de crédito</strong>.",
      "Preencha os dados do vale (favorecido, valor, histórico) e confirme.",
      "Para editar: clique em \"Editar Vales\", filtre por filial e localize os vales em aberto do favorecido — é possível ajustar histórico, data de vencimento e se o vale entra na base de cálculo de impostos.",
      "Para baixar: clique em \"Baixar Vale\", filtre por filial e localize os vales em aberto para dar baixa (vales de adiantamento de salário/comissão podem ser baixados via desconto direto no pagamento)."
    ],
    quando: "Use sempre que a empresa conceder um adiantamento a um funcionário, motorista ou RCA — o processo completo (inclusão, prestação de contas via edição, e baixa) mantém o controle desse numerário até sua quitação.",
    inputs: ["Favorecido (funcionário/motorista/RCA/profissional)", "Natureza do vale (débito/crédito), valor e histórico"],
    outputs: ["Vale incluído, editado, baixado ou transferido, conforme a ação"],
    dicas: ["Vales de adiantamento de salário ou comissão podem ser baixados automaticamente por desconto no próximo pagamento — não é preciso necessariamente uma baixa manual em dinheiro."],
    fonte: "https://www.youtube.com/watch?v=HzoegN6pIr8",
    tdn: null
  },
  {
    numero: "1147", nome: "Manutenção do Inventário Rotativo", nivel: "ASSOCIATE", categoria: "estoque_inventario", icon: "checkSquare",
    summ: "Conduz o inventário completo de produtos sem controle de lote, da montagem à atualização de estoque, incluindo locais e cancelamento.",
    oque: "Realiza o inventário de produtos <strong>sem controle de lote</strong> (produtos com lote usam a rotina 1185). Organizada em abas que representam cada etapa: montagem, emissão para contagem, digitação/importação da contagem, divergência, atualização, além de cancelamento, cadastro de local de contagem, transferência de local e contagem por rádio-frequência.",
    passos: [
      "Na aba \"Montar Inventário\", clique em \"Novo\" — filial e número/data são preenchidos automaticamente. Marque se o inventário considera avarias.",
      "Adicione os produtos a contar (digitando código e clicando em \"Adicionar\", ou via outras opções de seleção em massa).",
      "Emita o inventário para contagem física.",
      "Na aba \"Digitar e Importar Inventário\", lance as quantidades contadas manualmente ou importe o arquivo do coletor — escolha se a digitação é por produto ou embalagem, e se atualiza (substitui) ou adiciona à quantidade já digitada.",
      "Consulte o relatório de divergências, refaça contagens se necessário, e finalize com \"Atualizar Inventário\" — o estoque é movimentado conforme a contagem."
    ],
    quando: "Use periodicamente para conferir e corrigir o estoque de produtos sem controle de lote. O <strong>cancelamento</strong> só é permitido para inventários ainda não atualizados — depois de atualizado, o inventário não aparece mais como cancelável.",
    inputs: ["Filial, produtos a contar", "Contagem física (digitada ou importada do coletor)"],
    outputs: ["Estoque ajustado conforme a contagem (visível como entrada de ajuste na rotina 1118, extrato do produto)", "Relatório de divergências"],
    dicas: ["A digitação \"por embalagem\" só faz sentido quando o sistema está parametrizado para venda por embalagem — confirme esse cenário antes de escolher essa opção."],
    fonte: "https://www.youtube.com/watch?v=uh9Ejps-_90",
    tdn: null
  },
  {
    numero: "1185", nome: "Montar Inventário por Lote", nivel: "ASSOCIATE", categoria: "estoque_inventario", icon: "layers",
    summ: "Equivalente à rotina 1147, mas específica para produtos com controle de lote — valida automaticamente se o produto tem lote habilitado.",
    oque: "Funcionamento muito semelhante à rotina 1147 (montagem, digitação, atualização, cancelamento, com os mesmos relatórios), mas específica para produtos com <strong>controle de lote</strong> habilitado no cadastro (rotina 203).",
    passos: [
      "Acesse a rotina <strong>1185</strong>, aba \"Montagem\", clique em \"Novo\".",
      "Digite o código do produto — a rotina valida automaticamente se ele tem controle de lote; se não tiver, avisa para usar a rotina 1147 no lugar.",
      "Ao adicionar um produto com lote, a rotina mostra o estoque de cada lote cadastrado individualmente.",
      "Use a aba de tabela de produtos (filtros principais e secundários: departamento, categoria, seção, subcategoria, fornecedor, produtos com lote maior que zero) quando não souber o código.",
      "Siga o mesmo fluxo da 1147: emissão, digitação, divergência e atualização."
    ],
    quando: "Use para o inventário de qualquer produto com controle de lote — a rotina 1147 rejeita esses produtos e direciona automaticamente para esta.",
    inputs: ["Produtos com controle de lote habilitado (rotina 203)", "Contagem física por lote"],
    outputs: ["Estoque por lote ajustado conforme a contagem"],
    dicas: ["Se um produto não for aceito aqui com a mensagem de \"não possui controle de lote\", é sinal de que ele deve ser inventariado pela rotina 1147, não por esta."],
    fonte: "https://www.youtube.com/watch?v=tYaRcPYD2NA",
    tdn: null
  },
  {
    numero: "1188", nome: "Atualização Contábil do Inventário", nivel: "ASSOCIATE", categoria: "estoque_inventario", icon: "database",
    summ: "Reflete no estoque fiscal os ajustes de estoque gerencial feitos pelas rotinas 1147/1185, com ou sem emissão de nota fiscal.",
    oque: "Rotina essencial no processo de inventário: garante que os ajustes de estoque <strong>gerencial</strong> feitos nas rotinas 1147/1185 sejam refletidos no <strong>estoque fiscal</strong> dos produtos.",
    passos: [
      "Confirme os parâmetros relevantes da rotina 132: <strong>2911</strong> (gerar impostos na emissão do relatório de ajuste de entrada), <strong>2888</strong> (não gerar nota fiscal, apenas relatório, na atualização contábil) e <strong>3799</strong> (complementa o 2888, definindo quais tipos de movimentação geram relatório em vez de NF).",
      "Acesse a rotina <strong>1188</strong> e escolha entre gerar a movimentação contábil dos inventários ou reemitir o relatório de movimentação já gerado.",
      "Processe a atualização — dependendo da parametrização, o sistema emite NF de ajuste (entrada ou saída) ou apenas um relatório interno."
    ],
    quando: "Use como etapa final e obrigatória do processo de inventário (1147/1185) — sem essa atualização contábil, o estoque gerencial e o estoque fiscal ficam dessincronizados.",
    inputs: ["Inventários já concluídos nas rotinas 1147/1185", "Parâmetros 2911, 2888 e 3799 da rotina 132"],
    outputs: ["Estoque fiscal atualizado (com ou sem NF, conforme parametrização)", "Relatório de movimentação contábil do inventário"],
    dicas: ["Alinhe com o setor fiscal/contábil qual das duas formas (com ou sem emissão de NF) a empresa deve usar — isso é definido pelos parâmetros 2888/3799 da rotina 132, não é uma escolha livre a cada execução."],
    fonte: "https://www.youtube.com/watch?v=YgNYcymiupQ",
    tdn: null
  },
  {
    numero: "504", nome: "Executar Atualização Diária", nivel: "ASSOCIATE", categoria: "atualizacoes_sistema", icon: "database",
    summ: "Fechamento diário do sistema — consolidações essenciais que o próprio Winthor alerta quando não são executadas.",
    oque: "Rotina de <strong>fechamento diário</strong>, ao lado da 552 (semanal) e 506 (mensal). Realiza uma série de fechamentos e consolidações do sistema. Pode ser executada manualmente (504) ou automaticamente todo dia via <strong>rotina 820</strong> (WTA), que oferece as mesmas opções.",
    passos: [
      "Verifique o alerta do sistema, que avisa quando a última consolidação diária está desatualizada em relação à data atual (\"data de processamento difere da data de hoje\").",
      "Acesse a rotina <strong>504</strong> e revise as opções relevantes: bloqueio de clientes com cheques devolvidos (opções 14/15, parâmetros 1537-1539 da rotina 132), bloqueio de lotes por validade (opção 16), exclusão de orçamentos expirados (opção 17, parâmetro 1020), bloqueio de fornecedores com verbas vencidas (opção 18, parâmetros 1191/1192), atualização de quantidade devolvida no mês (opção 19).",
      "Confirme a execução das opções selecionadas."
    ],
    quando: "Use (ou garanta que a 820 automática está rodando) <strong>todos os dias</strong> — o próprio sistema alerta de forma proativa quando essa atualização não é executada, e isso afeta diversos processos que dependem de dados consolidados diariamente.",
    inputs: ["Opções de fechamento selecionadas (bloqueios, exclusões, consolidações)"],
    outputs: ["Fechamentos e consolidações diárias processados", "Data de processamento do sistema atualizada"],
    dicas: ["Se a empresa já usa a rotina 820 para automatizar esse fechamento, não é necessário rodar a 504 manualmente — mas vale confirmar periodicamente que a automação está funcionando, já que o sistema alerta quando ela falha."],
    fonte: "https://www.youtube.com/watch?v=sWF2nwqOY8Q",
    tdn: null
  },
  {
    numero: "506", nome: "Executar Atualização Mensal", nivel: "ASSOCIATE", categoria: "atualizacoes_sistema", icon: "database",
    summ: "Fechamento e consolidação do mês — zera o giro mensal, consolida históricos e atualiza o balancete de 12 meses.",
    oque: "Realiza as consolidações e fechamentos do <strong>mês</strong>.",
    passos: [
      "Acesse a rotina <strong>506</strong> e marque \"Iniciar Venda do Mês e Consolidar Mês Anterior\" para zerar o giro mensal de cada mercadoria e transferir as informações para o mês anterior — informe a data do próximo fechamento mensal, e decida se inclui produtos inativos.",
      "Marque \"Consolidação de Dados Históricos\" para consolidar vendas, compras e estoque por cliente, RCA e produto no período — para grandes volumes, use a opção de gravação intermitente (a cada 1000 registros).",
      "Marque \"Atualização do Balancete de 12 Meses\" para atualizar os dados usados na DRE gerencial (rotina 125).",
      "Salve as preferências das opções selecionadas e confirme."
    ],
    quando: "Use ao final de cada mês, como parte do fechamento mensal — essencial para manter giro, histórico consolidado e a DRE gerencial atualizados.",
    inputs: ["Data do próximo fechamento mensal", "Opções de consolidação selecionadas"],
    outputs: ["Giro do mês zerado e consolidado", "Dados históricos consolidados", "Balancete de 12 meses atualizado"],
    dicas: ["Em bases com grande volume de dados, use a gravação intermitente da consolidação histórica — evita perder todo o progresso caso o processamento seja interrompido."],
    fonte: "https://www.youtube.com/watch?v=9ounnde1HGY",
    tdn: null
  },
  {
    numero: "507", nome: "Executar Atualização Eventual", nivel: "ASSOCIATE", categoria: "atualizacoes_sistema", icon: "database",
    summ: "Recalcula e corrige dados sob demanda (giro, pedidos, estoque reservado) — usada eventualmente, não em rotina fixa.",
    oque: "Executa atualizações de <strong>correção, ajuste e reprocessamento</strong> que surgem eventualmente — cobre processos de estoque, compras, vendas, entre outros.",
    passos: [
      "Acesse a rotina <strong>507</strong> e, na aba de estoque, use \"Recálculo do Giro de Mercadorias\" — defina se considera vendas TV9, o período, se inclui saída de matéria-prima, se considera filial retira, e o mês/semana do recálculo.",
      "Use \"Recálculo da Quantidade Pedida e Valor Entregue\" para pedidos de compra — por todos os produtos, um produto específico ou um fornecedor específico.",
      "Use \"Recálculo da Quantidade Reservada e Pendente\" para pedidos de venda — por produto, departamento, fornecedor, seção, categoria, subcategoria, marca ou depósito.",
      "Use também o recálculo do giro-dia, que é diferente do giro mensal comum — confirme o conceito antes de rodar."
    ],
    quando: "Use eventualmente, quando dados de giro, pedidos ou estoque reservado parecerem inconsistentes — não é uma rotina de execução programada como a 504/552/506, mas uma ferramenta de correção pontual.",
    inputs: ["Tipo de recálculo desejado (giro, pedidos, quantidade reservada)", "Filtros específicos (produto, fornecedor, departamento, período)"],
    outputs: ["Dados recalculados e corrigidos (giro, quantidades de pedidos, reservas de estoque)"],
    dicas: ["Use os filtros específicos (produto/fornecedor/departamento) sempre que possível — recalcular \"tudo\" em bases grandes pode ser bem mais demorado do que o necessário para corrigir um problema pontual."],
    fonte: "https://www.youtube.com/watch?v=bjbkfFQqAxw",
    tdn: null
  },
  {
    numero: "242", nome: "Cadastro de Figura de Giro (Giro Customizado)", nivel: "PROFESSIONAL", categoria: "metas_desempenho", icon: "trendUp",
    summ: "Configura o cálculo avançado de giro/sugestão de compra (curvas, subcurvas, percentuais de pico/vale) para tornar a rotina 220 mais assertiva.",
    oque: "Também conhecida como <strong>giro customizado</strong>, complementa a sugestão de compra da rotina 220 com um cálculo mais assertivo — curvas e subcurvas próprias (além do padrão A/B/C/D), percentuais de pico/vale para cálculo médio ponderado, e cenários que amarram tudo isso ao produto/fornecedor.",
    passos: [
      "Confirme os pré-requisitos: parâmetro <strong>2280</strong> da rotina 132 (\"Utilizar cadastro de dias úteis por filial\") marcado como \"Sim\", dias úteis gerados na rotina 589, e atualização diária rodando via rotina 820 (WTA).",
      "Na opção 1 (Tabelas Auxiliares), cadastre curvas (além de A/B/C/D padrão, é possível ter 10, 15, 20 curvas) e subcurvas (A1, A2, A3 etc.) para maior granularidade.",
      "Na opção 2, cadastre a Curva ABC propriamente dita — método de classificação por valor/lucratividade, muito usado para organizar prioridade de reposição no depósito.",
      "Na opção 3 (Figuras de Giro), defina os percentuais de pico e vale — quando o giro real do produto ultrapassa a média (pico) ou cai abaixo dela (vale), o sistema recalcula a sugestão de compra por média ponderada.",
      "Na opção 4 (Cenário), amarre filial, fornecedor/produto/departamento à figura de giro cadastrada, considerando transferências, kits, venda perdida e os períodos de cálculo.",
      "Altere o parâmetro <strong>4167</strong> da rotina 132 (\"Tipo do cálculo do giro dia\") de \"Padrão\" para \"Customizado\", e execute a atualização na rotina 820 para consolidar os novos dados na sugestão de compra (rotina 220)."
    ],
    quando: "Use quando a sugestão de compra padrão (baseada só no parâmetro 1438) não for assertiva o suficiente — por exemplo, para produtos com sazonalidade forte, onde o cálculo médio ponderado por pico/vale melhora a precisão da reposição.",
    inputs: ["Curvas/subcurvas customizadas", "Percentuais de pico/vale por figura de giro", "Cenário (filial + produto/fornecedor + figura)"],
    outputs: ["Cálculo de giro customizado, refletido na sugestão de compra da rotina 220"],
    dicas: ["Sem trocar o parâmetro 4167 para \"Customizado\" e sem rodar a atualização na rotina 820, todo o cadastro feito na 242 não tem efeito nenhum na sugestão de compra — é a etapa mais fácil de esquecer."],
    fonte: "https://www.youtube.com/watch?v=FiOOBJjbiro",
    tdn: null
  },
  {
    numero: "356", nome: "Gerenciar Débito e Crédito de RCA (Conta Corrente)", nivel: "PROFESSIONAL", categoria: "metas_desempenho", icon: "creditCard",
    summ: "Cria uma conta corrente para RCA/supervisor/gerente, permitindo financiar descontos concedidos com acréscimos aplicados em outras vendas.",
    oque: "Implementa o processo de <strong>conta corrente de RCA</strong>: a empresa recupera descontos concedidos a partir de acréscimos no preço de venda. O sistema credita a conta quando há acréscimo e debita quando há desconto — financiando um desconto a um cliente com o acréscimo aplicado a outro. Também funciona para supervisor e gerente, desde que cada um tenha um <strong>RCA representante</strong> cadastrado (não é a equipe do supervisor/gerente, é um código de RCA específico para ele).",
    passos: [
      "Acesse a rotina <strong>356</strong> (formato wizard) e escolha o tipo de conta: RCA, supervisor ou gerente.",
      "Escolha o tipo de movimentação: fechamento mensal (apura o saldo final do período), lançamento manual de débito/crédito, alteração de limite de crédito (permite ao RCA vender com desconto mesmo sem saldo), ou consultar/imprimir.",
      "Filtre e selecione os RCAs (por gerente, supervisor, filial — obrigatória).",
      "Para lançamento manual: informe o valor de débito ou crédito por RCA.",
      "Para limite de crédito: informe o valor do limite na coluna correspondente, por RCA.",
      "Finalize informando o histórico da movimentação."
    ],
    quando: "Use quando a empresa quer que descontos concedidos por um vendedor sejam \"pagos\" por acréscimos que ele mesmo aplicou em outras vendas — em vez de cada desconto exigir autorização isolada (rotina 301).",
    inputs: ["Tipo de conta (RCA/supervisor/gerente)", "Tipo de movimentação e RCAs selecionados", "Valores de débito/crédito ou limite"],
    outputs: ["Saldo da conta corrente do RCA/supervisor/gerente atualizado"],
    dicas: ["Para movimentar conta corrente de supervisor ou gerente, cadastre um código de RCA específico para representá-lo (rotina 516/582 + 517) — sem isso, a rotina 356 não tem onde lançar o débito/crédito."],
    fonte: "https://www.youtube.com/watch?v=jFO6HC8TS04",
    tdn: null
  },
  {
    numero: "589", nome: "Gerar Dias Úteis por Filial", nivel: "PROFESSIONAL", categoria: "metas_desempenho", icon: "clock",
    summ: "Gera o calendário de dias úteis por filial, usado no cálculo de metas de venda, juros financeiros e roteirização de visitas.",
    oque: "Gera o cadastro de <strong>dias úteis</strong> por filial, usado em três frentes: <strong>vendas</strong> (parametrização de meta dos vendedores), <strong>financeiro</strong> (cálculo de juros de contas a pagar/receber) e <strong>roteirização</strong> (criação de rotas de visita dos RCAs).",
    passos: [
      "Acesse a rotina <strong>589</strong> e selecione filial, mês, ano e região.",
      "Clique em \"Pesquisar\" — os dias do mês são gerados na tela, com sábado e domingo já marcados como não úteis por padrão.",
      "Dê duplo clique em qualquer dia para inverter seu status (por exemplo, tornar um sábado útil, ou marcar um feriado como não útil).",
      "Repita a operação na aba financeira, se os dias úteis dessa área precisarem de ajuste diferente da aba de vendas."
    ],
    quando: "Use na implantação e sempre que o calendário de feriados/dias úteis mudar — é pré-requisito, por exemplo, para o giro customizado (rotina 242, parâmetro 2280) e para o cálculo correto de metas diárias.",
    inputs: ["Filial, mês, ano, região"],
    outputs: ["Calendário de dias úteis gerado, usado por vendas, financeiro e roteirização"],
    dicas: ["As abas de vendas e financeiro são independentes — um dia marcado como útil numa aba não necessariamente reflete na outra; ajuste as duas se for o caso."],
    fonte: "https://www.youtube.com/watch?v=SIH3zG6lCGw",
    tdn: null
  },
  {
    numero: "353", nome: "Cadastrar Meta Diária por RCA", nivel: "PROFESSIONAL", categoria: "metas_desempenho", icon: "target",
    summ: "Cadastra metas de valor, quantidade de pedidos e itens por RCA, com opção de copiar valores de um período anterior.",
    oque: "Cadastra metas por RCA — valores lançados aqui alimentam os relatórios de apuração das rotinas 146, 111, 303, 315 e 347.",
    passos: [
      "Acesse a rotina <strong>353</strong>, selecione filial, período (ex.: mês de referência) e supervisor.",
      "Marque se deseja incluir apenas RCAs/supervisores ativos e clique em \"Pesquisar\".",
      "Escolha se deseja <strong>copiar</strong> valores de meta de um período anterior (informando filial, período de referência e supervisor de origem) ou cadastrar manualmente.",
      "Preencha meta de valor, meta de quantidade de pedido e meta de quantidade de itens para cada RCA."
    ],
    quando: "Use mensalmente (ou na periodicidade escolhida) para definir as metas de cada vendedor — a cópia do período anterior agiliza bastante quando as metas não mudam muito de um mês para o outro.",
    inputs: ["Filial, período, supervisor", "Metas de valor/quantidade de pedido/itens por RCA"],
    outputs: ["Metas cadastradas, disponíveis para apuração nos relatórios de desempenho"],
    dicas: ["Use a cópia de período anterior como ponto de partida e ajuste só os RCAs que precisam de meta diferente — mais rápido do que digitar tudo do zero todo mês."],
    fonte: "https://www.youtube.com/watch?v=la_k6juIL1s",
    tdn: null
  },
  {
    numero: "367", nome: "Emitir Acompanhamento de Desempenho de Cliente", nivel: "PROFESSIONAL", categoria: "metas_desempenho", icon: "clipboard",
    summ: "Relatórios de produtividade e positivação por cliente e RCA, com seis modelos diferentes de análise.",
    oque: "Emite relatórios de acompanhamento de desempenho de <strong>cliente e RCA</strong>, com seis modelos: gerenciamento de produtividade, acompanhamento dos maiores clientes, produtividade anual por RCA e cliente, produtividade anual por RCA, positivação anual por RCA, e comparação de preço de venda × preço de tabela.",
    passos: [
      "Acesse a rotina <strong>367</strong>, aba F3 (tipos de relatório): informe período de venda, período de previsão de faturamento, classificação e classe de venda.",
      "Escolha o tipo de relatório desejado entre os seis modelos disponíveis.",
      "Configure as opções: apenas clientes com vendas no período, listar excluídos, ordenar por valor/crescimento/lucratividade, agrupar por cliente principal, entre outras.",
      "Na aba F4 (seleções), filtre por supervisor, RCA, cliente, cliente principal ou fornecedor."
    ],
    quando: "Use para análises comerciais mais profundas do que os relatórios básicos de venda — positivação de clientes, produtividade anual, ou comparação entre preço praticado e preço de tabela.",
    inputs: ["Período de venda, tipo de relatório (um dos seis modelos)", "Filtros de supervisor/RCA/cliente"],
    outputs: ["Relatório de acompanhamento de desempenho, no modelo escolhido"],
    dicas: ["O relatório de \"preço de venda × preço de tabela\" é uma boa ferramenta para identificar onde a equipe está concedendo desconto sistemático além do esperado."],
    fonte: "https://www.youtube.com/watch?v=gHltp3Kb40A",
    tdn: null
  },
  {
    numero: "3305", nome: "Cadastrar Meta Mensal (Multidimensional)", nivel: "PROFESSIONAL", categoria: "metas_desempenho", icon: "target",
    summ: "Cadastra metas mensais segmentadas por departamento, fornecedor, categoria, cliente, marca e outras dimensões — base para campanhas (rotina 3309).",
    oque: "Cadastra metas mensais com uma flexibilidade maior que a rotina 353 — cobre metas por departamento, seção, linha de produto, fornecedor, categoria, cliente, ramo de atividade, produto, marca, grupo de produtos, e combinações (cliente+fornecedor, marca+departamento+seção).",
    passos: [
      "Acesse a rotina <strong>3305</strong> e escolha entre lançar, consultar, alterar/excluir ou replicar metas.",
      "Ao lançar, escolha o tipo de meta (entre as várias dimensões disponíveis) e se os dias úteis vêm da rotina 309 (geral) ou 589 (por filial).",
      "Informe se a meta será lançada por RCA ou por supervisor.",
      "Informe a filial e o supervisor (obrigatório mesmo quando a meta é por RCA) e selecione os supervisores/RCAs a incluir.",
      "Preencha os valores de meta conforme o tipo escolhido."
    ],
    quando: "Use quando a meta precisa ser segmentada por uma dimensão específica do negócio (fornecedor, categoria, cliente) em vez de só um valor geral por RCA — essas metas servem de base para as campanhas de premiação da rotina 3309.",
    inputs: ["Tipo de meta (dimensão), filial, supervisor", "Valores de meta por RCA/supervisor"],
    outputs: ["Meta multidimensional cadastrada, disponível para apuração de campanhas (rotina 3309)"],
    dicas: ["A mecânica de cadastro é a mesma independentemente do tipo de meta escolhido — aprender um tipo já ensina todos os outros."],
    fonte: "https://www.youtube.com/watch?v=T_vQFMpOKFE",
    tdn: null
  },
  {
    numero: "3309", nome: "Configuração e Apuração de Campanhas", nivel: "PROFESSIONAL", categoria: "metas_desempenho", icon: "target",
    summ: "Apura metas e campanhas de premiação cadastradas na rotina 3305, combinando critérios obrigatórios ou opcionais.",
    oque: "Realiza a <strong>apuração</strong> das metas e campanhas de premiação cadastradas na rotina 3305.",
    passos: [
      "Acesse a rotina <strong>3309</strong> e marque a opção de configurar os parâmetros da campanha.",
      "Visualize os tipos de meta e critérios já selecionados (os mesmos disponíveis na 3305) — adicione ou remova combinações usando as setas de transferência.",
      "Marque se um conjunto de meta+critério é <strong>obrigatório</strong> para a premiação (se dois critérios estiverem marcados como obrigatórios, ambos precisam ser atingidos).",
      "Avance para concluir a apuração da campanha."
    ],
    quando: "Use após cadastrar as metas na rotina 3305, para efetivamente apurar quem atingiu os critérios da campanha de premiação e calcular o resultado.",
    inputs: ["Metas e critérios cadastrados na rotina 3305", "Definição de obrigatoriedade dos critérios"],
    outputs: ["Campanha apurada, com resultado de premiação por RCA/supervisor"],
    dicas: ["Ao marcar múltiplos critérios como obrigatórios, tenha em mente que a premiação só ocorre quando TODOS forem atingidos — isso pode reduzir bastante o número de premiados em relação a critérios opcionais."],
    fonte: "https://www.youtube.com/watch?v=KKtxrYyqlU4",
    tdn: null
  },
  {
    numero: "347", nome: "Emitir Acompanhamento de Desempenho de RCA", nivel: "PROFESSIONAL", categoria: "metas_desempenho", icon: "clipboard",
    summ: "Relatório de desempenho de RCA/equipe/empresa, cruzando vendas reais com as metas cadastradas nas rotinas 353 e 341.",
    oque: "Emite relatório de desempenho de um RCA, de uma equipe vinculada a um supervisor, ou de todas as equipes da empresa — considera as metas cadastradas nas rotinas 353 e 341.",
    passos: [
      "Acesse a rotina <strong>347</strong> e preencha o período de vendas e a filial de faturamento.",
      "Filtre por supervisor (opcional — sem filtro, traz todos os RCAs de todos os supervisores) e por origem de venda.",
      "Marque opções: incluir vendas bonificadas, RCAs inativos, listar somente RCA com venda, considerar dias de carência da cobrança para inadimplência, imprimir total do mês anterior.",
      "Escolha a seleção de pedidos: todos, apenas faturados, ou apenas não faturados.",
      "Emita o relatório."
    ],
    quando: "Use para acompanhar o atingimento de metas por RCA ou equipe — cruza vendas reais com metas cadastradas, mostrando o percentual de atingimento.",
    inputs: ["Período de venda, filial, filtros de supervisor/origem"],
    outputs: ["Relatório de desempenho de RCA com comparação real × meta"],
    dicas: ["A opção \"considerar dias de carência da cobrança\" é importante para não distorcer o índice de inadimplência de clientes que ainda estão dentro do prazo de tolerância combinado."],
    fonte: "https://www.youtube.com/watch?v=OXQWplgHF-8",
    tdn: null
  },
  {
    numero: "322", nome: "Venda por Departamento (Acompanhamento de Vendas)", nivel: "PROFESSIONAL", categoria: "metas_desempenho", icon: "clipboard",
    summ: "Apesar do nome, oferece uma grande variedade de relatórios de venda, com muitos tipos e opções que mudam conforme o relatório escolhido.",
    oque: "Apesar de se chamar \"venda por departamento\", a rotina 322 é bem mais ampla — oferece uma grande variedade de relatórios de acompanhamento de vendas, com campos que aparecem ou somem conforme o tipo de relatório selecionado.",
    passos: [
      "Acesse a rotina <strong>322</strong> e informe o período de vendas, período de previsão de faturamento, e a filial (grupo de filiais ou uma específica).",
      "Escolha o tipo de relatório — os campos disponíveis mudam automaticamente conforme o tipo escolhido.",
      "Configure ordenação (ABC de valor, ABC de quantidade, código, descrição), seleção de pedidos (todos, faturados, não faturados), percentual de meta (sobre valor, quantidade ou peso, conforme o relatório), status do produto (ativo/fora de linha/todos) e tipo de peso (bruto/líquido).",
      "Marque a conversão de quantidade para embalagem, se aplicável, e emita."
    ],
    quando: "Use como uma das ferramentas mais versáteis de acompanhamento comercial — vale explorar os diferentes tipos de relatório disponíveis antes de assumir que só cobre vendas por departamento.",
    inputs: ["Período de vendas, filial, tipo de relatório"],
    outputs: ["Relatório de vendas no formato escolhido, com percentual de atingimento de meta quando aplicável"],
    dicas: ["Antes de descartar essa rotina por achar que só serve para \"vendas por departamento\", explore os diferentes tipos de relatório — a variedade de análises disponíveis é maior do que o nome sugere."],
    fonte: "https://www.youtube.com/watch?v=6tczj7SpeOM",
    tdn: null
  },
  {
    numero: "523", nome: "Desconto por Plano de Pagamento (Colunas de Preço)", nivel: "PROFESSIONAL", categoria: "condicoes_comerciais", icon: "creditCard",
    summ: "Detalha as duas formas de aplicar acréscimo/desconto via plano de pagamento: percentual direto no plano, ou colunas de preço cumulativas.",
    oque: "Complementa o cadastro de plano de pagamento (rotina 523) mostrando duas formas de parametrizar acréscimo/desconto: <strong>percentual direto no plano</strong> (positivo = acréscimo, negativo = desconto sobre o preço de tabela) ou <strong>coluna de tabela de preço</strong> (parâmetro na rotina 132, com sete colunas numeradas de 1 a 7).",
    passos: [
      "Acesse a rotina <strong>523</strong>, pesquise um plano de pagamento e observe o campo de percentual de acréscimo/desconto — valor positivo gera acréscimo, negativo gera desconto, calculado sobre o preço de tabela.",
      "Para trabalhar por coluna: acesse a rotina 132 e pesquise por \"coluna\" — configure o percentual de desconto de cada uma das sete colunas (parâmetros gerais ou por filial).",
      "Entenda a lógica cumulativa: um plano vinculado à coluna 7 recebe o efeito de <strong>todas</strong> as colunas anteriores (1 a 7) aplicadas em sequência, partindo do preço de tabela."
    ],
    quando: "Use colunas de preço quando precisar de uma estrutura de desconto em camadas, compartilhada entre vários planos de pagamento — mais organizada do que configurar percentual isolado em cada plano individualmente.",
    inputs: ["Plano de pagamento", "Percentual direto, ou configuração de colunas na rotina 132"],
    outputs: ["Acréscimo/desconto aplicado automaticamente conforme o plano de pagamento escolhido na venda"],
    dicas: ["Como os descontos por coluna são cumulativos, um erro de configuração numa coluna baixa (ex.: coluna 2) se propaga para todas as colunas superiores que a incluem — revise a cadeia completa ao investigar um preço final inesperado."],
    fonte: "https://www.youtube.com/watch?v=9iSwopmSHuw",
    tdn: null
  },
  {
    numero: "308", nome: "Parametrizar Desconto Comercial e Financeiro do Cliente", nivel: "PROFESSIONAL", categoria: "condicoes_comerciais", icon: "creditCard",
    summ: "Detalha as três variações do desconto financeiro por cliente (à vista, até o vencimento, ou dias antes/depois) e o impacto do desconto comercial na margem.",
    oque: "Aprofunda a configuração de desconto comercial e financeiro feita na rotina 308 (cadastro de condições comerciais do cliente). <strong>Desconto comercial</strong> aparece na NF e no contas a receber, impactando diretamente a margem da venda. <strong>Desconto financeiro</strong> aparece só no contas a receber, com três variações possíveis.",
    passos: [
      "Acesse a rotina <strong>308</strong> e localize o cliente pelos filtros disponíveis.",
      "Para desconto comercial: informe o percentual — será aplicado a todas as vendas desse cliente, na NF e no contas a receber.",
      "Para desconto financeiro, escolha uma das três variações: <strong>somente à vista</strong> (opção AV), <strong>até a data de vencimento</strong> (pagamento antecipado dá direito ao desconto), ou <strong>dias antes/depois do vencimento</strong> (informando a quantidade de dias de tolerância no campo correspondente).",
      "Confirme as configurações."
    ],
    quando: "Use ao negociar condições financeiras específicas com um cliente — a escolha entre comercial e financeiro depende de onde a empresa quer que o desconto apareça (impactando ou não a margem registrada na NF).",
    inputs: ["Cliente", "Percentual de desconto comercial e/ou financeiro", "Variação do desconto financeiro (à vista/vencimento/dias)"],
    outputs: ["Desconto aplicado automaticamente nas vendas futuras desse cliente"],
    dicas: ["Desconto comercial reduz a margem registrada (aparece na NF); desconto financeiro não — se o objetivo é só incentivar pagamento em dia sem distorcer a margem contábil da venda, o financeiro é a escolha mais adequada."],
    fonte: "https://www.youtube.com/watch?v=99Qa9S6tk84",
    tdn: null
  },
  {
    numero: "357", nome: "Cadastrar Política de Preço Fixo", nivel: "PROFESSIONAL", categoria: "condicoes_comerciais", icon: "dollar",
    summ: "Fixa o preço de um produto (não desconto/acréscimo) para um recorte específico de cliente, praça, região ou classe de venda.",
    oque: "Cadastra políticas de <strong>preço fixo</strong> — diferente de desconto/acréscimo percentual, aqui se define um valor de venda fixo para o recorte de produto/cliente/região configurado.",
    passos: [
      "Acesse a rotina <strong>357</strong> e pesquise políticas existentes pelos filtros: produto, ramo de atividade, praça, cliente, período de vigência, disponibilidade no PDV, status (ativa/inativa/todas), classe de venda, filial, região de preço.",
      "Clique em \"Incluir\" para uma nova política.",
      "Informe filial e descrição (cadastrável na hora, via botão \"Consultar/Cadastrar\", se ainda não existir).",
      "Restrinja por classe de venda e status do produto (ativo/fora de linha/todos), se necessário.",
      "Informe o produto e o preço fixo a ser praticado, e confirme."
    ],
    quando: "Use quando o preço de um produto para um recorte específico precisa ser <strong>fixo</strong>, não apenas descontado percentualmente — comum em acordos comerciais com valor combinado independente da tabela de preço vigente.",
    inputs: ["Produto, filial, recorte (cliente/praça/região/classe de venda)", "Período de vigência, preço fixo"],
    outputs: ["Política de preço fixo cadastrada, aplicada automaticamente dentro do recorte e vigência configurados"],
    dicas: ["Use os filtros de status (ativa/inativa/todas) e período de vigência para fazer uma boa limpeza periódica — políticas de preço fixo esquecidas e ainda ativas podem gerar prejuízo silencioso."],
    fonte: "https://www.youtube.com/watch?v=Wa4qH9H16C4",
    tdn: null
  },
  {
    numero: "561", nome: "Cadastrar Política de Desconto", nivel: "PROFESSIONAL", categoria: "condicoes_comerciais", icon: "percent",
    summ: "Motor flexível de políticas de desconto, com importação em massa, log de políticas inativadas e configuração de critérios obrigatórios.",
    oque: "Cadastra políticas de desconto com grande flexibilidade de regras — abas de informações comuns, do cliente, do produto e do módulo 41 (Home Center).",
    passos: [
      "Acesse a rotina <strong>561</strong> e clique em \"Incluir\".",
      "Informe a descrição (cadastrável na hora, se necessário), filial, período de vigência e o tipo de desconto: <strong>comercial</strong> ou <strong>financeiro</strong> (financeiro só se aplica ao módulo de medicamentos).",
      "Informe o percentual de desconto e o desconto máximo da coluna 1 (limita o teto configurável na rotina 2011).",
      "Informe percentuais de comissão para vendedor interno, externo e representante, aplicáveis quando esta política for usada.",
      "Configure, no botão \"Configuração de Cadastro\", quais critérios são considerados obrigatórios para a concessão — se um campo estiver desmarcado ali, ele não é validado mesmo que preenchido na política.",
      "Use \"Importar\" para cadastrar várias políticas de uma vez, via arquivo TXT separado por tabulação."
    ],
    quando: "Use como principal motor de desconto do sistema — flexível o suficiente para cobrir a maioria dos cenários comerciais, com importação em massa para migração ou atualização de muitas políticas de uma vez.",
    inputs: ["Descrição, filial, vigência, tipo e percentual de desconto", "Percentuais de comissão", "Critérios obrigatórios de concessão"],
    outputs: ["Política de desconto cadastrada, disponível para aplicação nas vendas"],
    dicas: ["Consulte o log de políticas (períodos maiores que 15 dias podem gerar lentidão) para auditar políticas já inativadas — útil ao investigar por que um desconto antigo parou de funcionar."],
    fonte: "https://www.youtube.com/watch?v=XoU21FEGxl8",
    tdn: null
  },
  {
    numero: "3320", nome: "Cadastrar Campanhas de Brindes", nivel: "PROFESSIONAL", categoria: "condicoes_comerciais", icon: "gift",
    summ: "Concede brindes automaticamente na venda, com custeio pelo fornecedor via verba de rebaixa de CMV a apurar.",
    oque: "Cadastra campanhas para conceder <strong>brindes automaticamente</strong> no momento da venda.",
    passos: [
      "Acesse a rotina <strong>3320</strong> e clique em \"Criar Campanhas de Brinde\".",
      "Informe descrição, período de vigência (data inicial/final) e o número máximo de brindes concedidos (na campanha ou por cliente).",
      "Escolha a(s) origem(ns) de venda onde a campanha vale: balcão, balcão reserva, força de vendas, e-commerce, telemarketing.",
      "Se o brinde for custeado pelo fornecedor, informe o percentual de custeio e a <strong>verba</strong> onde os valores serão computados — a verba precisa já existir na rotina 1801, tipo \"Rebaixa de CMV Valor a Apurar\", vinculada a políticas de descontos e bonificações.",
      "Se o sistema trabalha com venda por embalagem (parâmetro 1973 da rotina 132), informe a filial das embalagens usadas na campanha."
    ],
    quando: "Use para campanhas promocionais de brinde automático — o vínculo com verba do tipo rebaixa de CMV a apurar é o que permite que o fornecedor custeie parte ou todo o brinde.",
    inputs: ["Descrição, vigência, número máximo de brindes", "Origem(ns) de venda, verba de custeio (se aplicável)"],
    outputs: ["Campanha de brinde cadastrada, aplicada automaticamente nas vendas dentro do período/origem configurados"],
    dicas: ["Configure a verba (rotina 1801) como rebaixa de CMV a apurar <strong>antes</strong> de tentar vinculá-la aqui — sem essa preparação, a campanha não tem como registrar o custeio do fornecedor."],
    fonte: "https://www.youtube.com/watch?v=KZBsDuMjBos",
    tdn: null
  },
  {
    numero: "3306", nome: "Cadastrar Campanha de Descontos", nivel: "PROFESSIONAL", categoria: "condicoes_comerciais", icon: "percent",
    summ: "Campanhas de desconto por mix/quantidade/combo, com opção de débito/crédito automático na conta corrente de RCA (rotina 356).",
    oque: "Cadastra campanhas de desconto — simples ou em <strong>combo</strong> — com critérios como mix de produtos, quantidade mínima, intervalo de quantidade ou quantidade de subcategorias no pedido.",
    passos: [
      "Acesse a rotina <strong>3306</strong> e escolha entre campanha de desconto simples ou combo.",
      "Informe o tipo de patrocínio (empresa), o tipo de campanha (mix por quantidade mínima, mix por intervalo, quantidade de subcategorias) e o tipo de desconto (percentual).",
      "Informe descrição, período de vigência, e se a campanha é contínua (aplicada no ato da venda) ou consolidada num período.",
      "Defina se considera família de produto, rede de cliente, e se debita/credita a <strong>conta corrente de RCA</strong> (rotina 356) — se o desconto concedido na venda for menor que o parametrizado, a diferença pode virar crédito no conta corrente do RCA.",
      "Estabeleça restrições por filial, região, ramo de atividade, supervisor, RCA, cliente, distribuição, plano de pagamento ou rede de cliente.",
      "Descreva a metodologia da campanha e informe custeio de fornecedor, se aplicável."
    ],
    quando: "Use para campanhas comerciais mais elaboradas do que um desconto simples — especialmente quando o critério envolve combinação de produtos (mix/combo) e integração com a conta corrente de RCA.",
    inputs: ["Tipo de campanha e desconto, período de vigência", "Restrições (filial/região/RCA/cliente/plano de pagamento)"],
    outputs: ["Campanha de desconto cadastrada, com possível reflexo na conta corrente de RCA"],
    dicas: ["Se a campanha estiver configurada para creditar a diferença de desconto na conta corrente do RCA, alinhe isso com o time comercial — pode não ser óbvio para o vendedor por que ele recebeu um crédito inesperado."],
    fonte: "https://www.youtube.com/watch?v=dVsvaI51_s0",
    tdn: null
  },
  {
    numero: "618", nome: "Gerar Crédito de Cliente Manualmente", nivel: "PROFESSIONAL", categoria: "credito_cobranca", icon: "filePlus",
    summ: "Lança crédito manual para cliente, com duas formas de contrapartida: numerário em dinheiro ou conta gerencial (gera variação patrimonial).",
    oque: "Processos automáticos (devolução, boleto pago a maior) já geram crédito de cliente sozinhos. Esta rotina cobre o lançamento <strong>manual</strong>, para cenários fora desses processos padrão.",
    passos: [
      "Acesse a rotina <strong>618</strong> e informe filial, código do cliente e o histórico do lançamento.",
      "Escolha se o crédito gera <strong>movimentação de numerário em dinheiro</strong> (informe banco/caixa) ou se usa uma <strong>conta gerencial</strong> (o sistema lança o crédito no passivo e uma despesa na conta gerencial de resultado — gerando variação patrimonial)."
    ],
    quando: "Use quando um crédito ao cliente precisar ser criado fora dos processos automáticos — por exemplo, um acordo comercial pontual.",
    inputs: ["Filial, cliente, histórico", "Numerário (banco/caixa) ou conta gerencial"],
    outputs: ["Crédito de cliente lançado, disponível para uso em baixas futuras (rotina 1286)"],
    dicas: ["A escolha entre numerário e conta gerencial não é só operacional — só a conta gerencial gera variação patrimonial (impacto no resultado); a movimentação em dinheiro não."],
    fonte: "https://www.youtube.com/watch?v=WP7_cidTNx8",
    tdn: null
  },
  {
    numero: "619", nome: "Cancelar/Estornar Crédito de Cliente", nivel: "PROFESSIONAL", categoria: "credito_cobranca", icon: "undo",
    summ: "Desfaz um crédito de cliente lançado (manual ou automático), seguindo a mesma lógica de contrapartida da rotina 618.",
    oque: "Cancela ou estorna créditos de cliente já lançados — sejam eles manuais (rotina 618) ou gerados automaticamente por outros processos.",
    passos: [
      "Acesse a rotina <strong>619</strong> e filtre por filial, cliente, período de lançamento ou código identificador do crédito.",
      "Selecione o crédito a cancelar.",
      "Informe se há movimentação de numerário em dinheiro (banco/caixa) ou conta gerencial — segue o mesmo princípio da rotina 618."
    ],
    quando: "Use quando um crédito de cliente precisar ser desfeito — lançado por engano, ou não mais aplicável.",
    inputs: ["Crédito a cancelar", "Numerário ou conta gerencial de contrapartida"],
    outputs: ["Crédito cancelado no passivo, com entrada de numerário ou receita na conta gerencial, conforme escolhido"],
    dicas: ["Operações de crédito de cliente que usam numerário não geram variação patrimonial — se o objetivo é reverter completamente o efeito contábil, confirme qual forma foi usada na criação original antes de escolher a forma do cancelamento."],
    fonte: "https://www.youtube.com/watch?v=w5w9p9fpbLU",
    tdn: null
  },
  {
    numero: "628", nome: "Consultar Crédito de Cliente", nivel: "PROFESSIONAL", categoria: "credito_cobranca", icon: "clipboard",
    summ: "Consulta e imprime relatórios de créditos de cliente, sejam manuais ou originados de devolução/boleto pago a maior.",
    oque: "Consulta e imprime relatórios de todos os créditos de cliente lançados no sistema — manuais e automáticos (devolução, boleto pago a maior).",
    passos: [
      "Acesse a rotina <strong>628</strong> e filtre por filial, período de lançamento, período de desconto (uso do crédito), status (aberto/liquidado/pendente/todos) e tipo de baixa.",
      "Deixe o período de desconto em branco se quiser ver créditos ainda não utilizados — preenchido, a rotina só mostra os já usados.",
      "Escolha a ordenação e o tipo de relatório: para conferência, comprovante de crédito em uma via, ou em duas vias.",
      "Clique em \"Imprimir\"."
    ],
    quando: "Use para consultar a posição de créditos de um cliente, ou para emitir o comprovante de um crédito específico.",
    inputs: ["Filial, período de lançamento/desconto, status"],
    outputs: ["Relatório ou comprovante de crédito de cliente"],
    dicas: ["Deixe as datas de período de desconto em branco para ver todos os créditos ainda disponíveis para uso — preenchê-las filtra só os já utilizados, o que confunde quem só quer ver o saldo em aberto."],
    fonte: "https://www.youtube.com/watch?v=-sAfjoyYWks",
    tdn: null
  },
  {
    numero: "1259", nome: "Lançamento de Restituição de Cliente", nivel: "PROFESSIONAL", categoria: "credito_cobranca", icon: "dollar",
    summ: "Restitui parte do valor de um título ao cliente sem alterar o título original — via crédito de cliente ou contas a pagar.",
    oque: "Realiza <strong>restituições</strong> ao cliente: quando um título está em aberto e a empresa decide que parte do valor deve ser devolvido, sem alterar o título original. A restituição gera crédito de cliente ou um lançamento de contas a pagar (favorecido = cliente) — provocando variação patrimonial, já que o ativo (título original) não muda.",
    passos: [
      "Acesse a rotina <strong>1259</strong> e informe ao menos um filtro (ex.: cliente) para localizar os títulos.",
      "Selecione o título onde a restituição será lançada — a rotina mostra restituições já concedidas para aquele título.",
      "Clique em \"Lançar Restituição\", informe o valor a restituir.",
      "Escolha o tipo: gerar contas a pagar (favorecido = cliente) ou gerar crédito de cliente."
    ],
    quando: "Use quando parte de um título precisa ser devolvida ao cliente sem cancelar ou alterar o título original — mantém o histórico da venda intacto enquanto formaliza a devolução parcial de valor.",
    inputs: ["Título do cliente", "Valor a restituir, tipo de restituição (contas a pagar ou crédito)"],
    outputs: ["Restituição lançada, refletida no passivo (contas a pagar ou crédito de cliente)"],
    dicas: ["Como o título original não é alterado, use o histórico de restituições já concedidas (visível na tela) para não restituir duas vezes o mesmo valor por engano."],
    fonte: "https://www.youtube.com/watch?v=9gVgJ7shknI",
    tdn: null
  },
  {
    numero: "1286", nome: "Baixar Título com Crédito de Cliente", nivel: "PROFESSIONAL", categoria: "credito_cobranca", icon: "dollar",
    summ: "Usa créditos já lançados para baixar títulos, em dois sentidos: um título com vários créditos, ou um crédito com vários títulos.",
    oque: "Baixa títulos do contas a receber usando créditos de cliente previamente lançados — nos dois sentidos possíveis: <strong>um título com vários créditos</strong>, ou <strong>um crédito com vários títulos</strong>.",
    passos: [
      "Acesse a rotina <strong>1286</strong> e escolha o sentido da operação.",
      "Filtre por filial, período de lançamento do crédito, cliente, e marque opções como usar crédito do cliente principal, calcular juros de títulos em atraso, usar juros compostos (parâmetro 2425 da rotina 132) e considerar desconto na baixa.",
      "Selecione o(s) crédito(s) e clique em \"Selecionar\" — a rotina localiza os títulos compatíveis do cliente.",
      "Confirme a baixa, vinculando crédito(s) e título(s)."
    ],
    quando: "Use quando o cliente tem crédito disponível e títulos em aberto — evita um recebimento em dinheiro/depósito quando o próprio crédito já cobre (total ou parcialmente) o valor devido.",
    inputs: ["Créditos de cliente disponíveis", "Título(s) a baixar com esses créditos"],
    outputs: ["Título(s) baixado(s) usando o(s) crédito(s) selecionado(s)"],
    dicas: ["Ative \"usar crédito do cliente principal\" quando o crédito estiver no cadastro do cliente principal de um grupo econômico, mas a baixa for necessária num CNPJ vinculado."],
    fonte: "https://www.youtube.com/watch?v=hjnVONs97ys",
    tdn: null
  },
  {
    numero: "1213", nome: "Emitir Carta de Cobrança", nivel: "PROFESSIONAL", categoria: "credito_cobranca", icon: "fileText",
    summ: "Emite cartas de cobrança em seis modelos diferentes — desde vários títulos numa carta até notificação extrajudicial.",
    oque: "Emite cartas de cobrança conforme critérios de filtro — com seis modelos: <strong>vários títulos por carta</strong>, <strong>um título por carta</strong>, um título com dados bancários para pagamento, somente a carta de cobrança, <strong>notificação extrajudicial</strong>, ou por faixa de atraso/aviso de vencimento.",
    passos: [
      "Acesse a rotina <strong>1213</strong> e informe a filial (obrigatória) e demais filtros desejados.",
      "Escolha o modelo de carta — cada um monta o documento de forma diferente (agrupando títulos por cliente, ou repetindo dados do cliente com um título por página).",
      "Clique em \"Emitir\"."
    ],
    quando: "Use como ferramenta formal de cobrança — desde uma simples carta até notificação extrajudicial para casos mais críticos.",
    inputs: ["Filial, filtros de cliente/período", "Modelo de carta escolhido"],
    outputs: ["Carta de cobrança emitida, no modelo escolhido"],
    dicas: ["Os contatos feitos por carta aqui aparecem automaticamente no histórico de cobrança (rotina 1214/123) — não é preciso registrar duplicado."],
    fonte: "https://www.youtube.com/watch?v=-j27WLMZX7s",
    tdn: null
  },
  {
    numero: "1214", nome: "Registro e Acompanhamento de Cobrança", nivel: "PROFESSIONAL", categoria: "credito_cobranca", icon: "phone",
    summ: "Vincula títulos a agentes de cobrança e registra cada contato, alimentando o histórico de cobrança do cliente (rotina 123).",
    oque: "Realiza o acompanhamento de cobrança de títulos do contas a receber — vincula títulos a agentes de cobrança e registra cada contato. Os registros ficam disponíveis na aba de histórico de cobrança da rotina 123.",
    passos: [
      "Acesse a rotina <strong>1214</strong> e filtre por filial, período de emissão/vencimento, cobrança, RCA, cliente, e filtros específicos: período do próximo contato, agente de cobrança, apenas clientes/títulos não cobrados hoje, incluir títulos com atraso.",
      "Clique em \"Pesquisar\" — a rotina lista os títulos conforme os filtros.",
      "Altere o agente de cobrança responsável, se necessário, e registre o contato realizado."
    ],
    quando: "Use como ferramenta operacional diária do setor de cobrança — organiza quem é responsável por cada título e mantém histórico de contatos.",
    inputs: ["Filtros de título (filial, período, cobrança, RCA, cliente)", "Registro de contato e agente responsável"],
    outputs: ["Histórico de cobrança atualizado, visível também na rotina 123"],
    dicas: ["Use o filtro \"apenas títulos não cobrados hoje\" na rotina diária de cobrança — evita cobrar o mesmo cliente duas vezes no mesmo dia por descontrole manual."],
    fonte: "https://www.youtube.com/watch?v=6hi2j5lqERo",
    tdn: null
  },
  {
    numero: "1215", nome: "Relatório de Acompanhamento de Cobrança", nivel: "PROFESSIONAL", categoria: "credito_cobranca", icon: "clipboard",
    summ: "Consolida em relatório todos os contatos de cobrança (via carta ou registro direto), quebrado por supervisor, RCA e cliente.",
    oque: "Emite relatórios com as cobranças realizadas — consolida contatos feitos tanto pela rotina 1213 (carta de cobrança) quanto pela 1214 (registro de acompanhamento).",
    passos: [
      "Acesse a rotina <strong>1215</strong> e informe os filtros desejados.",
      "Escolha entre relatório <strong>analítico</strong> (quebra por supervisor, RCA e cliente, com títulos em aberto e todos os contatos realizados) ou <strong>sintético</strong> (informando o período correspondente).",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para consolidar e revisar o esforço de cobrança de um período — quantos contatos foram feitos, com quais clientes, e o resultado obtido.",
    inputs: ["Filtros de período/cliente/supervisor", "Tipo de relatório (analítico ou sintético)"],
    outputs: ["Relatório de acompanhamento de cobrança, consolidando cartas e registros diretos"],
    dicas: ["O mesmo histórico completo (cartas + registros) também pode ser consultado diretamente na rotina 123, aba histórico de cobrança — use a 1215 quando precisar de um documento formal para impressão/arquivo."],
    fonte: "https://www.youtube.com/watch?v=yvi-aiKWm84",
    tdn: null
  },
  {
    numero: "1283", nome: "Borderô de Cobrança", nivel: "PROFESSIONAL", categoria: "credito_cobranca", icon: "creditCard",
    summ: "Agrupa títulos a receber em um borderô vinculado a um portador (RCA, funcionário, fornecedor, motorista), semelhante ao borderô de pagamento (775).",
    oque: "Gera um <strong>borderô de cobrança</strong> — agrupa títulos a receber para serem visualizados e gerenciados como um conjunto único, de forma semelhante ao borderô de pagamento da rotina 775.",
    passos: [
      "Acesse a rotina <strong>1283</strong> e preencha os filtros de pesquisa (ou informe o número de um borderô já criado, para editá-lo).",
      "Clique em \"Pesquisar\" para localizar títulos conforme os critérios.",
      "Selecione os títulos a incluir e clique em \"Criar Borderô\".",
      "Confirme a data do borderô e informe o tipo de portador (RCA, funcionário, fornecedor ou motorista) e seu código."
    ],
    quando: "Use quando um grupo de títulos a receber precisa ser entregue/gerenciado por um portador específico — por exemplo, títulos que o próprio RCA vai cobrar em campo.",
    inputs: ["Títulos a receber filtrados", "Tipo de portador e código"],
    outputs: ["Borderô de cobrança criado, vinculado ao portador informado"],
    dicas: ["Depois de criado, pesquise pelo número do borderô para conferir ou editar rapidamente o conjunto de títulos vinculados a ele."],
    fonte: "https://www.youtube.com/watch?v=nBy4JYI-gbE",
    tdn: null
  },
  {
    numero: "1266", nome: "Preparar Acerto de Comissões (Apuração Automática)", nivel: "PROFESSIONAL", categoria: "credito_cobranca", icon: "dollar",
    summ: "Automatiza a preparação, acerto, fechamento e acompanhamento de comissão (por liquidez ou faturamento), incluindo adiantamentos parciais.",
    oque: "Automatiza a <strong>preparação, acerto, fechamento e acompanhamento</strong> de comissões — cobrindo tanto comissão por liquidez quanto por faturamento (rotinas 1248/1249), de forma mais estruturada e com histórico de fechamentos.",
    passos: [
      "Acesse a rotina <strong>1266</strong> e escolha \"Preparar Acerto\".",
      "Informe o tipo de apuração: por liquidez (paga sobre valores recebidos) ou por faturamento (calculada no ato da venda).",
      "Escolha o tipo de cálculo: <strong>adiantamento</strong> (informe o percentual da comissão a adiantar) ou <strong>fechamento</strong> (paga 100% da comissão apurada).",
      "Informe o tipo de RCA (vendedor interno/externo, representante, profissional ou todos).",
      "Para comissão por faturamento, escolha se o período considera data de faturamento ou data de fechamento."
    ],
    quando: "Use quando o processo de comissão precisar de mais controle do que os relatórios simples (1248/1249) oferecem — especialmente para adiantamentos parciais seguidos de um fechamento definitivo.",
    inputs: ["Tipo de apuração (liquidez/faturamento)", "Tipo de cálculo (adiantamento/fechamento)", "Tipo de RCA"],
    outputs: ["Comissão preparada, apurada e fechada, com histórico de adiantamentos e acertos"],
    dicas: ["Use \"adiantamento\" com um percentual parcial durante o mês, e reserve o \"fechamento\" (100%) para o encerramento formal do período — evita antecipar o valor total antes da apuração completa."],
    fonte: "https://www.youtube.com/watch?v=o5imJ2Rmy7s",
    tdn: null
  },
  {
    numero: "746", nome: "Controle de Adiantamento ao Fornecedor", nivel: "PROFESSIONAL", categoria: "adiantamento_emprestimo", icon: "creditCard",
    summ: "Lança um adiantamento a fornecedor que fica disponível como crédito para quitar a nota fiscal quando ela for emitida.",
    oque: "Controla adiantamentos feitos a fornecedores: o valor desembolsado fica registrado como crédito, disponível para quitar a nota fiscal (produto ou serviço) quando o fornecedor a emitir.",
    passos: [
      "Acesse a rotina <strong>746</strong> e clique em incluir adiantamento.",
      "Escolha filial, tipo de lançamento (provisionado ou confirmado), moeda, e o <strong>tipo de fornecedor</strong> (revenda de mercadoria ou outros) — campo crítico, pois o adiantamento só pode ser usado para quitar notas do mesmo tipo de fornecedor informado aqui.",
      "Após a emissão da NF pelo fornecedor, use uma das duas opções de baixa: <strong>um adiantamento com vários títulos</strong>, ou <strong>um título com vários adiantamentos</strong> — funcionamento idêntico, só muda o que é a âncora da busca.",
      "Filtre e localize o adiantamento, dê duplo clique para carregá-lo e vincule aos títulos correspondentes."
    ],
    quando: "Use sempre que a empresa fizer um pagamento antecipado a um fornecedor, antes da emissão da nota fiscal correspondente.",
    inputs: ["Filial, tipo de lançamento, moeda, tipo de fornecedor", "Título(s) da NF emitida posteriormente pelo fornecedor"],
    outputs: ["Adiantamento registrado como crédito, depois baixado contra o(s) título(s) do fornecedor"],
    dicas: ["Informe o tipo de fornecedor corretamente no lançamento — um adiantamento cadastrado para \"revenda\" não pode ser usado para quitar uma nota de um fornecedor de \"outros\" tipos, mesmo que seja o mesmo fornecedor físico."],
    fonte: "https://www.youtube.com/watch?v=7gCN7Xeod0M",
    tdn: null
  },
  {
    numero: "772", nome: "Gerir Empréstimos e Contratos Bancários", nivel: "PROFESSIONAL", categoria: "adiantamento_emprestimo", icon: "landmark",
    summ: "Gerencia contratos de câmbio (usados na importação) e empréstimos bancários em moeda nacional ou estrangeira, com parcelamento automático.",
    oque: "Gerencia <strong>contratos de câmbio</strong> (usados no processo de importação) e <strong>empréstimos bancários</strong>, em moeda nacional ou estrangeira.",
    passos: [
      "Acesse a rotina <strong>772</strong> e clique em \"Novo Empréstimo\".",
      "Escolha o tipo de contrato (empréstimo em moeda nacional ou estrangeira, ou contrato de câmbio).",
      "Na aba \"Dados do Contrato\": informe filial, contratante, número e data do contrato, instituição pagadora, banco de crédito do valor, valor do contrato e observações.",
      "Na aba \"Parcelas do Contrato\": a conta gerencial já vem preenchida automaticamente pelos parâmetros <strong>2884</strong> (moeda nacional) ou <strong>2885</strong> (moeda estrangeira) da rotina 132. Informe o parceiro (instituição financeira) e configure o parcelamento."
    ],
    quando: "Use para controlar formalmente contratos de empréstimo bancário ou de câmbio — a integração com contas gerenciais específicas facilita a visualização desses compromissos no balancete gerencial.",
    inputs: ["Tipo de contrato, filial, contratante, banco", "Valor e parcelamento do contrato"],
    outputs: ["Contrato de empréstimo/câmbio registrado, com parcelas geradas na conta gerencial correspondente"],
    dicas: ["Confira os parâmetros 2884/2885 da rotina 132 antes de lançar o primeiro contrato — eles definem em qual conta gerencial o compromisso vai aparecer, e trocar depois pode exigir ajuste manual dos lançamentos já feitos."],
    fonte: "https://www.youtube.com/watch?v=iXl-u1NWS7g",
    tdn: null
  },
  {
    numero: "1301", nome: "Receber Material de Consumo/Imobilizado e Simples Remessa (Tipos S e R)", nivel: "PROFESSIONAL", categoria: "estoque_avancado", icon: "arrowIn",
    summ: "Duas variações avançadas da entrada de mercadoria: tipo S (consumo/imobilizado, sem exigir pedido de compra) e tipo R (simples remessa).",
    oque: "Cobre duas variações do recebimento da rotina 1301, diferentes da entrada padrão de revenda: tipo <strong>S</strong> (material de consumo/imobilizado) e tipo <strong>R</strong> (simples remessa).",
    passos: [
      "Para tipo S: clique em \"Novo\", selecione o tipo de entrada \"S\", preencha modelo/número/série da NF e fornecedor. Diferente da entrada para revenda, <strong>não exige</strong> pedido de compra prévio — os produtos podem ser incluídos diretamente pela aba de tabela de produtos, embora também seja possível digitar um pedido tipo S na rotina 220 se preferir.",
      "Para tipo R: selecione o tipo de entrada \"R\", preencha os dados da NF e fornecedor — também sem exigir pedido de compra, com inclusão direta dos produtos pela tabela.",
      "O restante do processo (tributação, finalização) segue igual à entrada padrão para revenda."
    ],
    quando: "Use o tipo S para entradas de itens de uso interno (consumo ou imobilizado), e o tipo R para simples remessas recebidas — ambos dispensam a exigência de pedido de compra que existe na entrada normal de revenda.",
    inputs: ["Filial, tipo de entrada (S ou R), fornecedor", "Produtos (via pedido de compra tipo S, quando existir, ou inclusão direta)"],
    outputs: ["Estoque de consumo/imobilizado ou simples remessa recebido, com tributação processada"],
    dicas: ["Não force um pedido de compra para esses tipos de entrada só por hábito — a dispensa dessa exigência é justamente o que diferencia o tipo S/R da entrada padrão de revenda."],
    fonte: "https://www.youtube.com/watch?v=WQnXLFDVBNU",
    tdn: null
  },
  {
    numero: "1306", nome: "Simples Remessa (Sem Baixar Estoque Gerencial)", nivel: "PROFESSIONAL", categoria: "estoque_avancado", icon: "fileText",
    summ: "Emite NF de simples remessa movimentando apenas o estoque fiscal — exige cuidado para não gerar divergência com o estoque gerencial.",
    oque: "Emite notas fiscais de simples remessa que movimentam <strong>apenas o estoque fiscal</strong>, não o gerencial. Conceito-chave: o sistema mantém dois saldos por produto — fiscal (reflexo das NFs) e gerencial (quantidade física real) — e eles precisam ficar coerentes.",
    passos: [
      "Acesse a rotina <strong>1306</strong> e emita a NF de simples remessa normalmente (cliente, itens, tributação).",
      "Tenha em mente que essa emissão <strong>não</strong> baixa o estoque gerencial — apenas o fiscal.",
      "Se a operação exigir baixa física simultânea, use a rotina 1322 no lugar."
    ],
    quando: "Use apenas em cenários específicos onde a baixa deve ser só fiscal (por exemplo, processos como filial retira/virtual, onde inicialmente só um dos dois estoques é movimentado). Use com <strong>critério</strong> — a divergência entre estoque fiscal e gerencial pode gerar problema fiscal para a empresa.",
    inputs: ["Cliente, itens, dados fiscais da remessa"],
    outputs: ["NF de simples remessa emitida", "Estoque fiscal baixado (gerencial permanece inalterado)"],
    dicas: ["Se não tiver certeza se a operação deveria baixar os dois estoques, prefira a rotina 1322 (que baixa ambos) — é mais seguro contra divergência fiscal do que a 1306."],
    fonte: "https://www.youtube.com/watch?v=VtDYCw-E0es",
    tdn: null
  },
  {
    numero: "1312", nome: "Cancelar Simples Remessa (Sem Estoque)", nivel: "PROFESSIONAL", categoria: "estoque_avancado", icon: "xCircle",
    summ: "Cancela NF de simples remessa emitida pela rotina 1306, revertendo o efeito no estoque fiscal.",
    oque: "Cancela notas fiscais de simples remessa emitidas pela rotina 1306.",
    passos: [
      "Consulte o número da transação/NF na rotina 1008, se necessário.",
      "Acesse a rotina <strong>1312</strong> e informe número da transação, da nota ou do cliente.",
      "Confira os dados apresentados (data, número, cliente, valor), informe o motivo do cancelamento e clique em \"Cancelar NF\"."
    ],
    quando: "Use para desfazer uma simples remessa emitida incorretamente pela rotina 1306 — o cancelamento reverte apenas o estoque fiscal, coerente com o que a emissão original movimentou.",
    inputs: ["Número da transação/nota/cliente", "Motivo do cancelamento"],
    outputs: ["NF de simples remessa cancelada, estoque fiscal revertido"],
    dicas: ["Depois do cancelamento, confira na rotina 228 se a diferença entre estoque gerencial e fiscal foi realmente eliminada."],
    fonte: "https://www.youtube.com/watch?v=1D675g7LGyo",
    tdn: null
  },
  {
    numero: "1322", nome: "Simples Remessa Baixando Estoque (Fiscal e Gerencial)", nivel: "PROFESSIONAL", categoria: "estoque_avancado", icon: "fileText",
    summ: "Versão da simples remessa que baixa os dois estoques simultaneamente — mais segura contra divergência do que a rotina 1306.",
    oque: "Emite NF de simples remessa baixando <strong>estoque fiscal e gerencial simultaneamente</strong> — diferente da rotina 1306, que baixa só o fiscal.",
    passos: [
      "Acesse a rotina <strong>1322</strong> e clique em \"Novo\".",
      "Preencha filial, série, data de entrega e decida se a numeração da NF é automática (conforme parametrização da rotina 535) ou manual.",
      "Selecione cliente, data/hora de saída, tipo de frete, e marque o motivo da remessa: conserto/garantia, remessa para conserto, ou brinde — cada opção altera o tratamento fiscal (ST gravado por item ou consolidado; IPI somado à base do ICMS, no caso de conserto).",
      "Inclua os itens e finalize a emissão."
    ],
    quando: "Use quando a simples remessa precisar refletir de fato na saída física do produto — mais segura contra divergência fiscal do que a rotina 1306, já que ambos os estoques saem sincronizados.",
    inputs: ["Cliente, itens, motivo da remessa (conserto/garantia/brinde)"],
    outputs: ["NF de simples remessa emitida", "Estoque fiscal e gerencial baixados simultaneamente"],
    dicas: ["A marcação do motivo (conserto, garantia, brinde) não é só descritiva — ela muda o tratamento fiscal do ST e do IPI, então escolha com atenção conforme a real natureza da remessa."],
    fonte: "https://www.youtube.com/watch?v=dQ8KFd5QY6Y",
    tdn: null
  },
  {
    numero: "1326", nome: "Cancelar Simples Remessa (Estornando Estoque)", nivel: "PROFESSIONAL", categoria: "estoque_avancado", icon: "xCircle",
    summ: "Cancela NF de simples remessa emitida pela rotina 1322, estornando a movimentação nos dois estoques (fiscal e gerencial).",
    oque: "Cancela notas fiscais de simples remessa emitidas pela rotina 1322, <strong>estornando a movimentação de estoque</strong> feita na emissão original (fiscal e gerencial).",
    passos: [
      "Consulte o número da transação/nota na rotina 1008, se necessário.",
      "Acesse a rotina <strong>1326</strong> e pesquise por transação, número de nota, período ou cliente.",
      "Selecione a nota, informe o motivo do cancelamento e clique em \"Cancelar\"."
    ],
    quando: "Use para desfazer uma simples remessa emitida pela rotina 1322 — diferente da 1312 (que só reverte o estoque fiscal, referente à 1306), esta reverte ambos os estoques.",
    inputs: ["Número da transação/nota/cliente", "Motivo do cancelamento"],
    outputs: ["NF cancelada, com estorno nos estoques fiscal e gerencial"],
    dicas: ["Não confunda com a rotina 1312 — 1312 cancela remessas da 1306 (só fiscal); 1326 cancela remessas da 1322 (fiscal e gerencial). Usar a errada não encontra a nota, já que cada uma busca no conjunto de notas geradas pela rotina correspondente."],
    fonte: "https://www.youtube.com/watch?v=6_eu5kFBGUQ",
    tdn: null
  },
  {
    numero: "1347", nome: "Relatório de NF de Simples Remessa", nivel: "PROFESSIONAL", categoria: "estoque_avancado", icon: "clipboard",
    summ: "Relatório das simples remessas emitidas (via 1306, 1322 ou beneficiamento), em seis formatos analíticos/sintéticos diferentes.",
    oque: "Gera relatórios das notas fiscais de simples remessa emitidas — cobrindo as rotinas de origem 1306, 1322 e a 2901 (módulo de beneficiamento).",
    passos: [
      "Acesse a rotina <strong>1347</strong> e filtre por filial, número de nota/transação, rotina de origem do lançamento, período de saída, cliente, departamento, seção, produto, fornecedor ou RCA.",
      "Escolha o formato: analítico ou sintético, por departamento, por cliente, ou por nota fiscal (o analítico por nota também imprime os itens).",
      "Clique em \"Emitir\"."
    ],
    quando: "Use para consolidar e analisar todas as simples remessas emitidas num período, independentemente de qual das três rotinas de origem gerou cada uma.",
    inputs: ["Filial, período, rotina de origem, filtros de cliente/produto"],
    outputs: ["Relatório de NFs de simples remessa, no formato escolhido"],
    dicas: ["O filtro por rotina de origem (1306, 1322 ou 2901) ajuda a separar remessas que baixaram só o estoque fiscal das que baixaram os dois — importante para conferências de divergência de estoque."],
    fonte: "https://www.youtube.com/watch?v=22seRP_x4nA",
    tdn: null
  },
  {
    numero: "1118", nome: "Extrato de Produtos", nivel: "PROFESSIONAL", categoria: "estoque_avancado", icon: "book",
    summ: "Extrato completo de um produto: estoque geral, bloqueado, avariado, reservado, giro, última entrada e histórico de inventário.",
    oque: "Emite extratos completos de movimentação e situação de produtos.",
    passos: [
      "Acesse a rotina <strong>1118</strong> e informe a filial (obrigatória) — sem outros filtros, a rotina traz todos os produtos vinculados.",
      "Dê duplo clique no produto para o detalhamento completo.",
      "Na aba \"Estoque\": veja estoque geral, quantidade bloqueada, avaria, pendente, frente de loja, reservada, industrializada, disponível, dados da última entrada (data, valor, custo, preço de venda), data do último inventário e giro.",
      "Na aba \"Estoque Reservado\": veja todos os pedidos de venda que estão reservando estoque desse produto."
    ],
    quando: "Use como ferramenta de diagnóstico rápido de um produto específico — reúne numa única tela informações que, de outra forma, exigiriam consultar várias rotinas separadas.",
    inputs: ["Filial, produto"],
    outputs: ["Extrato completo de estoque, giro, última entrada e reservas do produto"],
    dicas: ["Antes de investigar uma divergência de estoque em várias rotinas separadas, comece pelo extrato da 1118 — geralmente já mostra onde está a quantidade \"perdida\" (bloqueada, reservada, avariada etc.)."],
    fonte: "https://www.youtube.com/watch?v=ShzKLXNPIdw",
    tdn: null
  },
  {
    numero: "1181", nome: "Ajuste de Estoque de Avaria", nivel: "PROFESSIONAL", categoria: "estoque_avancado", icon: "package",
    summ: "Move produtos entre estoque disponível e avaria (nos dois sentidos) e permite dar baixa definitiva por perda.",
    oque: "Realiza movimentações de produtos avariados no estoque: retirar do disponível e lançar como avaria, devolver da avaria ao disponível, ou dar baixa definitiva por <strong>perda</strong>.",
    passos: [
      "Acesse a rotina <strong>1181</strong>, aba \"Ajustar Estoque de Avaria\", subaba \"Ajuste\".",
      "Escolha a filial e o tipo de lançamento (por produto ou por embalagem).",
      "Confira a conta gerencial de lançamento — vem por padrão do parâmetro <strong>1079</strong> da rotina 132 (\"conta de lançamento de perda do estoque\"), mas pode ser liberada para edição via permissão na rotina 530.",
      "Clique em \"Novo\", informe o código do produto (ou código de barra) e a quantidade, e escolha a direção do movimento: para avaria, de volta ao disponível, ou baixa por perda."
    ],
    quando: "Use sempre que produtos avariados precisarem ser formalmente separados do estoque vendável, ou reintegrados após alguma recuperação — mantém o estoque disponível fiel à realidade física.",
    inputs: ["Filial, produto/embalagem, quantidade", "Conta gerencial (padrão ou liberada por permissão)"],
    outputs: ["Estoque disponível e de avaria ajustados", "Baixa por perda registrada, quando aplicável"],
    dicas: ["Se a conta gerencial precisar variar caso a caso (não usar sempre o padrão do parâmetro 1079), verifique a permissão correspondente na rotina 530 antes de tentar editar o campo."],
    fonte: "https://www.youtube.com/watch?v=2V_v9F7UmlM",
    tdn: null
  },
  {
    numero: "1193", nome: "Requisição de Material de Consumo", nivel: "PROFESSIONAL", categoria: "estoque_avancado", icon: "filePlus",
    summ: "Registra a saída de material de consumo interno (ou produto de revenda usado internamente), com despesa lançada em conta gerencial.",
    oque: "Registra a saída de <strong>material de consumo</strong> interno da empresa. Também serve para dar saída de produtos de revenda que foram desviados para consumo próprio.",
    passos: [
      "Acesse a rotina <strong>1193</strong>, aba \"Gerar Requisição\".",
      "Informe filial, conta gerencial (onde a despesa será lançada) — o requisitante vem preenchido com o usuário logado, mas pode ser alterado — e o código do projeto, se houver.",
      "Clique em \"Nova\" e informe o código de barra ou código do produto (conforme o tipo de lançamento escolhido: por produto ou por embalagem).",
      "Confira estoque disponível, unidade e fator de conversão apresentados automaticamente, e informe a quantidade a requisitar."
    ],
    quando: "Use sempre que material de consumo interno (ou produto de revenda desviado para uso próprio) precisar sair do estoque com o devido lançamento de despesa.",
    inputs: ["Filial, conta gerencial, requisitante, projeto (se houver)", "Produto e quantidade"],
    outputs: ["Estoque de consumo baixado, despesa lançada na conta gerencial informada"],
    dicas: ["Ao dar saída de um produto de revenda para consumo interno por aqui, o custo dele passa a ser reconhecido como despesa — importante para não distorcer indicadores de venda desse produto."],
    fonte: "https://www.youtube.com/watch?v=F8xiJKrSYiY",
    tdn: null
  },
  {
    numero: "105", nome: "Posição do Estoque", nivel: "PROFESSIONAL", categoria: "relatorios_gerenciais", icon: "package",
    summ: "Consulta o estoque atual ou de uma data passada específica (foto tirada no fechamento diário), com opções sintéticas, comparativas e por produto master.",
    oque: "Traz diversas informações de estoque, com quatro modos: <strong>posição de estoque</strong>, <strong>movimentação sintético</strong>, <strong>consulta por produto master</strong> e <strong>comparativo</strong>.",
    passos: [
      "Acesse a rotina <strong>105</strong> e configure os filtros de produto/fornecedor/departamento desejados.",
      "Na aba \"Outros Filtros\", escolha entre <strong>estoque atual</strong> ou estoque de uma <strong>data específica no passado</strong> — o sistema tira uma \"foto\" do estoque todo dia no fechamento diário (rotina 504/820) e guarda no histórico.",
      "Escolha entre estoque disponível (retira produtos em posições como bloqueado/avariado) ou estoque físico total.",
      "Filtre por status do produto (ativo/fora de linha/todos) e pesquise."
    ],
    quando: "Use para consultas de estoque — inclusive retroativas, já que o histórico diário permite reconstruir a posição de qualquer dia passado (desde que o fechamento tenha rodado naquele dia).",
    inputs: ["Filtros de produto/fornecedor/departamento", "Data (atual ou histórica), tipo de estoque"],
    outputs: ["Posição de estoque no modo e data selecionados"],
    dicas: ["A consulta por data passada só funciona para dias em que o fechamento diário (504/820) realmente rodou — se a atualização falhou naquele dia, não há \"foto\" de estoque para consultar."],
    fonte: "https://www.youtube.com/watch?v=aDbv3wZpBb8",
    tdn: null
  },
  {
    numero: "221", nome: "Produtos Não Vendidos", nivel: "PROFESSIONAL", categoria: "relatorios_gerenciais", icon: "clipboard",
    summ: "Identifica produtos sem venda há X dias, calculando a diferença entre a data da última venda e a data atual.",
    oque: "Emite relatório de produtos que <strong>não estão sendo vendidos</strong>, com base num cálculo de dias desde a última venda.",
    passos: [
      "Acesse a rotina <strong>221</strong> e filtre por filial, fornecedor, departamento, seção, comprador, entre outros.",
      "Escolha o filtro de estoque: maior que zero, igual a zero, ou todos.",
      "Informe a quantidade de dias de referência (ex.: 90) — o sistema calcula a diferença entre a data da última venda e a data atual; produtos cuja diferença for igual ou maior aparecem no relatório.",
      "Pesquise e analise os resultados."
    ],
    quando: "Use para identificar produtos parados — candidatos a promoção, liquidação, ou revisão de compra — antes que o estoque neles se torne um problema maior.",
    inputs: ["Filial, filtros de produto/fornecedor", "Quantidade de dias sem venda"],
    outputs: ["Relatório de produtos sem movimentação de venda no período configurado"],
    dicas: ["Cruze este relatório com o de produtos bloqueados (rotina 274) — produtos parados e com estoque bloqueado ao mesmo tempo são os candidatos mais urgentes para ação."],
    fonte: "https://www.youtube.com/watch?v=0nB02TrSzn0",
    tdn: null
  },
  {
    numero: "147", nome: "Custo, Venda e Lucro", nivel: "PROFESSIONAL", categoria: "relatorios_gerenciais", icon: "dollar",
    summ: "Acompanha custo e lucro das vendas por período, com classificação ABC e opção de ver valores antes da aplicação de verbas.",
    oque: "Acompanha <strong>custo e lucro</strong> das vendas realizadas num período.",
    passos: [
      "Acesse a rotina <strong>147</strong> e filtre por filial, classe de produto, período de faturamento, departamento, fornecedor, comprador.",
      "Marque opções: apenas produtos com movimentação, apenas com estoque maior que zero, considerar valores antes da aplicação de verbas.",
      "Escolha o tipo de relatório: classificação ABC, analítico por departamento/seção, analítico por comprador, previsão de área por departamento/comprador.",
      "Configure ordenação, quantidade de itens e deduções (devolução, ST, bonificação para custo financeiro, IPI), e emita."
    ],
    quando: "Use para análise de rentabilidade por produto/departamento/comprador — a opção \"antes da aplicação de verbas\" é importante para separar a margem \"bruta\" da margem já beneficiada por verba do fornecedor.",
    inputs: ["Filial, período, filtros de produto/comprador", "Deduções e tipo de relatório"],
    outputs: ["Relatório de custo, venda e lucro no formato escolhido"],
    dicas: ["Compare o resultado com e sem \"considerar valores antes de verbas\" — a diferença mostra o quanto a rentabilidade real depende de verba de fornecedor, informação importante para negociações futuras."],
    fonte: "https://www.youtube.com/watch?v=ZTn6a9Di4gk",
    tdn: null
  },
  {
    numero: "146", nome: "Resumo de Vendas", nivel: "PROFESSIONAL", categoria: "relatorios_gerenciais", icon: "clipboard",
    summ: "Apresenta vendas do período em múltiplos agrupamentos (supervisor, evolução diária, região, origem etc.) — filtro de data é sempre por emissão do pedido.",
    oque: "Apresenta informações de vendas realizadas num período, em diversos agrupamentos: supervisor, prazo, evolução (dia a dia), classe, região, emitente, analítico (todos os produtos), cobrança, checkout, origem de venda.",
    passos: [
      "Acesse a rotina <strong>146</strong> e informe filial e período de venda.",
      "Escolha se considera todos os pedidos, apenas faturados, ou apenas não faturados.",
      "Marque opções: desconsiderar ST/IPI/repasse/outras despesas, exibir resumo por departamento, valores antes de verbas, incluir vendas TV10 (transferência).",
      "Pesquise e navegue pelos diferentes agrupamentos disponíveis."
    ],
    quando: "Use para uma visão panorâmica de vendas — especialmente útil quando é preciso comparar o mesmo período sob diferentes ângulos (por região, por supervisor, evolução diária) sem trocar de rotina.",
    inputs: ["Filial, período de venda, filtros de faturamento"],
    outputs: ["Resumo de vendas em múltiplos agrupamentos disponíveis na mesma consulta"],
    dicas: ["<strong>Atenção:</strong> mesmo filtrando por \"apenas faturados\" ou \"apenas não faturados\", o período informado sempre se refere à data de <strong>emissão do pedido</strong>, não à data de faturamento — isso pode gerar confusão ao comparar com relatórios que usam data de faturamento (como a rotina 111)."],
    fonte: "https://www.youtube.com/watch?v=1muVuUxaDu0",
    tdn: null
  },
  {
    numero: "111", nome: "Resumo do Faturamento", nivel: "PROFESSIONAL", categoria: "relatorios_gerenciais", icon: "clipboard",
    summ: "Acompanha o faturamento por múltiplos agrupadores (cobrança, comprador, fornecedor, praça, produto), cruzando com metas das rotinas 353/341.",
    oque: "Ferramenta importante para acompanhar o <strong>faturamento</strong> da empresa num período, com diversos agrupadores: cobrança, comprador, fornecedor, praça, produto, entre outros.",
    passos: [
      "Acesse a rotina <strong>111</strong> e informe filial, período de faturamento e tipo de venda.",
      "Configure deduções (devoluções, ST, bonificação para custo financeiro, repasse PIS, fundo de combate à pobreza) e opções de cálculo: percentual de lucro sobre venda líquida (padrão é sobre venda bruta), incluir transferências, considerar devoluções nas vendas TV8.",
      "Pesquise e navegue pelos agrupadores disponíveis à esquerda da tela."
    ],
    quando: "Use para acompanhar faturamento cruzado com metas — as metas exibidas aqui vêm das rotinas 353 ou 341, dando uma visão de atingimento diretamente no relatório de faturamento.",
    inputs: ["Filial, período de faturamento, tipo de venda", "Deduções e forma de cálculo do percentual de lucro"],
    outputs: ["Resumo de faturamento por múltiplos agrupadores, com comparação de meta"],
    dicas: ["Diferente do resumo de vendas (rotina 146), este usa <strong>data de faturamento</strong> — não confunda os dois relatórios ao comparar números entre eles."],
    fonte: "https://www.youtube.com/watch?v=VZnZtAB49Vc",
    tdn: null
  },
  {
    numero: "151", nome: "Resumo de Devolução de Clientes", nivel: "PROFESSIONAL", categoria: "relatorios_gerenciais", icon: "undo",
    summ: "Relatórios de devolução agrupados por supervisor/RCA e por motivo, distinguindo devoluções bonificadas, normais, avulsas e de troca.",
    oque: "Apresenta diversos relatórios sobre <strong>devoluções</strong> realizadas num período.",
    passos: [
      "Acesse a rotina <strong>151</strong> e informe o período de devolução.",
      "Marque as opções desejadas: listar só devoluções bonificadas, só normais, desconsiderar valor de tabela para bonificações, só avulsas, considerar devolução TV8, incluir transferências TV10, considerar devolução de troca.",
      "Pesquise — na aba \"Supervisor/RCA\", veja devoluções agrupadas por supervisor (com quebra por RCA): quantidade de NFs, valor total, peso total, outras despesas.",
      "Emita também o relatório por motivo de devolução, cruzando supervisor, RCA e motivo."
    ],
    quando: "Use para análise de devoluções por equipe de venda ou por motivo — identificar se um supervisor/RCA específico concentra mais devoluções, ou se um motivo é recorrente.",
    inputs: ["Período de devolução, tipo de devolução a considerar"],
    outputs: ["Relatório de devoluções por supervisor/RCA e/ou por motivo"],
    dicas: ["Separe devoluções bonificadas das normais ao analisar impacto financeiro — bonificadas não representam perda de receita da mesma forma que devoluções de venda paga."],
    fonte: "https://www.youtube.com/watch?v=ZTxwLohjlYg",
    tdn: null
  },
  {
    numero: "120", nome: "Resumo de Inadimplência", nivel: "PROFESSIONAL", categoria: "relatorios_gerenciais", icon: "clipboard",
    summ: "Analisa inadimplência com opção de considerar a estrutura de equipe (RCA/supervisor) vigente no momento da venda, ou a atual.",
    oque: "Ferramenta de gestão financeira para acompanhar e analisar a <strong>inadimplência</strong>, com um recurso importante: o campo \"buscar dados da movimentação\", que decide se o relatório considera a estrutura de equipe (RCA/supervisor) vigente <strong>no momento da venda</strong> ou a estrutura <strong>atual</strong> — relevante quando há mudança de equipe entre a venda e a análise.",
    passos: [
      "Acesse a rotina <strong>120</strong> e informe o período de vencimento (obrigatório) — a filial é opcional (em branco, considera todas).",
      "Marque \"buscar dados da movimentação\" se quiser que o relatório reflita a estrutura de equipe do momento da venda, não a atual.",
      "Escolha o relatório desejado entre as opções disponíveis e emita."
    ],
    quando: "Use regularmente para monitorar inadimplência — e ative \"buscar dados da movimentação\" especificamente quando precisar de análises históricas fiéis à estrutura de equipe da época da venda (ex.: apuração de comissão retroativa).",
    inputs: ["Período de vencimento (obrigatório)", "Filial (opcional)", "Buscar dados da movimentação (sim/não)"],
    outputs: ["Relatório de inadimplência, refletindo a estrutura de equipe escolhida"],
    dicas: ["Se um relatório de inadimplência parecer atribuir vendas ao supervisor \"errado\", verifique se o RCA mudou de equipe depois da venda — o campo \"buscar dados da movimentação\" resolve exatamente esse tipo de aparente inconsistência."],
    fonte: "https://www.youtube.com/watch?v=xVshogn4dRo",
    tdn: null
  },
  {
    numero: "139", nome: "Fluxo de Caixa Sintético", nivel: "PROFESSIONAL", categoria: "relatorios_gerenciais", icon: "trendUp",
    summ: "Projeta a posição de caixa futura, com previsão por dias corridos/úteis, percentual estimado de inadimplência e integração com dias de fluxo da cobrança.",
    oque: "Gera o <strong>fluxo de caixa</strong> da empresa, permitindo previsibilidade da posição de caixa ao longo do tempo — apoia diretamente decisões financeiras.",
    passos: [
      "Acesse a rotina <strong>139</strong> e informe filial(is) e período (por padrão, começa hoje e vai 30 dias à frente).",
      "Escolha se os dias de fluxo são corridos ou úteis (conforme cadastro de dias úteis do sistema).",
      "Note a integração com a rotina 522: cobranças com \"dias de fluxo\" parametrizados (ex.: cheque pré-datado com 2 dias) têm essa data ajustada apenas para <strong>exibição</strong> no fluxo — sem alterar a data de vencimento real do título.",
      "Filtre lançamentos de contas a pagar por tipo (provisão, confirmado, ambos), escolha totalização diária ou semanal, e o tipo de relatório (sintético ou analítico).",
      "Informe um percentual estimado de inadimplência, se desejar que o sistema já abata esse percentual dos títulos a receber projetados."
    ],
    quando: "Use regularmente para planejamento financeiro de curto/médio prazo — a estimativa de inadimplência ajuda a tornar a projeção mais realista do que simplesmente somar todos os títulos a receber pelo valor cheio.",
    inputs: ["Filial(is), período, tipo de dias (corridos/úteis)", "Percentual estimado de inadimplência"],
    outputs: ["Fluxo de caixa projetado, sintético ou analítico, diário ou semanal"],
    dicas: ["O ajuste de \"dias de fluxo\" da rotina 522 só afeta a posição visual no relatório — não mexe na data de vencimento real do título, então não é preciso se preocupar com efeito colateral em outras rotinas financeiras."],
    fonte: "https://www.youtube.com/watch?v=CysxOTK2ASU",
    tdn: null
  },
  {
    numero: "124", nome: "Balancete Gerencial", nivel: "PROFESSIONAL", categoria: "relatorios_gerenciais", icon: "book",
    summ: "DRE gerencial disponível sem esperar o fechamento contábil do mês, com receitas/despesas por conta gerencial e comparação com orçamento.",
    oque: "Apresenta o <strong>resultado</strong> da empresa num período — não é uma DRE contábil formal, mas uma ferramenta <strong>gerencial</strong> com a grande vantagem de não depender do fechamento contábil do mês.",
    passos: [
      "Acesse a rotina <strong>124</strong> e informe filial (obrigatória), regime de apuração (caixa ou competência) e o período de faturamento.",
      "Analise a área de <strong>despesas operacionais</strong>: lançamentos das contas gerenciais dos grupos 200 a 900, com valor realizado, previsto (lançado mas não baixado), orçado (informado na rotina 755) e o percentual já utilizado do orçamento.",
      "Veja também o percentual de cada grupo em relação às despesas totais, ao faturamento e ao CMV.",
      "Dê duplo clique num grupo para ver o detalhamento analítico por conta gerencial individual dentro dele."
    ],
    quando: "Use quando precisar de uma visão de resultado <strong>antes</strong> do fechamento contábil oficial — útil para acompanhamento gerencial mensal sem esperar os prazos do departamento contábil.",
    inputs: ["Filial, regime de apuração, período de faturamento"],
    outputs: ["Balancete gerencial com receitas, despesas, orçado × realizado, por grupo e conta"],
    dicas: ["Compare o percentual de orçamento já utilizado por grupo de conta regularmente — é um alerta antecipado de desvio de despesa antes do fechamento formal do mês."],
    fonte: "https://www.youtube.com/watch?v=eiNmWhvEw34",
    tdn: null
  },
  {
    numero: "117", nome: "Boletim Financeiro", nivel: "PROFESSIONAL", categoria: "relatorios_gerenciais", icon: "landmark",
    summ: "Visão financeira tipo balanço (ativo/passivo/patrimônio líquido) sem ser um balanço patrimonial contábil formal — drill-down até o título individual.",
    oque: "Apresenta uma visão financeira da empresa <strong>semelhante</strong> a um balanço patrimonial (ativo à esquerda, passivo à direita, patrimônio líquido) — mas <strong>não é</strong> um balanço patrimonial contábil formal (essa função pertence ao módulo contábil). Assim como a rotina 124 não é a DRE contábil, a 117 permite essa visualização financeira sem depender do fechamento do balanço.",
    passos: [
      "Acesse a rotina <strong>117</strong> e informe os filtros necessários.",
      "Explore a conta \"Contas a Receber\": recebíveis agrupados por código de cobrança — dê duplo clique numa cobrança para ver os clientes, e duplo clique num cliente para ver os títulos em carteira (filial, duplicata, RCA, carregamento, vencimento, dias em atraso, valor).",
      "Explore \"Contas a Receber de Fornecedor\": verbas agrupadas por fornecedor — duplo clique mostra o relatório de verbas daquele fornecedor.",
      "Explore \"Conta de Estoque\": produtos agrupados por departamento, com custo real + ICMS, percentual de participação e percentual de avaria; inclui também estoque consignado."
    ],
    quando: "Use para uma visão financeira ampla e navegável (drill-down) — do resumo por conta até o título ou verba individual — sem esperar o fechamento do balanço patrimonial contábil oficial.",
    inputs: ["Filtros de filial/período"],
    outputs: ["Boletim financeiro com estrutura tipo balanço, navegável até o nível de título/verba individual"],
    dicas: ["Ao apresentar a 117 para alguém de fora da operação, deixe claro que não é o balanço patrimonial contábil oficial — a semelhança visual pode gerar confusão sobre qual documento é o formalmente válido para fins contábeis."],
    fonte: "https://www.youtube.com/watch?v=0WIW33ZrIE4",
    tdn: null
  },
  {
    numero: "—", nome: "Conceitos Gerais e Cadastros Básicos do Módulo Contábil", nivel: "PROFESSIONAL", categoria: "modulo_contabil", icon: "book",
    summ: "Introdução ao módulo contábil (módulo 21): traz para a contabilidade as informações já existentes no ERP (entrada, saída, transferência, financeiro).",
    oque: "O <strong>módulo contábil</strong> (módulo 21 do Winthor) faz a gestão do processo contábil, reunindo e organizando informações que já existem no ERP — entrada de mercadoria, saída, transferência, financeiro — para atender às obrigações contábeis, sem duplicar o trabalho de digitação.",
    passos: [
      "Acesse o módulo 21 e comece pelo <strong>cadastro de contador</strong>: nome, CRC, data de validade, UF e demais dados do profissional responsável.",
      "A partir daqui, o processo segue pela configuração do exercício (rotina 2106), regras de contabilização (2129), validação/integração (2130/2131) e lançamentos (2107) — cada uma tratada em rotinas específicas."
    ],
    quando: "Use como ponto de partida ao implantar o módulo contábil — o cadastro de contador é o primeiro passo antes de qualquer configuração de exercício ou regra.",
    inputs: ["Dados do contador responsável"],
    outputs: ["Base cadastral do módulo contábil pronta para a configuração do exercício"],
    dicas: ["O módulo contábil não substitui um sistema contábil dedicado — ele organiza e prepara os dados do ERP para alimentar a contabilidade de forma estruturada."],
    fonte: "https://www.youtube.com/watch?v=vNWbKyhvN8c",
    tdn: null
  },
  {
    numero: "2106", nome: "Configuração de Exercício Contábil", nivel: "PROFESSIONAL", categoria: "modulo_contabil", icon: "gear",
    summ: "Configura o exercício contábil do ano, vinculando grupo, plano de contas, contador, representante legal e as filiais/empresas participantes.",
    oque: "Configura o <strong>exercício</strong> (ano contábil) do módulo — a base sobre a qual todas as regras e lançamentos daquele ano serão processados.",
    passos: [
      "Acesse a rotina <strong>2106</strong> e clique em \"Incluir\".",
      "Informe o exercício (ano), o código do grupo (nome do grupo econômico da empresa), o código do plano de contas, o contador cadastrado e o representante legal.",
      "Defina como o saldo será exibido (ex.: débito e crédito).",
      "Selecione as empresas (matriz e filiais) que participam desse exercício — é possível ter várias matrizes dentro do mesmo grupo para efeito de contabilização, se for o caso."
    ],
    quando: "Use ao iniciar cada novo exercício contábil (geralmente anual), ou na implantação inicial do módulo.",
    inputs: ["Exercício (ano), grupo, plano de contas, contador, representante legal", "Empresas/filiais participantes"],
    outputs: ["Exercício contábil configurado, base para as regras (2129) e lançamentos (2107)"],
    dicas: ["É possível agrupar várias matrizes/filiais dentro do mesmo grupo para fins de contabilização consolidada — útil para holdings com múltiplas empresas."],
    fonte: "https://www.youtube.com/watch?v=sFMRJw2ei9k",
    tdn: null
  },
  {
    numero: "2129", nome: "Cadastrar Regras de Contabilização", nivel: "PROFESSIONAL", categoria: "modulo_contabil", icon: "edit",
    summ: "Cria as regras que buscam informações do ERP (por exemplo, CFOP) e as transformam em lançamentos de débito/crédito contábeis.",
    oque: "Cadastra as <strong>regras de contabilização</strong> — definem como um evento do ERP (ex.: entrada de mercadoria) se transforma em lançamento contábil de débito e crédito.",
    passos: [
      "Acesse a rotina <strong>2129</strong>, escolha o fato gerador (ex.: entrada de mercadoria) e clique em \"Avançar\".",
      "Dê um nome à regra (ex.: \"revenda de mercadoria\"), informe o plano de contas e o tipo de agrupamento — <strong>individual</strong> é a boa prática (em vez de diário ou mensal).",
      "Marque a regra como ativa e selecione as filiais às quais ela se aplica (uma, várias ou todas do grupo).",
      "Informe os filtros que trazem a informação do ERP para a contabilidade — por exemplo, códigos fiscais de operação (CFOP) específicos."
    ],
    quando: "Use para cada tipo de evento contábil que precisa ser automatizado — cada regra amarra um fato gerador do ERP a um lançamento de débito/crédito específico.",
    inputs: ["Fato gerador, nome e plano de contas da regra", "Filtros de origem (ex.: CFOP), filiais aplicáveis"],
    outputs: ["Regra de contabilização cadastrada, pronta para ser processada na rotina 2130/2131"],
    dicas: ["Prefira o agrupamento individual — facilita a rastreabilidade de cada lançamento até sua origem no ERP, em vez de um lançamento consolidado diário ou mensal."],
    fonte: "https://www.youtube.com/watch?v=5tWCprddQlg",
    tdn: null
  },
  {
    numero: "2131", nome: "Validar e Gerar Contabilização (Integração Contábil)", nivel: "PROFESSIONAL", categoria: "modulo_contabil", icon: "checkSquare",
    summ: "Processa as regras cadastradas na 2129, trazendo os lançamentos para dentro do módulo contábil (também referida no treinamento como rotina 2130).",
    oque: "Rotina de <strong>integração contábil</strong> — processa e valida as regras criadas na rotina 2129, efetivamente trazendo os lançamentos do ERP para dentro do módulo contábil.",
    passos: [
      "Acesse a rotina e informe a filial (com opção de trazer dados consolidados da empresa).",
      "Informe o período e a regra a processar.",
      "Clique em \"Gerar\" — o sistema mostra o que foi ou não contabilizado; um lançamento com débito e crédito \"batendo\" indica que a regra está correta e pronta.",
      "Use as rotinas de apoio de validação (integração contábil × fiscal, dentro das rotinas do módulo fiscal) para conferir se o que está sendo trazido é realmente o esperado."
    ],
    quando: "Use após cadastrar ou ajustar regras na rotina 2129, para efetivamente gerar os lançamentos contábeis a partir delas — normalmente de forma periódica (ex.: mensal), conforme o agrupamento configurado.",
    inputs: ["Filial, período, regra a processar"],
    outputs: ["Lançamentos contábeis gerados, disponíveis para consulta/conciliação na rotina 2107"],
    dicas: ["Um lançamento onde débito e crédito se anulam é o sinal de que a regra está correta — se não bater, revise os filtros da regra na 2129 antes de assumir que é um problema de dados."],
    fonte: "https://www.youtube.com/watch?v=ZzFLHqGsJzs",
    tdn: null
  },
  {
    numero: "2107", nome: "Lançamentos Contábeis", nivel: "PROFESSIONAL", categoria: "modulo_contabil", icon: "fileText",
    summ: "Gerencia os lançamentos já trazidos do ERP: conciliação, desconciliação, impressão, inclusão, edição e exclusão.",
    oque: "Gerencia os <strong>lançamentos contábeis</strong> que já vieram do ERP através do processamento das regras (rotina 2129/2130).",
    passos: [
      "Acesse a rotina <strong>2107</strong> e navegue pelos lançamentos organizados por ano/exercício.",
      "Selecione dois ou mais lançamentos que devem se anular (ex.: débito e crédito da mesma operação) e clique em \"Conciliar\" — eles ficam destacados (ex.: em azul).",
      "Use \"Desconciliar\" para desfazer uma conciliação já feita.",
      "Use as opções de inclusão, edição e exclusão para lançamentos manuais avulsos."
    ],
    quando: "Use como rotina operacional do dia a dia contábil — conciliar lançamentos automáticos trazidos do ERP e complementar com lançamentos manuais quando necessário.",
    inputs: ["Lançamentos contábeis (automáticos ou manuais)"],
    outputs: ["Lançamentos conciliados, editados ou excluídos, conforme a operação"],
    dicas: ["Lançamentos de anos diferentes ficam organizados separadamente — confirme que está no exercício certo antes de procurar um lançamento que \"desapareceu\"."],
    fonte: "https://www.youtube.com/watch?v=E4B4uYlerZU",
    tdn: null
  },
  {
    numero: "2127", nome: "Importação de Dados do Módulo Contábil", nivel: "PROFESSIONAL", categoria: "modulo_contabil", icon: "database",
    summ: "Importa dados de sistema legado para o módulo contábil via layout específico — históricos, plano de contas, lançamentos, centro de custos, saldos iniciais.",
    oque: "Importa dados provenientes de um sistema legado (ou de outra fonte) para dentro do módulo contábil, evitando lançamentos manuais na implantação.",
    passos: [
      "Acesse a rotina <strong>2127</strong> e escolha o tipo de dado a importar: históricos (vindos do cadastro de histórico), plano de contas, lançamentos contábeis, centro de custos, ou saldos iniciais.",
      "Prepare o arquivo seguindo o layout exigido pela rotina (ordem de colunas específica — por exemplo, para plano de contas: código analítico, código reduzido, entre outros campos, na ordem definida).",
      "Carregue o arquivo e processe a importação."
    ],
    quando: "Use principalmente na implantação do módulo contábil, para trazer o histórico de um sistema anterior sem precisar digitar tudo manualmente.",
    inputs: ["Arquivo no layout exigido (plano de contas, lançamentos, centro de custos, saldos iniciais ou históricos)"],
    outputs: ["Dados importados para o módulo contábil, prontos para uso"],
    dicas: ["Siga rigorosamente a ordem de colunas do layout exigido — um arquivo fora de ordem é a causa mais comum de erro de importação."],
    fonte: "https://www.youtube.com/watch?v=TzgxdXoRCSg",
    tdn: null
  },
  {
    numero: "—", nome: "Emitir Livro Razão, Balancete e Balanço Patrimonial", nivel: "PROFESSIONAL", categoria: "modulo_contabil", icon: "clipboard",
    summ: "Três rotinas com a mesma interface visual, cada uma voltada a um relatório contábil formal diferente — mudam filtros e finalidade, não o layout.",
    oque: "O módulo contábil oferece três rotinas de relatório com a <strong>mesma interface</strong>, mas finalidades diferentes: <strong>balancete</strong>, <strong>livro razão</strong> e <strong>balanço patrimonial</strong>.",
    passos: [
      "Acesse a rotina correspondente e busque o código da empresa.",
      "Informe data inicial e final, e filtre por grupo de contas ou outro critério disponível.",
      "Escolha entre os diferentes modelos de balancete disponíveis (a rotina oferece opções de visualização).",
      "Repita o processo nas rotinas de livro razão e balanço patrimonial — a mecânica de uso é a mesma, só a finalidade do relatório muda."
    ],
    quando: "Use para gerar os documentos contábeis formais — diferente da rotina 124 (balancete gerencial), estes são os relatórios contábeis propriamente ditos, alimentados pelos lançamentos já conciliados no módulo.",
    inputs: ["Empresa, período, filtros de conta/grupo"],
    outputs: ["Balancete, livro razão ou balanço patrimonial, conforme a rotina utilizada"],
    dicas: ["Como as três rotinas têm a mesma aparência, confirme sempre qual delas você está usando antes de entregar o relatório — é fácil confundir uma pela outra à primeira vista."],
    fonte: "https://www.youtube.com/watch?v=oMEYfdSwdqs",
    tdn: null
  },
  {
    numero: "2122", nome: "Gerador de Demonstrativos (DRE, DFC, DMPL, DLPA)", nivel: "PROFESSIONAL", categoria: "modulo_contabil", icon: "layers",
    summ: "Monta a estrutura de demonstrativos contábeis formais — DMPL e DLPA exigem configuração prévia de contas de lucro/prejuízo na rotina 2104.",
    oque: "Permite criar demonstrativos contábeis: <strong>DRE</strong>, <strong>DFC</strong>, <strong>DMPL</strong> e <strong>DLPA</strong>. As duas últimas exigem uma configuração prévia na rotina 2104 (plano de contas), definindo as contas de lucro e prejuízo.",
    passos: [
      "Para DMPL/DLPA: acesse a rotina 2104 (plano de contas) e, na aba correspondente, defina as contas de lucro e prejuízo.",
      "Acesse a rotina <strong>2122</strong> e clique no botão de estrutura (os demais botões são de impressão).",
      "Filtre ou busque demonstrativos já existentes na parte superior.",
      "Na parte inferior, crie a estruturação: escolha o tipo (ex.: DRE), busque o código da empresa, informe a descrição.",
      "Monte a estrutura com grupos e totalizadores na parte superior, e contas/valores manuais na parte inferior."
    ],
    quando: "Use para montar os principais demonstrativos financeiros formais da empresa — a estruturação é feita uma vez e reutilizada nas emissões periódicas.",
    inputs: ["Tipo de demonstrativo (DRE/DFC/DMPL/DLPA)", "Estrutura de grupos, totalizadores e contas"],
    outputs: ["Demonstrativo estruturado, disponível para emissão/impressão"],
    dicas: ["Configure as contas de lucro/prejuízo na rotina 2104 antes de tentar montar DMPL ou DLPA — sem essa configuração prévia, esses dois demonstrativos específicos não funcionam corretamente."],
    fonte: "https://www.youtube.com/watch?v=2ttsoFU_wBE",
    tdn: null
  },
  {
    numero: "565", nome: "Vincular Conta Contábil (Código Reduzido)", nivel: "PROFESSIONAL", categoria: "modulo_contabil", icon: "link",
    summ: "Liga o código reduzido do plano de contas (rotina 2104) à conta gerencial (rotina 570) e aos cadastros de banco/moeda, simplificando a vinculação contábil.",
    oque: "Embora não sejam rotinas do módulo contábil propriamente dito, as rotinas 570 (conta gerencial) e 565 (bancos e moedas) estão diretamente ligadas ao processo contábil — através delas se vincula a conta contábil ao <strong>código reduzido</strong> cadastrado na rotina 2104.",
    passos: [
      "Consulte a rotina 2104 (plano de contas) para localizar o código reduzido de uma conta — um código auxiliar mais curto que facilita a vinculação (ex.: código \"5\" em vez do código analítico completo da conta Caixa).",
      "Acesse a rotina <strong>565</strong> (ou a 570, para conta gerencial) e vincule o código reduzido correspondente à conta gerencial/banco/moeda do ERP."
    ],
    quando: "Use ao configurar a ponte entre o plano de contas contábil e as contas gerenciais/bancos do ERP — pré-requisito para que os lançamentos automáticos (regras da 2129) encontrem a conta contábil correta.",
    inputs: ["Código reduzido (rotina 2104)", "Conta gerencial, banco ou moeda a vincular"],
    outputs: ["Vínculo estabelecido entre a estrutura contábil e a estrutura gerencial do ERP"],
    dicas: ["O código reduzido existe tanto no lado contábil quanto no gerencial — pense nele como um \"apelido\" curto que evita trabalhar com códigos analíticos longos no dia a dia."],
    fonte: "https://www.youtube.com/watch?v=whFTMJT93vg",
    tdn: null
  },
  {
    numero: "—", nome: "Conceitos Gerais e Tipos de Importação", nivel: "PROFESSIONAL", categoria: "modulo_importacao", icon: "book",
    summ: "Introdução ao módulo de importação: desembaraço aduaneiro e emissão de nota fiscal para retirada da mercadoria no porto, nos três modelos de importação.",
    oque: "O módulo de importação cuida do <strong>desembaraço aduaneiro</strong> e da emissão da nota fiscal para retirada da mercadoria no porto. Existem três modelos: <strong>importação por conta e ordem de terceiros</strong> (uma trading desembaraça e entrega os produtos já nacionalizados, com a NF pronta), <strong>importação por encomenda</strong> e <strong>importação por conta própria</strong>.",
    passos: [
      "Identifique qual dos três modelos de importação a empresa utiliza — isso define o quanto do processo de desembaraço acontece dentro do Winthor versus terceirizado a uma trading.",
      "Todo o conteúdo do módulo de importação no Winthor trata especificamente desses fluxos — outras formas de desembaraço fora desse escopo exigem tratamento à parte."
    ],
    quando: "Use este entendimento como base antes de operar qualquer rotina específica do módulo (3010, 3011, 3015 etc.) — o modelo de importação escolhido pela empresa muda o quanto de trabalho manual é necessário dentro do sistema.",
    inputs: ["Modelo de importação adotado pela empresa"],
    outputs: ["Entendimento do fluxo geral, base para as rotinas operacionais do módulo"],
    dicas: ["Na importação por conta e ordem de terceiros, a trading já entrega os produtos nacionalizados com NF pronta — é o modelo com menos trabalho manual dentro do Winthor."],
    fonte: "https://www.youtube.com/watch?v=u-YNjiDkvRU",
    tdn: null
  },
  {
    numero: "3011", nome: "Cadastrar Vias de Transporte e Portos", nivel: "PROFESSIONAL", categoria: "modulo_importacao", icon: "truck",
    summ: "Cadastro básico de como a mercadoria chega (via marítima, aérea etc.) e por qual porto/aeroporto é desembaraçada.",
    oque: "Cadastro básico do módulo de importação: <strong>vias de transporte</strong> (como a mercadoria chega — ex.: marítima) e <strong>portos/aeroportos</strong> (onde é desembaraçada).",
    passos: [
      "Acesse a rotina <strong>3011</strong> para cadastrar a via de transporte (ex.: marítima) e grave.",
      "Cadastre também portos e aeroportos: informe porto de origem e de destino/chegada — boa prática incluir os dois, embora a validação da SEFAZ considere principalmente o de destino.",
      "Inclua as informações pertinentes (ex.: Porto de Santos, Porto de Suape, Distrito Anápolis como porto secundário) e grave."
    ],
    quando: "Use na implantação do módulo de importação, cadastrando as vias e portos que a empresa efetivamente utiliza.",
    inputs: ["Tipo de via de transporte", "Dados dos portos/aeroportos de origem e destino"],
    outputs: ["Vias e portos cadastrados, disponíveis para uso no pedido master (rotina 3010)"],
    dicas: ["Cadastre o porto de origem mesmo sabendo que a validação da SEFAZ foca no de destino — é uma boa prática para documentação completa do processo."],
    fonte: "https://www.youtube.com/watch?v=mkOmRYIfjjw",
    tdn: null
  },
  {
    numero: "3014", nome: "Cadastrar Despesas de Importação", nivel: "PROFESSIONAL", categoria: "modulo_importacao", icon: "creditCard",
    summ: "Cadastra os tipos de despesa que compõem o custo de importação (frete, seguro, capatasia, entre outras), usados no fechamento de custo.",
    oque: "Cadastra os tipos de <strong>despesas de importação</strong> que entram na composição do custo do produto nacionalizado — como frete internacional, seguro e capatasia, mencionados na composição de custo vista no fechamento do ciclo de importação (rotina 3010, tipo I).",
    passos: [
      "Acesse a rotina <strong>3014</strong> e cadastre os tipos de despesa relevantes para o processo de importação da empresa.",
      "Essas despesas ficam disponíveis para lançamento durante o processo de importação, compondo o custo final do produto."
    ],
    quando: "Use na implantação do módulo, cadastrando as categorias de despesa que a empresa efetivamente incorre em suas importações — a composição de custo posterior (rotina 3010/3015) depende desses tipos já estarem cadastrados.",
    inputs: ["Tipos de despesa de importação"],
    outputs: ["Despesas cadastradas, disponíveis para lançamento no fechamento do ciclo de importação"],
    dicas: ["Cadastre com antecedência todos os tipos de despesa que aparecem regularmente nos processos de importação da empresa — evita ter que parar o fechamento de custo no meio para cadastrar um tipo faltante."],
    fonte: "https://www.youtube.com/watch?v=qYvh4wSS0OE",
    tdn: null
  },
  {
    numero: "3015", nome: "Espelho de Nota Fiscal de Importação", nivel: "PROFESSIONAL", categoria: "modulo_importacao", icon: "fileText",
    summ: "Imprime as notas do processo de importação (tipos N, F, I, P) com memória de cálculo detalhada da composição de custo.",
    oque: "Emite o <strong>espelho</strong> das notas fiscais geradas pelo processo de importação, cobrindo os tipos <strong>N</strong> (nota contábil), <strong>F</strong> (transporte), <strong>I</strong> (fechamento do ciclo de importação) e <strong>P</strong>.",
    passos: [
      "Acesse a rotina <strong>3015</strong> e filtre pelo tipo de entrada desejado (N, F, I, P ou todos).",
      "Clique em \"Pesquisar\" e informe o período (ex.: hoje).",
      "Selecione uma nota para ver a <strong>memória de cálculo</strong>: estoque contábil, custo atual, custo anterior e o detalhamento de como o custo foi composto."
    ],
    quando: "Use para conferência e auditoria da composição de custo de qualquer nota do processo de importação — a memória de cálculo é essencial para entender exatamente de onde vem o custo final do produto nacionalizado.",
    inputs: ["Tipo de entrada (N/F/I/P), período"],
    outputs: ["Espelho da nota com memória de cálculo detalhada da composição de custo"],
    dicas: ["Use a memória de cálculo sempre que precisar validar ou explicar por que o custo final de um produto importado ficou num determinado valor — ela detalha cada componente somado."],
    fonte: "https://www.youtube.com/watch?v=rP_yRhPk29I",
    tdn: null
  },
  {
    numero: "3004", nome: "Sugestão de Compra de Importação", nivel: "PROFESSIONAL", categoria: "modulo_importacao", icon: "dollar",
    summ: "Sugestão de compra específica para produtos importados, com cotação de moeda e simulação de precificação incluindo frete, seguro e capatasia.",
    oque: "Funciona como a sugestão de compra do processo nacional (rotina 220), mas voltada para <strong>produtos importados</strong>, considerando a cotação de moeda estrangeira.",
    passos: [
      "Acesse a rotina <strong>3004</strong> e filtre por fornecedor e demais critérios (incluir fora de linha, etc.).",
      "Informe a cotação da moeda a ser considerada.",
      "Clique em \"Pesquisar\" para trazer os produtos a analisar.",
      "Selecione os produtos e clique em \"Precificar\" ou \"Aplicar Preço Sugerido\" — a tela de precificação permite simular frete, seguro, capatasia e outros componentes de custo, além de consultar giro e últimas entradas."
    ],
    quando: "Use para planejar novas compras de importação, simulando o efeito da cotação de moeda e dos custos de importação no preço final antes de negociar com o fornecedor estrangeiro.",
    inputs: ["Fornecedor, cotação de moeda", "Produtos a analisar"],
    outputs: ["Sugestão de compra de importação, com simulação de precificação"],
    dicas: ["A tela de precificação replica atalhos úteis da rotina 220/201 (giro, últimas entradas) — vale explorar esses atalhos mesmo dentro do fluxo de importação."],
    fonte: "https://www.youtube.com/watch?v=qr2LgDRrD4g",
    tdn: null
  },
  {
    numero: "3017", nome: "Relatórios de Importação", nivel: "PROFESSIONAL", categoria: "modulo_importacao", icon: "clipboard",
    summ: "Relatórios de tempo, posição e saldo em aberto do controle de embarque — cruza o que foi pedido com o que foi entregue.",
    oque: "Reúne relatórios do processo de importação: <strong>tempo de importação</strong>, <strong>posição de importação</strong> e <strong>saldos em aberto no controle de embarque</strong>.",
    passos: [
      "Acesse a rotina <strong>3017</strong> e preencha os filtros necessários na parte superior.",
      "Escolha o tipo de relatório na parte inferior: tempo de importação (controle de embarque, produto, data de emissão, tempo — depende de configuração feita na rotina 202), posição de importação (a partir do controle de embarque, invoice e produto), ou saldos em aberto (pedido × entregue × saldo).",
      "Clique em \"Imprimir\"."
    ],
    quando: "Use para acompanhar prazos e status de processos de importação em andamento — o relatório de saldos em aberto é especialmente útil para saber o que já foi nacionalizado (NF emitida) e o que ainda está pendente.",
    inputs: ["Filtros do processo de importação", "Tipo de relatório desejado"],
    outputs: ["Relatório de tempo, posição ou saldo em aberto do processo de importação"],
    dicas: ["O relatório de tempo de importação só funciona corretamente se a configuração correspondente estiver feita no cadastro de fornecedor (rotina 202) — confirme isso antes de estranhar dados ausentes."],
    fonte: "https://www.youtube.com/watch?v=UBTFnqKr-O0",
    tdn: null
  },
  {
    numero: "3007", nome: "Cancelamento de Nota de Importação", nivel: "PROFESSIONAL", categoria: "modulo_importacao", icon: "xCircle",
    summ: "Cancela notas do processo de importação respeitando a ordem de dependência entre os tipos N, F e I — e o prazo legal de cancelamento de cada estado.",
    oque: "Cancela notas fiscais geradas pelo processo de importação, respeitando <strong>prazos legais de cancelamento por estado</strong> e a ordem de dependência entre os tipos de nota.",
    passos: [
      "Acesse a rotina <strong>3007</strong> e localize a nota a cancelar.",
      "Tente cancelar a nota tipo N — se houver uma nota tipo F vinculada, o sistema exige que essa seja cancelada primeiro.",
      "Cancele primeiro a tipo F (transporte), depois a tipo N (contábil), respeitando a ordem de dependência entre elas.",
      "Para tipo I (fechamento de ciclo), o cancelamento é processual, já que se trata de uma \"outra entrada\" (OE)."
    ],
    quando: "Use com atenção ao prazo — como o processo de importação é mais longo (a mercadoria pode levar dias para chegar ao CD depois da emissão da nota), é fácil perder o prazo legal de cancelamento se a correção não for rápida.",
    inputs: ["Nota a cancelar (respeitando ordem N/F/I)"],
    outputs: ["Nota(s) canceladas, na ordem de dependência correta"],
    dicas: ["Se o cancelamento da nota tipo N for recusado, é sinal de que existe uma tipo F vinculada — cancele-a primeiro em vez de tentar contornar a mensagem."],
    fonte: "https://www.youtube.com/watch?v=o3YhjraHQIg",
    tdn: null
  },
  {
    numero: "3010", nome: "Gerenciar Importação (Pedido Master, Embarque e Recebimento)", nivel: "PROFESSIONAL", categoria: "modulo_importacao", icon: "filePlus",
    summ: "Conduz todo o processo de desembaraço: pedido master ao fornecedor estrangeiro, controle de embarque e recebimento/nacionalização da mercadoria.",
    oque: "Rotina central do módulo, com três etapas: <strong>opção 1 — Pedido Master</strong> (solicitação ao fornecedor estrangeiro), <strong>opção 2 — Controle de Embarque</strong>, e <strong>opção 3 — Recebimento de Mercadoria</strong> (o desembaraço propriamente dito).",
    passos: [
      "<strong>Pedido Master (opção 1):</strong> informe filial, número da negociação (administrativo, pode seguir a numeração do fornecedor), número da Proforma e da DI (quando disponíveis) e o fornecedor estrangeiro (cadastrado na rotina 202). Avance para a consulta de produtos — pode usar cálculo de sugestão, equivalências e análise de giro dos últimos meses, de forma parecida com a rotina 220.",
      "<strong>Controle de Embarque (opção 2):</strong> busque o pedido master, informe o despachante (obrigatório), o Incoterm (pode ser alterado na emissão) e a cotação da moeda estrangeira. Selecione os produtos (todos ou item a item) para confirmar o pedido — é possível ajustar tributação e editar itens antes de confirmar, quando bater com a DI.",
      "<strong>Recebimento de Mercadoria (opção 3), tipos N e F:</strong> tipo <strong>N</strong> é a nota contábil (nota-mãe) — alimenta o custo contábil, mas <strong>não</strong> o estoque físico nem o financeiro, já que a mercadoria ainda não foi desembaraçada no porto. Tipo <strong>F</strong> é a nota de transporte, vinculada à N.",
      "<strong>Fechamento de Ciclo (opção 3), tipo I:</strong> nota do tipo \"outras entradas\", que busca a transação da nota tipo F já lançada. Percorra as abas informando guia GNRE/ST (se houver), CT-e do frete nacional (eletrônico — o não eletrônico vai em despesas adicionais) e NFS-e de serviços (também só se eletrônica). Esta etapa finaliza os custos de importação e gera a precificação/processo nacional do produto."
    ],
    quando: "Use como fluxo completo sempre que uma nova importação for processada — do pedido ao fornecedor estrangeiro até a nacionalização final da mercadoria com custo consolidado.",
    inputs: ["Fornecedor estrangeiro, produtos, DI, despachante, cotação de moeda", "Notas tipo N/F já lançadas (para o fechamento tipo I)"],
    outputs: ["Pedido master, controle de embarque e mercadoria nacionalizada com custo de importação consolidado"],
    dicas: ["Não alimente o estoque físico/financeiro antes do desembaraço real no porto — é justamente por isso que a nota tipo N alimenta só o custo contábil, evitando o risco de tratar como disponível uma mercadoria que ainda está retida na alfândega."],
    fonte: "https://www.youtube.com/watch?v=SLwjMCwrGcQ",
    tdn: null
  },
  {
    numero: "2910", nome: "Central de Beneficiamento (Ordem, Requisição e Retorno)", nivel: "PROFESSIONAL", categoria: "central_beneficiamento", icon: "gear",
    summ: "Conduz todo o ciclo de terceirização de industrialização: ordem de beneficiamento, envio da matéria-prima e retorno do produto acabado (notas tipo D e B).",
    oque: "Rotina-coração do módulo de beneficiamento — transforma <strong>matéria-prima</strong> em <strong>produto acabado</strong> através de uma ordem que envia insumos a um fornecedor industrializador e recebe o produto de volta.",
    passos: [
      "Antes de começar, cadastre os produtos na rotina 203 com o tipo de mercadoria correto: matéria-prima ou produto acabado.",
      "Acesse a rotina <strong>2910</strong>, opção \"Ordem\", clique em \"Incluir\", informe filial e o fornecedor industrializador.",
      "Use a opção \"Requisição de Insumos\" para enviar a matéria-prima ao fornecedor — o sistema emite a nota fiscal de remessa de saída.",
      "Aguarde o retorno da mercadoria: o fornecedor normalmente devolve com <strong>duas notas fiscais</strong> — tipo <strong>D</strong> (retorno simbólico, para fins de SPED, que \"mata\" o processo de remessa de matéria-prima no sistema) e tipo <strong>B</strong> (entrada do produto acabado propriamente dito).",
      "Ao lançar a entrada tipo B, o sistema alimenta o estoque e o custo do produto acabado, encaminhando-o para venda."
    ],
    quando: "Use sempre que a empresa terceirizar uma etapa de industrialização — enviando matéria-prima para um fornecedor e recebendo o produto transformado de volta.",
    inputs: ["Fornecedor industrializador, matéria-prima a enviar", "Notas de retorno (tipo D e B)"],
    outputs: ["Nota de remessa de saída (insumos)", "Estoque e custo do produto acabado atualizados após o retorno"],
    dicas: ["O retorno simbólico (tipo D) é o que formalmente \"mata\" o processo de remessa da matéria-prima no sistema — sem lançá-lo, o processo de beneficiamento fica indefinidamente pendente mesmo depois do produto acabado ter chegado."],
    fonte: "https://www.youtube.com/watch?v=iJ4Yp1SIEQw",
    tdn: null
  },
  {
    numero: "2908", nome: "Estruturação de Produto Beneficiado (Composição)", nivel: "PROFESSIONAL", categoria: "central_beneficiamento", icon: "layers",
    summ: "Pré-cadastra a receita/fórmula do produto acabado (quais insumos e em que quantidade), evitando digitar tudo a cada ordem de beneficiamento.",
    oque: "Cadastra a <strong>composição</strong> do produto acabado — quais produtos (e em que quantidade) são necessários para fabricá-lo — evitando digitar essa informação a cada ordem de beneficiamento.",
    passos: [
      "Acesse a rotina <strong>2908</strong> e crie ou edite uma composição.",
      "Informe o nome da composição e o produto que será o produto acabado.",
      "Liste os produtos que compõem esse produto acabado, com suas respectivas quantidades.",
      "Grave — essa estruturação já fica pronta para ser usada na rotina 2910."
    ],
    quando: "Use para todo produto acabado que tenha uma \"receita\" fixa de matéria-prima — assim, ao criar a ordem de beneficiamento na rotina 2910, o sistema já traz os insumos automaticamente.",
    inputs: ["Produto acabado, produtos componentes e suas quantidades"],
    outputs: ["Composição cadastrada, usada automaticamente ao criar ordens de beneficiamento (rotina 2910)"],
    dicas: ["Mantenha a composição atualizada sempre que a receita real do produto mudar — uma composição desatualizada faz a rotina 2910 sugerir quantidades de insumo incorretas."],
    fonte: "https://www.youtube.com/watch?v=SvPOhhAxIvU",
    tdn: null
  },
  {
    numero: "2909", nome: "Consultar Processo de Beneficiamento", nivel: "PROFESSIONAL", categoria: "central_beneficiamento", icon: "clipboard",
    summ: "Consulta ordens, requisições, saídas e retornos de matéria-prima do processo de beneficiamento, com detalhamento de itens, tributação e contas a pagar.",
    oque: "Consulta os processos de beneficiamento já criados — ordens, requisições de insumo, saídas e retornos de matéria-prima.",
    passos: [
      "Acesse a rotina <strong>2909</strong> e filtre por filial, fornecedor, ordem/requisição, ou data de entrada.",
      "Escolha o que consultar: ordem de beneficiamento (com itens e contas a pagar previsto), entrada do produto beneficiado (itens, tributação, contas a pagar, rateio, despesas fora da nota), ou requisição de insumos (com saída e retorno de matéria-prima)."
    ],
    quando: "Use para acompanhar o status de qualquer etapa do processo de beneficiamento — desde a ordem inicial até a entrada final do produto acabado.",
    inputs: ["Filtros de filial/fornecedor/ordem/data"],
    outputs: ["Detalhamento do processo consultado (ordem, requisição, saída ou retorno)"],
    dicas: ["Use esta rotina como ponto único de consulta antes de abrir a 2910 para editar algo — evita abrir a rotina operacional só para checar status."],
    fonte: "https://www.youtube.com/watch?v=Np9loj0azbg",
    tdn: null
  },
  {
    numero: "3407", nome: "Cadastrar Localização e Responsável de Bens", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "mapPin",
    summ: "Cadastra onde cada bem está locado (departamento) e quem é responsável por ele (gerência ou colaborador) — trabalha junto com a rotina 3408.",
    oque: "Trabalha em conjunto com a rotina 3408, cadastrando duas informações complementares: a <strong>localização</strong> do bem (em qual departamento está — diretoria, contabilidade, almoxarifado etc.) e o <strong>responsável</strong> (gerência do departamento ou um colaborador específico).",
    passos: [
      "Acesse a rotina <strong>3407</strong> e clique em \"Incluir Localização\" — informe o nome (ex.: \"Administração\") e grave.",
      "Clique em \"Incluir Responsável\" — informe o nome do responsável e a localização onde ele está (ex.: um colaborador alocado na Administração).",
      "Use o botão de alteração de localização para trocar, no lançamento, onde um bem está registrado, caso ele tenha sido fisicamente movido."
    ],
    quando: "Use na implantação do controle patrimonial, cadastrando a estrutura de localização/responsabilidade antes de cadastrar os bens propriamente ditos (rotina 3401).",
    inputs: ["Nome da localização", "Nome do responsável e sua localização"],
    outputs: ["Localização e responsável cadastrados, disponíveis para vincular a bens (rotina 3401)"],
    dicas: ["Muitas empresas usam as duas formas simultaneamente — localização física (departamento) e responsável (pessoa) — para ter rastreabilidade dupla de cada bem."],
    fonte: "https://www.youtube.com/watch?v=grU3ZT1LWaQ",
    tdn: null
  },
  {
    numero: "3406", nome: "Cadastrar Grupo de Bens", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "layers",
    summ: "Define a taxa de depreciação por grupo de bens (ex.: veículos) e vincula ao plano de contas contábil, quando integrado ao módulo contábil.",
    oque: "Cadastra <strong>grupos de bens</strong> (ex.: veículos, eletrônicos), cada um com sua <strong>taxa de depreciação</strong> — a informação central que o sistema usa para calcular a depreciação de todos os bens daquele grupo.",
    passos: [
      "Acesse a rotina <strong>3406</strong> e cadastre um grupo (ex.: \"Veículos\").",
      "Informe a taxa de depreciação, conforme definido pela contabilidade.",
      "Se integrado ao módulo contábil, informe também o plano de contas e o código reduzido correspondente."
    ],
    quando: "Use na implantação do módulo, antes de cadastrar bens individuais — todo bem precisa estar vinculado a um grupo (rotina 3401).",
    inputs: ["Nome do grupo, taxa de depreciação", "Plano de contas e código reduzido (se integrado ao contábil)"],
    outputs: ["Grupo de bens cadastrado, disponível para vincular a bens individuais"],
    dicas: ["Ao vincular o grupo ao plano de contas contábil, a entrada de um bem desse grupo já alimenta automaticamente a contabilidade correta — vale configurar isso desde o início se a empresa usa o módulo contábil integrado."],
    fonte: "https://www.youtube.com/watch?v=iSDSfNrlDoE",
    tdn: null
  },
  {
    numero: "3401", nome: "Cadastro de Bens", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "package",
    summ: "Cadastra bens patrimoniais (ou produtos de uso e consumo), com dados fiscais completos e vínculo ao grupo de bens.",
    oque: "Cadastra os <strong>bens patrimoniais</strong> da empresa, além de produtos de uso e consumo.",
    passos: [
      "Acesse a rotina <strong>3401</strong> e clique em \"Incluir\".",
      "Informe filial (se aplicável), descrição, fornecedor vinculado e o <strong>tipo de bem</strong>: ativo imobilizado (bem doativo/patrimonial) ou consumo interno (uso e consumo).",
      "Complete embalagem, código de gênero, código de lei complementar (se necessário), o grupo de bens (já cadastrado na rotina 3406), NCM, código de barra, indicador de escala relevante e CST da mercadoria."
    ],
    quando: "Use ao dar entrada em qualquer novo bem no controle patrimonial — pré-requisito para a entrada fiscal (rotina 3402) e para o cálculo de depreciação (3411).",
    inputs: ["Descrição, fornecedor, tipo de bem, grupo de bens", "Dados fiscais (NCM, CST, código de barra)"],
    outputs: ["Bem cadastrado, disponível para entrada fiscal e cálculo de depreciação"],
    dicas: ["Escolher corretamente entre \"ativo imobilizado\" e \"consumo interno\" no cadastro é essencial — define todo o tratamento fiscal e de depreciação que o bem terá nas rotinas seguintes."],
    fonte: "https://www.youtube.com/watch?v=BISJvuoB7UM",
    tdn: null
  },
  {
    numero: "3402", nome: "Entrada de Ativo Imobilizado", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "arrowIn",
    summ: "Dá entrada fiscal no bem — aquisição, retorno ou transferência — alimentando livros fiscais, financeiro e contabilidade sem precisar do módulo 13.",
    oque: "Realiza a <strong>entrada fiscal</strong> de bens patrimoniais — aquisição (compra do bem), retorno ou transferência. Uma vez dada a entrada aqui, <strong>não é necessário</strong> lançar também pela rotina de entrada de mercadoria comum (módulo 13) — o processo de imobilizado já alimenta livros fiscais, financeiro e contabilidade por conta própria.",
    passos: [
      "Acesse a rotina <strong>3402</strong> e avance para dar a entrada do bem.",
      "Escolha o tipo de operação: aquisição (compra do bem), retorno, ou transferência.",
      "Complete os dados da nota fiscal de entrada.",
      "Use as opções de editar a nota fiscal, cancelar, ou gerar a nota fiscal de crédito CIAP, se aplicável (rotina 3403 trata a apuração desse crédito com mais detalhe)."
    ],
    quando: "Use sempre que um bem patrimonial for adquirido — é a entrada oficial que substitui a entrada de mercadoria comum para bens de ativo imobilizado.",
    inputs: ["Bem cadastrado (rotina 3401)", "Dados da nota fiscal de entrada"],
    outputs: ["Bem com entrada fiscal registrada", "Livros fiscais, financeiro e contabilidade atualizados"],
    dicas: ["Não duplique o lançamento tentando também dar entrada pelo módulo comum de mercadorias (rotina 1301) — o processo de imobilizado já cobre toda a gestão fiscal/financeira/contábil por si só."],
    fonte: "https://www.youtube.com/watch?v=1KgaYBXNcjA",
    tdn: null
  },
  {
    numero: "3405", nome: "Lançar Saldo Inicial de Ativo Imobilizado", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "filePlus",
    summ: "Lança notas fiscais já contabilizadas anteriormente (ERP legado ou o próprio Winthor), para efeito de depreciação e crédito CIAP.",
    oque: "Lança o <strong>saldo inicial</strong> do processo de ativo imobilizado — notas fiscais que já foram contabilizadas anteriormente (em um ERP legado ou no próprio Winthor antes da implantação deste controle), agora trazidas para efeito de depreciação e crédito CIAP.",
    passos: [
      "Acesse a rotina <strong>3405</strong>, selecione a filial e clique em \"Incluir\".",
      "Informe data e número da nota fiscal.",
      "Se a empresa utiliza crédito CIAP, informe o término do crédito — se não utiliza, essa etapa não é necessária.",
      "Informe o bem correspondente e, se trabalhar com número de patrimônio, informe-o também."
    ],
    quando: "Use uma única vez, na implantação do módulo, para trazer o saldo de bens já existentes antes de o controle patrimonial no Winthor começar a operar.",
    inputs: ["Data e número da nota fiscal (já contabilizada anteriormente)", "Bem correspondente, término do crédito CIAP (se aplicável)"],
    outputs: ["Saldo inicial do bem registrado, base para depreciação e crédito CIAP"],
    dicas: ["Se a empresa não usa crédito CIAP, pule esse campo sem preocupação — ele só é obrigatório para quem efetivamente aproveita esse crédito fiscal."],
    fonte: "https://www.youtube.com/watch?v=Z6_rStGMKzE",
    tdn: null
  },
  {
    numero: "3420", nome: "Individualização de Bens", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "layers",
    summ: "Atribui identificação individual (plaqueta de patrimônio) a cada unidade de uma entrada que trouxe múltiplos bens do mesmo tipo.",
    oque: "Quando uma entrada (rotina 3402) traz <strong>vários bens iguais</strong> de uma vez (ex.: dois ar-condicionados), esta rotina permite individualizar cada unidade com sua própria identificação — a \"plaquinha de patrimônio\".",
    passos: [
      "Acesse a rotina <strong>3420</strong> e filtre por \"não individualizados\" para localizar bens pendentes.",
      "Selecione a nota/entrada e avance — a rotina mostra a quantidade de bens daquela entrada (ex.: 2 ar-condicionados).",
      "Dê um nome/identificação individual a cada unidade (ex.: \"AR 1\", \"AR 2\").",
      "Clique em \"Concluir\" e confirme a gravação — também é possível fazer um lançamento avulso de individualização, informando filial, código do bem e descrição complementar."
    ],
    quando: "Use sempre que uma entrada trouxer múltiplas unidades do mesmo bem — necessário para rastrear cada unidade individualmente (localização, manutenção, depreciação, baixa) de forma separada.",
    inputs: ["Entrada com múltiplos bens iguais (rotina 3402)", "Identificação individual de cada unidade"],
    outputs: ["Cada unidade do bem individualizada, com sua própria identificação patrimonial"],
    dicas: ["Sem individualizar, o sistema trata as unidades como um lote — se precisar dar baixa ou fazer manutenção em só uma delas, a individualização é pré-requisito."],
    fonte: "https://www.youtube.com/watch?v=PumdyuKG1mo",
    tdn: null
  },
  {
    numero: "3411", nome: "Cálculo de Depreciação", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "trendDown",
    summ: "Calcula a depreciação dos bens a partir do saldo inicial (3405) ou da individualização (3420), com detalhamento de valor a depreciar e acumulado.",
    oque: "Calcula a <strong>depreciação</strong> dos bens, a partir do momento em que eles entraram no módulo (via saldo inicial, rotina 3405, ou individualização, rotina 3420).",
    passos: [
      "Acesse a rotina <strong>3411</strong> e informe filial, ano e mês.",
      "Clique em \"Cálculo de Depreciação\" — a rotina traz os bens sem informação de depreciação ainda calculada para o período.",
      "Dê duplo clique num bem para ver o detalhamento: base, valor do bem, valor a depreciar, depreciação acumulada e valor do bem pós-depreciação."
    ],
    quando: "Use mensalmente, como parte do fechamento contábil/patrimonial — calcula a depreciação acumulada de cada bem individualmente.",
    inputs: ["Filial, ano, mês"],
    outputs: ["Depreciação calculada por bem, com valor a depreciar e acumulado"],
    dicas: ["Use os botões extras (exclusão, informação do bem, impressão de depreciação) para gerenciar e auditar o cálculo antes de considerá-lo definitivo para o período."],
    fonte: "https://www.youtube.com/watch?v=xaXPy_RNLhM",
    tdn: null
  },
  {
    numero: "3403", nome: "Apuração do Livro CIAP", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "percent",
    summ: "Calcula o crédito de ICMS a apropriar sobre ativo imobilizado, cruzando entradas com saídas tributadas — coerente com a apuração da rotina 1024.",
    oque: "Apura o <strong>livro CIAP</strong> — calcula o crédito de ICMS sobre ativo imobilizado a que a empresa tem direito, com base nas entradas de bens e nas saídas tributadas (vendas).",
    passos: [
      "Acesse a rotina <strong>3403</strong> e informe o exercício (ano).",
      "Clique em \"Calcular\" — o sistema soma as saídas tributadas do período, gera um coeficiente e, na fração de 1/48 (mencionada como \"1,8\" no treinamento, referente à fração mensal legal), calcula o crédito a apropriar.",
      "Configure o parâmetro de regra de apuração: cálculo pelo valor contábil ou pelo valor da base do ICMS, conforme a orientação fiscal aplicável."
    ],
    quando: "Use periodicamente (mensal) para apurar o crédito fiscal de ICMS sobre ativo imobilizado — sem saídas tributadas no período, o cálculo simplesmente não gera crédito (não é erro, é o resultado esperado).",
    inputs: ["Exercício, regra de apuração (valor contábil ou base ICMS)", "Entradas de bens e saídas tributadas do período"],
    outputs: ["Crédito de ICMS (CIAP) apurado para o período"],
    dicas: ["Se o cálculo não gerar crédito, confirme antes de tudo se houve saídas tributadas no período — sem elas, não há base de cálculo, e isso é esperado, não uma falha da rotina."],
    fonte: "https://www.youtube.com/watch?v=77jO-WWKjX8",
    tdn: null
  },
  {
    numero: "3409", nome: "Suspensão de Bens", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "lock",
    summ: "Registra um período de suspensão de um bem (fora de uso, mas ativo) — não interrompe automaticamente a depreciação.",
    oque: "Registra a <strong>suspensão</strong> de um bem por um período — <strong>atenção</strong>: essa suspensão, por si só, <strong>não interrompe a depreciação</strong> nesta rotina.",
    passos: [
      "Acesse a rotina <strong>3409</strong> e informe período inicial e final para ver os bens já suspensos.",
      "Para incluir uma nova suspensão: clique em \"Inserir\", busque o bem, informe data inicial, data final e o motivo.",
      "Clique em \"Gravar\" — a própria tela funciona como um relatório de suspensões.",
      "Para excluir uma suspensão, selecione-a e clique em \"Excluir\"."
    ],
    quando: "Use para registrar formalmente que um bem está temporariamente fora de uso (sem estar baixado ou em manutenção com nota fiscal).",
    inputs: ["Bem, data inicial/final da suspensão, motivo"],
    outputs: ["Suspensão registrada, consultável como relatório na própria rotina"],
    dicas: ["Se o objetivo é também suspender a depreciação durante a indisponibilidade do bem, use a rotina 3412 (manutenção de bens) — ela sim oferece a opção explícita de suspender a depreciação."],
    fonte: "https://www.youtube.com/watch?v=4r6sAQzKCuc",
    tdn: null
  },
  {
    numero: "3410", nome: "Baixa e Cancelamento de Baixa de Bens", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "xCircle",
    summ: "Baixa definitivamente um bem do ativo (ou cancela uma baixa já feita), com relatório de todos os bens baixados no período.",
    oque: "Realiza a <strong>baixa</strong> de bens do ativo imobilizado, ou o <strong>cancelamento</strong> dessa baixa.",
    passos: [
      "Acesse a rotina <strong>3410</strong> e busque o bem.",
      "Para baixar: clique em \"Inserir\", busque o bem, informe o motivo da baixa e clique em \"Gravar\".",
      "Para cancelar uma baixa já feita: selecione o bem baixado, clique em \"Excluir\" e confirme — o bem volta a ser um ativo normal.",
      "Use o relatório de baixa (filtrando por filial e ano) para ver todos os bens baixados através desta rotina."
    ],
    quando: "Use quando um bem for definitivamente descartado, vendido informalmente sem nota, ou perdido — e use o cancelamento se a baixa tiver sido feita por engano.",
    inputs: ["Bem, motivo da baixa"],
    outputs: ["Bem baixado (ou reativado, em caso de cancelamento)", "Relatório de bens baixados no período"],
    dicas: ["Cancelar uma baixa é simples e reversível — não hesite em corrigir uma baixa feita por erro em vez de tentar contornar de outra forma."],
    fonte: "https://www.youtube.com/watch?v=FEDR5xRS1WU",
    tdn: null
  },
  {
    numero: "3412", nome: "Manutenção de Bens", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "gear",
    summ: "Registra manutenções internas (sem nota fiscal de conserto), com a opção explícita de suspender a depreciação durante o período fora de uso.",
    oque: "Diferente das rotinas de baixa (3410) e suspensão (3409), esta permite registrar <strong>manutenção</strong> de um bem e, junto com isso, optar por <strong>suspender a depreciação</strong> enquanto ele estiver fora de uso.",
    passos: [
      "Acesse a rotina <strong>3412</strong> e clique em \"Incluir\".",
      "Busque o bem, informe a descrição da manutenção, o local, o responsável e o número da OS (ordem de serviço).",
      "Informe data de saída, data prevista de retorno e a data de retorno efetiva (quando disponível).",
      "Escolha se a depreciação deve ser suspensa durante o período (\"Sim\" suspende; \"Não\" mantém a depreciação normal) e clique em \"Gravar\".",
      "Use a rotina 3413 para consultar o relatório de manutenções."
    ],
    quando: "Use para manutenções internas, sem saída com nota fiscal de conserto — muito comum para bens mantidos dentro da própria empresa.",
    inputs: ["Bem, descrição, local, responsável, OS", "Datas de saída/retorno, opção de suspender depreciação"],
    outputs: ["Manutenção registrada, com depreciação suspensa ou não conforme a escolha"],
    dicas: ["Use esta rotina (e não a 3409) quando precisar efetivamente suspender a depreciação durante o período de manutenção — a 3409 sozinha não afeta a depreciação."],
    fonte: "https://www.youtube.com/watch?v=SqYDHF9Z0fI",
    tdn: null
  },
  {
    numero: "3416", nome: "Termo de Responsabilidade e Relação de Bens", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "fileText",
    summ: "Imprime o termo de responsabilidade dos bens em poder de um colaborador/departamento, com layout customizável.",
    oque: "Imprime o <strong>termo de responsabilidade</strong> — documento com todos os bens em poder de um responsável específico (colaborador ou departamento).",
    passos: [
      "Acesse a rotina <strong>3416</strong>, informe o nome do responsável e clique em \"Imprimir\".",
      "Escolha entre relatório padrão ou customizado — é possível alterar o layout ou restaurar o padrão.",
      "O termo traz todos os bens do responsável, com descrição, valor de entrada, valor da nota, número do patrimônio e sequência de individualização."
    ],
    quando: "Use ao formalizar a responsabilidade de um colaborador por determinados bens (notebook, celular etc.) — documento útil para auditoria e para desligamentos/trocas de função.",
    inputs: ["Nome do responsável"],
    outputs: ["Termo de responsabilidade impresso, no layout padrão ou customizado"],
    dicas: ["A rotina 3419 (Relação de Bens Patrimoniais) complementa esta com dois relatórios adicionais — entradas realizadas no período e posição de estoque de bens — úteis para uma visão mais ampla do patrimônio, não só por responsável."],
    fonte: "https://www.youtube.com/watch?v=dcFHMTrQeac",
    tdn: null
  },
  {
    numero: "3417", nome: "Importação de Dados do Módulo Patrimonial", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "database",
    summ: "Importa em massa responsáveis, localizações, grupos, cadastro de bens e saldos iniciais via layout pré-definido, em Excel ou TXT.",
    oque: "Importa dados em massa para o módulo de ativo imobilizado — <strong>responsável pelo bem</strong>, <strong>localização de bens</strong>, <strong>grupo de bens</strong>, <strong>cadastro de bens</strong> e <strong>saldos iniciais</strong>.",
    passos: [
      "Acesse a rotina <strong>3417</strong> e escolha o tipo de dado a importar.",
      "Consulte o layout pré-preparado para aquele tipo (ex.: para grupo de bens: código, descrição, plano de contas, taxa de depreciação, na ordem exigida).",
      "Prepare o arquivo em Excel ou TXT seguindo exatamente essa ordem de campos.",
      "Carregue o arquivo e processe a importação."
    ],
    quando: "Use na implantação do módulo, ou sempre que precisar cadastrar um volume grande de dados de uma vez — por exemplo, quando a contabilidade envia uma lista de grupos de bens já definida.",
    inputs: ["Tipo de dado a importar", "Arquivo Excel/TXT no layout exigido"],
    outputs: ["Dados importados em massa para o módulo patrimonial"],
    dicas: ["Sempre confira o layout específico de cada tipo de dado antes de montar o arquivo — os campos e a ordem mudam conforme o que está sendo importado (grupo, bem, localização etc.)."],
    fonte: "https://www.youtube.com/watch?v=s2B8QcrLkCg",
    tdn: null
  },
  {
    numero: "3418", nome: "Transferência de Ativo Imobilizado entre Filiais", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "shuffle",
    summ: "Move um bem de uma filial para outra, emitindo nota fiscal de transferência com CFOP de saída/entrada.",
    oque: "Realiza a <strong>transferência</strong> de um bem entre filiais, emitindo a nota fiscal correspondente.",
    passos: [
      "Acesse a rotina <strong>3418</strong> e clique em \"Nova\".",
      "Informe filial de origem e filial de destino, o motivo da transferência, série e valor da nota, e se deseja gerar nota fiscal.",
      "Informe a data de emissão e adicione o(s) bem(ns) a transferir, informando CFOP de saída (origem) e CFOP de entrada (destino).",
      "Complete informações de enquadramento de IPI, se aplicável, e confirme."
    ],
    quando: "Use quando um bem físico é movido de uma filial para outra — a movimentação fiscal precisa ser registrada aqui, e não pelas rotinas comuns de transferência de mercadoria.",
    inputs: ["Filial de origem/destino, bem(ns) a transferir", "CFOPs de saída e entrada"],
    outputs: ["Bem transferido para a nova filial, com nota fiscal emitida (se optado)"],
    dicas: ["Informe corretamente os CFOPs de saída e entrada — são específicos para operações de transferência de ativo imobilizado, diferentes dos CFOPs usados em mercadoria comum."],
    fonte: "https://www.youtube.com/watch?v=TCHk7GKhrxs",
    tdn: null
  },
  {
    numero: "3421", nome: "Saída do Ativo Imobilizado", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "arrowOut",
    summ: "Dá saída em bens do ativo por venda, devolução ou simples remessa — a venda baixa o ativo e emite NF automaticamente pela rotina 1452.",
    oque: "Gerencia as <strong>saídas</strong> de bens patrimoniais, com três modalidades: <strong>venda</strong> (do bem de ativo imobilizado), <strong>devolução</strong> (referente a uma entrada feita na rotina 3402) e <strong>simples remessa</strong>.",
    passos: [
      "Acesse a rotina <strong>3421</strong> e avance para escolher o tipo de saída.",
      "Para <strong>venda</strong>: selecione o bem a vender — essa saída dá baixa automática no processo de ativo e emite a nota fiscal correspondente através da rotina 1452.",
      "Para <strong>devolução</strong>: selecione a entrada original (feita na rotina 3402) para devolver, com emissão de NF de devolução, se aplicável.",
      "Use também as opções de cancelamento e edição da nota fiscal de saída, quando necessário."
    ],
    quando: "Use sempre que um bem de ativo imobilizado sair definitivamente da empresa por venda, ou precisar ser devolvido a um fornecedor.",
    inputs: ["Bem a dar saída", "Tipo de saída (venda/devolução/simples remessa)"],
    outputs: ["Bem baixado do ativo (em caso de venda)", "NF de saída/devolução emitida via rotina 1452"],
    dicas: ["A venda de um bem de ativo já cuida da baixa e da emissão de NF automaticamente — não é preciso replicar esses passos manualmente em outras rotinas."],
    fonte: "https://www.youtube.com/watch?v=UbZ0PstIXmw",
    tdn: null
  },
  {
    numero: "3422", nome: "Entrada de Uso e Consumo", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "arrowIn",
    summ: "Equivalente à rotina 3402, mas voltada para bens cadastrados como tipo consumo interno (uso e consumo), em vez de ativo imobilizado.",
    oque: "Dá entrada fiscal em produtos cadastrados como <strong>consumo interno</strong> (rotina 3401) — o equivalente da rotina 3402 para esse tipo de bem, em vez de ativo imobilizado propriamente dito.",
    passos: [
      "Acesse a rotina <strong>3422</strong> e avance para a entrada.",
      "Selecione o produto de uso/consumo (cadastrado como tipo \"consumo interno\" na rotina 3401).",
      "Complete os dados da nota fiscal de entrada, seguindo lógica semelhante à rotina 3402."
    ],
    quando: "Use para dar entrada em materiais de uso e consumo controlados pelo módulo patrimonial — depois disso, o controle de saída/solicitação desses itens é feito pela rotina 3424.",
    inputs: ["Produto de consumo interno (rotina 3401)", "Dados da nota fiscal de entrada"],
    outputs: ["Material de uso e consumo com entrada registrada, disponível para requisição (rotina 3424)"],
    dicas: ["Não confunda com a entrada de ativo imobilizado (3402) — o tipo de bem cadastrado na rotina 3401 (\"consumo interno\" vs. \"ativo imobilizado\") determina qual das duas rotinas de entrada usar."],
    fonte: "https://www.youtube.com/watch?v=5ZwLatR4-dM",
    tdn: null
  },
  {
    numero: "3424", nome: "Controle de Material de Uso e Consumo", nivel: "PROFESSIONAL", categoria: "ativo_imobilizado", icon: "filePlus",
    summ: "Fluxo de solicitação e aprovação de materiais de consumo interno — um funcionário solicita, o gestor aprova/rejeita, e o departamento atende.",
    oque: "Gerencia a <strong>solicitação e atendimento</strong> de materiais de uso e consumo — um fluxo onde uma pessoa solicita e outra gerencia/aprova/atende.",
    passos: [
      "Acesse a rotina <strong>3424</strong> e clique em \"Novo\" para solicitar um material (ex.: café para consumo interno).",
      "Busque o produto, informe a quantidade e clique em \"Inserir\" — é possível informar uma conta gerencial para efeito de rateio.",
      "Confirme a solicitação.",
      "Quem gerencia acessa \"Gerenciar Solicitações\", revisa o pedido e escolhe: aprovar, rejeitar, cancelar, editar ou imprimir.",
      "Após aprovada, o departamento responsável atende e entrega o material solicitado."
    ],
    quando: "Use para controlar o consumo interno de materiais na empresa, com um fluxo formal de solicitação → aprovação → atendimento, evitando saída não controlada de itens.",
    inputs: ["Produto e quantidade solicitada", "Aprovação do gestor responsável"],
    outputs: ["Solicitação aprovada/rejeitada, material entregue ao solicitante"],
    dicas: ["Use a conta gerencial de rateio na solicitação quando o custo do consumo precisar ser atribuído a um centro de custo específico, em vez de cair numa conta genérica."],
    fonte: "https://www.youtube.com/watch?v=6fuz617vmSc",
    tdn: null
  },
  {
    numero: "—", nome: "Conceitos Gerais do Módulo de Comodato", nivel: "PROFESSIONAL", categoria: "comodato", icon: "book",
    summ: "Introdução ao comodato: empréstimo de produtos da empresa a um cliente, com todo o ciclo — remessa, gestão, devolução e notas fiscais — no módulo 27.",
    oque: "O módulo de <strong>comodato</strong> gerencia o empréstimo de produtos da empresa a clientes — cobrindo emissão de remessa de saída, gestão dos equipamentos, retorno e emissão das notas fiscais de saída e entrada.",
    passos: [
      "Cadastre o produto normalmente (rotina 203), dê entrada via rotina 1301 (com pedido na 220), como qualquer outro produto.",
      "A partir do módulo 27 (comodato), cadastre o equipamento, altere seus dados se necessário, cadastre o contrato, gere a remessa (saída, com emissão de NF), processe a devolução, e utilize os cancelamentos de remessa/devolução quando necessário."
    ],
    quando: "Use como referência inicial ao implantar ou operar o processo de comodato — situa cada rotina específica (2714, 2705, 2707, 2702, 2704, 2710) dentro do fluxo geral.",
    inputs: ["Produto cadastrado como equipamento comodatável"],
    outputs: ["Entendimento do fluxo completo, base para as rotinas operacionais do módulo"],
    dicas: ["O comodato reaproveita as rotinas padrão de cadastro de produto e entrada de mercadoria — só a partir da remessa/devolução é que entram as rotinas específicas do módulo 27."],
    fonte: "https://www.youtube.com/watch?v=_m6vruxYTL8",
    tdn: null
  },
  {
    numero: "—", nome: "Cadastrar Contrato e Equipamento de Comodato", nivel: "PROFESSIONAL", categoria: "comodato", icon: "filePlus",
    summ: "Identifica cada unidade física do produto comodatado (rotina 2714) e permite alterar seus dados depois (rotina 2705).",
    oque: "Cobre o cadastro individual de <strong>equipamentos</strong> comodatados (rotina <strong>2714</strong>) e a alteração desses dados depois de cadastrados (rotina <strong>2705</strong>). Pré-requisito: o produto precisa estar marcado como equipamento na rotina 203 para aparecer aqui.",
    passos: [
      "Na rotina <strong>2714</strong>, busque o produto e identifique o patrimônio individual daquela unidade — informe data de fabricação e de aquisição (campos obrigatórios), e opcionalmente a transação de entrada/saída e o valor de aquisição.",
      "Clique em \"Incluir\" para confirmar o cadastro do equipamento.",
      "Na rotina <strong>2705</strong>, busque o equipamento já cadastrado para alterar dados como data de fabricação, voltagem, vida útil, modelo, status (ativo/inativo) ou observações."
    ],
    quando: "Use ao cadastrar cada unidade física de um produto que será dado em comodato — a individualização por patrimônio é o que permite rastrear cada equipamento específico ao longo de remessas e devoluções.",
    inputs: ["Produto marcado como equipamento (rotina 203)", "Dados de fabricação, aquisição e patrimônio"],
    outputs: ["Equipamento cadastrado e disponível para remessa (rotina 2707)"],
    dicas: ["Sem marcar o produto como equipamento na rotina 203, ele simplesmente não aparece para cadastro aqui — esse é o primeiro ponto a checar se um produto \"não aparece\" na 2714."],
    fonte: "https://www.youtube.com/watch?v=GpJ1MMC07bM",
    tdn: null
  },
  {
    numero: "2707", nome: "Remessa de Comodato", nivel: "PROFESSIONAL", categoria: "comodato", icon: "arrowOut",
    summ: "Gera a saída do equipamento comodatado até o cliente, vinculada a um contrato, com emissão de NF através da rotina 1452.",
    oque: "Gera a <strong>remessa</strong> — a saída do bem comodatado da empresa até o cliente.",
    passos: [
      "Acesse a rotina <strong>2707</strong> e clique em \"Novo\".",
      "Informe filial, cliente, transportadora (se necessário), o número do contrato vinculado e a modalidade de transporte.",
      "Pesquise os produtos — a rotina traz os equipamentos cadastrados na 2714 pelo código do equipamento/patrimônio.",
      "Marque o(s) equipamento(s), confirme, informe o CFOP e confirme novamente.",
      "Ao ser perguntado se deseja emitir a nota fiscal de comodato, responda \"Sim\" — o processo segue normalmente na rotina 1452."
    ],
    quando: "Use sempre que um equipamento for enviado a um cliente em regime de comodato, vinculado a um contrato já existente.",
    inputs: ["Filial, cliente, contrato, equipamento(s) cadastrado(s) na 2714", "CFOP"],
    outputs: ["Remessa de comodato registrada, NF emitida via rotina 1452"],
    dicas: ["A pesquisa de equipamentos na remessa busca pelo código de patrimônio cadastrado na 2714 — se um equipamento não aparecer, confirme se ele foi mesmo cadastrado lá antes de tentar de novo."],
    fonte: "https://www.youtube.com/watch?v=14LvGuWDCjc",
    tdn: null
  },
  {
    numero: "2702", nome: "Devolução de Comodato", nivel: "PROFESSIONAL", categoria: "comodato", icon: "undo",
    summ: "Processa o retorno do equipamento comodatado, gerando NF de devolução ou registrando a nota que o cliente já emitiu.",
    oque: "Processa a <strong>devolução</strong> de um equipamento comodatado, referente a uma remessa feita na rotina 2707.",
    passos: [
      "Acesse a rotina <strong>2702</strong> e clique em \"Novo\".",
      "Informe a série da nota e a remessa de comodato existente que está sendo devolvida, e o motivo da devolução.",
      "Decida se o sistema deve gerar a NF de devolução (\"Sim\", segue para a rotina 1452) ou se o cliente já enviou uma NF própria (\"Não\", registrando apenas a entrada com o modelo 55 e os dados fiscais da nota do cliente).",
      "Busque os itens/equipamentos a devolver, informe código fiscal e situação tributária, e confirme.",
      "Complete a aba de tributação e informe a conta gerencial para o lançamento de contas a receber correspondente."
    ],
    quando: "Use sempre que um cliente devolver um equipamento em comodato — a devolução alimenta automaticamente o contas a receber, encerrando a movimentação financeira daquele equipamento com o cliente.",
    inputs: ["Remessa de comodato original (rotina 2707)", "Motivo da devolução, dados fiscais"],
    outputs: ["NF de devolução emitida (ou registrada, se de emissão do cliente)", "Lançamento de contas a receber correspondente"],
    dicas: ["Ao informar os dados de contas a receber, não existe botão de \"gravar\" — o simples preenchimento já alimenta o sistema; use \"Fechar\" para concluir o processo."],
    fonte: "https://www.youtube.com/watch?v=ZREaPiRsW_s",
    tdn: null
  },
  {
    numero: "2704", nome: "Cancelar Remessa de Devolução de Comodato", nivel: "PROFESSIONAL", categoria: "comodato", icon: "xCircle",
    summ: "Cancela uma devolução de comodato (rotina 2702) já emitida.",
    oque: "Cancela uma <strong>remessa de devolução</strong> de comodato — a nota gerada pela rotina 2702.",
    passos: [
      "Acesse a rotina <strong>2704</strong> e busque a nota por período, nome do cliente, ou número da transação.",
      "Clique em \"Pesquisar\" para localizar a nota de devolução.",
      "Clique em \"Cancelar Nota\", informe o motivo e confirme."
    ],
    quando: "Use quando uma devolução de comodato (2702) tiver sido lançada por engano e precisar ser desfeita.",
    inputs: ["Nota de devolução a cancelar (rotina 2702)", "Motivo do cancelamento"],
    outputs: ["Remessa de devolução cancelada"],
    dicas: ["Esta rotina cancela especificamente devoluções (2702) — para cancelar a remessa original de saída (2707), use a rotina 2710 no lugar."],
    fonte: "https://www.youtube.com/watch?v=HmmVZvQrm58",
    tdn: null
  },
  {
    numero: "2710", nome: "Cancelar Remessa de Comodato", nivel: "PROFESSIONAL", categoria: "comodato", icon: "xCircle",
    summ: "Cancela a remessa original de comodato (rotina 2707), respeitando o prazo legal de cancelamento de cada estado.",
    oque: "Cancela remessas de comodato originais, emitidas pela rotina 2707.",
    passos: [
      "Acesse a rotina <strong>2710</strong> e informe filial, período e cliente.",
      "Clique em \"Pesquisar\" — a rotina traz todas as transações emitidas pela 2707 conforme os filtros.",
      "Selecione a transação a cancelar — a parte inferior mostra o item correspondente.",
      "Clique em \"Cancelar Nota\", informe o motivo e confirme.",
      "Lembre-se do prazo legal: o cancelamento costuma ter janela de 24 horas, ou conforme a liberação específica de cada estado."
    ],
    quando: "Use para desfazer uma remessa de comodato original, sempre respeitando o prazo de cancelamento vigente no estado da operação.",
    inputs: ["Filial, período, cliente", "Motivo do cancelamento"],
    outputs: ["Remessa de comodato cancelada (na NF e na SEFAZ)"],
    dicas: ["Não deixe para cancelar uma remessa de comodato de última hora — o prazo de 24 horas (ou o definido pelo estado) passa rápido, e depois disso o cancelamento pela SEFAZ pode não ser mais possível."],
    fonte: "https://www.youtube.com/watch?v=gm5LHv-Qpwk",
    tdn: null
  },
  {
    numero: "—", nome: "Relatórios de Comodato (Contrato, Saída e Posição de Estoque)", nivel: "PROFESSIONAL", categoria: "comodato", icon: "clipboard",
    summ: "Três relatórios que fecham o módulo: contratos de comodato, saídas realizadas, e posição de estoque de cada equipamento comodatado.",
    oque: "Reúne os três relatórios que encerram o módulo de comodato: <strong>relatório de contrato</strong> (rotina 2713), <strong>relatório de saída de comodato</strong>, e <strong>posição de estoque de comodato</strong>.",
    passos: [
      "No relatório de contrato: informe tipo de contrato, situação, tipo de relatório e demais critérios, e clique em \"Emitir\" para acompanhar os contratos por cliente.",
      "No relatório de saída de comodato: escolha modelo (analítico ou sintético) e ordenação, para visualizar todos os clientes com equipamentos em comodato e seus respectivos processos.",
      "No relatório de posição de estoque de comodato: use a aba \"Relatório\" para visualizar a posição de cada equipamento — os dados vêm diretamente da rotina 2714, então descrições repetidas são esperadas quando há múltiplos equipamentos do mesmo produto com códigos de fábrica diferentes."
    ],
    quando: "Use regularmente para acompanhar contratos ativos, volume de saídas de comodato e a posição atual de cada equipamento emprestado.",
    inputs: ["Filtros de cliente/contrato/período", "Tipo de relatório (analítico/sintético)"],
    outputs: ["Relatório de contratos, de saídas, ou de posição de estoque de comodato"],
    dicas: ["Descrições repetidas na posição de estoque não indicam erro — são equipamentos do mesmo produto com códigos de fábrica/patrimônio diferentes, cada um rastreado individualmente desde a rotina 2714."],
    fonte: "https://www.youtube.com/watch?v=ik4wJmufQmA",
    tdn: null
  }
];

// ══════════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════════
let currentLevel = "TODOS";

// ══════════════════════════════════════════════════
// FLUXO DO PROCESSO (visão macro)
// ══════════════════════════════════════════════════
let currentView = "catalog";
let flowMode = "essencial";
let currentPhase = null;
let currentPhaseSeg = null;
let currentSubflow = null;

// Landing da aba Fluxo: 'guiado' (padrão — 2 perguntas → checklist filtrada)
// ou 'macro' (o ciclo completo, todas as fases de uma vez).
let flowLanding = "guiado";
let guidedSeg = "dist";

// Progresso do usuário (quais rotinas já marcou como concluídas), persistido no navegador.
let checklistState = {};
try{ checklistState = JSON.parse(localStorage.getItem('winthor_checklist_v1') || '{}'); }catch(e){ checklistState = {}; }
function saveChecklist(){
  try{ localStorage.setItem('winthor_checklist_v1', JSON.stringify(checklistState)); }catch(e){}
}
function toggleCheck(numero, ev){
  if(ev) ev.stopPropagation();
  checklistState[numero] = !checklistState[numero];
  saveChecklist();
  renderFlow();
}

// Segmentos de cliente por fase (quando a rotina varia por canal)
const FLOW_SEGMENTS = {
  vendas: [
    {id:"dist", label:"🏭 Distribuidor", col:"#1E40AF", lt:"#DBEAFE"},
    {id:"varejo", label:"🛒 Varejo / PDV", col:"#166534", lt:"#DCFCE7"},
    {id:"mat", label:"🔨 MAT / Home Center", col:"#B45309", lt:"#FEF3C7"},
    {id:"medicamentos", label:"💊 Medicamentos", col:"#7C3AED", lt:"#EDE9FE"}
  ],
  precificacao: [
    {id:"dist", label:"🏭 Distribuidor / Atacado", col:"#166534", lt:"#DCFCE7"},
    {id:"varejo", label:"🛒 Varejo", col:"#B45309", lt:"#FEF3C7"}
  ]
};
const FLOW_SEGMENTS_NOTE = {
  vendas: "A rotina de venda muda conforme o canal do cliente. Selecione o segmento para ver apenas o que se aplica — evita mostrar rotina de PDV para um distribuidor, por exemplo.",
  precificacao: "Distribuidores precificam por produto (Rot. 201); varejo precifica por embalagem (Rot. 2017). Selecione o segmento para ver o caminho correto."
};

// Sub-fluxos ordenados: quando a fase tem CAMINHOS ALTERNATIVOS com sequência própria
// (as mesmas rotinas podem aparecer nos dois caminhos, em posições diferentes — por isso
// não usamos o filtro por "segmentos", e sim uma sequência explícita por opção).
const FLOW_SUBFLOWS = {
  expedicao: {
    label: "Selecione o fluxo de separação:",
    note: "A expedição segue caminhos diferentes conforme a operação de separação do depósito. Selecione o fluxo para ver a sequência correta de rotinas.",
    options: [
      {id:"rua_carga", label:"🚚 Separação por Rua/Carga", col:"#1E40AF", lt:"#DBEAFE",
        seq:["901","930","902","1401","938","960","967","904"]},
      {id:"pedido", label:"📦 Separação por Pedido", col:"#B45309", lt:"#FEF3C7",
        seq:["930","931","932","946","936","901","967","904"]}
    ]
  }
};

// Cadastros preparatórios agora são organizados por "habilita" (ver cadastrosForHabilita) —
// substitui o antigo cluster fixo FLOW_CADASTROS.

// Sequência operacional essencial (equivalente ASSOCIATE) — o caminho padrão, do início ao fim do ciclo
const FLOW_CHAIN = ["compras","precificacao","vendas","expedicao","faturamento","devolucoes","acerto","contas_receber","comissoes","contas_pagar","financeiro_numerario","estoque_inventario","atualizacoes_sistema"];

// Camada avançada (equivalente PROFESSIONAL) — o que se conecta a cada fase essencial
const FLOW_EXTENSIONS = {
  compras: ["verbas","modulo_importacao"],
  precificacao: ["condicoes_comerciais"],
  vendas: ["metas_desempenho","comodato"],
  contas_receber: ["credito_cobranca"],
  contas_pagar: ["adiantamento_emprestimo"],
  estoque_inventario: ["estoque_avancado","central_beneficiamento","ativo_imobilizado"]
};
// Avançado transversal — não amarrado a uma fase específica, apoia o ciclo inteiro
const FLOW_TRANSVERSAL = ["relatorios_gerenciais","modulo_contabil"];

function switchView(view){
  currentView = view;
  $id('tabCatalog').classList.toggle('on', view==='catalog');
  $id('tabFlow').classList.toggle('on', view==='flow');
  $id('catalogView').style.display = view==='catalog' ? '' : 'none';
  $id('flowView').style.display = view==='flow' ? '' : 'none';
  if(view==='flow') renderFlow();
  scrollAppTop();
}

function goToCategory(catId){
  currentLevel = "TODOS";
  $id('searchInput').value = "";
  switchView('catalog');
  renderLevelToggle();
  renderCatalog();
  setTimeout(() => {
    const el = $id('cat-'+catId);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
  }, 60);
}

function countRoutines(catId){
  return ROTINAS.filter(r => r.categoria===catId).length;
}

function setFlowMode(mode){
  flowMode = mode;
  renderFlow();
}

function setFlowLanding(mode){
  flowLanding = mode;
  currentPhase = null; currentPhaseSeg = null; currentSubflow = null;
  renderFlow();
  scrollAppTop();
}
function selectGuidedSeg(segId){
  guidedSeg = segId;
  renderFlow();
}

function renderFlowToolbar(){
  let h = `<div class="mode-toggle">
    <button class="${flowLanding==='guiado'?'on':''}" onclick="WinthorApp.setFlowLanding('guiado')">🧭 Modo guiado</button>
    <button class="${flowLanding==='macro'?'on':''}" onclick="WinthorApp.setFlowLanding('macro')">Ver ciclo completo</button>
  </div>`;
  if(flowLanding === 'macro'){
    const opts = [{k:"essencial", label:"Ciclo Essencial (Associate)"}, {k:"avancado", label:"Ciclo Avançado (Professional)"}];
    h += `<div class="flow-toggle">${opts.map(o =>
      `<button class="${o.k===flowMode?'on':''}" onclick="WinthorApp.setFlowMode('${o.k}')">${o.label}</button>`
    ).join('')}</div>`;
    h += `<div class="flow-legend"><span class="dot" style="background:#1E40AF"></span> fase essencial   <span class="dot" style="background:#94A3B8"></span> módulo avançado</div>`;
  }
  $id('flowToolbar').innerHTML = h;
}

function flowNodeHtml(catId){
  const cat = CATEGORIAS[catId];
  const hasSplit = !!(FLOW_SEGMENTS[catId] || FLOW_SUBFLOWS[catId]);
  const badge = hasSplit ? `<span class="flow-node-badge">🔀 caminhos</span>` : '';
  return `<button class="flow-node" style="--cc:${cat.col};background:${cat.col}" onclick="WinthorApp.openPhase('${catId}')">
    ${badge}
    <div class="flow-node-icon">${ic(cat.icon)}</div>
    ${cat.label}
  </button>`;
}

// ══════════════════════════════════════════════════
// NÍVEL INTERMEDIÁRIO — Jornada ordenada dentro da fase
// (equivalente ao antigo Fluxo Interativo: fase → passos → detalhe)
// ══════════════════════════════════════════════════
function openPhase(catId){
  currentPhase = catId;
  const segs = FLOW_SEGMENTS[catId];
  currentPhaseSeg = segs ? segs[0].id : null;
  const subflow = FLOW_SUBFLOWS[catId];
  currentSubflow = subflow ? subflow.options[0].id : null;
  renderFlow();
  scrollAppTop();
}
// Usado pelos chips da entrada guiada: abre a fase já com o segmento escolhido
// nas duas perguntas iniciais (quando essa fase varia por segmento).
function openGuidedObjetivo(catId){
  openPhase(catId);
  const segs = FLOW_SEGMENTS[catId];
  if(segs && segs.some(s => s.id === guidedSeg)){
    currentPhaseSeg = guidedSeg;
    renderFlow();
  }
}
function backToFlowMacro(){
  currentPhase = null;
  currentPhaseSeg = null;
  currentSubflow = null;
  renderFlow();
  scrollAppTop();
}
function selectPhaseSeg(segId){
  currentPhaseSeg = segId;
  renderFlow();
}
function selectSubflow(subId){
  currentSubflow = subId;
  renderFlow();
}
function routinesForPhase(catId, segId){
  return ROTINAS.filter(r => r.categoria===catId && (!segId || !r.segmentos || r.segmentos.includes(segId)));
}
// Igual a routinesForPhase, mas respeita uma SEQUÊNCIA explícita de números de rotina
// (necessário quando a mesma rotina aparece em posições diferentes conforme o caminho).
function routinesForSubflowSeq(catId, seq){
  const pool = ROTINAS.filter(r => r.categoria===catId && seq.includes(r.numero));
  return seq.map(num => pool.find(r => r.numero===num)).filter(Boolean);
}
// Metadados visuais para o selo de segmento exibido nos cards de rotina
// quando r.segmentos indica que a rotina se aplica só a um canal específico.
const SEGMENTO_TAG_META = {
  dist: {label:"🏭 Distribuidor", col:"#1E40AF", lt:"#DBEAFE"},
  varejo: {label:"🛒 Varejo", col:"#B45309", lt:"#FEF3C7"},
  mat: {label:"🔨 MAT/Home Center", col:"#B45309", lt:"#FEF3C7"},
  medicamentos: {label:"💊 Medicamentos", col:"#7C3AED", lt:"#EDE9FE"}
};
function phaseStepCardHtml(r, cat, idx){
  const tagHtml = (r.segmentos && r.segmentos.length)
    ? `<div class="phase-step-tags">${r.segmentos.map(s => {
        const m = SEGMENTO_TAG_META[s];
        return m ? `<span class="phase-step-tag" style="background:${m.lt};color:${m.col}">${m.label}</span>` : '';
      }).join('')}</div>`
    : '';
  return `<div class="phase-step-card" style="--cc:${cat.col};--cl:${cat.lt}" onclick="WinthorApp.openModal('${r.numero}','${r.nivel}')">
    <div class="phase-step-icon">${ic(r.icon)}</div>
    <div class="phase-step-num" style="background:${cat.col}">${idx+1}</div>
    <div class="phase-step-title">${r.nome}</div>
    <div class="phase-step-rot">Rot. ${r.numero}</div>
    ${tagHtml}
  </div>`;
}
// Versão em lista vertical com checkbox, usada na jornada operacional de cada fase —
// permite ao usuário marcar o que já concluiu e ver o progresso (persistido no navegador).
function checklistItemHtml(r, cat, idx){
  const done = !!checklistState[r.numero];
  const tagHtml = (r.segmentos && r.segmentos.length)
    ? r.segmentos.map(s => {
        const m = SEGMENTO_TAG_META[s];
        return m ? `<span class="phase-step-tag" style="background:${m.lt};color:${m.col}">${m.label}</span>` : '';
      }).join('')
    : '';
  return `<div class="checklist-item ${done?'done':''}" onclick="WinthorApp.openModal('${r.numero}','${r.nivel}')">
    <button class="checklist-check" style="--cc:${cat.col}" onclick="WinthorApp.toggleCheck('${r.numero}', event)" aria-label="Marcar como concluído">${done ? ic('check') : ''}</button>
    <div class="checklist-num" style="background:${cat.col}">${idx+1}</div>
    <div class="checklist-body">
      <div class="checklist-title">${r.nome}</div>
      <div class="checklist-meta"><span class="checklist-rot">Rot. ${r.numero}</span>${tagHtml}</div>
    </div>
    <div class="checklist-arrow">${ic('chevronRight')}</div>
  </div>`;
}
function renderPhaseDetail(){
  if(currentPhase === 'cadastros_prep'){ renderCadastrosPrepDetail(); return; }
  const catId = currentPhase;
  const cat = CATEGORIAS[catId];
  const segs = FLOW_SEGMENTS[catId];
  const subflow = FLOW_SUBFLOWS[catId];
  const activeSubOpt = subflow ? (subflow.options.find(o=>o.id===currentSubflow) || subflow.options[0]) : null;
  const items = subflow ? routinesForSubflowSeq(catId, activeSubOpt.seq) : routinesForPhase(catId, currentPhaseSeg);
  const doneCount = items.filter(r => checklistState[r.numero]).length;
  const pct = items.length ? Math.round((doneCount/items.length)*100) : 0;

  const backLabel = flowLanding === 'guiado' ? '← Voltar à seleção guiada' : '← Voltar ao Ciclo Completo';
  let h = `<button class="back" onclick="WinthorApp.backToFlowMacro()">${backLabel}</button>`;
  h += `<div class="phase-hdr" style="--pc:${cat.col}">
      <div class="phase-emoji">${ic(cat.icon)}</div>
      <h2>Fase: ${cat.label}</h2>
      <p>${items.length} rotina(s) nesta jornada${segs ? ' · segmento selecionado abaixo' : ''}${subflow ? ' · fluxo selecionado abaixo' : ''}.</p>
    </div>`;

  if(segs){
    h += `<div class="seg-bar">
      <div class="seg-label">Selecione o segmento do cliente:</div>
      ${segs.map(s => `<button class="seg-btn ${s.id===currentPhaseSeg?'on':''}" style="--sc:${s.col}" onclick="WinthorApp.selectPhaseSeg('${s.id}')">${s.label}</button>`).join('')}
    </div>`;
    h += `<div class="path-note">⚠️ ${FLOW_SEGMENTS_NOTE[catId] || ''}</div>`;
  }

  if(subflow){
    h += `<div class="seg-bar">
      <div class="seg-label">${subflow.label}</div>
      ${subflow.options.map(o => `<button class="seg-btn ${o.id===activeSubOpt.id?'on':''}" style="--sc:${o.col}" onclick="WinthorApp.selectSubflow('${o.id}')">${o.label}</button>`).join('')}
    </div>`;
    h += `<div class="path-note">⚠️ ${subflow.note}</div>`;
  }

  h += `<div class="phase-steps-wrap">
    <div class="checklist-progress-wrap">
      <span class="step-hint" style="margin-bottom:0">Marque o que já foi feito · clique na rotina para ver o detalhe</span>
      <span class="checklist-progress-label">${doneCount}/${items.length} concluído${doneCount===1?'':'s'}</span>
    </div>
    <div class="checklist-progress-bar"><div class="checklist-progress-fill" style="width:${pct}%;background:${cat.col}"></div></div>
    <div class="checklist">`;
  items.forEach((r, i) => { h += checklistItemHtml(r, cat, i); });
  h += `</div></div>`;

  h += `<div class="phase-footer-link"><span class="flow-link" onclick="WinthorApp.goToCategory('${catId}')">Ver todas as rotinas desta categoria no Catálogo completo →</span></div>`;

  $id('flowCanvas').innerHTML = h;
  $id('flowToolbar').style.display = 'none';
}

function flowChipHtml(catId){
  const cat = CATEGORIAS[catId];
  return `<button class="flow-chip" style="--cc:${cat.col};--cl:${cat.lt}" onclick="WinthorApp.goToCategory('${catId}')">${ic(cat.icon)}<span>${cat.label}</span></button>`;
}

// ══════════════════════════════════════════════════
// CADASTROS PREPARATÓRIOS — agrupados por qual fase habilitam
// (ordem = ordem operacional, "base" primeiro por ser transversal)
// ══════════════════════════════════════════════════
const CADASTROS_CATS = ["cadastros_sistema","cadastros_comercial","cadastros_clientes","cadastros_produto","cadastros_financeiro","cadastros_fiscal"];
const HABILITA_ORDER = ["base", ...FLOW_CHAIN];
const HABILITA_META = {
  base: { label: "Base do Sistema (transversal)", col: "#334155", lt: "#E2E8F0", icon: "shield" }
};
const HABILITA_TITLE = {
  base: "Base do Sistema (transversal)",
  compras: "Para Comprar", precificacao: "Para Precificar", vendas: "Para Vender",
  expedicao: "Para Expedir", faturamento: "Para Faturar", devolucoes: "Para Receber Devolução",
  acerto: "Para Acertar Carga", contas_receber: "Para Gerir Contas a Receber", comissoes: "Para Apurar Comissões",
  contas_pagar: "Para Gerir Contas a Pagar", financeiro_numerario: "Para Movimentar Financeiro",
  estoque_inventario: "Para Gerir Estoque", atualizacoes_sistema: "Para Rodar Atualizações"
};
function cadastrosForHabilita(hId){
  return ROTINAS.filter(r => CADASTROS_CATS.includes(r.categoria) && r.habilita === hId);
}
function renderCadastrosPrepDetail(){
  const backLabel = flowLanding === 'guiado' ? '← Voltar à seleção guiada' : '← Voltar ao Ciclo Completo';
  let h = `<button class="back" onclick="WinthorApp.backToFlowMacro()">${backLabel}</button>`;
  h += `<div class="phase-hdr" style="--pc:#334155">
      <div class="phase-emoji">${ic('shield')}</div>
      <h2>Cadastros Essenciais e Obrigatórios</h2>
      <p>Organizados na mesma ordem do fluxo operacional: primeiro o que é transversal ao sistema, depois o que cada fase exige antes de começar — comprar, depois vender, e assim por diante. Cadastros com o selo de segmento (ex.: 🛒 Varejo) se aplicam apenas a esse canal.</p>
    </div>`;

  HABILITA_ORDER.forEach(hId => {
    const items = cadastrosForHabilita(hId);
    if(items.length === 0) return;
    const cat = hId === 'base' ? HABILITA_META.base : CATEGORIAS[hId];
    h += `<div class="cadprep-group">
      <div class="cadprep-group-hdr">
        <div class="cadprep-dot" style="background:${cat.col}"></div>
        <div class="cadprep-lbl" style="color:${cat.col}">${HABILITA_TITLE[hId]}</div>
        <div class="cadprep-count">${items.length} cadastro(s)</div>
        <div class="cadprep-line"></div>
      </div>
      <div class="phase-step-row">`;
    items.forEach((r, i) => { h += phaseStepCardHtml(r, cat, i); });
    h += `</div></div>`;
  });

  h += `<div class="phase-footer-link"><span class="flow-link" onclick="WinthorApp.goToCategory('cadastros_sistema')">Ver todos os cadastros no Catálogo completo →</span></div>`;

  $id('flowCanvas').innerHTML = h;
}

function flowExtCardHtml(catId, tagText){
  const cat = CATEGORIAS[catId];
  return `<div class="flow-ext-card" onclick="WinthorApp.goToCategory('${catId}')">
    <div class="flow-ext-icon" style="background:${cat.lt};color:${cat.col}">${ic(cat.icon)}</div>
    <div class="flow-ext-title">${cat.label}</div>
    <div class="flow-ext-tag">${tagText}</div>
    <div class="flow-ext-count">${countRoutines(catId)} rotina(s)</div>
  </div>`;
}

function cadprepCalloutHtml(){
  return `<div class="cadprep-callout" onclick="WinthorApp.openPhase('cadastros_prep')">
    <div class="cadprep-callout-icon">${ic('shield')}</div>
    <div>
      <div class="cadprep-callout-title">Antes de começar: cadastros essenciais</div>
      <div class="cadprep-callout-sub">O que precisa estar cadastrado no sistema antes de comprar, vender ou expedir</div>
    </div>
    <div class="cadprep-callout-arrow">→</div>
  </div>`;
}

// ══════════════════════════════════════════════════
// ENTRADA GUIADA — landing padrão da aba Fluxo do Processo:
// 2 perguntas rápidas (segmento + objetivo) em vez do ciclo inteiro de uma vez.
// ══════════════════════════════════════════════════
function renderGuiado(){
  let h = `<div class="flow-intro">Escolha o segmento do cliente e o que você precisa fazer agora — a gente te mostra só o caminho que importa, na ordem certa, com um checklist pra acompanhar.</div>`;

  h += cadprepCalloutHtml();

  h += `<div class="guided-card">
    <div class="guided-label">1. Qual o segmento do cliente?</div>
    <div class="guided-chips">${FLOW_SEGMENTS.vendas.map(s =>
      `<button class="guided-chip ${s.id===guidedSeg?'on':''}" onclick="WinthorApp.selectGuidedSeg('${s.id}')">${s.label}</button>`
    ).join('')}</div>
  </div>`;

  h += `<div class="guided-card">
    <div class="guided-label">2. O que você precisa fazer agora?</div>
    <div class="guided-chips">`;
  FLOW_CHAIN.forEach(catId => {
    const cat = CATEGORIAS[catId];
    const hasSplit = !!(FLOW_SEGMENTS[catId] || FLOW_SUBFLOWS[catId]);
    h += `<button class="guided-chip" onclick="WinthorApp.openGuidedObjetivo('${catId}')">${ic(cat.icon)}<span>${HABILITA_TITLE[catId]}</span>${hasSplit ? '<span class="gc-badge">🔀</span>' : ''}</button>`;
  });
  h += `</div></div>`;

  h += `<div class="phase-footer-link"><span class="flow-link" onclick="WinthorApp.setFlowLanding('macro')">Prefere ver o ciclo completo de uma vez? →</span></div>`;

  $id('flowCanvas').innerHTML = h;
}

function renderFlow(){
  $id('flowToolbar').style.display = '';
  if(currentPhase){ renderPhaseDetail(); return; }
  renderFlowToolbar();
  if(flowLanding === 'guiado'){ renderGuiado(); return; }

  let h = '';

  h += `<div class="flow-intro">`;
  if(flowMode === 'essencial'){
    h += `Este é o <strong>caminho operacional padrão</strong> do WinThor — o que fazer primeiro, na sequência, até fechar o ciclo. Fases com o selo <strong>🔀 caminhos</strong> variam conforme o cliente ou a operação — clique nelas para escolher o caminho certo.`;
  } else {
    h += `Mesma sequência essencial, agora com os <strong>módulos avançados</strong> (certificação PROFESSIONAL) conectados à fase que eles estendem. Módulos marcados como <em>transversais</em> apoiam o ciclo inteiro, não uma fase específica.`;
  }
  h += `</div>`;

  h += cadprepCalloutHtml();

  // Cadeia operacional — cadastros preparatórios ficam fora dela (callout acima),
  // já que são pré-requisito, não uma etapa do ciclo em si.
  h += `<div class="flow-cluster-label">Ciclo operacional</div>`;
  FLOW_CHAIN.forEach((catId, i) => {
    h += `<div class="flow-phase-block">`;
    h += `<div class="flow-chain">`;
    if(i>0) h += `<span class="flow-arrow">▶</span>`;
    h += flowNodeHtml(catId);
    h += `</div>`;
    if(flowMode === 'avancado' && FLOW_EXTENSIONS[catId]){
      h += `<div class="flow-ext-wrap">` + FLOW_EXTENSIONS[catId].map(extId => flowExtCardHtml(extId, 'estende esta fase')).join('') + `</div>`;
    }
    h += `</div>`;
  });

  if(flowMode === 'avancado'){
    h += `<div class="flow-cluster-label">Módulos Avançados Transversais (apoiam todo o ciclo)</div>`;
    h += `<div class="flow-cluster">` + FLOW_TRANSVERSAL.map(id => flowExtCardHtml(id, 'transversal')).join('') + `</div>`;
  }

  $id('flowCanvas').innerHTML = h;
}



$id('searchIcon').innerHTML = ic('search');
root.querySelector('.modal-close').innerHTML = ic('close');
$id('tabCatalogIcon').innerHTML = ic('book');
$id('tabFlowIcon').innerHTML = ic('shuffle');

function renderLevelToggle(){
  const opts = [{k:"TODOS", label:"Todos"}, {k:"ASSOCIATE", label: NIVEIS.ASSOCIATE.chip}, {k:"PROFESSIONAL", label: NIVEIS.PROFESSIONAL.chip}];
  $id('levelToggle').innerHTML = opts.map(o =>
    `<button class="level-btn ${o.k===currentLevel?'on':''}" onclick="WinthorApp.setLevel('${o.k}')">${o.label}</button>`
  ).join('');
}
function setLevel(l){ currentLevel = l; renderLevelToggle(); renderCatalog(); }

function matchesSearch(r, q){
  if(!q) return true;
  q = q.toLowerCase();
  return r.nome.toLowerCase().includes(q) || r.numero.includes(q) || r.summ.toLowerCase().includes(q);
}

function renderCatalog(){
  const q = $id('searchInput').value.trim();
  const filtered = ROTINAS.filter(r =>
    (currentLevel==='TODOS' || r.nivel===currentLevel) && matchesSearch(r, q)
  );

  $id('resultCount').textContent = `${filtered.length} rotina(s)`;

  if(filtered.length===0){
    $id('canvas').innerHTML = `<div class="empty">Nenhuma rotina encontrada para essa busca.</div>`;
    return;
  }

  const porCat = {};
  filtered.forEach(r => { (porCat[r.categoria] = porCat[r.categoria]||[]).push(r); });

  let h = '';
  Object.keys(porCat).forEach(catId => {
    const cat = CATEGORIAS[catId];
    const items = porCat[catId];
    h += `<div class="cat-block" id="cat-${catId}">
      <div class="cat-hdr">
        <div class="cat-icon" style="color:${cat.col}">${ic(cat.icon)}</div>
        <div class="cat-lbl" style="color:${cat.col}">${cat.label}</div>
        <div class="cat-count">${items.length} rotina(s)</div>
        <div class="cat-line"></div>
      </div>
      <div class="grid">`;
    items.forEach(r => {
      h += `<div class="rcard" style="--cc:${cat.col};--cl:${cat.lt}" onclick="WinthorApp.openModal('${r.numero}','${r.nivel}')">
        <div class="rcard-top">
          <div class="rcard-icon">${ic(r.icon)}</div>
          <span class="rcard-level">${NIVEIS[r.nivel].chip}</span>
        </div>
        <div class="rcard-num">Rotina ${r.numero}</div>
        <div class="rcard-title">${r.nome}</div>
        <div class="rcard-summ">${r.summ}</div>
      </div>`;
    });
    h += `</div></div>`;
  });

  $id('canvas').innerHTML = h;
}

// ══════════════════════════════════════════════════
// MODAL
// ══════════════════════════════════════════════════
function findRotina(numero, nivel){
  return ROTINAS.find(r => r.numero===numero && r.nivel===nivel);
}
function openModal(numero, nivel){
  const r = findRotina(numero, nivel);
  const cat = CATEGORIAS[r.categoria];
  const ii = r.inputs.map(x=>`<li>${ic('arrowIn')}<span>${x}</span></li>`).join('');
  const oo = r.outputs.map(x=>`<li>${ic('arrowOut')}<span>${x}</span></li>`).join('');
  const dd = r.dicas.map(x=>`<div class="dica-item">${ic('bulb')}<span>${x}</span></div>`).join('');
  const passosHtml = r.passos.map(p => `<li class="step-item"><span class="step-num" style="--cc:${cat.col}"></span><span class="step-text">${p}</span></li>`).join('');

  const tdnHtml = r.tdn
    ? `<a class="src-link tdn" href="${r.tdn}" target="_blank">${ic('book')}<span>Ver na Central de Atendimento / TDN</span></a>`
    : `<span class="src-missing">${ic('info')}<span>Nenhuma página de TDN/Central de Atendimento localizada para esta rotina.</span></span>`;
  const fonteHtml = r.fonte
    ? `<a class="src-link" href="${r.fonte}" target="_blank">${ic('play')}<span>Ver vídeo-fonte no YouTube</span></a>`
    : `<span class="src-missing">${ic('info')}<span>Conteúdo de referência (Fluxo Interativo) — sem vídeo-fonte específico da certificação.</span></span>`;

  // helper: monta um card de seção com faixa de título colorida (sólida) + corpo
  const secCard = (iconName, label, bodyHtml, tinted) =>
    `<div class="sec-card">
       <div class="sec-head">${ic(iconName)}<span>${label}</span></div>
       <div class="sec-body${tinted?' tinted':''}" style="--cl:${cat.lt}">${bodyHtml}</div>
     </div>`;

  const html = `
    <div class="detail-badge" style="background:${cat.lt};color:${cat.col}">Rotina ${r.numero}</div>
    <div class="detail-badge" style="background:#F1F5F9;color:#475569">${NIVEIS[r.nivel].label}</div>

    <div class="modal-top" style="background:${cat.lt}">
      <div class="modal-icon" style="background:#fff;color:${cat.col}">${ic(r.icon)}</div>
      <div>
        <h2>${r.nome}</h2>
        <p>${r.summ}</p>
      </div>
    </div>

    ${secCard('info', 'O que é?', `<p>${r.oque}</p>`)}
    ${secCard('gear', 'Como funciona?', `<ol class="steps">${passosHtml}</ol>`)}
    ${secCard('clock', 'Quando usar?', `<p>${r.quando}</p>`, true)}

    <div class="info-grid">
      ${secCard('arrowIn', 'Entradas', `<ul class="info-box-list" style="--cc:${cat.col}">${ii}</ul>`)}
      ${secCard('arrowOut', 'Resultados', `<ul class="info-box-list" style="--cc:${cat.col}">${oo}</ul>`)}
    </div>

    ${secCard('bulb', 'Dicas Práticas', dd, true)}

    <div class="src-links">
      ${fonteHtml}
      ${tdnHtml}
    </div>
  `;
  $id('modalInner').innerHTML = html;
  $id('backdrop').classList.add('on');
  if (previousBodyOverflow === null) previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  $id('backdrop').classList.remove('on');
  if (previousBodyOverflow !== null) {
    document.body.style.overflow = previousBodyOverflow;
    previousBodyOverflow = null;
  }
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $id('backdrop')?.classList.contains('on')) closeModal();
});


// ── API pública para os handlers inline do macro ──────────────────────────
window.WinthorApp = Object.assign(window.WinthorApp || {}, {
  switchView,
  renderCatalog,
  closeModal,
  setFlowLanding,
  setFlowMode,
  openPhase,
  openModal,
  toggleCheck,
  backToFlowMacro,
  selectPhaseSeg,
  selectSubflow,
  goToCategory,
  selectGuidedSeg,
  openGuidedObjetivo,
  setLevel
});

// ── INIT ──────────────────────────────────────────
renderLevelToggle();
renderCatalog();
renderFlow();
})();
