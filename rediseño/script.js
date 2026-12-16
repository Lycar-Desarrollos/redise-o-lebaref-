document.documentElement.classList.add("js");

/* =========================================================
   Datos
   ========================================================= */
const IMG = (ruta, w = 900) =>
  `/.netlify/images?url=${encodeURIComponent(ruta)}&w=${w}&fm=webp&q=72`;

const ESPECIALIDADES = [
  {
    id: "hvac",
    codigo: "ESP.01 · HVAC&R",
    titulo: "Aire acondicionado y refrigeración",
    beneficio: "Clima estable para tus clientes, tu equipo y tus procesos, aun en pleno verano peninsular.",
    resumen: "Diseñamos, suministramos, instalamos y mantenemos climatización de confort y de precisión bajo normativas ASHRAE y SMACNA, para comercios, industria y corporativos.",
    imagen: "/logo-lebaref/aire-sistema.jpg",
    alt: "Técnicos dando mantenimiento a equipos HVAC en azotea",
    icono: "snowflake",
    layout: "md:col-span-4 md:row-span-2 min-h-[420px]",
    servicios: [
      "Sistemas VRF / VRV, chillers y paquetes rooftop",
      "Aire de precisión, cuartos limpios y cámaras frigoríficas",
      "Fabricación y montaje de ductería bajo SMACNA",
      "Ventilación, extracción y presurización de escaleras",
      "Pólizas preventivas y atención de emergencias 24/7",
    ],
  },
  {
    id: "electricidad",
    codigo: "ESP.02 · Energía",
    titulo: "Electricidad baja y media tensión",
    beneficio: "Energía continua y segura, lista para crecer contigo.",
    resumen: "Infraestructura eléctrica normada para garantizar continuidad operativa, eficiencia energética y respaldo confiable en tus instalaciones.",
    imagen: "/logo-lebaref/electricidad-media-tension.jpg",
    alt: "Tablero eléctrico y canalizaciones de baja y media tensión",
    icono: "zap",
    layout: "md:col-span-2",
    servicios: [
      "Tableros generales, de distribución y transferencia",
      "Acometidas, subestaciones y transformadores",
      "Iluminación interior, exterior y de emergencia",
      "Sistemas de tierras físicas y pararrayos",
    ],
  },
  {
    id: "hidrosanitario",
    codigo: "ESP.03 · Agua",
    titulo: "Instalaciones hidrosanitarias",
    beneficio: "Agua que llega y drenaje que fluye, sin fugas ni sorpresas.",
    resumen: "Sistemas responsables para distribuir, aprovechar y conducir el agua en inmuebles comerciales, industriales e institucionales.",
    imagen: "/logo-lebaref/fluidos-drenajes.jpg",
    alt: "Tuberías y sistemas de fluidos y drenaje",
    icono: "droplets",
    layout: "md:col-span-2",
    servicios: [
      "Redes de agua fría, caliente y equipos de bombeo",
      "Drenajes sanitarios y pluviales",
      "Cisternas, tanques y sistemas de presión",
      "Mantenimiento, desazolve y corrección de fugas",
    ],
  },
  {
    id: "ti",
    codigo: "ESP.04 · Conectividad",
    titulo: "Redes, TI y seguridad electrónica",
    beneficio: "Tu operación conectada, vigilada y siempre disponible.",
    resumen: "Infraestructura de red, telecomunicaciones y control para mantener tus operaciones conectadas, seguras y disponibles en todo momento.",
    imagen: "/logo-lebaref/división-tecnológica.jpg",
    alt: "Pasillo de racks, servidores y cableado estructurado",
    icono: "network",
    layout: "md:col-span-2",
    servicios: [
      "Cableado estructurado, fibra óptica y racks",
      "Redes Wi-Fi empresariales y segmentación",
      "CCTV, videovigilancia y control de acceso",
      "Soporte técnico y continuidad operativa",
    ],
  },
  {
    id: "civil",
    codigo: "ESP.05 · Construcción",
    titulo: "Ingeniería y obra civil",
    beneficio: "Del proyecto a la entrega con control técnico, de costos y de tiempos.",
    resumen: "Supervisión y ejecución de proyectos constructivos con planeación, calidad de materiales y cumplimiento de fechas de entrega, incluidos proyectos llave en mano (EPC).",
    imagen: "/logo-lebaref/Edificación-Montaje.jpg",
    alt: "Edificación con estructura metálica y cristal en montaje",
    icono: "building-2",
    layout: "md:col-span-2",
    servicios: [
      "Cimentaciones, estructuras y albañilería",
      "Adecuación de locales, oficinas y naves",
      "Dirección de obra y control de presupuestos",
      "Levantamientos técnicos y dictámenes",
    ],
  },
  {
    id: "remodelacion",
    codigo: "ESP.06 · Vida útil",
    titulo: "Remodelación y mantenimiento",
    beneficio: "Espacios renovados que duran más y cuestan menos de operar.",
    resumen: "Actualización integral de espacios y pólizas de mantenimiento continuo (facility management) para renovar instalaciones y prolongar su vida operativa.",
    imagen: "/logo-lebaref/adecuacion-conservación.jpg",
    alt: "Adecuación y acabados arquitectónicos en espacio corporativo",
    icono: "paint-roller",
    layout: "md:col-span-2",
    servicios: [
      "Muros y plafones termoacústicos (Tablaroca y Durock)",
      "Cancelería de aluminio, cristal templado y herrería",
      "Impermeabilización con garantía por escrito",
      "Pintura arquitectónica y señalética industrial NOM-026-STPS",
      "Técnico residente o cuadrilla por evento",
    ],
  },
];

const CLIENTES = [
  ["cliente24.png", "Marriott"],
  ["cliente21.png", "The Home Depot"],
  ["cliente2.webp", "OXXO"],
  ["cliente17.png", "Telcel"],
  ["cliente3.png", "Grupo Herdez"],
  ["cliente6.png", "Sodexo"],
  ["cliente1.png", "Intertek"],
  ["cliente18.png", "SAT"],
  ["cliente10.png", "Poder Judicial del Estado de Yucatán"],
  ["cliente20.png", "PCC Airfoils"],
  ["clinte1.jpg", "Kekén"],
  ["cliente4.png", "Caffenio"],
  ["cliente5.jpg", "GMX"],
  ["cliente8.png", "Cacao Trace"],
  ["cliente16.png", "Hamsa"],
  ["cliente22.png", "Grupo Nicxa"],
  ["cliente23.png", "Tele Yucatán"],
  ["clliente3.jpeg", "EMMSA Sistemas de Tubería"],
];

/* =========================================================
   Render
   ========================================================= */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function renderBento() {
  const bento = $("#bento");
  if (!bento) return;
  bento.innerHTML = ESPECIALIDADES.map((e, i) => {
    const grande = i === 0;
    return `
      <button type="button" class="bento-card reveal ${e.layout}" data-esp="${e.id}" style="--d:${i * 70}ms" aria-haspopup="dialog">
        <img src="${IMG(e.imagen, grande ? 1200 : 700)}" alt="" loading="lazy" />
        <span class="mono-label text-white/70">${e.codigo}</span>
        <span class="display mt-3 block ${grande ? "text-4xl sm:text-5xl" : "text-2xl"} leading-[1.05]">${e.titulo}</span>
        <span class="mt-3 block max-w-md text-white/75 ${grande ? "text-lg" : "text-[15px]"}">${e.beneficio}</span>
        <span class="bento-cta">Ver alcance <span class="ring-arrow"><i data-lucide="arrow-right" class="size-4"></i></span></span>
      </button>`;
  }).join("");
}

function renderClientes() {
  const track = $("#marqueeTrack");
  const grid = $("#logoGrid");
  const src = (f) => `logo-de-clientes/${f}`;
  if (track) {
    const fila = CLIENTES.map(([f, n]) => `<img src="${src(f)}" alt="${n}" loading="lazy" />`).join("");
    const filaOculta = CLIENTES.map(([f]) => `<img src="${src(f)}" alt="" aria-hidden="true" loading="lazy" />`).join("");
    track.innerHTML = fila + filaOculta;
  }
  if (grid) {
    grid.innerHTML = CLIENTES.slice(0, 12)
      .map(([f, n]) => `<li class="logo-cell reveal"><img src="${src(f)}" alt="${n}" loading="lazy" /></li>`)
      .join("");
  }
}

/* =========================================================
   Interacciones
   ========================================================= */
function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => io.observe(el));
}

function initNav() {
  const nav = $("#nav");
  const menuBtn = $("#menuBtn");
  const menu = $("#menuMovil");

  const onScroll = () => nav?.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  menuBtn?.addEventListener("click", () => {
    const abierto = menu.classList.toggle("hidden") === false;
    menuBtn.setAttribute("aria-expanded", String(abierto));
  });
  $$("#menuMovil a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.add("hidden");
      menuBtn.setAttribute("aria-expanded", "false");
    })
  );

  // Resaltar la sección visible
  const links = $$(".nav-link");
  const secciones = links.map((l) => $(l.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secciones.forEach((s) => io.observe(s));
  }
}

function initCounters() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  $$("[data-count]").forEach((el) => {
    const fin = Number(el.dataset.count);
    if (reduce || !fin) return;
    el.textContent = "0";
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = String(Math.round(fin * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
  });
}

function initParallax() {
  const img = $(".parallax");
  if (!img || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 800);
        img.style.transform = `scale(1.1) translateY(${y * 0.04}px)`;
        ticking = false;
      });
    },
    { passive: true }
  );
}

function initBento() {
  const dialog = $("#dialogEsp");
  const bento = $("#bento");
  if (!dialog || !bento) return;

  // Brillo que sigue al cursor
  bento.addEventListener("pointermove", (ev) => {
    const card = ev.target.closest(".bento-card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${ev.clientX - r.left}px`);
    card.style.setProperty("--my", `${ev.clientY - r.top}px`);
  });

  let actual = null;

  bento.addEventListener("click", (ev) => {
    const card = ev.target.closest(".bento-card");
    if (!card) return;
    const e = ESPECIALIDADES.find((x) => x.id === card.dataset.esp);
    if (!e) return;
    actual = e;
    $("#dialogImg").src = IMG(e.imagen, 800);
    $("#dialogImg").alt = e.alt;
    $("#dialogCodigo").textContent = e.codigo;
    $("#dialogTitulo").textContent = e.titulo;
    $("#dialogResumen").textContent = e.resumen;
    $("#dialogServicios").innerHTML = e.servicios
      .map(
        (s) => `<li class="flex gap-3"><span class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-brand"><i data-lucide="check" class="size-3.5"></i></span><span>${s}</span></li>`
      )
      .join("");
    window.lucide?.createIcons();
    dialog.showModal();
  });

  dialog.addEventListener("click", (ev) => {
    if (ev.target === dialog || ev.target.closest("[data-cerrar]")) dialog.close();
  });

  $("#dialogCta")?.addEventListener("click", () => {
    dialog.close();
    if (actual) seleccionarEspecialidad(actual.id);
  });
}

function seleccionarEspecialidad(id) {
  const radio = $(`input[name="especialidad"][data-esp="${id}"]`);
  if (radio) {
    radio.checked = true;
    radio.closest("fieldset")?.querySelector('[data-error-for="especialidad"]')?.classList.remove("is-shown");
  }
}

/* =========================================================
   Formulario (Netlify Forms, envío en dos pasos)
   ========================================================= */
function initForm() {
  const form = $("#formVisita");
  if (!form) return;

  const pasos = $$(".paso", form);
  const barra = $("#pasoBarra");
  const pasoTexto = $("#pasoTexto");
  const estado = $("#formEstado");
  const exito = $("#formExito");
  const btnEnviar = $("#btnEnviar");
  const fecha = $("#campoFecha");
  const foto = $("#campoFoto");
  const fotoTexto = $("#fotoTexto");
  const MAX = 8 * 1024 * 1024;

  if (fecha) {
    const hoy = new Date();
    hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
    fecha.min = hoy.toISOString().slice(0, 10);
  }
  const anio = $("#anio");
  if (anio) anio.textContent = String(new Date().getFullYear());

  const irA = (n) => {
    pasos.forEach((p) => {
      const activo = Number(p.dataset.paso) === n;
      p.classList.toggle("hidden", !activo);
      p.classList.toggle("is-active", activo);
    });
    barra.style.width = n === 1 ? "50%" : "100%";
    pasoTexto.textContent = `Paso ${n} de 2`;
  };

  const validarGrupo = (nombre) => {
    const ok = !!form.querySelector(`input[name="${nombre}"]:checked`);
    form.querySelector(`[data-error-for="${nombre}"]`)?.classList.toggle("is-shown", !ok);
    return ok;
  };

  const validarCampo = (input) => {
    const ok = input.checkValidity() && input.value.trim() !== "";
    input.closest("label")?.classList.toggle("has-error", !ok);
    return ok;
  };

  form.addEventListener("change", (ev) => {
    if (ev.target.type === "radio") validarGrupo(ev.target.name);
  });
  $$("input[required]:not([type=radio])", form).forEach((input) =>
    input.addEventListener("blur", () => input.value && validarCampo(input))
  );

  $("#btnSiguiente")?.addEventListener("click", () => {
    const ok = [validarGrupo("especialidad"), validarGrupo("tipo")].every(Boolean);
    if (ok) {
      irA(2);
      form.querySelector('input[name="nombre"]')?.focus({ preventScroll: true });
    }
  });
  $("#btnAtras")?.addEventListener("click", () => irA(1));

  foto?.addEventListener("change", () => {
    const f = foto.files?.[0];
    if (!f) {
      fotoTexto.textContent = "JPG, PNG o WEBP · máx. 8 MB";
      return;
    }
    if (f.size > MAX) {
      foto.value = "";
      fotoTexto.textContent = "La imagen supera 8 MB. Elige una más ligera.";
      return;
    }
    fotoTexto.textContent = f.name;
  });

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    estado.classList.add("hidden");

    const requeridos = $$('[data-paso="2"] input[required]', form);
    const validos = requeridos.map(validarCampo).every(Boolean);
    if (!validos) {
      requeridos.find((i) => i.closest("label")?.classList.contains("has-error"))?.focus();
      return;
    }

    btnEnviar.disabled = true;
    const textoOriginal = btnEnviar.innerHTML;
    btnEnviar.textContent = "Enviando…";

    try {
      const res = await fetch("/", { method: "POST", body: new FormData(form) });
      if (!res.ok) throw new Error(String(res.status));
      form.classList.add("hidden");
      exito.classList.remove("hidden");
      exito.focus();
    } catch {
      estado.textContent = "No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.";
      estado.classList.remove("hidden");
    } finally {
      btnEnviar.disabled = false;
      btnEnviar.innerHTML = textoOriginal;
      window.lucide?.createIcons();
    }
  });
}

/* =========================================================
   Arranque
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  renderBento();
  renderClientes();
  window.lucide?.createIcons();
  initReveal();
  initNav();
  initCounters();
  initParallax();
  initBento();
  initForm();
});
