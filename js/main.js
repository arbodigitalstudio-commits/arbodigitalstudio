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
