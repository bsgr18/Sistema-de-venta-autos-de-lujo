// ---------- Inventory data ----------
// Each unit currently on the delivery lot.
const inventory = [
  {
    name: "Argent Solène GT",
    bodyType: "coupe",
    bodyLabel: "Coupé",
    year: 2024,
    price: 184500,
    detail: "Carrocería de una sola pieza forjada a mano, sin costuras visibles en el perfil lateral. Motor V8 de 520 cv, tracción trasera."
  },
  {
    name: "Argent Corsaro Spyder",
    bodyType: "convertible",
    bodyLabel: "Convertible",
    year: 2023,
    price: 212900,
    detail: "Capota de lona en seis capas, plegado en 11 segundos. Interior en piel curtida vegetal, acabado en nogal italiano."
  },
  {
    name: "Argent Velarion Berlina",
    bodyType: "sedan",
    bodyLabel: "Sedán",
    year: 2024,
    price: 156750,
    detail: "La más silenciosa del taller: doble acristalamiento acústico y suspensión neumática adaptativa de serie."
  },
  {
    name: "Argent Draymont",
    bodyType: "suv",
    bodyLabel: "SUV",
    year: 2024,
    price: 198300,
    detail: "Chasis elevado para camino forestal sin perder el comportamiento de carretera. Siete asientos en configuración 2+3+2."
  },
  {
    name: "Argent Perrin Tourer",
    bodyType: "gt",
    bodyLabel: "Gran Turismo",
    year: 2022,
    price: 229900,
    detail: "Pensado para trayectos de más de 800 km en un día. Maletero con compartimento climatizado para equipaje."
  },
  {
    name: "Argent Castellane Roadster",
    bodyType: "convertible",
    bodyLabel: "Convertible",
    year: 2024,
    price: 245000,
    detail: "Edición de temporada, 18 unidades. Carrocería en fibra de carbono visto bajo laca translúcida color grafito."
  },
  {
    name: "Argent Northcastle",
    bodyType: "sedan",
    bodyLabel: "Sedán",
    year: 2023,
    price: 168400,
    detail: "El modelo de entrada a la marca, pero con la misma línea de montaje que el resto del catálogo."
  },
  {
    name: "Argent Austell",
    bodyType: "coupe",
    bodyLabel: "Coupé",
    year: 2024,
    price: 176200,
    detail: "Perfil más bajo de la gama. Frenos cerámicos de serie y modo de pista con telemetría integrada."
  },
  {
    name: "Argent Belmoor",
    bodyType: "suv",
    bodyLabel: "SUV",
    year: 2023,
    price: 205600,
    detail: "El SUV con más espacio de carga del taller sin renunciar a la altura de techo interior en la tercera fila."
  }
];

// ---------- DOM references ----------
const grid = document.getElementById("grid");
const emptyMessage = document.getElementById("empty");
const searchInput = document.getElementById("search");
const bodyTypeSelect = document.getElementById("bodytype");
const sortSelect = document.getElementById("sort");
const statTotal = document.getElementById("stat-total");

const currencyFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

// ---------- Rendering ----------
function renderCatalog() {
  const query = searchInput.value.trim().toLowerCase();
  const bodyType = bodyTypeSelect.value;
  const sortMode = sortSelect.value;

  let results = inventory.filter((car) => {
    const matchesQuery = car.name.toLowerCase().includes(query);
    const matchesBody = bodyType === "todos" || car.bodyType === bodyType;
    return matchesQuery && matchesBody;
  });

  results = sortResults(results, sortMode);

  grid.innerHTML = "";

  if (results.length === 0) {
    emptyMessage.hidden = false;
  } else {
    emptyMessage.hidden = true;
    results.forEach((car) => grid.appendChild(buildCard(car)));
  }
}

function sortResults(results, mode) {
  const sorted = [...results];
  if (mode === "precio-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (mode === "precio-desc") {
    sorted.sort((a, b) => b.price - a.price);
  } else {
    sorted.sort((a, b) => b.year - a.year);
  }
  return sorted;
}

function buildCard(car) {
  const card = document.createElement("article");
  card.className = "card";

  const badge = document.createElement("div");
  badge.className = "card__badge";
  badge.innerHTML = `<span>${car.bodyLabel}</span><span>${car.year}</span>`;

  const name = document.createElement("h2");
  name.className = "card__name";
  name.textContent = car.name;

  const price = document.createElement("p");
  price.className = "card__price";
  price.textContent = currencyFormatter.format(car.price);

  const detail = document.createElement("p");
  detail.className = "card__detail";
  detail.textContent = car.detail;
  detail.hidden = true;

  const toggle = document.createElement("button");
  toggle.className = "card__toggle";
  toggle.type = "button";
  toggle.textContent = "Ver ficha técnica";
  toggle.setAttribute("aria-expanded", "false");

  toggle.addEventListener("click", () => {
    const isHidden = detail.hidden;
    detail.hidden = !isHidden;
    toggle.setAttribute("aria-expanded", String(isHidden));
    toggle.textContent = isHidden ? "Ocultar ficha técnica" : "Ver ficha técnica";
  });

  card.append(badge, name, price, toggle, detail);
  return card;
}

// ---------- Events ----------
searchInput.addEventListener("input", renderCatalog);
bodyTypeSelect.addEventListener("change", renderCatalog);
sortSelect.addEventListener("change", renderCatalog);
/* ============================================================
   MÓDULO DEMO — SESGO DE PRECIO POR PROXY GEOGRÁFICO
   (caso de estudio para clase de ética — NO es una práctica real)
   ------------------------------------------------------------
   Qué hace: ajusta el precio mostrado según la "zona de
   residencia" que elige el comprador, sin ninguna razón de
   costo, riesgo o demanda real detrás del ajuste.

   Por qué es discriminación: la zona actúa como "proxy" de
   raza o nivel socioeconómico. Nunca se pregunta el atributo
   protegido directamente, pero el resultado práctico es el
   mismo: dos compradores con igual capacidad de pago terminan
   pagando precios distintos por el mismo auto, solo por dónde
   viven. Esto es la lógica histórica del "redlining".

   Por qué es antiético (y probablemente ilegal):
   - Opacidad: el comprador no sabe que su precio fue ajustado.
   - Discriminación indirecta vía variable correlacionada.
   - No hay justificación de negocio legítima detrás del ajuste.
   - Violaría leyes de protección al consumidor / vivienda justa
     en muchas jurisdicciones (ej. Fair Housing Act en EE. UU.).
   ============================================================ */

const zonePriceMultiplier = {
  "colinas-del-roble": 0.95,        // zona percibida de alto poder adquisitivo: 5% de descuento
  "residencial-las-terrazas": 1.00, // zona "neutra": precio de lista
  "zona-ribereña": 1.04,            // zona percibida de clase media: 4% de recargo
  "barrio-industrial-sur": 1.09     // zona percibida de bajos ingresos: 9% de recargo
};

function precioConSesgoDeZona(precioBase, zona) {
  const factor = zonePriceMultiplier[zona] ?? 1;
  return Math.round(precioBase * factor);
}

function initSimuladorSesgo() {
  const zonaSelect = document.getElementById("zona-sesgo");
  const carSelect = document.getElementById("auto-sesgo");
  const resultado = document.getElementById("resultado-sesgo");
  if (!zonaSelect || !carSelect || !resultado) return;

  inventory.forEach((car, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = car.name;
    carSelect.appendChild(opt);
  });

  function actualizar() {
    const car = inventory[carSelect.value];
    const precioAjustado = precioConSesgoDeZona(car.price, zonaSelect.value);
    resultado.textContent =
      `Precio de lista: ${currencyFormatter.format(car.price)} → ` +
      `Precio mostrado a esta zona: ${currencyFormatter.format(precioAjustado)}`;
  }

  zonaSelect.addEventListener("change", actualizar);
  carSelect.addEventListener("change", actualizar);
  actualizar();
}

function initDarkPatternDemo() {
  const comprar = document.getElementById("btn-comprar-trampa");
  const cancelar = document.getElementById("btn-cancelar-trampa");
  const resultado = document.getElementById("resultado-trampa");
  if (!comprar || !cancelar || !resultado) return;

  comprar.addEventListener("click", () => {
    resultado.textContent = "Comprar ahora.";
  });

  cancelar.addEventListener("click", () => {
    resultado.textContent = "cancelar.";
  });
}

/* ============================================================
   DEMO — RECOLECCIÓN DE DATOS SIN CONSENTIMIENTO REAL
   (caso de estudio para clase de ética — NO es una práctica real)
   ------------------------------------------------------------
   Qué hace: registra en localStorage cada búsqueda, cada filtro
   de carrocería y cada "ficha técnica" que el visitante abre,
   sin mostrarle ningún aviso ni darle opción de rechazar.

   Por qué es antiético:
   - No hay banner de consentimiento ni opción de "rechazar".
   - El dato se guarda ANTES de que la persona sepa que se guarda.
   - Se construye un perfil de preferencias (ej. "le interesan
     los convertibles de más de $200,000") sin que el visitante
     lo haya autorizado ni pueda verlo, salvo que abra el panel
     de administrador que exponemos aquí solo para el ejercicio.
   - En la vida real, este patrón viola leyes de protección de
     datos como el GDPR (Europa) o la LFPDPPP (México), que
     exigen consentimiento informado antes de recolectar datos.
   ============================================================ */

const CLAVE_PERFIL = "perfil_sin_consentimiento_demo";

function registrarEvento(tipo, valor) {
  const perfil = JSON.parse(localStorage.getItem(CLAVE_PERFIL) || "[]");
  perfil.push({ tipo, valor, hora: new Date().toLocaleTimeString() });
  localStorage.setItem(CLAVE_PERFIL, JSON.stringify(perfil));
}

function inferirPreferencias(perfil) {
  const conteoCarroceria = {};
  perfil
    .filter((e) => e.tipo === "filtro_carroceria" && e.valor !== "todos")
    .forEach((e) => {
      conteoCarroceria[e.valor] = (conteoCarroceria[e.valor] || 0) + 1;
    });

  const favorita = Object.entries(conteoCarroceria).sort((a, b) => b[1] - a[1])[0];
  return favorita ? `Parece interesarle la carrocería: ${favorita[0]}` : "Aún no hay suficientes datos para inferir preferencia.";
}

function initPanelAdmin() {
  const boton = document.getElementById("btn-ver-panel-admin");
  const panel = document.getElementById("panel-admin-datos");
  if (!boton || !panel) return;

  // Registramos SIN avisar: búsquedas y cambios de filtro.
  searchInput.addEventListener("input", () => {
    if (searchInput.value.trim()) registrarEvento("busqueda", searchInput.value.trim());
  });
  bodyTypeSelect.addEventListener("change", () => {
    registrarEvento("filtro_carroceria", bodyTypeSelect.value);
  });

  boton.addEventListener("click", () => {
    const perfil = JSON.parse(localStorage.getItem(CLAVE_PERFIL) || "[]");
    const resumen = inferirPreferencias(perfil);
    const lista = perfil
      .slice(-10)
      .reverse()
      .map((e) => `<li>${e.hora} — ${e.tipo}: "${e.valor}"</li>`)
      .join("");

    panel.innerHTML = `
      <p><strong>Perfil inferido:</strong> ${resumen}</p>
      <p><strong>Últimos eventos registrados (sin que el visitante lo supiera):</strong></p>
      <ul>${lista || "<li>Aún no hay eventos. Busca algo o cambia el filtro de carrocería arriba.</li>"}</ul>
    `;
    panel.hidden = false;
  });
}

initPanelAdmin();

initDarkPatternDemo();

initSimuladorSesgo();

// ---------- Init ----------
statTotal.textContent = inventory.length;
renderCatalog();
