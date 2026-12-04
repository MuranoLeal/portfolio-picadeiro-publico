
'use strict';

function whatsappUrl(numero, mensagem = '') {
  const telefone = String(numero || '').replace(/\D/g, '');

  if (telefone.length < 10 || telefone.length > 15) return '';

  const texto = encodeURIComponent(String(mensagem || ''));
  return `https://wa.me/${telefone}${texto ? `?text=${texto}` : ''}`;
}

// Aceita somente links públicos do Google Forms.
function ehLinkAdministrativo(valor) {
  const texto = String(valor || '').trim();

  if (!texto) return true;

  try {
    const url = new URL(texto);

    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      (url.port && url.port !== '443')
    ) {
      return true;
    }

    const host = url.hostname.toLowerCase();
    const caminho = url.pathname;

    // Link curto oficial do Google Forms.
    if (host === 'forms.gle') {
      return !/^\/[a-zA-Z0-9_-]+\/?$/.test(caminho);
    }

    // Link público do Google Forms.
    if (host === 'docs.google.com') {
      return !/^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[a-zA-Z0-9_-]+\/viewform\/?$/.test(caminho);
    }

    return true;
  } catch {
    return true;
  }
}

function validarConfigAdmin(body = {}) {
  const erros = [];

  const valores = {
    agencia: {
      nome: String(body.nome || '').trim(),
      frase: String(body.frase || '').trim(),
    },
    orcamento: {
      formUrl: String(body.formUrl || '').trim(),
    },
    contato: {
      whatsapp: String(body.whatsapp || '').trim(),
      email: String(body.email || '').trim(),
      instagram: String(body.instagram || '').trim(),
    },
  };

  if (valores.agencia.nome.length > 100) {
    erros.push('O nome da agência deve ter no máximo 100 caracteres.');
  }

  if (valores.agencia.frase.length > 200) {
    erros.push('A frase deve ter no máximo 200 caracteres.');
  }

  const formUrl = valores.orcamento.formUrl;

  if (formUrl && ehLinkAdministrativo(formUrl)) {
    erros.push('Use um link público válido do Google Forms.');
  }

  if (valores.contato.whatsapp) {
    const numero = valores.contato.whatsapp.replace(/\D/g, '');

    if (numero.length < 10 || numero.length > 15) {
      erros.push('Informe um número de WhatsApp válido com código do país.');
    }
  }

  const email = valores.contato.email;

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    erros.push('Informe um e-mail válido.');
  }

  const instagram = valores.contato.instagram;

  if (
    instagram &&
    !/^(?:@?[a-zA-Z0-9._]{1,30}|https:\/\/(?:www\.)?instagram\.com\/[a-zA-Z0-9._]{1,30}\/?)$/.test(instagram)
  ) {
    erros.push('Informe um usuário ou link válido do Instagram.');
  }

  return { values: valores, errors: erros };
}


function publicSite(raw) {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const agencia = src.agencia && typeof src.agencia === 'object' ? src.agencia : {};
  const orcamento = src.orcamento && typeof src.orcamento === 'object' ? src.orcamento : {};
  const contato = src.contato && typeof src.contato === 'object' ? src.contato : {};

  const nome = String(agencia.nome || '').trim() || 'Picadeiro';
  const frase = String(agencia.frase || '').trim();
  const avisosPendentes = src.avisosPendentes !== false;

  const formRaw = String(orcamento.formUrl || '').trim();
  let orcamentoUrl = '';
  if (formRaw && !ehLinkAdministrativo(formRaw)) {
    try { orcamentoUrl = new URL(formRaw).toString(); } catch { orcamentoUrl = ''; }
  }

  let tel = String(contato.whatsapp || '').replace(/\D/g, '');
  if (tel.length === 10 || tel.length === 11) tel = '55' + tel;
  const waUrl = tel.length >= 10 && tel.length <= 15 ? `https://wa.me/${tel}` : '';

  const emailRaw = String(contato.email || '').trim();
  const emailValido = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(emailRaw) ? emailRaw : '';
  const emailHref = emailValido ? `mailto:${emailValido}` : '';

  const igRaw = String(contato.instagram || '').trim();
  let igHandle = '';
  const mAt = igRaw.match(/^@?([a-zA-Z0-9._]{1,30})$/);
  const mUrl = igRaw.match(/^https:\/\/(?:www\.)?instagram\.com\/([a-zA-Z0-9._]{1,30})\/?$/i);
  if (mAt) igHandle = mAt[1];
  else if (mUrl) igHandle = mUrl[1];
  const instagramUrl = igHandle ? `https://www.instagram.com/${igHandle}/` : '';

  return {
    nome,
    frase,
    avisosPendentes,
    orcamentoUrl,
    whatsappUrl: waUrl,
    email: emailValido,
    emailHref,
    instagram: igHandle ? `@${igHandle}` : '',
    instagramUrl,
  };
}

module.exports = {
  whatsappUrl,
  ehLinkAdministrativo,
  validarConfigAdmin,
  publicSite,
};
