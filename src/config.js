// >>> EDITE AQUI: todos os links e textos de venda ficam neste arquivo. <<<

const WHATS = "5521965737988";

export const LINKS = {
  // TODO: cole o link de pagamento (Mercado Pago, Stripe, Hotmart, Pix copia-e-cola etc.)
  pagamento: "https://SEU-LINK-DE-PAGAMENTO",
  // TODO: cole o link de convite do grupo de WhatsApp
  grupo: "https://chat.whatsapp.com/SEU-CONVITE",
  // TODO: coloque o PDF em /public/ebook.pdf (ou cole a URL da página de captura)
  ebook: "/ebook.pdf",
  whatsapp: (msg) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`,
};

export const MENSAGENS = {
  contratar:
    "Olá, Marianna! Quero saber mais sobre a palestra Meio Ambiente S.A. para o meu evento.",
  duvida: "Olá, Marianna! Tenho uma dúvida sobre a palestra Meio Ambiente S.A.",
};

export const EBOOK = {
  titulo: "ESG com dados na cadeia da reciclagem",
  subtitulo: "Guia gratuito para começar a medir resultados ambientais e sociais.",
};

export const CONTATO = {
  email: "mahvalenterj@gmail.com",
  whatsappLabel: "+55 21 96573-7988",
  whatsappUrl: `https://wa.me/${WHATS}`,
  linkedin: "https://www.linkedin.com/in/marianna-corr%C3%AAa-da-silva-valente/",
};
