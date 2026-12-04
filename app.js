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

// ---------- Init ----------
statTotal.textContent = inventory.length;
renderCatalog();
