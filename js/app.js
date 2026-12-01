/* =========================================================
   Sabores de mi Tierra — lógica del catálogo
   Catálogo, filtros, buscador, ficha de producto y formulario.
   ========================================================= */

const PRODUCTOS = [
  {
    id: "alfajores-arrope",
    nombre: "Alfajores de arrope",
    categoria: "Dulces",
    precio: 4500,
    unidad: "caja de 6 unidades",
    presentacion: "Caja de 6 alfajores",
    origen: "Valle Viejo, Catamarca",
    emoji: "🍪",
    arte: "linear-gradient(145deg, #f7dfc4, #e5b183)",
    descripcion: "Masa de maíz rellena con arrope de tuna y nueces, con la receta que pasa de generación en generación.",
    detalles: [
      "Elaborados a mano, uno por uno",
      "Arrope de tuna de productores del valle",
      "Sin conservantes agregados",
      "Se conservan 15 días en lugar fresco y seco"
    ]
  },
  {
    id: "quesillo",
    nombre: "Quesillo de cabra",
    categoria: "Despensa",
    precio: 4200,
    unidad: "horma de 400 g",
    presentacion: "Horma de 400 g",
    origen: "Bañado de Ovanta, Catamarca",
    emoji: "🧀",
    arte: "linear-gradient(145deg, #f9eed2, #e8d09a)",
    descripcion: "Quesillo fresco de leche de cabra, de textura suave y sabor delicado. Ideal para la merienda con miel.",
    detalles: [
      "Leche de cabra de tambo familiar",
      "Elaboración del día, sin maduración",
      "Conservar refrigerado entre 2 y 6 °C",
      "Consumir dentro de los 7 días"
    ]
  },
  {
    id: "dulce-cayote",
    nombre: "Dulce de cayote con nueces",
    categoria: "Dulces",
    precio: 3800,
    unidad: "frasco de 450 g",
    presentacion: "Frasco de vidrio de 450 g",
    origen: "Pomán, Catamarca",
    emoji: "🥮",
    arte: "linear-gradient(145deg, #f6e2c8, #dcae7d)",
    descripcion: "Cayote cocido lentamente con azúcar y canela, con nueces del valle. El clásico dulce norteño.",
    detalles: [
      "Cocción lenta en olla de cobre",
      "Nueces peladas a mano",
      "Sin colorantes ni saborizantes",
      "Una vez abierto, conservar en frío"
    ]
  },
  {
    id: "vino-patero",
    nombre: "Vino patero de uva chinche",
    categoria: "Bebidas",
    precio: 5200,
    unidad: "botella de 750 ml",
    presentacion: "Botella de 750 ml",
    origen: "Tinogasta, Catamarca",
    emoji: "🍷",
    arte: "linear-gradient(145deg, #e9c9c2, #a8485a)",
    descripcion: "Vino artesanal de uva chinche, fermentado de forma natural en bodega de familia. Frutado y de cuerpo ligero.",
    detalles: [
      "Uva chinche cosechada a mano",
      "Fermentación natural, sin aditivos",
      "Contiene sulfitos naturales",
      "Beber con moderación · +18 años"
    ]
  },
  {
    id: "aceitunas",
    nombre: "Aceitunas en salmuera",
    categoria: "Despensa",
    precio: 2900,
    unidad: "frasco de 500 g",
    presentacion: "Frasco de vidrio de 500 g",
    origen: "Aimogasta, La Rioja",
    emoji: "🫒",
    arte: "linear-gradient(145deg, #e4e8c6, #9aa85c)",
    descripcion: "Aceitunas verdes descarozadas, curadas en salmuera con hierbas de la zona. Perfectas para picar.",
    detalles: [
      "Curado natural durante 40 días",
      "Con orégano y ají molido de la región",
      "Sin conservantes artificiales",
      "Escurrir antes de servir"
    ]
  },
  {
    id: "miel-cana",
    nombre: "Miel de caña",
    categoria: "Dulces",
    precio: 3200,
    unidad: "frasco de 500 g",
    presentacion: "Frasco de vidrio de 500 g",
    origen: "El Alto, Catamarca",
    emoji: "🍯",
    arte: "linear-gradient(145deg, #fbe8b4, #dfa93f)",
    descripcion: "Miel de caña de azúcar reducida al fuego, con notas a caramelo. Endulza postres, mate y pan casero.",
    detalles: [
      "Caña molida en trapiche artesanal",
      "Reducción lenta en paila de hierro",
      "Textura espesa y color ámbar",
      "Reemplaza al azúcar en tus recetas"
    ]
  },
  {
    id: "harina-algarroba",
    nombre: "Harina de algarroba",
    categoria: "Despensa",
    precio: 1800,
    unidad: "bolsa de 500 g",
    presentacion: "Bolsa de papel de 500 g",
    origen: "Ancasti, Catamarca",
    emoji: "🌰",
    arte: "linear-gradient(145deg, #e8d7c1, #a98460)",
    descripcion: "Harina molida de vainas de algarroba tostadas. Dulce, aromática y rica en fibra, ideal para panificados.",
    detalles: [
      "Vainas secadas al sol y tostadas",
      "Molienda artesanal en molino de piedra",
      "Apta para celíacos (libre de gluten)",
      "Conservar en lugar seco y hermético"
    ]
  },
  {
    id: "empanadas",
    nombre: "Empanadas catamarqueñas",
    categoria: "Salados",
    precio: 9600,
    unidad: "docena",
    presentacion: "Docena, listas para hornear",
    origen: "San Fernando del Valle, Catamarca",
    emoji: "🥟",
    arte: "linear-gradient(145deg, #f3e0b8, #c9a05c)",
    descripcion: "Empanadas de carne cortada a cuchillo, con papa, cebolla de verdeo y el toque picante de la casa.",
    detalles: [
      "Relleno de carne de ternera cortada a cuchillo",
      "Tapas finas hechas a mano",
      "Se entregan crudas, listas para el horno",
      "Horno fuerte: 12 a 15 minutos"
    ]
  },
  {
    id: "locro",
    nombre: "Locro norteño para 4",
    categoria: "Salados",
    precio: 7500,
    unidad: "porción para 4 personas",
    presentacion: "Envase de 1,5 kg",
    origen: "Valle Viejo, Catamarca",
    emoji: "🥘",
    arte: "linear-gradient(145deg, #f5ddb0, #cc8a48)",
    descripcion: "Locro de maíz blanco, porotos y carne, cocinado a fuego lento durante horas. Solo hay que calentarlo.",
    detalles: [
      "Cocción de 4 horas a fuego lento",
      "Maíz blanco y poroto pallar de la zona",
      "Incluye guarnición de ají picante",
      "Conservar en frío y consumir en 3 días"
    ]
  },
  {
    id: "ponche-nogal",
    nombre: "Ponche de nogal",
    categoria: "Bebidas",
    precio: 4900,
    unidad: "botella de 700 ml",
    presentacion: "Botella de 700 ml",
    origen: "Ambato, Catamarca",
    emoji: "🥃",
    arte: "linear-gradient(145deg, #f0dcc0, #b1793f)",
    descripcion: "Licor dulce de nuez de nogal, de sabor intenso y aroma tostado. El brindis de las fiestas del norte.",
    detalles: [
      "Nueces de nogal de productores locales",
      "Maceración de 6 meses",
      "Servir bien frío o con hielo",
      "Beber con moderación · +18 años"
    ]
  },
  {
    id: "pimientos-secos",
    nombre: "Pimientos secos triturados",
    categoria: "Despensa",
    precio: 2100,
    unidad: "frasco de 150 g",
    presentacion: "Frasco de vidrio de 150 g",
    origen: "Belén, Catamarca",
    emoji: "🌶️",
    arte: "linear-gradient(145deg, #f6d3c0, #c4543d)",
    descripcion: "Pimientos colorados secados al sol y triturados grueso. Dan color y un picor suave a guisos y empanadas.",
    detalles: [
      "Secado natural al sol",
      "Sin aditivos ni conservantes",
      "Ideal para guisos, locro y adobos",
      "Conservar en lugar fresco y seco"
    ]
  },
  {
    id: "queso-cabra",
    nombre: "Queso de cabra semiduro",
    categoria: "Despensa",
    precio: 4500,
    unidad: "pieza de 500 g",
    presentacion: "Pieza de 500 g",
    origen: "Pomán, Catamarca",
    emoji: "🧀",
    arte: "linear-gradient(145deg, #f7edd8, #ddc59b)",
    descripcion: "Queso de cabra de maduración corta, con corteza natural y sabor levemente ácido. Excelente con dulces.",
    detalles: [
      "Maduración de 30 días en cámara",
      "Leche cruda de cabra de la zona",
      "Marida con dulce de cayote y nueces",
      "Conservar refrigerado y envolver al cortar"
    ]
  }
];

const dinero = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0
});

const grilla = document.getElementById("grilla");
const sinResultados = document.getElementById("sinResultados");
const filtros = document.getElementById("filtros");
const buscador = document.getElementById("buscar");

const modal = document.getElementById("modal");
const modalArte = document.getElementById("modalArte");
const modalCategoria = document.getElementById("modalCategoria");
const modalTitulo = document.getElementById("modalTitulo");
const modalDescripcion = document.getElementById("modalDescripcion");
const modalPresentacion = document.getElementById("modalPresentacion");
const modalOrigen = document.getElementById("modalOrigen");
const modalDetalles = document.getElementById("modalDetalles");
const modalPrecio = document.getElementById("modalPrecio");
const modalConsultar = document.getElementById("modalConsultar");
const modalCerrar = document.getElementById("modalCerrar");

let categoriaActiva = "Todos";
let textoBusqueda = "";
let productoActual = null;
let focoAnterior = null;

/* ---------- Render del catálogo ---------- */

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function productosFiltrados() {
  const termino = normalizar(textoBusqueda.trim());

  return PRODUCTOS.filter((p) => {
    const coincideCategoria =
      categoriaActiva === "Todos" || p.categoria === categoriaActiva;

    const coincideTexto =
      termino === "" ||
      normalizar(
        [p.nombre, p.descripcion, p.origen, p.categoria, ...p.detalles].join(" ")
      ).includes(termino);

    return coincideCategoria && coincideTexto;
  });
}

function tarjetaHTML(producto) {
  return `
    <article class="tarjeta revelar" data-id="${producto.id}">
      <div class="tarjeta__arte" style="--arte: ${producto.arte}" aria-hidden="true">
        <span class="tarjeta__categoria">${producto.categoria}</span>
        ${producto.emoji}
      </div>
      <div class="tarjeta__cuerpo">
        <h3>${producto.nombre}</h3>
        <p class="tarjeta__desc">${producto.descripcion}</p>
        <div class="tarjeta__pie">
          <p class="tarjeta__precio">
            ${dinero.format(producto.precio)}
            <small>${producto.unidad}</small>
          </p>
          <button class="tarjeta__ver" type="button" aria-label="Ver ficha de ${producto.nombre}">
            Ver más
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderizar() {
  const lista = productosFiltrados();
  grilla.innerHTML = lista.map(tarjetaHTML).join("");
  sinResultados.hidden = lista.length > 0;
  observarTarjetas();
}

/* ---------- Filtros y búsqueda ---------- */

filtros.addEventListener("click", (evento) => {
  const chip = evento.target.closest(".chip");
  if (!chip) return;

  categoriaActiva = chip.dataset.categoria;

  filtros.querySelectorAll(".chip").forEach((boton) => {
    const activo = boton === chip;
    boton.classList.toggle("chip--activo", activo);
    boton.setAttribute("aria-pressed", String(activo));
  });

  renderizar();
});

buscador.addEventListener("input", () => {
  textoBusqueda = buscador.value;
  renderizar();
});

/* ---------- Ficha de producto ---------- */

function abrirModal(producto) {
  productoActual = producto;
  focoAnterior = document.activeElement;

  modalArte.style.setProperty("--arte", producto.arte);
  modalArte.textContent = producto.emoji;
  modalCategoria.textContent = producto.categoria;
  modalTitulo.textContent = producto.nombre;
  modalDescripcion.textContent = producto.descripcion;
  modalPresentacion.textContent = producto.presentacion;
  modalOrigen.textContent = producto.origen;
  modalPrecio.textContent = dinero.format(producto.precio);
  modalDetalles.innerHTML = producto.detalles
    .map((detalle) => `<li>${detalle}</li>`)
    .join("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalCerrar.focus();
}

function cerrarModal() {
  if (modal.hidden) return;

  modal.hidden = true;
  document.body.style.overflow = "";
  productoActual = null;

  if (focoAnterior) {
    focoAnterior.focus();
    focoAnterior = null;
  }
}

grilla.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".tarjeta__ver");
  if (!boton) return;

  const id = boton.closest(".tarjeta").dataset.id;
  const producto = PRODUCTOS.find((p) => p.id === id);
  if (producto) abrirModal(producto);
});

modalCerrar.addEventListener("click", cerrarModal);

modal.querySelector("[data-cerrar]").addEventListener("click", cerrarModal);

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") cerrarModal();
});

modalConsultar.addEventListener("click", () => {
  if (!productoActual) return;

  const mensaje = document.getElementById("mensaje");
  mensaje.value = `Hola, me interesa "${productoActual.nombre}" (${productoActual.presentacion}). ¿Está disponible?`;

  cerrarModal();
  document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });

  window.setTimeout(() => {
    mensaje.focus({ preventScroll: true });
    mensaje.setSelectionRange(mensaje.value.length, mensaje.value.length);
  }, 650);
});

/* ---------- Formulario ---------- */

const formulario = document.getElementById("formulario");
const estadoFormulario = document.getElementById("estadoFormulario");

function marcarError(campo, hayError) {
  campo.closest(".campo").classList.toggle("campo--error", hayError);
  campo.setAttribute("aria-invalid", String(hayError));
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const mensaje = document.getElementById("mensaje");

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  const errores = [
    [nombre, nombre.value.trim().length < 2],
    [email, !emailValido],
    [mensaje, mensaje.value.trim().length < 10]
  ];

  let hayErrores = false;
  errores.forEach(([campo, tieneError]) => {
    marcarError(campo, tieneError);
    if (tieneError) hayErrores = true;
  });

  estadoFormulario.classList.toggle("formulario__estado--error", hayErrores);

  if (hayErrores) {
    estadoFormulario.textContent =
      "Revisá los campos marcados: nombre, un correo válido y un mensaje de al menos 10 letras.";
    return;
  }

  estadoFormulario.textContent =
    `¡Gracias, ${nombre.value.trim()}! Así se vería la confirmación: ` +
    `te responderíamos a ${email.value.trim()}. ` +
    "Este formulario todavía no está conectado a un servidor.";
  formulario.reset();
});

/* ---------- Menú móvil ---------- */

const botonMenu = document.getElementById("botonMenu");
const menu = document.getElementById("menu");

botonMenu.addEventListener("click", () => {
  const abierto = menu.classList.toggle("menu--abierto");
  botonMenu.setAttribute("aria-expanded", String(abierto));
  botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

menu.addEventListener("click", (evento) => {
  if (evento.target.matches("a")) {
    menu.classList.remove("menu--abierto");
    botonMenu.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Año del pie ---------- */

document.getElementById("anio").textContent = new Date().getFullYear();

/* ---------- Aparición suave ---------- */

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("revelar--visible");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);

function observarTarjetas() {
  grilla.querySelectorAll(".revelar").forEach((elemento, indice) => {
    elemento.style.transitionDelay = `${Math.min(indice * 45, 300)}ms`;
    observador.observe(elemento);
  });
}

renderizar();
