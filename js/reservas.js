document.addEventListener('DOMContentLoaded', () => {
    
    // ================= VARIABLES GLOBALES =================
    const destinoSelect = document.getElementById('destino');
    const tarifaSelect = document.getElementById('tarifa');
    const cantidadInput = document.getElementById('cantidad');
    const fechaInput = document.getElementById('fecha');
    const resultadoTotal = document.getElementById('resultadoPrecio') ? document.getElementById('resultadoPrecio').querySelector('strong') : null;
    const inputAsiento = document.getElementById('asientoElegido');
    const btnAbrirAvion = document.getElementById('btnAbrirAvion');
    
    const hospedajeSelect = document.getElementById('hospedaje');
    const codigoInput = document.getElementById('codigoConvenio');
    const msjConvenio = document.getElementById('msjConvenio');

    let asientosSeleccionados = [];
    let descuentoActual = 0;

    // ================= CALENDARIO DINÁMICO =================
    if (fechaInput) {
        const hoy = new Date();
        const yyyy = hoy.getFullYear();
        const mm = String(hoy.getMonth() + 1).padStart(2, '0');
        const dd = String(hoy.getDate()).padStart(2, '0');
        fechaInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
    }

    // ================= CÁLCULO DEL PRECIO Y CONVENIOS =================
    const convenios = {
        '530': ['Hotel Paulista Plaza', 'Ibis São Paulo', 'Tivoli Mofarrej', 'Renaissance SP'],
        '671': ['Copacabana Palace', 'Ibis Rio', 'Windsor Atlantica', 'Sheraton Rio'],
        '362': ['Oásis Fortaleza', 'Ibis Fortaleza', 'Vila Galé', 'Beach Park Resort'],
        '578': ['Hotel Brasília Palace', 'Ibis Brasília', 'Royal Tulip', 'Melia Brasil 21'],
        '620': ['Pestana Salvador', 'Ibis Salvador', 'Fera Palace', 'Wish Salvador'],
        '590': ['Mar Hotel Recife', 'Ibis Recife', 'Radisson Recife', 'Nannai Resort'],
        '510': ['Hotel Deville', 'Ibis Porto Alegre', 'Laghetto', 'Ritter Hotéis'],
        '740': ['Tropical Manaus', 'Ibis Manaus', 'Juma Amazon Lodge', 'Manaus Plaza'],
        '580': ['Majestic Palace', 'Ibis Florianópolis', 'Costão do Santinho', 'Jurerê Beach']
    };

    if (destinoSelect) {
        destinoSelect.addEventListener('change', () => {
            const dest = destinoSelect.value;
            hospedajeSelect.innerHTML = '<option value="">Sin hospedaje</option>';
            if (convenios[dest]) {
                convenios[dest].forEach(hotel => {
                    hospedajeSelect.innerHTML += `<option value="${hotel}">${hotel}</option>`;
                });
            }
            calcularTotal();
        });
    }

    if (codigoInput) {
        codigoInput.addEventListener('input', () => {
            const codigo = codigoInput.value.trim();
            const hospedajeElegido = hospedajeSelect.value;
            msjConvenio.textContent = '';
            descuentoActual = 0;

            if (codigo === '1111' || codigo === '2222') {
                if (!hospedajeElegido) {
                    msjConvenio.textContent = 'Selecciona un hospedaje primero para aplicar el descuento.';
                    msjConvenio.style.color = 'var(--coral)';
                } else {
                    descuentoActual = (codigo === '1111') ? 0.10 : 0.15;
                    msjConvenio.textContent = `¡Código válido! Descuento del ${descuentoActual * 100}% aplicado.`;
                    msjConvenio.style.color = 'var(--verde)';
                }
            } else if (codigo !== '') {
                msjConvenio.textContent = 'Código inválido. Prueba con 1111 o 2222.';
                msjConvenio.style.color = 'var(--coral)';
            }
            calcularTotal();
        });
    }

    function calcularTotal() {
        if(!destinoSelect || !tarifaSelect || !cantidadInput || !resultadoTotal) return;
        const base = parseFloat(destinoSelect.value) || 0;
        const multiplicador = parseFloat(tarifaSelect.value) || 0;
        const pasajeros = parseInt(cantidadInput.value) || 0;
        
        let total = base * multiplicador * pasajeros;
        if (descuentoActual > 0) {
            total = total - (total * descuentoActual);
        }

        resultadoTotal.textContent = '$' + total.toFixed(2) + ' USD';
        resetearAsientos();
    }

    function resetearAsientos() {
        if (inputAsiento) inputAsiento.value = '';
        if (btnAbrirAvion) {
            btnAbrirAvion.textContent = 'Elegir asiento ✈';
            btnAbrirAvion.style.backgroundColor = 'transparent';
            btnAbrirAvion.style.color = 'var(--azul)';
            btnAbrirAvion.style.borderColor = 'var(--azul)';
        }
        document.querySelectorAll('.asiento.seleccionado').forEach(el => el.classList.remove('seleccionado'));
        asientosSeleccionados = [];
    }

    if (tarifaSelect) tarifaSelect.addEventListener('change', calcularTotal);
    if (cantidadInput) cantidadInput.addEventListener('input', calcularTotal);

    // ================= LOGICA DEL AVIÓN =================
    const modalAvion = document.getElementById('modalAvion');
    const cerrarAvion = document.getElementById('cerrarAvion');
    const confirmarAsiento = document.getElementById('confirmarAsiento');
    const mensajeAvion = document.getElementById('mensajeAvion');

    const asientosEjecutiva = ['1A', '1B', '1C', '1D', '2A', '2B', '2C', '2D'];
    const asientosPremium = ['3A', '3B', '3C', '3D', '4A', '4B', '4C', '4D', '5A', '5B', '5C', '5D'];
    const asientosTurista = ['6A', '6B', '6C', '6D', '7A', '7B', '7C', '7D', '8A', '8B', '8C', '8D', '9A', '9B', '9C', '9D'];
    const ocupados = ['1B', '2C', '4A', '5D', '6B', '7C', '8A', '9D', '3C'];

    function renderizarAsientos(contenedorId, arregloAsientos, claseZona) {
        const contenedor = document.getElementById(contenedorId);
        if (!contenedor) return;
        contenedor.innerHTML = '';
        
        arregloAsientos.forEach(asiento => {
            const div = document.createElement('div');
            div.classList.add('asiento');
            div.textContent = asiento;
            div.dataset.asiento = asiento;
            div.dataset.zona = claseZona;

            if (ocupados.includes(asiento)) {
                div.classList.add('ocupado');
            } else {
                div.addEventListener('click', () => seleccionarAsiento(div, asiento));
            }
            contenedor.appendChild(div);
        });
    }

    renderizarAsientos('gridEjecutiva', asientosEjecutiva, 'ejecutiva');
    renderizarAsientos('gridPremium', asientosPremium, 'premium');
    renderizarAsientos('gridTurista', asientosTurista, 'turista');

    if (btnAbrirAvion) {
        btnAbrirAvion.addEventListener('click', (e) => {
            e.preventDefault();
            if (!tarifaSelect.value) {
                alert('Por favor, primero selecciona un tipo de tarifa en el formulario.');
                return;
            }

            const zonaPermitida = tarifaSelect.value === '1' ? 'turista' : (tarifaSelect.value === '1.8' ? 'premium' : 'ejecutiva');
            
            document.querySelectorAll('.asiento:not(.ocupado)').forEach(ast => {
                if (ast.dataset.zona !== zonaPermitida) {
                    ast.classList.add('deshabilitado');
                } else {
                    ast.classList.remove('deshabilitado');
                }
            });

            const nombreZona = zonaPermitida === 'turista' ? 'Turista' : (zonaPermitida === 'premium' ? 'Turista Plus' : 'Ejecutiva');
            mensajeAvion.textContent = `Tarifa: ${nombreZona}. Selecciona hasta ${cantidadInput.value} asiento(s).`;
            modalAvion.classList.add('activo');
        });
    }

    if (cerrarAvion) cerrarAvion.addEventListener('click', () => modalAvion.classList.remove('activo'));

    function seleccionarAsiento(elemento, asiento) {
        if (elemento.classList.contains('deshabilitado')) {
            alert('No puedes seleccionar este asiento porque pertenece a otra clase.');
            return;
        }
        const maxPasajeros = parseInt(cantidadInput.value) || 1;
        if (elemento.classList.contains('seleccionado')) {
            elemento.classList.remove('seleccionado');
            asientosSeleccionados = asientosSeleccionados.filter(a => a !== asiento);
            return;
        }
        if (asientosSeleccionados.length >= maxPasajeros) {
            alert(`Solo puedes seleccionar ${maxPasajeros} asiento(s) para ${maxPasajeros} pasajero(s).`);
            return;
        }
        elemento.classList.add('seleccionado');
        asientosSeleccionados.push(asiento);
    }

    if (confirmarAsiento) {
        confirmarAsiento.addEventListener('click', () => {
            const maxPasajeros = parseInt(cantidadInput.value) || 1;
            if (asientosSeleccionados.length !== maxPasajeros) {
                alert(`Debes seleccionar exactamente ${maxPasajeros} asiento(s) para tus pasajeros.`);
                return;
            }
            const asientosString = asientosSeleccionados.join(', ');
            inputAsiento.value = asientosString;
            btnAbrirAvion.textContent = `Asientos: ${asientosString} (Cambiar)`;
            btnAbrirAvion.style.backgroundColor = 'var(--verde)';
            btnAbrirAvion.style.color = 'var(--blanco)';
            btnAbrirAvion.style.borderColor = 'var(--verde)';
            modalAvion.classList.remove('activo');
        });
    }

    // ================= ENVIAR FORMULARIO Y FLUJO FINAL =================
    const formularioReserva = document.getElementById('formularioReserva');
    const modalConfirmacion = document.getElementById('modalConfirmacion');
    const btnCerrarConfirmacion = document.getElementById('btnCerrarConfirmacion');

    if (formularioReserva) {
        formularioReserva.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const maxPasajeros = parseInt(cantidadInput.value) || 1;
            
            if (!inputAsiento.value || asientosSeleccionados.length !== maxPasajeros) {
                alert('Debes seleccionar todos los asientos antes de confirmar la reserva.');
                return;
            }

            if(!fechaInput.value) {
                alert('Por favor, selecciona una fecha de salida.');
                return;
            }

            const fechaElegida = new Date(fechaInput.value + 'T00:00:00');
            const fechaHoy = new Date();
            fechaHoy.setHours(0,0,0,0);
            if (fechaElegida < fechaHoy) {
                alert('La fecha de salida no puede ser en el pasado.');
                return;
            }

            // Mostramos el MODAL BONITO de reserva exitosa
            if (modalConfirmacion) {
                modalConfirmacion.classList.add('activo');
            }
        });
    }

    // Al cerrar el modal de éxito, redirigimos al index con la bandera de valoración activa
    if (btnCerrarConfirmacion) {
        btnCerrarConfirmacion.addEventListener('click', () => {
            modalConfirmacion.classList.remove('activo');
            localStorage.setItem('mostrarValoracion', 'true');
            window.location.href = '../index.html';
        });
    }
});