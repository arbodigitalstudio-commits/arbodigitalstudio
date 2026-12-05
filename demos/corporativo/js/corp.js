const VEHICLES = [
  {
    id: 'Mercedes-AMG GT 53 (2025)',
    model: 'Mercedes-AMG GT 53',
    year: 2025,
    cat: 'deportivo',
    catLabel: 'Coupé & Deportivo',
    specs: '3.0L Biturbo EQ Boost · AWD · 1,800 km',
    price: '$118,500'
  },
  {
    id: 'Porsche Cayenne Coupé (2024)',
    model: 'Porsche Cayenne Coupé',
    year: 2024,
    cat: 'suv',
    catLabel: 'SUV de Lujo',
    specs: 'V6 Turbo · Tiptronic S · 6,400 km',
    price: '$96,000'
  },
  {
    id: 'BMW 740i xDrive Executive (2025)',
    model: 'BMW 740i xDrive',
    year: 2025,
    cat: 'sedan',
    catLabel: 'Sedán Ejecutivo',
    specs: 'TwinPower Turbo · Tracción Integral · 2,100 km',
    price: '$104,900'
  },
  {
    id: 'Range Rover Autobiography (2024)',
    model: 'Range Rover Autobiography',
    year: 2024,
    cat: 'suv',
    catLabel: 'SUV de Lujo',
    specs: 'MHEV · Suspensión Neumática · 5,200 km',
    price: '$132,000'
  }
];

const vehicleGrid = document.getElementById('vehicleGrid');
const vehicleSelect = document.getElementById('vehicleSelect');
const apptForm = document.getElementById('apptForm');
const apptStatus = document.getElementById('apptStatus');

function renderVehicles(cat = 'all') {
  const list = cat === 'all' ? VEHICLES : VEHICLES.filter(v => v.cat === cat);

  vehicleGrid.innerHTML = list.map(v => `
    <article class="vehicle-card">
      <div class="vehicle-banner">
        <span class="vehicle-tag">${v.catLabel}</span>
        <span class="vehicle-year">${v.year}</span>
      </div>
      <h3>${v.model}</h3>
      <p class="vehicle-specs">${v.specs}</p>
      <div class="vehicle-foot">
        <span class="vehicle-price">${v.price}</span>
        <button class="select-btn" onclick="selectVehicleForAppointment('${v.id}')">Consultar</button>
      </div>
    </article>
  `).join('');
}

function selectVehicleForAppointment(vehicleId) {
  vehicleSelect.value = vehicleId;
  apptStatus.textContent = `Unidad seleccionada: ${vehicleId}. Completa tus datos para coordinar.`;
  document.getElementById('cita').scrollIntoView({ behavior: 'smooth' });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderVehicles(btn.dataset.cat);
  });
});

apptForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const chosen = vehicleSelect.value;
  apptStatus.textContent = `✓ Solicitud registrada para ${name} (${chosen}). Así vería el prospecto la confirmación en la demo.`;
  apptForm.reset();
});

renderVehicles();