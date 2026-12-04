document.addEventListener('DOMContentLoaded', () => {
    
    // ================= MENU HAMBURGUESA =================
    const btnHamburguesa = document.getElementById('btnHamburguesa');
    const navMenu = document.getElementById('navMenu');
    
    if (btnHamburguesa && navMenu) {
        btnHamburguesa.addEventListener('click', (e) => {
            e.stopPropagation();
            btnHamburguesa.classList.toggle('activo');
            navMenu.classList.toggle('activo');
        });
        
        document.addEventListener('click', (e) => {
            if (!btnHamburguesa.contains(e.target) && !navMenu.contains(e.target)) {
                btnHamburguesa.classList.remove('activo');
                navMenu.classList.remove('activo');
            }
        });
    }

    // ================= LIGHTBOX IMGS ======================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCerrar = document.getElementById('lightboxCerrar');
    
    if (lightbox && lightboxImg && lightboxCerrar) {
        document.querySelectorAll('.img-lightbox').forEach(img => {
            img.addEventListener('click', () => {
                const src = img.getAttribute('data-src') || img.src;
                if (src) { 
                    lightboxImg.src = src; 
                    lightbox.classList.add('activo'); 
                }
            });
        });
        
        lightboxCerrar.addEventListener('click', () => lightbox.classList.remove('activo'));
        
        lightbox.addEventListener('click', (e) => { 
            if (e.target === lightbox) lightbox.classList.remove('activo'); 
        });
    }

    // ================== VALORACION =================
    const modalValoracion = document.getElementById('modalValoracion');
    const cerrarValoracion = document.getElementById('cerrarValoracion');
    const estrellasContenedor = document.getElementById('estrellasValoracion');

    // Si venimos de reservas, la bandera estará activa y muestra las estrellas
    if (localStorage.getItem('mostrarValoracion') === 'true') {
        if (modalValoracion) {
            modalValoracion.classList.add('activo');
            localStorage.removeItem('mostrarValoracion'); 
        }
    }

    // Pintar las estrellas al hacer clic
    if (estrellasContenedor) {
        const estrellas = estrellasContenedor.querySelectorAll('span');
        estrellas.forEach((estrella, index) => {
            estrella.addEventListener('click', () => {
                estrellas.forEach((e, i) => {
                    if (i <= index) e.classList.add('activa');
                    else e.classList.remove('activa');
                });
            });
        });
    }

    // Botón "Continuar" del modal de valoracion
    if (cerrarValoracion && modalValoracion) {
        cerrarValoracion.addEventListener('click', () => {
            modalValoracion.classList.remove('activo');
        });
    }
});