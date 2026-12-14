document.addEventListener("DOMContentLoaded", () => {

  /* Parte de la especialidades */
  const grid = document.getElementById("capacidadesGrid");
  const detallePanel = document.getElementById("detalleEspecialidad");
  const cards = document.querySelectorAll(".especialidad-card");


  /* ==========================================
     VALIDACIÓN DEL FORMULARIO Y BOTÓN CALENDARIO
  ========================================== */

  const formulario = document.getElementById("formVisitaTecnica");
  const botonCalendario = document.getElementById("btnAbrirCalendario");
  const resumenFechaHora = document.getElementById("resumenFechaHora");

  if (formulario && botonCalendario) {

    const camposObligatorios = [
      "nombreCompleto",
      "empresa",
      "correo",
      "telefono",
      "especialidad",
      "direccion",
      "descripcion"
    ];

    function validarFormularioVisita() {

      const formularioCompleto = camposObligatorios.every(id => {
        const campo = document.getElementById(id);

        return campo &&
          campo.value.trim() !== "" &&
          campo.checkValidity();
      });

      botonCalendario.style.display = formularioCompleto ? "" : "none";

      if (resumenFechaHora) {
        resumenFechaHora.textContent = formularioCompleto
          ? "Elige fecha y hora para tu visita"
          : "Completa tus datos para continuar";
      }
    }

    formulario.addEventListener("input", validarFormularioVisita);
    formulario.addEventListener("change", validarFormularioVisita);

    validarFormularioVisita();
  }


  /* PARTE ORIGINAL DE ESPECIALIDADES */

  if (!grid || !detallePanel || !cards.length) return;

  const infoEspecialidades = {
    hvac: {
      codigo: "ESPECIALIDAD 01",
      etiqueta: "ESPECIALIDAD TÉRMICA // CLIMATIZACIÓN & VENTILACIÓN",
      titulo: "Aire Acondicionado & Sistemas HVAC",
      resumen: "Ingeniería térmica de alta eficiencia para entornos comerciales, industriales y corporativos en Mérida y todo el sureste. Diseñamos, suministramos, instalamos y mantenemos sistemas de climatización de confort y de precisión bajo normativas ASHRAE y SMACNA.",
      imagen: "logo-lebaref/aire-sistema.jpg",
      altImagen: "Técnicos realizando mantenimiento a equipos HVAC en azotea",
      botonCotizacion: "SOLICITAR COTIZACIÓN HVAC →",
      highlights: [
        "VRF / Inverter & Chillers",
        "Refrigerantes Ecológicos",
        "Cálculo Cargas ASHRAE",
        "Pólizas Preventivas 24/7"
      ],
      servicios: [
        "Sistemas VRF / VRV y chillers",
        "Aire acondicionado de precisión y cuartos limpios",
        "Extracción, ventilación e inyección de aire",
        "Mantenimiento preventivo y correctivo"
      ],
      catalogo: {
        tituloCatalogo: "Soluciones en Climatización y Ventilación",
        subtituloCatalogo: "Equipamiento de marcas líderes a nivel mundial, instalados por técnicos certificados con balanceo de flujo de aire y hermeticidad garantizada.",
        items: [
          {
            codigo: "HVAC.01",
            titulo: "Sistemas de Flujo de Refrigerante Variable (VRF / VRV)",
            descripcion: "Sistemas modulares multi-zona de máxima eficiencia para corporativos, hoteles y clínicas. Control independiente de temperatura por zona y recuperación de calor.",
            puntos: [
              "Unidades condensadoras modulares de alta capacidad",
              "Evaporadoras tipo cassette, fan & coil y pared",
              "Termostatos centralizados inteligentes compatibles con BMS",
              "Reducción de hasta un 40% en consumo eléctrico"
            ]
          },
          {
            codigo: "HVAC.02",
            titulo: "Plantas de Agua Helada (Chillers) & Paquetes Rooftop",
            descripcion: "Soluciones para grandes áreas industriales y centros comerciales. Enfriadores de agua condensados por aire o agua, bombas de recirculación y paquetes tipo roof-top de alto tonelaje.",
            puntos: [
              "Manejadoras de aire (UMA) y torres de enfriamiento",
              "Tuberías aisladas hidrónicas y válvulas de balanceo",
              "Puesta en marcha y arranque supervisado de fábrica",
              "Monitoreo continuo de presiones y diferenciales"
            ]
          },
          {
            codigo: "HVAC.03",
            titulo: "Refrigeración Comercial, Industrial & Cámaras Frigoríficas",
            descripcion: "Ingeniería de frío para la industria alimentaria, farmacéutica y retail. Diseño, instalación y mantenimiento de cámaras de congelación, conservación, túneles de enfriamiento y racks de refrigeración.",
            puntos: [
              "Cámaras de congelación (-25°C) y conservación (0° a 4°C)",
              "Racks de compresión y condensadoras de alta eficiencia",
              "Paneles modulares de poliuretano y puertas herméticas",
              "Monitoreo digital de temperatura y alarmas de desviación"
            ]
          },
          {
            codigo: "HVAC.04",
            titulo: "Fabricación & Montaje de Ductería",
            descripcion: "Fabricación en taller de ductos de lámina galvanizada y sistemas de ducto textil. Aislamiento térmico interior y exterior con fibra de vidrio y barrera de vapor bajo estándares SMACNA.",
            puntos: [
              "Pruebas de hermeticidad y fugas de aire",
              "Difusores, rejillas de retorno y compuertas de regulación (dampers)",
              "Atenuadores acústicos para control de decibeles",
              "Ductos contra fuego con compuertas cortafuego certificadas"
            ]
          },
          {
            codigo: "HVAC.05",
            titulo: "Ventilación & Extracción Forzada",
            descripcion: "Sistemas de renovación de aire para estacionamientos subterráneos, cocinas industriales, naves y cuartos de baterías. Extractores centrífugos, axiales y sistemas de inyección de aire limpio.",
            puntos: [
              "Extractores tipo hongo y axiales de alta potencia",
              "Campanas de cocina con trampas de grasa y lavado de aire",
              "Presurización de escaleras de emergencia contra humos",
              "Cumplimiento de normas de seguridad laboral y salud"
            ]
          },
          {
            codigo: "HVAC.06",
            titulo: "Pólizas de Mantenimiento & Emergencias 24/7",
            descripcion: "Programas integrales de conservación preventiva, predictiva y correctiva. Limpieza química de serpentines, análisis termográfico, recarga de refrigerante y entrega de carpetas de evidencia formal.",
            puntos: [
              "Atención a emergencias 24/7 con guardias activas",
              "Reportes fotográficos y entrega administrativa para auditorías",
              "Análisis de aceite, aislamiento y vibraciones en compresores",
              "Respaldo oficial con registro REPSE No. 34790"
            ]
          }
        ]
      }
    },

    electricidad: {
      codigo: "ESPECIALIDAD 02",
      etiqueta: "INFRAESTRUCTURA ELÉCTRICA // ALTA DISPONIBILIDAD",
      titulo: "Electricidad baja y media tensión",
      resumen: "Soluciones eléctricas seguras y normadas para garantizar continuidad operativa, eficiencia energética y respaldo confiable en tus instalaciones.",
      imagen: "logo-lebaref/electricidad-media-tension.jpg",
      altImagen: "Tablero eléctrico principal y canalizaciones de baja y media tensión",
      botonCotizacion: "SOLICITAR COTIZACIÓN ELÉCTRICA →",
      highlights: [
        "Normativa RETIE / NOM",
        "Media y Baja Tensión",
        "Respaldo y Continuidad",
        "Eficiencia Energética" 
      ],
      servicios: [
        "Tableros generales, de distribución y transferencia",
        "Acometidas, transformadores y media tensión",
        "Iluminación interior, exterior y de emergencia",
        "Sistemas de tierras físicas y pararrayos"
      ],
      catalogo: null
    },


         
    ti: {
      codigo: "ESPECIALIDAD 04",
      etiqueta: "CONECTIVIDAD // REDES Y SEGURIDAD ELECTRÓNICA",
      titulo: "Tecnologías de información TI",
      resumen: "Infraestructura de red, telecomunicaciones y control para mantener tus operaciones conectadas, seguras y disponibles en todo momento.",
      imagen: "logo-lebaref/división-tecnológica.jpg",
      altImagen: "Pasillo de racks, servidores y cableado estructurado TI",
      botonCotizacion: "SOLICITAR COTIZACIÓN TI →",
      highlights: [
        "Fibra y Cableado Estructurado",
        "Wi-Fi Empresarial",
        "Videovigilancia CCTV",
        "Soporte Continuo"
      ],
      servicios: [
        "Cableado estructurado, fibra óptica y racks",
        "Redes Wi-Fi empresariales y segmentación",
        "CCTV, videovigilancia y control de acceso",
        "Soporte técnico y continuidad operativa"
      ],
      catalogo: null
    },
    civil: {
      codigo: "ESPECIALIDAD 05",
      etiqueta: "CONSTRUCCIÓN // EJECUCIÓN Y SUPERVISIÓN",
      titulo: "Ingeniería y obra civil",
      resumen: "Supervisión y ejecución técnica de proyectos constructivos con planeación, calidad de materiales y cumplimiento de tiempos de entrega.",
      imagen: "logo-lebaref/adecuacion-conservación.jpg",
      altImagen: "Adecuación y acabados arquitectónicos en espacio corporativo",
      botonCotizacion: "SOLICITAR COTIZACIÓN OBRA CIVIL →",
      highlights: [
        "Control de Calidad",
        "Planeación y Tiempos",
        "Adecuación de Espacios",
        "Supervisión Técnica"
      ],
      servicios: [
        "Cimentaciones, estructuras y albañilería",
        "Adecuación de locales, oficinas y naves",
        "Dirección de obra y control de presupuestos",
        "Levantamientos técnicos y dictámenes"
      ],
      catalogo: null
    },
    remodelacion: {
      codigo: "ESPECIALIDAD 06",
      etiqueta: "VIDA OPERATIVA // RENOVACIÓN Y MANTENIMIENTO",
      titulo: "Remodelación y mantenimiento",
      resumen: "Actualización integral de espacios y planes de mantenimiento continuo para renovar instalaciones y prolongar su vida operativa.",
      imagen: "logo-lebaref/Edificación-Montaje.jpg",
      altImagen: "Edificación moderna con estructura metálica, cristal y mantenimiento integral",
      botonCotizacion: "SOLICITAR COTIZACIÓN MANTENIMIENTO →",
      highlights: [
        "Renovación de Espacios",
        "Planes Programados",
        "Respuesta Ágil",
        "Continuidad Operativa"
      ],
      servicios: [
        "Remodelación de interiores, fachadas y acabados",
        "Mantenimiento integral programado por sitio",
        "Adecuación de espacios para nuevas operaciones",
        "Atención de incidencias y mejoras operativas"
      ],

      catalogo: {
        tituloCatalogo: "Soluciones en Remodelación y Mantenimiento",
        subtituloCatalogo: "Transformamos espacios de trabajo garantizando ergonomía, estética moderna y funcionalidad técnica con entrega puntual.",
        items: [
          {
            codigo: "REM.01",
            titulo: "Muros & Plafones Termoacústicos (Tablaroca & Durock)",
            descripcion: "Construcción de divisiones modulares en yeso (Tablaroca) y cemento (Durock) para interiores y fachadas. Aislamiento termoacústico con lana mineral y plafones registrables de alta absorción acústica.",
            puntos: [
              "Muros termoacústicos con colchoneta de fibra de vidrio",
              "Placas Durock para fachadas exteriores y zonas húmedas",
              "Cajillos perimetrales para iluminación indirecta LED",
              "Acabados lisos nivel 5 de calidad arquitectónica"
            ]
          },
          {
            codigo: "REM.02",
            titulo: "Cancelería de Aluminio, Cristal Templado & Puertas Automáticas",
            descripcion: "Fabricación e instalación de canceles en cristal templado de 9.5 mm y 12 mm, herrajes de acero inoxidable, puertas corredizas automáticas con sensor de presencia y ventanería hermética con doble acristalamiento.",
            puntos: [
              "Canceles divisorios de cristal templado y puertas automáticas",
              "Líneas de aluminio arquitectónico eurovent y serie estándar",
              "Barandales de acero inoxidable y vidrio de seguridad",
              "Películas esmeriladas de privacidad y seguridad anti-impacto"
            ]
          },
          {
            codigo: "REM.03",
            titulo: "Herrería Estructural, Pailería & Portones Industriales",
            descripcion: "Fabricación de estructuras de protección perimetral, escaleras marinas con jaula de seguridad, portones industriales automatizados, barandales, rejillas electroforjadas y pailería para naves.",
            puntos: [
              "Portones corredizos y abatibles para acceso industrial",
              "Escaleras marinas y pasarelas con barandal normado STPS",
              "Rejas de acero, protecciones perimetrales y cercados",
              "Aplicación de primario y esmalte anticorrosivo epóxico"
            ]
          },
          {
            codigo: "REM.04",
            titulo: "Impermeabilización & Aislamiento de Cubiertas",
            descripcion: "Protección de losas y techumbres contra filtraciones y calor solar. Aplicación de sistemas prefabricados SBS/APP de 4 mm a 5 mm con gravilla, poliuretano espreado y recubrimientos elastoméricos de alta reflectancia.",
            puntos: [
              "Garantías certificadas por escrito de 5 a 15 años",
              "Sellado de juntas constructivas y pretiles",
              "Recubrimientos térmicos 'Cool Roof' que bajan hasta 5°C",
              "Desazolve y mantenimiento preventivo a bajadas pluviales"
            ]
          },
          {
            codigo: "REM.05",
            titulo: "Pintura Arquitectónica & Recubrimientos Industriales",
            descripcion: "Pintura vinil-acrílica de grado lavable para interiores y exteriores. Esmaltes anticorrosivos para estructuras metálicas, delimitación de pasillos peatonales y áreas de montacargas con pintura de tráfico normada.",
            puntos: [
              "Pinturas de bajo olor y cero emisiones COV",
              "Aplicación por aspersión sin aire (Airless) para grandes superficies",
              "Señalética de seguridad industrial según NOM-026-STPS",
              "Tratamiento de muros con salitre y humedad ascendente"
            ]
          },
          {
            codigo: "REM.06",
            titulo: "Pólizas de Mantenimiento Integral a Inmuebles",
            descripcion: "Servicio integral de conservación de instalaciones (Facility Management). Cuadrillas fijas o por evento para carpintería, cerrajería, iluminación, plomería, pintura y reparaciones generales.",
            puntos: [
              "Asignación de técnico residente o cuadrilla volante",
              "Sistema de tickets de servicio con tiempo de atención pactado",
              "Inspecciones programadas mensuales para detección de fallas"
            ]
          }
        ]
      }
    },

  };

  function construirCatalogoHtml(data) {
    if (data.catalogo && Array.isArray(data.catalogo.items) && data.catalogo.items.length) {
      const encabezado = `
        <div class="catalogo-encabezado-operativo">
          ${data.catalogo.tituloCatalogo ? `<h4 class="catalogo-titulo-operativo">${data.catalogo.tituloCatalogo}</h4>` : ""}
          ${data.catalogo.subtituloCatalogo ? `<p class="catalogo-subtitulo-operativo">${data.catalogo.subtituloCatalogo}</p>` : ""}
        </div>
      `;

      const tarjetas = data.catalogo.items.map((item, index) => {
        const numero = item.codigo || String(index + 1).padStart(2, "0");
        const puntosHtml = Array.isArray(item.puntos) && item.puntos.length
          ? `<ul class="catalogo-lista-puntos">${item.puntos.map((p) => `<li>${p}</li>`).join("")}</ul>`
          : "";

        return `
          <article class="catalogo-tarjeta-operativa">
            <span class="catalogo-decor-circulo" aria-hidden="true"></span>
            <div class="catalogo-tarjeta-contenido">
              <span class="catalogo-num-superior">${numero}</span>
              <h5 class="catalogo-tarjeta-titulo">${item.titulo}</h5>
              ${item.descripcion ? `<p class="catalogo-tarjeta-desc">${item.descripcion}</p>` : ""}
              ${puntosHtml}
            </div>
          </article>
        `;
      }).join("");

      return `${encabezado}<div class="catalogo-grid-operativo">${tarjetas}</div>`;
    }

    return `
      <ul class="detalle-lista">
        ${data.servicios.map((item) => `<li>✓ ${item}</li>`).join("")}
      </ul>
    `;
  }

  // Mostrar los cuadros cuando el usuario baja hacia la sección
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            grid.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(grid);
  } else {
    grid.classList.add("is-visible");
  }

  // Al hacer clic en un cuadro, ocultar los demás y mostrar su información con imagen
  cards.forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      const key = card.dataset.especialidad;
      const data = infoEspecialidades[key];
      if (!data) return;

      cards.forEach((c) => c.classList.remove("is-selected"));
      card.classList.add("is-selected");
      grid.classList.add("has-selection");

      const rutaImagen = data.imagen ? encodeURI(data.imagen) : "";
      const bloqueImagen = rutaImagen
        ? `<div class="detalle-media">
             <img src="${rutaImagen}" alt="${data.altImagen || data.titulo}" class="detalle-img">
           </div>`
        : "";

      const iconosHighlight = {
        ventilador: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6zm-1.4-1.1c-.4-2.8 1.4-5.6 4.1-6.1 2.2-.4 4.1 1.3 3.7 3.5-.3 1.7-1.7 2.9-3.4 3.1l-4.4-.5zm4.4 2.3c2.8-.4 5.6 1.4 6.1 4.1.4 2.2-1.3 4.1-3.5 3.7-1.7-.3-2.9-1.7-3.1-3.4l.5-4.4zm-1.2 4.4c.4 2.8-1.4 5.6-4.1 6.1-2.2.4-4.1-1.3-3.7-3.5.3-1.7 1.7-2.9 3.4-3.1l4.4.5zm-4.4-2.3c-2.8.4-5.6-1.4-6.1-4.1-.4-2.2 1.3-4.1 3.5-3.7 1.7.3 2.9 1.7 3.1 3.4l-.5 4.4z"/></svg>`,
        hoja: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M19.5 4.5C12.5 4.5 6.5 9.2 5.2 15.8L3 18l1.4 1.4 2.2-2.2c1.6.5 3.3.8 5.1.8 5.2 0 9.3-4.2 9.3-9.3V4.5h-1.5zm-1.5 3.2c0 3.9-3.1 7-7 7-1.2 0-2.4-.3-3.4-.8l6.2-6.2-1.4-1.4-6.2 6.2c.9-4.1 4.6-7 8.9-7h2.7v2z"/></svg>`,
        aire: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5"/><path d="M3 12h15a2.5 2.5 0 1 1-2.5 2.5"/><path d="M3 16h9a2 2 0 1 1-2 2"/></svg>`,
        herramienta: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M22.7 19l-6.4-6.4c.7-1.7.3-3.8-1.1-5.2-1.5-1.5-3.7-1.9-5.6-1.1l3.1 3.1-2.1 2.1-3.1-3.1c-.8 1.9-.4 4.1 1.1 5.6 1.4 1.4 3.5 1.8 5.2 1.1l6.4 6.4c.4.4 1 .4 1.4 0l1.1-1.1c.4-.4.4-1 0-1.3z"/></svg>`
      };

      const iconosPorIndice = [
        iconosHighlight.ventilador,
        iconosHighlight.hoja,
        iconosHighlight.aire,
        iconosHighlight.herramienta
      ];

      const highlightsHtml = Array.isArray(data.highlights) && data.highlights.length
        ? `<div class="detalle-highlights">
             ${data.highlights.map((tag, idx) => {
          const texto = typeof tag === "object" && tag !== null ? tag.texto : tag;
          const iconoClave = typeof tag === "object" && tag !== null ? tag.icono : null;
          const svgIcono = (iconoClave && iconosHighlight[iconoClave]) || iconosPorIndice[idx % iconosPorIndice.length];
          return `<span class="detalle-chip"><span class="detalle-chip-icon">${svgIcono}</span><span>${texto}</span></span>`;
        }).join("")}
           </div>`
        : "";

      detallePanel.innerHTML = `
        <div class="detalle-top">
          <span class="detalle-badge">${data.codigo}</span>
          <button type="button" class="btn-volver" id="btnVolverEspecialidades">← Ver todas las especialidades</button>
        </div>

        <div class="detalle-hero-grid">
          <div class="detalle-info-col">
            ${data.etiqueta ? `<span class="detalle-kicker">${data.etiqueta}</span>` : ""}
            <h3 class="detalle-titulo">${data.titulo}</h3>
            <p class="detalle-resumen">${data.resumen}</p>

            <div class="detalle-acciones">
              <a href="#contacto" class="btn-agendar">${data.botonCotizacion || `Agendar evaluación de ${data.titulo}`}</a>
              <button type="button" class="btn-catalogo-toggle" id="btnToggleCatalogo" aria-expanded="false" aria-controls="detalleCatalogoPanel">VER CATÁLOGO TÉCNICO ⌄</button>
            </div>

            ${highlightsHtml}
          </div>
          ${bloqueImagen}
        </div>

        <div class="detalle-catalogo-panel" id="detalleCatalogoPanel" hidden>
          ${construirCatalogoHtml(data)}
        </div>
      `;

      setTimeout(() => {
        grid.classList.add("is-collapsed");
        detallePanel.hidden = false;
        detallePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });

        const btnVolver = document.getElementById("btnVolverEspecialidades");
        if (btnVolver) {
          btnVolver.addEventListener("click", () => {
            detallePanel.hidden = true;
            grid.classList.remove("is-collapsed");
            requestAnimationFrame(() => {
              grid.classList.remove("has-selection");
              cards.forEach((c) => c.classList.remove("is-selected"));
            });
          });
        }

        const btnToggleCatalogo = document.getElementById("btnToggleCatalogo");
        const catalogoPanel = document.getElementById("detalleCatalogoPanel");
        if (btnToggleCatalogo && catalogoPanel) {
          btnToggleCatalogo.addEventListener("click", () => {
            const estaAbierto = !catalogoPanel.hidden;
            catalogoPanel.hidden = estaAbierto;
            btnToggleCatalogo.setAttribute("aria-expanded", String(!estaAbierto));
            btnToggleCatalogo.textContent = estaAbierto
              ? "VER CATÁLOGO TÉCNICO ⌄"
              : "OCULTAR CATÁLOGO TÉCNICO ⌃";
            if (!estaAbierto) {
              catalogoPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
          });
        }
      }, 220);
    });
  });

  // Revelado progresivo de la cuadrícula y el tono azul tranquilo al mover el mouse
  let hideGridTimeout;
  let currentRadius = 0;
  let targetRadius = 0;

  function animarRadioCuadricula() {
    currentRadius += (targetRadius - currentRadius) * 0.14;
    document.body.style.setProperty("--reveal-radius", `${currentRadius.toFixed(1)}px`);
    requestAnimationFrame(animarRadioCuadricula);
  }
  requestAnimationFrame(animarRadioCuadricula);

  document.addEventListener("mousemove", (e) => {
    document.body.style.setProperty("--mouse-x", `${e.clientX}px`);
    document.body.style.setProperty("--mouse-y", `${e.clientY}px`);
    document.body.style.setProperty("--spotlight-opacity", "1");

    targetRadius = 260;

    clearTimeout(hideGridTimeout);
    hideGridTimeout = setTimeout(() => {
      targetRadius = 90;
      document.body.style.setProperty("--spotlight-opacity", "0.35");
    }, 900);
  });

  document.addEventListener("mouseleave", () => {
    targetRadius = 0;
    document.body.style.setProperty("--spotlight-opacity", "0");
  });
});

// parte de el funcionamiento de los cumplimientos operativos
document.addEventListener("DOMContentLoaded", () => {
  const tarjetasCumplimiento = document.querySelectorAll("#portafolio .cumplimientos-body");

  tarjetasCumplimiento.forEach((tarjeta) => {
    tarjeta.addEventListener("touchstart", () => {
      tarjeta.classList.add("is-touching");
    }, { passive: true });

    tarjeta.addEventListener("touchend", () => {
      tarjeta.classList.remove("is-touching");
    });

    tarjeta.addEventListener("touchcancel", () => {
      tarjeta.classList.remove("is-touching");
    });
  });
});

/* Parte del funcionamiento de la separacion del los cumplimientos de las especialidades*/
document.addEventListener("DOMContentLoaded", () => {
  const detallePanel = document.getElementById("detalleEspecialidad");
  const portafolioSec = document.getElementById("portafolio");

  if (!detallePanel || !portafolioSec) return;

  const actualizarVisibilidadPortafolio = () => {
    const panelVisible = !detallePanel.hidden && detallePanel.offsetParent !== null;
    portafolioSec.style.display = panelVisible ? "none" : "";
  };

  const observer = new MutationObserver(actualizarVisibilidadPortafolio);
  observer.observe(detallePanel, {
    attributes: true,
    attributeFilter: ["hidden", "class", "style"]
  });

  actualizarVisibilidadPortafolio();
});

/* ACTUALIZACION DEL CALENDARIO*/
(() => {
  const modal = document.getElementById('modalCalendarioVisita');
  const btnAbrirCalendario = document.getElementById('btnAbrirCalendario');
  const btnCerrarCalendario = document.getElementById('btnCerrarCalendario');
  const btnMesAnterior = document.getElementById('btnMesAnterior');
  const btnMesSiguiente = document.getElementById('btnMesSiguiente');
  const etiquetaMesAnio = document.getElementById('etiquetaMesAnio');
  const gridDias = document.getElementById('gridDiasCalendario');
  const listaHorarios = document.getElementById('listaHorarios');
  const btnConfirmarCita = document.getElementById('btnConfirmarCita');
  const resumenFechaHora = document.getElementById('resumenFechaHora');
  const mensajeEstado = document.getElementById('mensajeEstadoVisita');
  const inputArchivos = document.getElementById('archivoImagenes');
  const nombreArchivos = document.getElementById('nombreArchivos');

  const meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const horariosDisponibles = [
    '09:00 hrs',
    '10:00 hrs',
    '12:30 hrs',
    '15:00 hrs',
    '17:30 hrs'
  ];

  let anioActual = 2026;
  let mesActual = 11;
  let diaSeleccionado = 18;
  let horaSeleccionada = '10:00 hrs';
  let archivosSeleccionados = [];

  function formatearMesAnio(anio, mes) {
    return `${meses[mes]} De ${anio}`;
  }

  function renderCalendario() {
    if (!etiquetaMesAnio || !gridDias) return;
    etiquetaMesAnio.textContent = formatearMesAnio(anioActual, mesActual);
    gridDias.innerHTML = '';

    const primerDiaSemana = new Date(anioActual, mesActual, 1).getDay();
    const totalDiasMes = new Date(anioActual, mesActual + 1, 0).getDate();

    for (let i = 0; i < primerDiaSemana; i++) {
      const vacio = document.createElement('span');
      gridDias.appendChild(vacio);
    }

    for (let dia = 1; dia <= totalDiasMes; dia++) {
      const btnDia = document.createElement('button');
      btnDia.type = 'button';
      btnDia.className = 'cal-day-cell';
      btnDia.textContent = String(dia);

      if (dia === diaSeleccionado) {
        btnDia.classList.add('is-selected');
      }

      btnDia.addEventListener('click', () => {
        diaSeleccionado = dia;
        renderCalendario();
        actualizarEstadoContinuar();
      });

      gridDias.appendChild(btnDia);
    }
  }

  function renderHorarios() {
    if (!listaHorarios) return;
    listaHorarios.innerHTML = '';

    horariosDisponibles.forEach((hora) => {
      const btnHora = document.createElement('button');
      btnHora.type = 'button';
      btnHora.className = 'cal-hour-pill';
      btnHora.textContent = hora;

      if (hora === horaSeleccionada) {
        btnHora.classList.add('is-selected');
      }

      btnHora.addEventListener('click', () => {
        horaSeleccionada = hora;
        renderHorarios();
        actualizarEstadoContinuar();
      });

      listaHorarios.appendChild(btnHora);
    });
  }

  function actualizarEstadoContinuar() {
    if (!btnConfirmarCita) return;
    btnConfirmarCita.disabled = !(diaSeleccionado && horaSeleccionada);
  }

  function abrirModal() {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    renderCalendario();
    renderHorarios();
    actualizarEstadoContinuar();
  }

  function cerrarModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function obtenerArchivosFinales() {
    if (archivosSeleccionados.length) return archivosSeleccionados;
    return Array.from(inputArchivos?.files || []);
  }

  function actualizarTextoArchivos() {
    if (!nombreArchivos) return;
    const files = obtenerArchivosFinales();
    nombreArchivos.textContent = files.length
      ? files.map((f) => f.name).join(', ')
      : 'JPG, PNG o WEBP · Máx. 10 MB';
  }

  function mostrarConfirmacionCita(fechaTexto, horaTexto) {
    const nombre = document.getElementById('nombreCompleto')?.value.trim() || 'No especificado';
    const empresa = document.getElementById('empresa')?.value.trim() || 'No especificada';
    const correo = document.getElementById('correo')?.value.trim() || 'No especificado';
    const telefono = document.getElementById('telefono')?.value.trim() || 'No especificado';
    const especialidad = document.getElementById('especialidad')?.value || 'No seleccionada';
    const descripcion = document.getElementById('descripcion')?.value.trim() || 'Sin descripción';

    const listaFinal = obtenerArchivosFinales();
    const archivosTexto = listaFinal.length
      ? listaFinal.map((f) => f.name).join(', ')
      : 'Ninguna';

    const anterior = document.getElementById('modalConfirmacionCitaLebaref');
    if (anterior) anterior.remove();

    const overlay = document.createElement('div');
    overlay.id = 'modalConfirmacionCitaLebaref';
    overlay.style.cssText = [
      'position:fixed',
      'inset:0',
      'z-index:4000',
      'background:rgba(7,23,43,0.82)',
      'backdrop-filter:blur(5px)',
      'display:flex',
      'align-items:center',
      'justify-content:center',
      'padding:16px'
    ].join(';');

    overlay.innerHTML = `
      <div style="width:min(540px,100%);background:#ffffff;border-radius:22px;padding:28px 26px;box-shadow:0 24px 60px rgba(7,23,43,0.45);border:2px solid #2563eb;font-family:inherit;color:#091d36;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:18px;">
          <div>
            <div style="font-size:11px;font-weight:800;letter-spacing:2px;color:#2563eb;text-transform:uppercase;">CONFIRMACIÓN DE CITA</div>
            <h3 style="margin:4px 0 0;font-size:24px;font-weight:800;color:#091d36;">Cita agendada</h3>
          </div>
          <button type="button" id="btnCerrarConfirmacionCita" aria-label="Cerrar confirmación" style="width:36px;height:36px;border-radius:50%;border:1px solid #bfdbfe;background:#eff6ff;color:#0f294a;font-size:16px;font-weight:700;cursor:pointer;">✕</button>
        </div>

        <div style="display:grid;gap:10px;background:#f8fbff;border:1px solid #dbeafe;border-radius:14px;padding:18px;font-size:14.5px;line-height:1.45;">
          <div><strong>Nombre:</strong> ${nombre}</div>
          <div><strong>Empresa:</strong> ${empresa}</div>
          <div><strong>Correo:</strong> ${correo}</div>
          <div><strong>Teléfono:</strong> ${telefono}</div>
          <div><strong>Especialidad:</strong> ${especialidad}</div>
          <div><strong>Fecha:</strong> ${fechaTexto}</div>
          <div><strong>Hora:</strong> ${horaTexto}</div>
          <div><strong>Descripción:</strong> ${descripcion}</div>
          <div><strong>Imágenes (${listaFinal.length}):</strong> ${archivosTexto}</div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:20px;">
          <button type="button" id="btnListoConfirmacionCita" style="border:none;border-radius:12px;padding:12px 24px;background:linear-gradient(90deg,#1d4ed8 0%,#2563eb 100%);color:#ffffff;font-size:14px;font-weight:700;cursor:pointer;">Confirmar y cerrar</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const cerrarConfirmacion = () => {
      overlay.remove();
      document.body.style.overflow = '';
    };

    document.getElementById('btnCerrarConfirmacionCita')?.addEventListener('click', cerrarConfirmacion);
    document.getElementById('btnListoConfirmacionCita')?.addEventListener('click', cerrarConfirmacion);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) cerrarConfirmacion();
    });
  }

  btnAbrirCalendario?.addEventListener('click', abrirModal);
  btnCerrarCalendario?.addEventListener('click', cerrarModal);

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) {
      cerrarModal();
    }
  });

  btnMesAnterior?.addEventListener('click', () => {
    mesActual--;
    if (mesActual < 0) {
      mesActual = 11;
      anioActual--;
    }
    diaSeleccionado = null;
    renderCalendario();
    actualizarEstadoContinuar();
  });

  btnMesSiguiente?.addEventListener('click', () => {
    mesActual++;
    if (mesActual > 11) {
      mesActual = 0;
      anioActual++;
    }
    diaSeleccionado = null;
    renderCalendario();
    actualizarEstadoContinuar();
  });

  btnConfirmarCita?.addEventListener('click', () => {
    if (!diaSeleccionado || !horaSeleccionada) return;

    const fechaTexto = `${diaSeleccionado} de ${meses[mesActual]} de ${anioActual}`;
    if (resumenFechaHora) resumenFechaHora.textContent = `${fechaTexto} · ${horaSeleccionada}`;
    if (mensajeEstado) mensajeEstado.textContent = `Visita seleccionada para el ${fechaTexto} a las ${horaSeleccionada}.`;
    cerrarModal();
    mostrarConfirmacionCita(fechaTexto, horaSeleccionada);
  });

  inputArchivos?.addEventListener('change', () => {
    const nuevos = Array.from(inputArchivos.files || []);
    if (!nuevos.length) return;

    const maxBytes = 10 * 1024 * 1024;
    const validos = nuevos.filter((f) => f.size <= maxBytes);
    const rechazados = nuevos.filter((f) => f.size > maxBytes);

    validos.forEach((file) => {
      const yaExiste = archivosSeleccionados.some(
        (item) =>
          item.name === file.name &&
          item.size === file.size &&
          item.lastModified === file.lastModified
      );
      if (!yaExiste) {
        archivosSeleccionados.push(file);
      }
    });

    actualizarTextoArchivos();
    inputArchivos.value = '';

    if (rechazados.length) {
      alert(`Superan el límite de 10 MB: ${rechazados.map((f) => f.name).join(', ')}`);
    }
  });
})();



 