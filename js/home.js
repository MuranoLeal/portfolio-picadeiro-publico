
'use strict';

const THEME_STORAGE_KEY = 'picadeiro-theme';
let temaAtual = 'light';

try {
  const preferenciaSalva = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (preferenciaSalva === 'light' || preferenciaSalva === 'dark') {
    temaAtual = preferenciaSalva;
  }
} catch (erro) {
  console.warn('Não foi possível ler a preferência de tema salva.', erro);
}

document.documentElement.dataset.theme = temaAtual;

document.addEventListener('DOMContentLoaded', () => {
  const botaoTema = document.querySelector('[data-theme-toggle]');

  function aplicarTema(tema, salvar = false) {
    temaAtual = tema;
    document.documentElement.dataset.theme = tema;

    if (botaoTema) {
      botaoTema.setAttribute('aria-pressed', String(tema === 'dark'));
      botaoTema.setAttribute('aria-label', 'Alternar tema claro e escuro');
    }

    if (salvar) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, tema);
      } catch (erro) {
        console.warn('Não foi possível salvar a preferência de tema.', erro);
      }
    }
  }

  if (botaoTema) {
    aplicarTema(temaAtual);
    botaoTema.addEventListener('click', () => {
      aplicarTema(temaAtual === 'light' ? 'dark' : 'light', true);
    });
  }

  // Filtros do portfólio
  const filtros = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-category]');

  filtros.forEach((botao) => {
    botao.addEventListener('click', () => {
      const categoria = botao.dataset.filter;

      filtros.forEach((item) => {
        item.setAttribute('aria-pressed', String(item === botao));
      });

      cards.forEach((card) => {
        const corresponde =
          categoria === 'todos' ||
          card.dataset.category === categoria;

        card.hidden = !corresponde;
      });
    });
  });

  // Menu mobile
  const menuBotao = document.querySelector('[data-menu-toggle]');
  const navegacao = document.querySelector('[data-navigation]');

  if (menuBotao && navegacao) {
    menuBotao.addEventListener('click', () => {
      const aberto = menuBotao.getAttribute('aria-expanded') === 'true';

      menuBotao.setAttribute('aria-expanded', String(!aberto));
      navegacao.hidden = aberto;
    });

    navegacao.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBotao.setAttribute('aria-expanded', 'false');
        navegacao.hidden = true;
      });
    });
  }
});
