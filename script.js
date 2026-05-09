// ===============================
// FORMULARIO DE RESERVAS
// ===============================

const form = document.getElementById('appointmentForm');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Obtener datos del formulario
    const nombre = form.querySelector('input[type="text"]').value;
    const correo = form.querySelector('input[type="email"]').value;
    const fecha = form.querySelector('input[type="date"]').value;
    const servicio = form.querySelector('select').value;

    // Validación simple
    if(nombre === '' || correo === '' || fecha === '' || servicio === ''){
        alert('⚠️ Completa todos los campos');
        return;
    }

    // Mensaje de éxito
    alert(`
✅ Reserva Confirmada

👤 Cliente: ${nombre}
📧 Correo: ${correo}
📅 Fecha: ${fecha}
💈 Servicio: ${servicio}
    `);

    // Limpiar formulario
    form.reset();
});


// ===============================
// EFECTO NAVBAR AL HACER SCROLL
// ===============================

window.addEventListener('scroll', function () {

    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 50) {
        navbar.style.background = '#000';
        navbar.style.padding = '10px 0';
        navbar.style.transition = '0.3s';
    } else {
        navbar.style.background = 'transparent';
        navbar.style.padding = '15px 0';
    }
});


// ===============================
// SCROLL SUAVE EN MENÚ
// ===============================

document.querySelectorAll('.nav-link').forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const section = document.querySelector(this.getAttribute('href'));

        section.scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// ===============================
// ANIMACIÓN EN TARJETAS
// ===============================

const cards = document.querySelectorAll('.service-card');

cards.forEach(card => {

    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.03)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0px) scale(1)';
    });

});


// ===============================
// EFECTO GALERÍA
// ===============================

const galleryImages = document.querySelectorAll('.gallery img');

galleryImages.forEach(img => {

    img.addEventListener('click', () => {

        // Crear fondo modal
        const overlay = document.createElement('div');

        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.background = 'rgba(0,0,0,0.9)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = '9999';

        // Imagen grande
        const image = document.createElement('img');

        image.src = img.src;
        image.style.maxWidth = '90%';
        image.style.maxHeight = '90%';
        image.style.borderRadius = '15px';
        image.style.boxShadow = '0 0 20px rgba(255,255,255,0.2)';

        overlay.appendChild(image);

        document.body.appendChild(overlay);

        // Cerrar modal
        overlay.addEventListener('click', () => {
            overlay.remove();
        });

    });

});


// ===============================
// EFECTO DE APARICIÓN AL SCROLL
// ===============================

const sections = document.querySelectorAll('section');

const revealSection = () => {

    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < triggerBottom){
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
            section.style.transition = 'all 0.8s ease';
        }

    });
};

// Estado inicial
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
});

window.addEventListener('scroll', revealSection);

revealSection();


// ===============================
// RELOJ DIGITAL OPCIONAL
// ===============================

function actualizarHora(){

    const reloj = document.getElementById('reloj');

    if(reloj){

        const ahora = new Date();

        let horas = ahora.getHours().toString().padStart(2, '0');
        let minutos = ahora.getMinutes().toString().padStart(2, '0');
        let segundos = ahora.getSeconds().toString().padStart(2, '0');

        reloj.innerHTML = `🕒 ${horas}:${minutos}:${segundos}`;
    }
}

setInterval(actualizarHora, 1000);