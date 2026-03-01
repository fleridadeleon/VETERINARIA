// Esperar a que el DOM cargue
document.addEventListener('DOMContentLoaded', () => {
    
    const contactForm = document.getElementById('contactForm');
    const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));

    // 1. Validación y Envío del Formulario
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Obtener valores
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Validación simple de email
        if (!validateEmail(email)) {
            alert('Por favor, ingresa un correo válido.');
            return;
        }

        // Construir URL de Mailto (Simulación de envío por cliente de correo)
        const subject = `Consulta Veterinaria de ${name}`;
        const body = `Nombre: ${name}%0DEmail: ${email}%0DMensaje: ${message}`;
        const mailtoLink = `mailto:contacto@patitasfelices.com.do?subject=${subject}&body=${body}`;

        // Simular detección de apertura de app de correo
        window.location.href = mailtoLink;

        // Mostrar Modal de confirmación tras un breve delay
        setTimeout(() => {
            confirmModal.show();
            contactForm.reset();
        }, 1000);
    });

    // Función de validación de email (Regex)
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // 2. Animación suave de scroll (opcional ya que CSS lo hace, pero asegura compatibilidad)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});