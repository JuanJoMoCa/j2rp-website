// Efecto de smooth scrolling para los enlaces de navegación
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Obtener el ID de la sección a la que apunta el enlace
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            // Hacer scroll suave hacia la sección
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70, // -70 para compensar el header fijo
                    behavior: 'smooth'
                });
            }
        });
    });
});