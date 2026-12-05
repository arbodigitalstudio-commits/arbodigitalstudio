// ARBO Digital Studio - comportamiento del sitio
// Dato de contacto: cámbialo aquí si algún día se actualiza.
var EMAIL = 'arbodigitalstudio@gmail.com';

// Menú en celular
var menuBtn = document.querySelector('.menu');
if (menuBtn) {
  menuBtn.addEventListener('click', function () {
    var open = document.querySelector('nav').classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}

// Formulario de contacto: abre la app de correo con el mensaje escrito.
// Más adelante se puede cambiar por Formspree o Web3Forms.
var form = document.getElementById('f');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var nombre = d.get('nombre');
    var cuerpo = 'Nombre: ' + nombre + '\nCorreo: ' + d.get('correo') + '\n\n' + d.get('mensaje');
    location.href = 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent('Consulta desde la web – ' + nombre) +
      '&body=' + encodeURIComponent(cuerpo);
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
```[cite: 9]

Recuerda tener también las reglas de `.wa-float` en `css/styles.css` para que se posicione abajo a la derecha[cite: 9]. Si en alguna página no cargas `js/main.js`, ahí mismo puedes pegar el enlace `<a class="wa-float" ...>` directamente.