// ============================================
// CONFIGURACIÓN CENTRALIZADA - CAMBIA AQUÍ
// ============================================

// 📱 INFORMACIÓN DE CONTACTO
const CONFIG = {
    whatsapp: '573133265069',              // Tu número de WhatsApp
    telefono: '313 326 5069',              // Formato para mostrar
    email: 'contacto@marilunapostres.com', // Tu email (si tienes)
    instagram: 'mariluna_postres',         // Usuario de Instagram
    facebook: 'mariluna.postres.5',        // Usuario de Facebook
    
    // 📍 UBICACIÓN
    ubicacion: {
        ciudad: 'Bogotá',
        pais: 'Colombia',
        direccion: 'Bogotá, Colombia'  // Puedes poner tu dirección completa
    },
    
    // 🕐 HORARIOS
    horario: {
        semana: 'Lunes a Viernes: 8:00 AM - 6:00 PM',
        sabado: 'Sábados: 9:00 AM - 4:00 PM'
    },
    
    // 🔗 URLS COMPLETAS DE REDES SOCIALES
    urls: {
        instagram: 'https://www.instagram.com/mariluna_postres?igsh=cXo3cnkyMnpidjNv',
        facebook: 'https://www.facebook.com/mariluna.postres.5',
        whatsapp: function() {
            return `https://wa.me/${this.parent.whatsapp}`;
        }
    }
};

// Enlazar URLs con CONFIG
CONFIG.urls.parent = CONFIG;

// ============================================
// ACTUALIZAR CONTENIDO DINÁMICAMENTE
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    // Actualizar todos los enlaces de WhatsApp
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.href = `https://wa.me/${CONFIG.whatsapp}`;
    });
    
    // Actualizar enlaces de Instagram
    document.querySelectorAll('a[href*="instagram"]').forEach(link => {
        link.href = CONFIG.urls.instagram;
    });
    
    // Actualizar enlaces de Facebook
    document.querySelectorAll('a[href*="facebook"]').forEach(link => {
        link.href = CONFIG.urls.facebook;
    });
});

// ============================================
// SLIDER DE IMÁGENES AUTOMÁTICO
// ============================================
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;

// Función para mostrar un slide específico
function showSlide(index) {
    // Asegurar que el índice esté en el rango correcto
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }

    // Remover clase active de todos los slides e indicators
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    // Agregar clase active al slide e indicator actual
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

// Función para ir al siguiente slide
function nextSlide() {
    showSlide(currentSlide + 1);
}

// Función para ir al slide anterior
function prevSlide() {
    showSlide(currentSlide - 1);
}

// Cambio automático cada 5 segundos
let autoSlide = setInterval(nextSlide, 5000);

// Botones de navegación
document.getElementById('nextSlide').addEventListener('click', () => {
    nextSlide();
    // Reiniciar el timer automático
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, 5000);
});

document.getElementById('prevSlide').addEventListener('click', () => {
    prevSlide();
    // Reiniciar el timer automático
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, 5000);
});

// Click en los indicadores
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        showSlide(index);
        // Reiniciar el timer automático
        clearInterval(autoSlide);
        autoSlide = setInterval(nextSlide, 5000);
    });
});

// Pausar el slider cuando el mouse está sobre él
const heroSection = document.querySelector('.hero');
heroSection.addEventListener('mouseenter', () => {
    clearInterval(autoSlide);
});

heroSection.addEventListener('mouseleave', () => {
    autoSlide = setInterval(nextSlide, 5000);
});

// ============================================
// MENÚ MÓVIL - HAMBURGUESA
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ============================================
// CAMBIAR COLOR DEL NAVBAR AL HACER SCROLL
// ============================================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'linear-gradient(135deg, #7d4a7d 0%, #8d5a8d 100%)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #7d4a7d 0%, #9d6b9d 100%)';
        navbar.style.boxShadow = '0 2px 10px rgba(125, 74, 125, 0.2)';
    }
});

// ============================================
// ANIMACIÓN DE ENTRADA PARA LOS PRODUCTOS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animación a las tarjetas de productos
window.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.producto-card');
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// ============================================
// FUNCIÓN: VER MÁS INFORMACIÓN DE PRODUCTO
// ============================================
function verProducto(nombreProducto) {
    const mensajes = {
        'Tortas Personalizadas': 'Nuestras tortas personalizadas son perfectas para cumpleaños, bodas y eventos especiales. Trabajamos con diferentes tamaños, sabores y diseños únicos.',
        'Cupcakes': 'Cupcakes deliciosos con variedad de sabores: vainilla, chocolate, red velvet, limón. Decorados con buttercream y fondant.',
        'Galletas Decoradas': 'Galletas artesanales decoradas con royal icing. Perfectas para baby showers, matrimonios y regalos corporativos.',
        'Postres en Copa': 'Deliciosos postres en copas individuales: mousse de chocolate, tiramisú, cheesecake, y más.',
        'Brownies y Blondies': 'Brownies súper chocolatosos y blondies con chips de chocolate blanco. Con o sin nueces.',
        'Cake Pops': 'Mini tortas en palito bañadas en chocolate y decoradas. Ideales para candy bars y mesas dulces.'
    };

    alert(`🎂 ${nombreProducto}\n\n${mensajes[nombreProducto] || 'Producto delicioso hecho con amor.'}\n\n¡Contáctanos para más información!`);
}

// ============================================
// FUNCIÓN: PEDIR PRODUCTO POR WHATSAPP
// ============================================
function pedirProducto(nombreProducto) {
    const mensaje = `¡Hola Mariluna Postres! 👋🍰\n\nEstoy interesado/a en: *${nombreProducto}*\n\n¿Podrían darme más información sobre este producto?`;
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}

// ============================================
// FORMULARIO DE PEDIDOS
// ============================================
const pedidoForm = document.getElementById('pedidoForm');

pedidoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Obtener valores del formulario
    const nombre = document.getElementById('nombre').value;
    const telefono = document.getElementById('telefono').value;
    const email = document.getElementById('email').value;
    const producto = document.getElementById('producto').value;
    const cantidad = document.getElementById('cantidad').value;
    const fecha = document.getElementById('fecha').value;
    const mensaje = document.getElementById('mensaje').value;

    // Validar que la fecha no sea anterior a hoy
    const fechaSeleccionada = new Date(fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fechaSeleccionada < hoy) {
        alert('❌ La fecha de entrega debe ser hoy o posterior. Por favor selecciona una fecha válida.');
        return;
    }

    // Formatear la fecha para mejor lectura
    const fechaFormateada = formatearFecha(fecha);

    // Crear mensaje para WhatsApp
    let mensajeWhatsApp = `🍰 *NUEVO PEDIDO - MARILUNA POSTRES* 🍰\n\n`;
    mensajeWhatsApp += `👤 *Nombre:* ${nombre}\n`;
    mensajeWhatsApp += `📱 *Teléfono:* ${telefono}\n`;
    
    if (email) {
        mensajeWhatsApp += `📧 *Email:* ${email}\n`;
    }
    
    mensajeWhatsApp += `\n🎂 *DETALLES DEL PEDIDO:*\n`;
    mensajeWhatsApp += `• Producto: ${producto}\n`;
    mensajeWhatsApp += `• Cantidad: ${cantidad}\n`;
    mensajeWhatsApp += `• Fecha de entrega: ${fechaFormateada}\n`;
    
    if (mensaje) {
        mensajeWhatsApp += `\n💬 *Detalles adicionales:*\n${mensaje}`;
    }
    
    mensajeWhatsApp += `\n\n¡Gracias por preferirnos! 💕`;

    // Abrir WhatsApp con el mensaje
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensajeWhatsApp)}`;
    window.open(url, '_blank');

    // Mostrar mensaje de confirmación
    mostrarMensajeExito();

    // Limpiar formulario
    pedidoForm.reset();
});

// ============================================
// FUNCIÓN: FORMATEAR FECHA
// ============================================
function formatearFecha(fechaISO) {
    const fecha = new Date(fechaISO + 'T00:00:00');
    const opciones = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return fecha.toLocaleDateString('es-ES', opciones);
}

// ============================================
// FUNCIÓN: MOSTRAR MENSAJE DE ÉXITO
// ============================================
function mostrarMensajeExito() {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideInRight 0.5s ease;
        max-width: 350px;
        font-family: 'Poppins', sans-serif;
    `;

    notificacion.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem;">
            <i class="fas fa-check-circle" style="font-size: 2rem;"></i>
            <div>
                <strong style="display: block; font-size: 1.1rem; margin-bottom: 0.3rem;">¡Pedido Enviado!</strong>
                <span style="font-size: 0.9rem;">Serás redirigido a WhatsApp para confirmar tu pedido.</span>
            </div>
        </div>
    `;

    document.body.appendChild(notificacion);

    // Remover notificación después de 4 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            notificacion.remove();
        }, 500);
    }, 4000);
}

// ============================================
// VALIDACIÓN EN TIEMPO REAL DEL TELÉFONO
// ============================================
const telefonoInput = document.getElementById('telefono');
telefonoInput.addEventListener('input', (e) => {
    // Permitir solo números y espacios
    e.target.value = e.target.value.replace(/[^\d\s]/g, '');
});

// ============================================
// ESTABLECER FECHA MÍNIMA (HOY) EN EL FORMULARIO
// ============================================
const fechaInput = document.getElementById('fecha');
const hoy = new Date();
const fechaMinima = hoy.toISOString().split('T')[0];
fechaInput.setAttribute('min', fechaMinima);

// ============================================
// SMOOTH SCROLL PARA ENLACES INTERNOS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // 80px del navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// AÑADIR ANIMACIONES CSS ADICIONALES
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// MENSAJE DE CONSOLA
// ============================================
console.log('%c🍰 Mariluna Postres 🍰', 'color: #7d4a7d; font-size: 20px; font-weight: bold;');
console.log('%c¡Página web cargada exitosamente!', 'color: #10b981; font-size: 14px;');
console.log('%c📱 WhatsApp configurado: ' + CONFIG.whatsapp, 'color: #25d366; font-size: 12px;');
console.log('%c💡 Para cambiar datos, edita la sección CONFIG al inicio de script.js', 'color: #fbbf24; font-size: 12px;');