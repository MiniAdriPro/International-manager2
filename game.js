
/* =====================================
   INTERNATIONAL MANAGER
   GAME.JS
===================================== */


/* =====================================
   MENU PRINCIPAL
===================================== */

function crearCarrera() {
    mostrarPantalla("crearEntrenador");
}

function cargarCarrera() {
    alert("La carga de partidas estará disponible próximamente.");
}

function continuarCarrera() {
    alert("Todavía no tienes ninguna carrera guardada.");
}

function ajustes() {
    alert("Los ajustes estarán disponibles próximamente.");
}

function cuenta() {
    alert("El sistema de cuentas estará disponible próximamente.");
}


/* =====================================
   CAMBIO DE PANTALLAS
===================================== */

function mostrarPantalla(id) {
    document.querySelectorAll(".pantalla").forEach(pantalla => {
        pantalla.classList.add("oculta");
    });

    const pantallaDestino = document.getElementById(id);

    if (pantallaDestino) {
        pantallaDestino.classList.remove("oculta");
        window.scrollTo(0, 0);
    }
}

function volverMenu() {
    mostrarPantalla("menuPrincipal");
}


/* =====================================
   DATOS DEL ENTRENADOR
===================================== */

let entrenador = {
    nombre: "",
    nacionalidad: ""
};


/* =====================================
   GUARDAR ENTRENADOR
===================================== */

function guardarEntrenador() {
    const nombre = document.getElementById("nombreEntrenador").value.trim();
    const nacionalidad = document.getElementById("nacionalidad").value;

    if (nombre === "") {
        alert("Introduce el nombre de tu entrenador.");
        return;
    }

    entrenador.nombre = nombre;
    entrenador.nacionalidad = nacionalidad;

    mostrarLigas();
    mostrarPantalla("seleccionarLiga");
}


/* =====================================
   BASE DE DATOS DE LIGAS
===================================== */

const ligas = [
    {
        nombre: "LaLiga",
        pais: "España",
        bandera: "🇪🇸",
        division: "Primera División"
    },
    {
        nombre: "LaLiga Hypermotion",
        pais: "España",
        bandera: "🇪🇸",
        division: "Segunda División"
    },
    {
        nombre: "Premier League",
        pais: "Inglaterra",
        bandera: "🏴",
        division: "Primera División"
    },
    {
        nombre: "Serie A",
        pais: "Italia",
        bandera: "🇮🇹",
        division: "Primera División"
    },
    {
        nombre: "Bundesliga",
        pais: "Alemania",
        bandera: "🇩🇪",
        division: "Primera División"
    },
    {
        nombre: "Ligue 1",
        pais: "Francia",
        bandera: "🇫🇷",
        division: "Primera División"
    }
];


/* =====================================
   MOSTRAR LAS LIGAS
===================================== */

function mostrarLigas() {
    const lista = document.getElementById("listaLigas");
    lista.innerHTML = "";

    ligas.forEach(liga => {
        const elemento = document.createElement("div");

        elemento.className = "liga";

        elemento.innerHTML = `
            <span class="bandera">${liga.bandera}</span>

            <div class="liga-info">
                <strong>${liga.nombre}</strong>
                <small>${liga.pais} · ${liga.division}</small>
            </div>

            <span class="flecha">›</span>
        `;

        elemento.addEventListener("click", () => {
            seleccionarLiga(liga);
        });

        lista.appendChild(elemento);
    });
}


/* =====================================
   CLUB Y LIGA SELECCIONADOS
===================================== */

let ligaActual = null;
let clubActual = null;
let clubesActuales = [];


/* =====================================
   SELECCIONAR UNA LIGA
===================================== */

function seleccionarLiga(liga) {
    ligaActual = liga;
    clubActual = null;

    if (liga.nombre === "LaLiga") {
        clubesActuales = clubesLaLiga;
    }
    else if (liga.nombre === "LaLiga Hypermotion") {
        clubesActuales = clubesHypermotion;
    }
    else if (liga.nombre === "Premier League") {
        clubesActuales = clubesPremierLeague;
    }
    else if (liga.nombre === "Serie A") {
        clubesActuales = clubesSerieA;
    }
    else if (liga.nombre === "Bundesliga") {
        clubesActuales = clubesBundesliga;
    }
    else if (liga.nombre === "Ligue 1") {
        clubesActuales = clubesLigue1;
    }

    mostrarClubes();
    mostrarPantalla("seleccionarClub");
}


/* =====================================
   CLUBES DE LALIGA
===================================== */

const clubesLaLiga = [
    { nombre: "FC Barcelona", posicion: 1, iniciales: "FCB" },
    { nombre: "Real Madrid", posicion: 2, iniciales: "RMA" },
    { nombre: "Atlético de Madrid", posicion: 3, iniciales: "ATM" },
    { nombre: "Real Betis", posicion: 4, iniciales: "BET" },
    { nombre: "Sevilla FC", posicion: 5, iniciales: "SEV" },
    { nombre: "Athletic Club", posicion: 6, iniciales: "ATH" },
    { nombre: "Real Sociedad", posicion: 7, iniciales: "RSO" },
    { nombre: "Villarreal CF", posicion: 8, iniciales: "VIL" },
    { nombre: "Deportivo Alavés", posicion: 9, iniciales: "ALA" },
    { nombre: "Racing de Santander", posicion: 10, iniciales: "RAC" },
    { nombre: "CA Osasuna", posicion: 11, iniciales: "OSA" },
    { nombre: "RC Deportivo", posicion: 12, iniciales: "DEP" },
    { nombre: "Rayo Vallecano", posicion: 13, iniciales: "RAY" },
    { nombre: "RCD Espanyol", posicion: 14, iniciales: "ESP" },
    { nombre: "Valencia CF", posicion: 15, iniciales: "VAL" },
    { nombre: "RC Celta", posicion: 16, iniciales: "CEL" },
    { nombre: "Getafe CF", posicion: 17, iniciales: "GET" },
    { nombre: "Levante UD", posicion: 18, iniciales: "LEV" },
    { nombre: "Elche CF", posicion: 19, iniciales: "ELC" },
    { nombre: "Málaga CF", posicion: 20, iniciales: "MGA" }
];


/* =====================================
   CLUBES DE LALIGA HYPERMOTION
===================================== */

const clubesHypermotion = [
    { nombre: "CD Castellón", posicion: 1, iniciales: "CAS" },
    { nombre: "UD Almería", posicion: 2, iniciales: "ALM" },
    { nombre: "Granada CF", posicion: 3, iniciales: "GRA" },
    { nombre: "Girona FC", posicion: 4, iniciales: "GIR" },
    { nombre: "Burgos CF", posicion: 5, iniciales: "BUR" },
    { nombre: "Córdoba CF", posicion: 6, iniciales: "COR" },
    { nombre: "RCD Mallorca", posicion: 7, iniciales: "MLL" },
    { nombre: "SD Eibar", posicion: 8, iniciales: "EIB" },
    { nombre: "UD Las Palmas", posicion: 9, iniciales: "LPA" },
    { nombre: "Real Sporting", posicion: 10, iniciales: "SPO" },
    { nombre: "CD Tenerife", posicion: 11, iniciales: "TEN" },
    { nombre: "Real Valladolid", posicion: 12, iniciales: "VLL" },
    { nombre: "Real Oviedo", posicion: 13, iniciales: "OVI" },
    { nombre: "CE Sabadell", posicion: 14, iniciales: "SAB" },
    { nombre: "CD Eldense", posicion: 15, iniciales: "ELD" },
    { nombre: "CD Leganés", posicion: 16, iniciales: "LEG" },
    { nombre: "Albacete BP", posicion: 17, iniciales: "ALB" },
    { nombre: "Real Sociedad B", posicion: 18, iniciales: "RSB" },
    { nombre: "Cádiz CF", posicion: 19, iniciales: "CAD" },
    { nombre: "Celta Fortuna", posicion: 20, iniciales: "CEL" },
    { nombre: "FC Andorra", posicion: 21, iniciales: "AND" },
    { nombre: "AD Ceuta FC", posicion: 22, iniciales: "CEU" }
];


/* =====================================
   CLUBES DE LA PREMIER LEAGUE
===================================== */

const clubesPremierLeague = [
    { nombre: "Arsenal", posicion: 1, iniciales: "ARS" },
    { nombre: "Manchester City", posicion: 2, iniciales: "MCI" },
    { nombre: "Liverpool", posicion: 3, iniciales: "LIV" },
    { nombre: "Brighton & Hove Albion", posicion: 4, iniciales: "BHA" },
    { nombre: "Leeds United", posicion: 5, iniciales: "LEE" },
    { nombre: "Brentford", posicion: 6, iniciales: "BRE" },
    { nombre: "Chelsea", posicion: 7, iniciales: "CHE" },
    { nombre: "AFC Bournemouth", posicion: 8, iniciales: "BOU" },
    { nombre: "Hull City", posicion: 9, iniciales: "HUL" },
    { nombre: "Tottenham Hotspur", posicion: 10, iniciales: "TOT" },
    { nombre: "Aston Villa", posicion: 11, iniciales: "AVL" },
    { nombre: "Newcastle United", posicion: 12, iniciales: "NEW" },
    { nombre: "Everton", posicion: 13, iniciales: "EVE" },
    { nombre: "Coventry City", posicion: 14, iniciales: "COV" },
    { nombre: "Nottingham Forest", posicion: 15, iniciales: "NFO" },
    { nombre: "Fulham", posicion: 16, iniciales: "FUL" },
    { nombre: "Ipswich Town", posicion: 17, iniciales: "IPS" },
    { nombre: "Sunderland", posicion: 18, iniciales: "SUN" },
    { nombre: "Manchester United", posicion: 19, iniciales: "MUN" },
    { nombre: "Crystal Palace", posicion: 20, iniciales: "CRY" }
];


/* =====================================
   CLUBES DE LA SERIE A
===================================== */

const clubesSerieA = [
    { nombre: "Lazio", posicion: 1, iniciales: "LAZ" },
    { nombre: "AS Roma", posicion: 2, iniciales: "ROM" },
    { nombre: "Inter de Milán", posicion: 3, iniciales: "INT" },
    { nombre: "AC Milan", posicion: 4, iniciales: "MIL" },
    { nombre: "Como 1907", posicion: 5, iniciales: "COM" },
    { nombre: "Frosinone", posicion: 6, iniciales: "FRO" },
    { nombre: "Juventus", posicion: 7, iniciales: "JUV" },
    { nombre: "Bologna", posicion: 8, iniciales: "BOL" },
    { nombre: "Napoli", posicion: 9, iniciales: "NAP" },
    { nombre: "Atalanta", posicion: 10, iniciales: "ATA" },
    { nombre: "Genoa", posicion: 11, iniciales: "GEN" },
    { nombre: "Cagliari", posicion: 12, iniciales: "CAG" },
    { nombre: "Torino", posicion: 13, iniciales: "TOR" },
    { nombre: "Monza", posicion: 14, iniciales: "MON" },
    { nombre: "Lecce", posicion: 15, iniciales: "LEC" },
    { nombre: "Fiorentina", posicion: 16, iniciales: "FIO" },
    { nombre: "Sassuolo", posicion: 17, iniciales: "SAS" },
    { nombre: "Udinese", posicion: 18, iniciales: "UDI" },
    { nombre: "Parma", posicion: 19, iniciales: "PAR" },
    { nombre: "Venezia", posicion: 20, iniciales: "VEN" }
];


/* =====================================
   CLUBES DE LA BUNDESLIGA
===================================== */

const clubesBundesliga = [
    { nombre: "Borussia Dortmund", posicion: 1, iniciales: "BVB" },
    { nombre: "Bayern München", posicion: 2, iniciales: "FCB" },
    { nombre: "Bayer Leverkusen", posicion: 3, iniciales: "B04" },
    { nombre: "SC Freiburg", posicion: 4, iniciales: "SCF" },
    { nombre: "RB Leipzig", posicion: 5, iniciales: "RBL" },
    { nombre: "Werder Bremen", posicion: 6, iniciales: "SVW" },
    { nombre: "Eintracht Frankfurt", posicion: 7, iniciales: "SGE" },
    { nombre: "FC Augsburg", posicion: 8, iniciales: "FCA" },
    { nombre: "Mainz 05", posicion: 9, iniciales: "M05" },
    { nombre: "SV Elversberg", posicion: 10, iniciales: "ELV" },
    { nombre: "Hamburger SV", posicion: 11, iniciales: "HSV" },
    { nombre: "VfB Stuttgart", posicion: 12, iniciales: "VFB" },
    { nombre: "1. FC Köln", posicion: 13, iniciales: "KOE" },
    { nombre: "SC Paderborn 07", posicion: 14, iniciales: "SCP" },
    { nombre: "TSG Hoffenheim", posicion: 15, iniciales: "TSG" },
    { nombre: "Schalke 04", posicion: 16, iniciales: "S04" },
    { nombre: "Union Berlin", posicion: 17, iniciales: "FCU" },
    { nombre: "Borussia Mönchengladbach", posicion: 18, iniciales: "BMG" }
];


/* =====================================
   CLUBES DE LA LIGUE 1
===================================== */

const clubesLigue1 = [
    { nombre: "Paris Saint-Germain", posicion: 1, iniciales: "PSG" },
    { nombre: "Olympique de Marseille", posicion: 2, iniciales: "OM" },
    { nombre: "Paris FC", posicion: 3, iniciales: "PFC" },
    { nombre: "Olympique de Lyon", posicion: 4, iniciales: "OL" },
    { nombre: "AS Monaco", posicion: 5, iniciales: "ASM" },
    { nombre: "LOSC Lille", posicion: 6, iniciales: "LOSC" },
    { nombre: "Stade Brestois", posicion: 7, iniciales: "BRE" },
    { nombre: "OGC Nice", posicion: 8, iniciales: "NIC" },
    { nombre: "Stade Rennais", posicion: 9, iniciales: "REN" },
    { nombre: "FC Lorient", posicion: 10, iniciales: "FCL" },
    { nombre: "RC Lens", posicion: 11, iniciales: "LEN" },
    { nombre: "Toulouse FC", posicion: 12, iniciales: "TFC" },
    { nombre: "Le Mans FC", posicion: 13, iniciales: "LEM" },
    { nombre: "RC Strasbourg", posicion: 14, iniciales: "STR" },
    { nombre: "AJ Auxerre", posicion: 15, iniciales: "AUX" },
    { nombre: "ESTAC Troyes", posicion: 16, iniciales: "TRO" },
    { nombre: "Angers SCO", posicion: 17, iniciales: "ANG" },
    { nombre: "Le Havre AC", posicion: 18, iniciales: "HAC" }
];


/* =====================================
   MOSTRAR LOS CLUBES
===================================== */

function mostrarClubes() {
    const lista = document.getElementById("listaClubes");

    document.getElementById("ligaElegidaTexto").textContent =
        ligaActual.nombre + " · Temporada 2026/27";

    document.getElementById("clubSeleccionado").textContent =
        "Ningún club seleccionado";

    lista.innerHTML = "";

    clubesActuales.forEach(club => {
        const elemento = document.createElement("div");

        elemento.className = "club";

        elemento.innerHTML = `
            <span class="club-posicion">${club.posicion}</span>
            <span class="club-escudo">${club.iniciales}</span>
            <strong>${club.nombre}</strong>
            <span class="club-flecha">›</span>
        `;

        elemento.addEventListener("click", () => {
            seleccionarClub(club, elemento);
        });

        lista.appendChild(elemento);
    });
}


/* =====================================
   SELECCIONAR CLUB
===================================== */

function seleccionarClub(club, elemento) {
    clubActual = club;

    document.querySelectorAll(".club").forEach(item => {
        item.classList.remove("club-elegido");
    });

    elemento.classList.add("club-elegido");

    document.getElementById("clubSeleccionado").textContent =
        "Club elegido: " + club.nombre;
}


/* =====================================
   CONFIRMAR CLUB
===================================== */

function confirmarClub() {
    if (!clubActual) {
        alert("Primero debes seleccionar un club.");
        return;
    }

    mostrarPlantilla();
}


/* =====================================
   SISTEMA DE PLANTILLA
===================================== */

let onceInicial = [];
let suplentesActuales = [];
let jugadorSeleccionado = null;
let clubConPlantillaPreparada = null;


/* =====================================
   CLASIFICAR POSICIONES
===================================== */

function clasificarPosicion(posicion) {
    const pos = String(posicion || "")
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    if (
        pos.includes("PORTERO") ||
        pos === "POR" ||
        pos === "GK"
    ) {
        return "portero";
    }

    if (
        pos.includes("DEFENSA") ||
        pos.includes("LATERAL") ||
        pos.includes("CENTRAL") ||
        pos.includes("CARRILERO") ||
        pos === "DFC" ||
        pos === "DFI" ||
        pos === "DFD" ||
        pos === "LI" ||
        pos === "LD"
    ) {
        return "defensa";
    }

    if (
        pos.includes("CENTROCAMPISTA") ||
        pos.includes("MEDIOCENTRO") ||
        pos.includes("MEDIO") ||
        pos.includes("PIVOTE") ||
        pos.includes("INTERIOR") ||
        pos.includes("MEDIAPUNTA") ||
        pos === "MC" ||
        pos === "MCD" ||
        pos === "MCO" ||
        pos === "MI" ||
        pos === "MD"
    ) {
        return "medio";
    }

    if (
        pos.includes("DELANTERO") ||
        pos.includes("EXTREMO") ||
        pos.includes("PUNTA") ||
        pos === "DC" ||
        pos === "SD" ||
        pos === "EI" ||
        pos === "ED" ||
        pos === "ST"
    ) {
        return "delantero";
    }

    return "otro";
}


/* =====================================
   CREAR EL ONCE INICIAL
   FORMACION 4-3-3
===================================== */

function crearPlantillaInicial(jugadores) {
    const grupos = {
        portero: jugadores.filter(j => clasificarPosicion(j.posicion) === "portero"),
        defensa: jugadores.filter(j => clasificarPosicion(j.posicion) === "defensa"),
        medio: jugadores.filter(j => clasificarPosicion(j.posicion) === "medio"),
        delantero: jugadores.filter(j => clasificarPosicion(j.posicion) === "delantero")
    };

    const utilizados = new Set();

    function elegirJugadores(grupo, cantidad) {
        const elegidos = grupos[grupo].slice(0, cantidad);

        elegidos.forEach(jugador => utilizados.add(jugador));

        return elegidos;
    }

    const porteros = elegirJugadores("portero", 1);
    const defensas = elegirJugadores("defensa", 4);
    const medios = elegirJugadores("medio", 3);
    const delanteros = elegirJugadores("delantero", 3);

    const titulares = [
        delanteros,
        medios,
        defensas,
        porteros
    ];

    // Si faltan jugadores de alguna posición,
    // completamos el once con los disponibles.
    let restantes = jugadores.filter(jugador => !utilizados.has(jugador));

    for (let fila = 0; fila < titulares.length && restantes.length > 0; fila++) {
        const objetivo = [3, 3, 4, 1][fila];

        while (titulares[fila].length < objetivo && restantes.length > 0) {
            titulares[fila].push(restantes.shift());
        }
    }

    // Si todavía faltan jugadores, los colocamos
    // en el centro del campo.
    while (
        titulares.flat().length < 11 &&
        restantes.length > 0
    ) {
        titulares[1].push(restantes.shift());
    }

    onceInicial = titulares;

    // Todos los jugadores que no sean titulares
    // pasan al banquillo.
    const jugadoresTitulares = onceInicial.flat();

    suplentesActuales = jugadores.filter(
        jugador => !jugadoresTitulares.includes(jugador)
    );

    jugadorSeleccionado = null;
}


/* =====================================
   MOSTRAR LA PLANTILLA
===================================== */

function mostrarPlantilla() {
    const titulo = document.getElementById("nombreClubPlantilla");
    const jugadores = jugadoresPorClub &&
        clubActual &&
        jugadoresPorClub[clubActual.nombre];

    titulo.textContent = clubActual.nombre;

    if (!jugadores || jugadores.length === 0) {
        onceInicial = [];
        suplentesActuales = [];
        jugadorSeleccionado = null;
        clubConPlantillaPreparada = clubActual.nombre;

        document.getElementById("onceInicial").innerHTML =
            "<p>Plantilla no disponible.</p>";

        document.getElementById("listaSuplentes").innerHTML = "";

        document.getElementById("contadorJugadores").textContent = "0";

        mostrarPantalla("pantallaPlantilla");
        return;
    }

    // Solo creamos el once cuando entramos por primera
    // vez en la plantilla de ese club.
    if (clubConPlantillaPreparada !== clubActual.nombre) {
        crearPlantillaInicial(jugadores);
        clubConPlantillaPreparada = clubActual.nombre;
    }

    document.getElementById("formacionActual").textContent = "4-3-3";

    document.getElementById("contadorJugadores").textContent =
        jugadores.length;

    renderizarPlantilla();

    mostrarPantalla("pantallaPlantilla");
}


/* =====================================
   DIBUJAR LOS JUGADORES
===================================== */

function renderizarPlantilla() {
    const campo = document.getElementById("onceInicial");
    const banquillo = document.getElementById("listaSuplentes");

    campo.innerHTML = "";
    banquillo.innerHTML = "";

    // Dibujar las cuatro líneas del campo.
    const nombresFilas = [
        "DELANTEROS",
        "CENTROCAMPISTAS",
        "DEFENSAS",
        "PORTERO"
    ];

    onceInicial.forEach((fila, indiceFila) => {
        const contenedorFila = document.createElement("div");
        contenedorFila.className = "fila-jugadores";

        fila.forEach((jugador, indiceJugador) => {
            const tarjeta = crearTarjetaJugador(
                jugador,
                "titular",
                indiceFila,
                indiceJugador
            );

            contenedorFila.appendChild(tarjeta);
        });

        campo.appendChild(contenedorFila);
    });

    // Dibujar los suplentes.
    if (suplentesActuales.length === 0) {
        banquillo.innerHTML =
            '<p class="banquillo-vacio">No hay suplentes disponibles.</p>';
    } else {
        suplentesActuales.forEach((jugador, indice) => {
            const tarjeta = crearTarjetaJugador(
                jugador,
                "suplente",
                0,
                indice
            );

            banquillo.appendChild(tarjeta);
        });
    }

    actualizarMensajeCambio();
}


/* =====================================
   CREAR TARJETA DE JUGADOR
===================================== */

function crearTarjetaJugador(jugador, tipo, fila, indice) {
    const tarjeta = document.createElement("button");

    tarjeta.type = "button";

    tarjeta.className =
        tipo === "titular"
            ? "tarjeta-jugador"
            : "tarjeta-suplente";

    const seleccionado =
        jugadorSeleccionado &&
        jugadorSeleccionado.tipo === tipo &&
        jugadorSeleccionado.fila === fila &&
        jugadorSeleccionado.indice === indice;

    if (seleccionado) {
        tarjeta.classList.add("seleccionado");
    }

    if (tipo === "titular") {
        const nombre = document.createElement("span");
        nombre.className = "nombre-jugador";
        nombre.textContent = jugador.nombre;

        const posicion = document.createElement("span");
        posicion.className = "posicion-jugador";
        posicion.textContent = jugador.posicion;

        tarjeta.appendChild(nombre);
        tarjeta.appendChild(posicion);
    } else {
        const numero = document.createElement("span");
        numero.className = "numero-jugador";
        numero.textContent = indice + 1;

        const datos = document.createElement("span");
        datos.className = "datos-suplente";

        const nombre = document.createElement("strong");
        nombre.textContent = jugador.nombre;

        const posicion = document.createElement("small");
        posicion.textContent =
            jugador.posicion + " · " + jugador.edad + " años";

        datos.appendChild(nombre);
        datos.appendChild(posicion);

        tarjeta.appendChild(numero);
        tarjeta.appendChild(datos);
    }

    tarjeta.addEventListener("click", () => {
        seleccionarJugador(tipo, fila, indice);
    });

    return tarjeta;
}


/* =====================================
   SELECCIONAR E INTERCAMBIAR JUGADORES
===================================== */

function seleccionarJugador(tipo, fila, indice) {
    const nuevaSeleccion = {
        tipo: tipo,
        fila: fila,
        indice: indice
    };

    // Si no había ningún jugador seleccionado,
    // seleccionamos el primero.
    if (!jugadorSeleccionado) {
        jugadorSeleccionado = nuevaSeleccion;
        renderizarPlantilla();
        return;
    }

    // Si se pulsa el mismo jugador, se cancela.
    if (
        jugadorSeleccionado.tipo === tipo &&
        jugadorSeleccionado.fila === fila &&
        jugadorSeleccionado.indice === indice
    ) {
        jugadorSeleccionado = null;
        renderizarPlantilla();
        return;
    }

    // Obtener las listas correspondientes.
    const primerGrupo =
        jugadorSeleccionado.tipo === "titular"
            ? onceInicial[jugadorSeleccionado.fila]
            : suplentesActuales;

    const segundoGrupo =
        tipo === "titular"
            ? onceInicial[fila]
            : suplentesActuales;

    const primerIndice = jugadorSeleccionado.indice;

    // Intercambiar los dos jugadores.
    const jugadorTemporal = primerGrupo[primerIndice];

    primerGrupo[primerIndice] = segundoGrupo[indice];
    segundoGrupo[indice] = jugadorTemporal;

    // Limpiar selección y actualizar la pantalla.
    jugadorSeleccionado = null;

    document.getElementById("mensajeCambio").textContent =
        "¡Cambio realizado correctamente!";

    renderizarPlantilla();
}


/* =====================================
   MENSAJE DE SELECCION
===================================== */

function actualizarMensajeCambio() {
    const mensaje = document.getElementById("mensajeCambio");

    if (!mensaje) return;

    if (!jugadorSeleccionado) {
        mensaje.textContent =
            "Selecciona un jugador y después otro para intercambiarlos.";
        return;
    }

    const grupo =
        jugadorSeleccionado.tipo === "titular"
            ? onceInicial[jugadorSeleccionado.fila]
            : suplentesActuales;

    const jugador = grupo[jugadorSeleccionado.indice];

    mensaje.textContent =
        "Has seleccionado a " + jugador.nombre +
        ". Ahora selecciona al jugador que quieres cambiar.";
}


/* =====================================
   INICIAR CARRERA
===================================== */

function iniciarCarrera() {
    if (!clubActual || !ligaActual) {
        alert("No se ha podido encontrar el club o la liga.");
        return;
    }

    document.getElementById("clubMenuNombre").textContent =
        clubActual.nombre;

    document.getElementById("ligaMenuNombre").textContent =
        ligaActual.nombre;

    document.getElementById("nombreMiClub").textContent =
        clubActual.nombre;

    document.getElementById("escudoMiClub").textContent =
        clubActual.iniciales;

    document.getElementById("entrenadorMenuNombre").textContent =
        entrenador.nombre;

    document.getElementById("entrenadorMenuNacionalidad").textContent =
        entrenador.nacionalidad;

    mostrarPantalla("menuCarrera");
}


/* =====================================
   ABRIR SECCIONES DEL MENU
===================================== */

function abrirSeccion(seccion) {
    const titulos = {
        partido: "PRÓXIMO PARTIDO",
        plantilla: "PLANTILLA",
        calendario: "CALENDARIO",
        clasificacion: "CLASIFICACIÓN",
        fichajes: "FICHAJES",
        finanzas: "FINANZAS",
        estadisticas: "ESTADÍSTICAS",
        noticias: "NOTICIAS"
    };

    const descripciones = {
        partido: "El sistema de partidos estará disponible próximamente.",
        plantilla: "Aquí podrás consultar y gestionar los jugadores de tu equipo.",
        calendario: "Aquí aparecerán todos los partidos de la temporada.",
        clasificacion: "Aquí podrás consultar la clasificación de tu liga.",
        fichajes: "Aquí podrás contratar y vender jugadores.",
        finanzas: "Aquí podrás gestionar el presupuesto de tu club.",
        estadisticas: "Aquí encontrarás las estadísticas de tu equipo y jugadores.",
        noticias: "Aquí aparecerán las noticias de tu club y de la competición."
    };

    if (seccion === "plantilla") {
        mostrarPlantilla();
        return;
    }

    document.getElementById("tituloSeccion").textContent =
        titulos[seccion] || "PRÓXIMAMENTE";

    document.getElementById("descripcionSeccion").textContent =
        descripciones[seccion] ||
        "Esta sección estará disponible próximamente.";

    mostrarPantalla("pantallaSeccion");
}