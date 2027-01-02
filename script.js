// @ts-nocheck

let currentLang = localStorage.getItem('lang') || 'hu';
let translations = {};

async function loadLang(lang) {
  try {
    const response = await fetch(`lang/lang_${lang.toUpperCase()}.json`);
    if (!response.ok) {
      throw new Error(`Failed to load language: ${response.status}`);
    }

    const data = await response.json();

    translations = data;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    applyTranslations();
    } catch (err) {
      console.error('Language load error:', err);
    }
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    const translation = getTranslation(key);
    
    if (translation !== undefined) {
      element.textContent = translation;
    }
  });

  document.querySelectorAll('[data-i18n-title]').forEach(element => {
    const key = element.getAttribute('data-i18n-title');
    const translation = getTranslation(key);

    if (translation !== undefined) {
      element.setAttribute('title', translation);
    }
  });
}

function getTranslation(key) {
  return key
    .split('.')
    .reduce((value, part) => value?.[part], translations);
}

document.querySelectorAll('.drive_player_placeholder').forEach(button => {
  button.addEventListener('click', () => {
    const player = button.closest('.drive_player');
    const iframe = document.createElement('iframe');

    iframe.src = button.dataset.videoSrc;
    iframe.title = button.dataset.videoTitle;
    iframe.allowFullscreen = true;
    iframe.setAttribute('allow', 'autoplay; fullscreen');

    player.replaceChildren(iframe);
  });
});

document.getElementById('lang_EN').addEventListener('click', () => loadLang('en'));
document.getElementById('lang_HU').addEventListener('click', () => loadLang('hu'));
document.getElementById('lang_DE').addEventListener('click', () => loadLang('de'));

loadLang(currentLang);

document.addEventListener('click', function (event) {
  const navbar = document.getElementById('navbarNavAltMarkup');
  const toggleButton = document.getElementById('openCloseBtn');

  if (navbar.classList.contains('show') &&
      !toggleButton.contains(event.target)) {
    bootstrap.Collapse.getInstance(navbar)?.hide();
  }
});
