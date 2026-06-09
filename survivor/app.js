// =============================================
//  SURVIVOR STUDENT GUIDE — Lógica principal
// =============================================

// --- Estado ---
let filtroPresupuesto = 'all';
let filtroTipo = 'todos';
let selectedStars = 0;
let reviews = [...RESENAS_INICIALES];

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  renderCards();
  renderQuickMap();
  renderReviews();
  buildSelectLugares();
  setupStars();
  setupFilters();
  setupCharCount();
});

// =============================================
//  DIRECTORIO
// =============================================
function renderCards() {
  const grid = document.getElementById('cardsGrid');
  const noResults = document.getElementById('noResults');
  const filtered = RESTAURANTES.filter(r => {
    const matchP = filtroPresupuesto === 'all' || r.precio === filtroPresupuesto;
    const matchT = filtroTipo === 'todos' || r.tipo === filtroTipo;
    return matchP && matchT;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }
  noResults.style.display = 'none';

  grid.innerHTML = filtered.map(r => {
    const priceClass = r.precio === '$' ? '' : r.precio === '$$' ? 'mid' : 'high';
    const avgRating = getAvgRating(r.nombre);
    const ratingHTML = avgRating
      ? `<span class="card-rating">★ ${avgRating}</span>`
      : '';
    return `
    <div class="card" id="card-${r.id}">
      <div class="card-img-wrap">
        <img src="${r.imagen}" alt="${r.nombre}" class="card-img" loading="lazy" />
      </div>
      
      <div class="card-top">
        <span class="card-emoji">${r.emoji}</span>
        <span class="card-price ${priceClass}">${r.precio} · ${r.rango}</span>
      </div>
      <div class="card-body">
        <div class="card-name">${r.nombre}</div>
        <div class="card-tipo">${labelTipo(r.tipo)}</div>
        <div class="card-desc">${r.descripcion}</div>
        <div class="card-meta">
          <span>🚶 ${r.distancia}</span>
          <span>🕐 ${r.horario}</span>
          ${ratingHTML}
        </div>
      </div>
    </div>`;
  }).join('');
}

function labelTipo(tipo) {
  const labels = { tacos: '🌮 Tacos / Antojitos', cafe: '☕ Café / Desayunos', corrida: '🍱 Comida Corrida', tortas: '🥖 Tortas / Hamburgesas', pizza: '🍕 Pizza / Comida Rápida' };
  return labels[tipo] || tipo;
}

function getAvgRating(nombre) {
  const lugarReviews = reviews.filter(r => r.lugar === nombre);
  if (!lugarReviews.length) return null;
  const avg = lugarReviews.reduce((a, r) => a + r.estrellas, 0) / lugarReviews.length;
  return avg.toFixed(1);
}

function setupFilters() {
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filtroPresupuesto = btn.dataset.filter;
      renderCards();
    });
  });
  document.querySelectorAll('[data-tipo]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-tipo]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filtroTipo = btn.dataset.tipo;
      renderCards();
    });
  });
}

// =============================================
//  MAPA
// =============================================
function loadMap() {
  document.getElementById('mapOverlay').style.display = 'none';
}

function renderQuickMap() {
  const grid = document.getElementById('quickGrid');
  grid.innerHTML = RESTAURANTES.map(r => `
    <div class="quick-card">
      <div class="quick-name">${r.emoji} ${r.nombre}</div>
      <div class="quick-info">
        🚶 ${r.distancia} del campus<br>
        🕐 ${r.horario}<br>
        💰 ${r.rango}
      </div>
    </div>
  `).join('');
}

function toggleMenu() {
  document.getElementById('navMobile').classList.toggle('open');
}

// =============================================
//  RESEÑAS
// =============================================
function buildSelectLugares() {
  const select = document.getElementById('reviewLugar');
  const filterSelect = document.getElementById('filterLugarReviews');
  RESTAURANTES.forEach(r => {
    const opt = document.createElement('option');
    opt.value = r.nombre; opt.textContent = r.nombre;
    select.appendChild(opt);

    const opt2 = document.createElement('option');
    opt2.value = r.nombre; opt2.textContent = r.nombre;
    filterSelect.appendChild(opt2);
  });
}

function setupStars() {
  const stars = document.querySelectorAll('#starRow .star');
  stars.forEach(star => {
    star.addEventListener('click', () => {
      selectedStars = parseInt(star.dataset.v);
      updateStarUI();
    });
    star.addEventListener('mouseover', () => {
      const v = parseInt(star.dataset.v);
      stars.forEach(s => s.classList.toggle('lit', parseInt(s.dataset.v) <= v));
    });
    star.addEventListener('mouseleave', () => updateStarUI());
  });
}

function updateStarUI() {
  document.querySelectorAll('#starRow .star').forEach(s =>
    s.classList.toggle('lit', parseInt(s.dataset.v) <= selectedStars)
  );
}

function setupCharCount() {
  const ta = document.getElementById('reviewComentario');
  ta.addEventListener('input', () => {
    document.getElementById('charCount').textContent = `${ta.value.length}/200`;
  });
}

function clearErrors() {
  ['errNombre','errLugar','errStars','errComentario'].forEach(id => {
    document.getElementById(id).textContent = '';
  });
  ['reviewNombre','reviewLugar','reviewComentario'].forEach(id => {
    document.getElementById(id).classList.remove('error');
  });
}

function submitReview() {
  clearErrors();
  const nombre = document.getElementById('reviewNombre').value.trim();
  const lugar = document.getElementById('reviewLugar').value;
  const comentario = document.getElementById('reviewComentario').value.trim();
  let valid = true;

  if (!nombre) {
    document.getElementById('errNombre').textContent = 'Escribe tu nombre.';
    document.getElementById('reviewNombre').classList.add('error');
    valid = false;
  }
  if (!lugar) {
    document.getElementById('errLugar').textContent = 'Selecciona un lugar.';
    document.getElementById('reviewLugar').classList.add('error');
    valid = false;
  }
  if (!selectedStars) {
    document.getElementById('errStars').textContent = 'Selecciona una calificación.';
    valid = false;
  }
  if (!comentario) {
    document.getElementById('errComentario').textContent = 'Escribe un comentario.';
    document.getElementById('reviewComentario').classList.add('error');
    valid = false;
  } else if (comentario.length < 10) {
    document.getElementById('errComentario').textContent = 'El comentario es muy corto (mínimo 10 caracteres).';
    document.getElementById('reviewComentario').classList.add('error');
    valid = false;
  }

  if (!valid) return;

  reviews.unshift({ nombre, lugar, estrellas: selectedStars, comentario, fecha: 'ahora mismo' });

  // Reset form
  document.getElementById('reviewNombre').value = '';
  document.getElementById('reviewLugar').value = '';
  document.getElementById('reviewComentario').value = '';
  document.getElementById('charCount').textContent = '0/200';
  selectedStars = 0;
  updateStarUI();

  const msg = document.getElementById('successMsg');
  msg.textContent = '✅ ¡Reseña publicada! Gracias por tu aporte.';
  setTimeout(() => msg.textContent = '', 4000);

  renderReviews();
  renderCards(); // actualiza rating promedio en tarjetas
}

function renderReviews() {
  const list = document.getElementById('reviewsList');
  const filtro = document.getElementById('filterLugarReviews').value;
  const filtered = filtro === 'todos' ? reviews : reviews.filter(r => r.lugar === filtro);

  if (!filtered.length) {
    list.innerHTML = '<div class="empty-reviews">Aún no hay reseñas aquí. ¡Sé el primero!</div>';
    return;
  }

  list.innerHTML = filtered.map(r => `
    <div class="review-item">
      <div class="review-top">
        <div>
          <div class="review-author">${r.nombre}</div>
          <div class="review-lugar">📍 ${r.lugar} · ${r.fecha}</div>
        </div>
        <div class="review-stars">${'★'.repeat(r.estrellas)}${'☆'.repeat(5 - r.estrellas)}</div>
      </div>
      <div class="review-text">${r.comentario}</div>
    </div>
  `).join('');
}
