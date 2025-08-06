const flechasContainer = document.getElementById('flechas');
const corazonGrande = document.getElementById('corazonGrande');

let escala = 0.2;

// Coordenadas de disparo (arco del muñeco)
const origen = { x: 130, y: 140 };
const destino = { x: window.innerWidth * 0.6, y: window.innerHeight * 0.3 };

function lanzarFlecha() {
  const flecha = document.createElement('div');
  flecha.classList.add('flecha');
  flecha.innerText = '❤️➵'; // Corazón con flecha
  flechasContainer.appendChild(flecha);

  // Posición inicial
  flecha.style.left = `${origen.x}px`;
  flecha.style.top = `${origen.y}px`;

  // Dirección hacia el corazón grande
  const deltaX = destino.x - origen.x;
  const deltaY = destino.y - origen.y;

  requestAnimationFrame(() => {
    flecha.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.3)`;
    flecha.style.opacity = '0';
  });

  setTimeout(() => {
    flecha.remove();
    crecerCorazonGrande();
  }, 2000);
}

function crecerCorazonGrande() {
  escala += 0.02;
  corazonGrande.style.transform = `translate(-50%, -50%) scale(${escala})`;
}

// Dispara una flecha cada 150ms para que parezca continuo
setInterval(lanzarFlecha, 150);
