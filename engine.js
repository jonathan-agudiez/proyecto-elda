const streets = [
    "Calle Nueva", "Calle Colón", "Antonino Vera", "Barberán y Collar", 
    "Poeta Zorrilla", "Menéndez Pelayo", "Dahellos", "Ortega y Gasset",
    "Manuel Maestre", "Jardines", "Pedrito Rico"
];

const state = {
    pib: 100,
    noise: 20,
    isBossActive: false
};

const world = document.getElementById('game-world');

// Inicializar Calles
streets.forEach(name => {
    const section = document.createElement('section');
    section.className = 'street';
    section.innerHTML = `<h2>${name}</h2><div class="building-row"></div>`;
    
    const row = section.querySelector('.building-row');
    for(let i=0; i<6; i++) {
        const b = document.createElement('div');
        b.className = 'building shop';
        b.onclick = () => transformToCuartelillo(b);
        row.appendChild(b);
    }
    world.appendChild(section);
});

function transformToCuartelillo(el) {
    if(el.classList.contains('cuartelillo')) return;
    
    el.classList.remove('shop');
    el.classList.add('cuartelillo');
    
    state.pib -= 2;
    state.noise += 5;
    updateUI();
    
    gsap.from(el, { scale: 1.2, duration: 0.3 });
}

function updateUI() {
    document.getElementById('pib-val').innerText = state.pib;
    document.getElementById('pib-bar').style.width = state.pib + '%';
    
    document.getElementById('noise-val').innerText = state.noise;
    document.getElementById('noise-bar').style.width = Math.min(state.noise, 100) + '%';

    if(state.pib < 40 && !state.isBossActive) {
        showBoss();
    }
}

function showBoss() {
    state.isBossActive = true;
    const boss = document.getElementById('boss-container');
    boss.classList.remove('hidden');
}

// Eventos Aleatorios
setInterval(() => {
    if(Math.random() > 0.7) {
        const toast = document.getElementById('event-toast');
        const events = [
            "¡CALLE CORTADA POR ALMUERZO!",
            "¡ENSAYO DE CHARANGA A LAS 16:00!",
            "¡TRASPASO DE NEGOCIO POR RUIDO!"
        ];
        toast.innerText = events[Math.floor(Math.random()*events.length)];
        toast.style.display = 'block';
        setTimeout(() => toast.style.display = 'none', 3000);
        
        state.pib -= 1;
        updateUI();
    }
}, 5000);

document.getElementById('complain-btn').onclick = () => {
    alert("Error 404: La administración está en el casino. Inténtelo después de fiestas.");
};