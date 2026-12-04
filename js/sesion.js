document.addEventListener('DOMContentLoaded', () => {
    
    // =================  ELEMENTOS DEL DOM =================
    const usuarioLogueado = localStorage.getItem('latamUsuario');
    const bannerTexto = document.getElementById('bannerTexto');
    const bannerAccion = document.getElementById('bannerAccion');
    const modalAuth = document.getElementById('modalAutenticacion');
    
    const tabLoginModal = document.getElementById('tabLoginModal');
    const tabRegistroModal = document.getElementById('tabRegistroModal');
    const formLoginModal = document.getElementById('formLoginModal');
    const formRegistroModal = document.getElementById('formRegistroModal');
    const cerrarBotones = document.querySelectorAll('.cerrar-modal-btn');

    // ================= PROTECCION DE PAGINA RESERVAS =================
    // Si estamos en reservas y no hay sesión, expulsamos al inicio
    if (window.location.pathname.includes('reservas.html')) {
        if (!usuarioLogueado) {
            alert('Debes iniciar sesión o registrarte para poder reservar.');
            window.location.href = '../index.html';
            return; 
        }
    }

    // ================= 3. MANEJO DEL BANNER SUPERIOR =================
    if (bannerTexto && bannerAccion) {
        if (usuarioLogueado) {
            bannerTexto.innerHTML = `Hola, <strong>${usuarioLogueado}</strong>`;
            bannerAccion.textContent = 'Cerrar sesión';
            bannerAccion.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('latamUsuario');
                // Si estamos en reservas, al cerrar sesión nos vamos al index porque seremos expulsados
                if (window.location.pathname.includes('reservas.html')) {
                    window.location.href = '../index.html';
                } else {
                    window.location.reload();
                }
            });
        } else {
            bannerTexto.innerHTML = 'Estás navegando como <strong>Invitado</strong>';
            bannerAccion.textContent = 'Iniciar sesión';
            bannerAccion.addEventListener('click', (e) => {
                e.preventDefault();
                if (modalAuth) modalAuth.style.display = 'flex';
            });
        }
    }

    // ================= BOTONES DE RESERVAS =================
    // Botones en menú, móvil, hero y footer
    const botonesReserva = [
        document.getElementById('btnReservasDesktop'),
        document.getElementById('btnReservasMovil'),
        document.getElementById('btnReservarHero'),
        document.getElementById('linkRegistroFooter')
    ];

    botonesReserva.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Si ya está en reservas, no hace nada
                if (window.location.pathname.includes('reservas.html')) return;

                if (usuarioLogueado) {
                    // Si hay sesión, va a reservas (validando la ruta según la carpeta)
                    const isSubfolder = window.location.pathname.includes('/html/');
                    window.location.href = isSubfolder ? 'reservas.html' : 'html/reservas.html';
                } else {
                    // Si es invitado, le abre el modal de login/registro
                    if (modalAuth) modalAuth.style.display = 'flex';
                }
            });
        }
    });

    // ================= 5. LÓGICA DEL MODAL DE AUTH =================
    if (tabLoginModal && tabRegistroModal && formLoginModal && formRegistroModal) {
        
        // Alternar pestañas
        tabLoginModal.addEventListener('click', () => {
            tabLoginModal.classList.add('activo');
            tabRegistroModal.classList.remove('activo');
            formLoginModal.style.display = 'flex';
            formRegistroModal.style.display = 'none';
        });
        
        tabRegistroModal.addEventListener('click', () => {
            tabRegistroModal.classList.add('activo');
            tabLoginModal.classList.remove('activo');
            formRegistroModal.style.display = 'flex';
            formLoginModal.style.display = 'none';
        });

        // Cerrar modal
        if (cerrarBotones) {
            cerrarBotones.forEach(btn => btn.addEventListener('click', () => {
                if (modalAuth) modalAuth.style.display = 'none';
            }));
        }

        // Enviar Formulario de Registro
        formRegistroModal.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = document.getElementById('regNombre').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const password = document.getElementById('regPassword').value;

            localStorage.setItem('latamUsuario', nombre);
            localStorage.setItem('latamCuenta', JSON.stringify({ nombre, email, password }));
            
            // Redirigir a reservas según la ruta actual
            const isSubfolder = window.location.pathname.includes('/html/');
            window.location.href = isSubfolder ? 'reservas.html' : 'html/reservas.html';
        });

        // Enviar Formulario de Login
        formLoginModal.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('logEmail').value.trim();
            const password = document.getElementById('logPassword').value;

            const cuentaGuardada = JSON.parse(localStorage.getItem('latamCuenta'));

            // Validación simple
            if (cuentaGuardada && cuentaGuardada.email === email && cuentaGuardada.password === password) {
                localStorage.setItem('latamUsuario', cuentaGuardada.nombre);
                
                // Redirigir a reservas según la ruta actual
                const isSubfolder = window.location.pathname.includes('/html/');
                window.location.href = isSubfolder ? 'reservas.html' : 'html/reservas.html';
            } else {
                alert('Correo o contraseña incorrectos. Si no tienes cuenta, regístrate.');
            }
        });
    }
});