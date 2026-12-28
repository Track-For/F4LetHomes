// Configuração lida das variáveis de ambiente da Vercel. Nenhum segredo fica no código.

function pct(name, fallback) {
  const raw = process.env[name];
  const v = Number(raw);
  return raw !== undefined && raw !== '' && Number.isFinite(v) && v >= 0 && v <= 50 ? v : fallback;
}

function num(name, fallback) {
  const v = Number(process.env[name]);
  return Number.isFinite(v) && v > 0 ? v : fallback;
}

export function env() {
  return {
    mpAccessToken: process.env.MP_ACCESS_TOKEN || '',
    mpPublicKey: process.env.MP_PUBLIC_KEY || '',
    mpWebhookSecret: process.env.MP_WEBHOOK_SECRET || '',
    staysBaseUrl: (process.env.STAYS_BASE_URL || 'https://fletho.stays.net').replace(/\/+$/, ''),
    staysClientId: process.env.STAYS_CLIENT_ID || '',
    staysClientSecret: process.env.STAYS_CLIENT_SECRET || '',
    // Conta financeira da Stays que recebe os lançamentos (obrigatória na API). Pelo ID ou, sem ele, pelo nome.
    staysPaymentProviderId: process.env.STAYS_PAYMENT_PROVIDER_ID || '',
    staysPaymentProviderName: process.env.STAYS_PAYMENT_PROVIDER_NAME || 'Checkout 4let',
    publicBaseUrl: (process.env.PUBLIC_BASE_URL || 'https://pagamento.f4let.com').replace(/\/+$/, ''),
    siteUrl: (process.env.SITE_URL || 'https://www.f4let.com').replace(/\/+$/, ''),
    maxInstallments: Math.min(num('MAX_INSTALLMENTS', 3), 12),
    // O Mercado Pago só aceita vencimento de Pix entre 30 minutos e 30 dias. Abaixo de 30 o pagamento é recusado,
    // por isso o valor nunca fica menor que 30. O prazo de 15 minutos do Lucio é o PAYMENT_WINDOW_MINUTES abaixo.
    pixExpirationMinutes: Math.max(num('PIX_EXPIRATION_MINUTES', 30), 30),
    // Prazo para pagar a pré-reserva (Stays: "Processos de reserva não finalizados", 15 min desde 14/12/2026).
    // A página mostra o contador; quem cancela a reserva é a Stays.
    paymentWindowMinutes: num('PAYMENT_WINDOW_MINUTES', 15),
    // Desconto no Pix, em %, sobre o valor em aberto (decisão do Lucio em 24/11/2026: 5%). 0 desliga.
    pixDiscountPercent: pct('PIX_DISCOUNT_PERCENT', 5),
    statementDescriptor: (process.env.STATEMENT_DESCRIPTOR || '4LETHOMES').slice(0, 13),
    // Cancelamento pelo hóspede (/cancelar/CODIGO). Só liga com 1.
    cancelEnabled: process.env.CANCEL_ENABLED === '1',
    mockStays: process.env.MOCK_STAYS === '1',
  };
}
