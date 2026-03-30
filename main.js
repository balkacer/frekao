import { content } from './data.js';

let currentLang = 'es';


lucide.createIcons();


const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});


mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});


const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('shadow-sm');
  } else {
    navbar.classList.remove('shadow-sm');
  }
});


const revealElements = document.querySelectorAll('.reveal');
const revealOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function (entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('active');
    observer.unobserve(entry.target);
  });
}, revealOptions);

revealElements.forEach(el => revealObserver.observe(el));


function renderFlavors(lang) {
  const container = document.getElementById('flavors-container');
  container.innerHTML = '';

  const categories = content[lang].flavors.categories;

  categories.forEach(cat => {

    const colorMap = {
      orange: { bg: 'bg-orange-100', text: 'text-brand-orange' },
      pink: { bg: 'bg-pink-100', text: 'text-brand-pink' },
      yellow: { bg: 'bg-yellow-100', text: 'text-brand-yellow' }
    };

    const theme = colorMap[cat.color];

    const section = document.createElement('div');
    section.className = 'reveal';

    let itemsHtml = '';
    cat.items.forEach(item => {
      itemsHtml += `
                <div class="flavor-card bg-white rounded-2xl p-6 border border-gray-100 flex flex-col items-center text-center group cursor-pointer">
                    <div class="w-24 h-24 rounded-full ${theme.bg} mb-6 flex items-center justify-center relative overflow-hidden transition-transform group-hover:scale-110">
                        <i data-lucide="ice-cream" class="w-10 h-10 ${theme.text} absolute"></i>
                    </div>
                    <h4 class="font-bold text-gray-900 mb-2">${item.name}</h4>
                    <p class="text-sm text-gray-500">${item.desc}</p>
                </div>
            `;
    });

    section.innerHTML = `
            <div class="flex items-center gap-4 mb-8">
                <div class="p-3 ${theme.bg} ${theme.text} rounded-2xl">
                    <i data-lucide="${cat.icon}" class="w-6 h-6"></i>
                </div>
                <h3 class="font-display text-2xl font-bold text-gray-900">${cat.name}</h3>
                <div class="h-px bg-gray-200 flex-grow ml-4"></div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                ${itemsHtml}
            </div>
        `;

    container.appendChild(section);
  });


  lucide.createIcons();


  container.querySelectorAll('.reveal').forEach(el => {

    setTimeout(() => revealObserver.observe(el), 100);
  });
}


function updateLanguage(lang) {
  const data = content[lang];


  document.querySelectorAll('[data-i18n]').forEach(el => {
    const path = el.getAttribute('data-i18n').split('.');
    let value = data;
    path.forEach(key => { value = value[key]; });
    if (value) el.innerHTML = value; // innerHTML to preserve spans inside hero title
  });


  renderFlavors(lang);


  document.getElementById('current-lang').textContent = lang.toUpperCase();
}


renderFlavors(currentLang);


const langToggle = document.getElementById('lang-toggle');
const langToggleMobile = document.getElementById('lang-toggle-mobile');

function switchLang() {
  currentLang = currentLang === 'es' ? 'en' : 'es';
  updateLanguage(currentLang);
}

langToggle.addEventListener('click', switchLang);
langToggleMobile.addEventListener('click', switchLang);
