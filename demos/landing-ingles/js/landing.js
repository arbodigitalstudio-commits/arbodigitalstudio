const leadForm = document.getElementById('leadForm');
const leadMsg = document.getElementById('leadMsg');

leadForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('leadName').value.trim();
  const goal = document.getElementById('leadGoal').value;
  leadMsg.textContent = `✓ ¡Listo, ${name}! Registramos tu interés en "${goal}". Así vería tu cliente la confirmación al capturar un contacto.`;
  leadForm.reset();
});