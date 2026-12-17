function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ARBO Digital Studio - comportamiento del sitio
// Dato de contacto: cámbialo aquí si algún día se actualiza.
var EMAIL = 'arbodigitalstudio@gmail.com';
var WEB3FORMS_KEY = 'a7426a2e-53fe-4b70-834f-b50d67e39a51';

// Menú en celular
var menuBtn = document.querySelector('.menu');
if (menuBtn) {
  menuBtn.addEventListener('click', function () {
    var open = document.querySelector('nav').classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}

// Formulario de contacto con Web3Forms
var contactForm = document.getElementById('contactForm');
var formStatus = document.getElementById('formStatus');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var submitBtn = contactForm.querySelector('button[type="submit"]');
    var formData = new FormData(contactForm);

    formData.append('access_key', WEB3FORMS_KEY);
    formData.append('subject', 'Nueva consulta desde ARBO Digital Studio');
    formData.append('from_name', 'ARBO Digital Studio');

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
    }
    if (formStatus) {
      formStatus.textContent = '';
    }

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        if (data.success) {
          var nombreCliente = formData.get('nombre') || 'tu mensaje';
          var servicioElegido = formData.get('servicio');

          if (formStatus) {
            formStatus.innerHTML =
              '<div class="confirm-card">' +
                '<div class="confirm-badge" aria-hidden="true">✓</div>' +
                '<div>' +
                  '<strong>¡Consulta recibida, ' + escapeHtml(nombreCliente) + '!</strong>' +
                  '<p>Recibimos tu información' +
                    (servicioElegido ? ' sobre <b>' + escapeHtml(servicioElegido) + '</b>' : '') +
                    '. Revisaremos los detalles y te responderemos a la brevedad.</p>' +
                  '<button type="button" class="confirm-reset" id="newInquiryBtn">Enviar otra consulta</button>' +
                '</div>' +
              '</div>';

            var newBtn = document.getElementById('newInquiryBtn');
            if (newBtn) {
              newBtn.addEventListener('click', function () {
                formStatus.innerHTML = '';
              });
            }
          }
          contactForm.reset();
        
        } else {
          if (formStatus) {
            formStatus.textContent = data.message || 'No se pudo enviar el mensaje. Intenta de nuevo en unos minutos.';
          }
        }
      })
      .catch(function () {
        if (formStatus) {
          formStatus.textContent = 'Hubo un problema de conexión al enviar. Intenta de nuevo o escríbenos por WhatsApp.';
        }
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Enviar consulta';
        }
      });
  });
}

// Botón flotante de WhatsApp en todas las páginas
document.addEventListener('DOMContentLoaded', function () {
  if (document.querySelector('.wa-float')) return;

  var waLink = document.createElement('a');
  waLink.href = 'https://wa.me/50238855882?text=' +
    encodeURIComponent('Hola ARBO Digital Studio, me gustaría consultar sobre un proyecto.');
  waLink.className = 'wa-float';
  waLink.target = '_blank';
  waLink.rel = 'noopener noreferrer';
  waLink.setAttribute('aria-label', 'Escribir por WhatsApp a ARBO Digital Studio');
  waLink.title = 'WhatsApp';
  waLink.innerHTML =
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">' +
    '<path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43zm-8.45 18.33h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.51-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/>' +
    '</svg>';

  document.body.appendChild(waLink);
});

/* Traducción a inglés */
var TRANSLATIONS = {
  es: {
    lang_btn: 'EN',
    nav_home: 'Inicio',
    nav_services: 'Servicios',
    nav_projects: 'Proyectos',
    nav_about: 'Nosotros',
    nav_contact: 'Contacto',
    hero_title: 'Soluciones digitales pensadas para crecer',
    hero_lead: 'Diseñamos y desarrollamos sitios web claros, rápidos y enfocados en resultados reales.'
  },
  en: {
    lang_btn: 'ES',
    nav_home: 'Home',
    nav_services: 'Services',
    nav_projects: 'Projects',
    nav_about: 'About',
    nav_contact: 'Contact',
    hero_title: 'Digital solutions built for growth',
    hero_lead: 'We design and build clear, fast websites focused on real business results.'
  }
};

function applyLanguage(lang) {
  var dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
  document.documentElement.lang = lang;
  localStorage.setItem('arbo_lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
    var key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  var toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) {
    toggleBtn.textContent = dict.lang_btn;
  }
}

document.addEventListener('DOMContentLoaded', function () {
  var savedLang = localStorage.getItem('arbo_lang') || 'es';
  applyLanguage(savedLang);

  var toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var current = localStorage.getItem('arbo_lang') || 'es';
      applyLanguage(current === 'es' ? 'en' : 'es');
    });
  }
});