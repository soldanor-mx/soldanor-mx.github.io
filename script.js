const businessConfig = window.BUSINESS_CONFIG;
const businessName = "Taller de Herrería y Soldadura Industrial del Noroeste";
const ownerName = "Celso David Benavidez Ochoa";
const whatsappMessage = "El WhatsApp oficial aún no está configurado en business-config.js.";

const getWhatsAppUrl = (number, message) => {
  const digits = String(number ?? "").replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
};

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

document.querySelectorAll("[data-business-value]").forEach((element) => {
  const value = businessConfig?.proof?.[element.dataset.businessValue];
  if (value) {
    element.textContent = value;
    element.closest(".proof-item")?.classList.add("is-configured");
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      siteNav.classList.remove("is-open");
    }
  });
}

const whatsappTrigger = document.querySelector(".whatsapp-trigger");
const whatsappOptions = document.querySelector(".whatsapp-options");

if (whatsappTrigger && whatsappOptions) {
  whatsappTrigger.addEventListener("click", () => {
    const willOpen = whatsappOptions.hidden;
    whatsappOptions.hidden = !willOpen;
    whatsappTrigger.setAttribute("aria-expanded", String(willOpen));
  });
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const type = link.dataset.whatsapp;
    const number = businessConfig?.whatsapp?.[type];
    const greeting = type === "residential"
      ? `Hola ${ownerName}, vi la sección residencial de ${businessName} y me interesa cotizar un proyecto de herrería para mi hogar.`
      : `Hola ${ownerName}, vi la sección industrial de ${businessName} y me interesa consultar un servicio de soldadura.`;
    const url = getWhatsAppUrl(number, greeting);
    if (!url) {
      const message = link.closest(".whatsapp-widget")?.querySelector(".whatsapp-message");
      if (message) {
        message.textContent = whatsappMessage;
        message.hidden = false;
      } else {
        window.alert(whatsappMessage);
      }
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  });
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll(".project-card").forEach((card) => {
      card.hidden = filter !== "todos" && card.dataset.category !== filter;
    });
  });
});

const projectDialog = document.querySelector(".project-dialog");
if (projectDialog instanceof HTMLDialogElement) {
  const dialogImage = projectDialog.querySelector("img");
  const dialogTitle = projectDialog.querySelector("#dialog-title");
  const dialogDetails = projectDialog.querySelector(".dialog-details");

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const image = card.querySelector("img");
      dialogImage.src = image.src;
      dialogImage.alt = image.alt;
      dialogTitle.textContent = card.dataset.title;
      dialogDetails.textContent = card.dataset.details;
      projectDialog.showModal();
    });
  });

  projectDialog.querySelector(".dialog-close").addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) {
      projectDialog.close();
    }
  });
}

const comparisonFrame = document.querySelector(".comparison-frame");
const comparisonRange = document.querySelector(".comparison-range");
const comparisonAfter = document.querySelector(".comparison-after");
const comparisonHandle = document.querySelector(".comparison-handle");

if (comparisonFrame && comparisonRange && comparisonAfter && comparisonHandle) {
  comparisonRange.addEventListener("input", () => {
    const position = comparisonRange.value;
    comparisonAfter.style.clipPath = `inset(0 ${100 - position}% 0 0)`;
    comparisonHandle.style.left = `${position}%`;
  });
}

const residentialDialog = document.querySelector(".residential-product-dialog");
if (residentialDialog instanceof HTMLDialogElement) {
  const dialogImage = residentialDialog.querySelector("img");
  const dialogTitle = residentialDialog.querySelector("#residential-dialog-title");
  const dialogDetails = residentialDialog.querySelector(".residential-dialog-details");
  const dialogCta = residentialDialog.querySelector(".residential-dialog-cta");

  document.querySelectorAll("[data-residential-product]").forEach((card) => {
    card.addEventListener("click", () => {
      const image = card.querySelector("img");
      dialogImage.src = image.src;
      dialogImage.alt = image.alt;
      dialogTitle.textContent = card.dataset.title;
      dialogDetails.textContent = card.dataset.details;
      residentialDialog.showModal();
    });
  });

  residentialDialog.querySelector(".residential-dialog-close").addEventListener("click", () => residentialDialog.close());
  residentialDialog.addEventListener("click", (event) => {
    if (event.target === residentialDialog) {
      residentialDialog.close();
    }
  });
  dialogCta.addEventListener("click", (event) => {
    event.preventDefault();
    residentialDialog.close();
    window.location.hash = "cotizar";
  });
}

const downloadContent = {
  industrial: {
    name: "checklist-preparacion-soldadura.txt",
    title: "Checklist de preparación para soldadura estructural",
    lines: [
      "CHECKLIST DE PREPARACIÓN PARA SOLDADURA ESTRUCTURAL",
      "",
      "Guía general; no sustituye normas, procedimientos aprobados ni evaluación profesional.",
      "",
      "□ Definir alcance, planos vigentes y criterios de aceptación.",
      "□ Identificar material base, espesores y consumibles requeridos.",
      "□ Confirmar proceso, procedimiento y calificaciones aplicables.",
      "□ Revisar permisos de trabajo, análisis de riesgo y EPP.",
      "□ Coordinar accesos, interferencias, energía y condiciones del sitio.",
      "□ Acordar inspecciones, ensayos y documentación de entrega.",
      "□ Confirmar calendario, responsables y canal de comunicación.",
    ],
  },
  residential: {
    name: "guia-para-planear-herreria-a-medida.txt",
    title: "Guía para planear herrería a medida",
    lines: [
      "GUÍA PARA PLANEAR HERRERÍA A MEDIDA",
      "",
      "□ Describe el uso y la ubicación de la pieza.",
      "□ Toma medidas aproximadas y fotografías del espacio.",
      "□ Reúne referencias de estilo, color y acabado.",
      "□ Considera exposición a lluvia, sol, humedad o corrosión.",
      "□ Define necesidades de privacidad, seguridad y mantenimiento.",
      "□ Consulta accesos, preparación del sitio y montaje.",
      "□ Confirma en la propuesta materiales, alcance, tiempos y garantía.",
    ],
  },
};

document.querySelectorAll("[data-download]").forEach((button) => {
  button.addEventListener("click", () => {
    const guide = downloadContent[button.dataset.download];
    if (!guide) {
      return;
    }
    const blob = new Blob([guide.lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const downloadUrl = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");
    downloadLink.href = downloadUrl;
    downloadLink.download = guide.name;
    downloadLink.click();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    button.setAttribute("aria-label", `${guide.title}, descargado`);
  });
});

const industrialForm = document.querySelector('[data-lead-form="industrial"]');
if (industrialForm instanceof HTMLFormElement) {
  const fileInput = industrialForm.querySelector('input[type="file"]');
  const fileStatus = industrialForm.querySelector(".file-status");
  const formMessage = industrialForm.querySelector(".form-message");
  const phoneInput = industrialForm.querySelector('[name="telefono"]');
  const allowedExtensions = new Set(["pdf", "dwg", "zip"]);
  const maxFileSize = 25 * 1024 * 1024;

  phoneInput.addEventListener("input", () => {
    const digits = phoneInput.value.replace(/\D/g, "");
    phoneInput.setCustomValidity(
      digits.length > 0 && (digits.length < 8 || digits.length > 15)
        ? "Incluye la clave de país y un número de entre 8 y 15 dígitos."
        : "",
    );
  });

  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    if (!file) {
      fileStatus.textContent = "Adjunto solo para validación local; no se envía al taller desde esta página.";
      return;
    }
    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!allowedExtensions.has(extension)) {
      fileInput.setCustomValidity("Selecciona un archivo PDF, DWG o ZIP.");
      fileStatus.textContent = "Formato no admitido. Selecciona PDF, DWG o ZIP.";
    } else if (file.size > maxFileSize) {
      fileInput.setCustomValidity("El archivo supera el límite de 25 MB.");
      fileStatus.textContent = "El archivo supera el límite de 25 MB.";
    } else {
      fileInput.setCustomValidity("");
      fileStatus.textContent = `${file.name} · ${(file.size / 1024 / 1024).toFixed(2)} MB. No se transferirá por WhatsApp.`;
    }
  });

  industrialForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!industrialForm.reportValidity()) {
      return;
    }

    const data = new FormData(industrialForm);
    const message = [
      `Hola ${ownerName}, vi la sección industrial de ${businessName} y me interesa solicitar una cotización técnica.`,
      `Empresa: ${data.get("empresa")}`,
      `Contacto: ${data.get("contacto")}`,
      `Teléfono: ${data.get("telefono")}`,
      `Correo: ${data.get("correo")}`,
      `RFC / ID fiscal: ${data.get("fiscal") || "No indicado"}`,
      `Tipo de obra: ${data.get("tipo")}`,
      `Materiales / especificaciones: ${data.get("materiales") || "No indicados"}`,
      `Fecha objetivo: ${data.get("fecha") || "Por definir"}`,
      `Archivo seleccionado: ${fileInput.files?.[0]?.name || "Ninguno (adjuntar manualmente si aplica)"}`,
    ].join("\n");
    const url = getWhatsAppUrl(businessConfig?.whatsapp?.industrial, message);
    if (!url) {
      formMessage.textContent = `${whatsappMessage} La información ingresada permanece en este dispositivo.`;
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
    formMessage.textContent = "Se preparó el mensaje en WhatsApp. Adjunta los planos manualmente si son necesarios.";
  });
}

const residentialForm = document.querySelector('[data-lead-form="residential"]');
if (residentialForm instanceof HTMLFormElement) {
  const steps = Array.from(residentialForm.querySelectorAll(".quiz-step"));
  const progressBar = residentialForm.querySelector(".quiz-progress-bar");
  const stepLabel = residentialForm.querySelector(".quiz-step-label");
  const formMessage = residentialForm.querySelector(".form-message");
  const phoneInput = residentialForm.querySelector('[name="telefono"]');
  let currentStep = 0;

  phoneInput?.addEventListener("input", () => phoneInput.setCustomValidity(""));

  const displayStep = (index) => {
    currentStep = index;
    steps.forEach((step, stepIndex) => {
      const active = stepIndex === currentStep;
      step.hidden = !active;
      step.classList.toggle("is-current", active);
    });
    stepLabel.textContent = `Paso ${currentStep + 1} de ${steps.length}`;
    progressBar.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
    formMessage.textContent = "";
  };

  residentialForm.querySelectorAll(".quiz-next").forEach((button) => {
    button.addEventListener("click", () => {
      const requiredControls = Array.from(steps[currentStep].querySelectorAll("[required]"));
      const firstInvalid = requiredControls.find((control) => !control.checkValidity());
      if (firstInvalid) {
        firstInvalid.reportValidity();
        return;
      }
      displayStep(Math.min(currentStep + 1, steps.length - 1));
    });
  });

  residentialForm.querySelectorAll(".quiz-back").forEach((button) => {
    button.addEventListener("click", () => displayStep(Math.max(currentStep - 1, 0)));
  });

  residentialForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (currentStep !== steps.length - 1 || !steps[currentStep].reportValidity()) {
      return;
    }
    const phoneDigits = phoneInput.value.replace(/\D/g, "");
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      phoneInput.setCustomValidity("Incluye la clave de país y un número de entre 8 y 15 dígitos.");
      phoneInput.reportValidity();
      return;
    }
    phoneInput.setCustomValidity("");

    const data = new FormData(residentialForm);
    const message = [
      `Hola ${ownerName}, vi la sección residencial de ${businessName} y me interesa cotizar un proyecto.`,
      `Nombre: ${data.get("nombre")}`,
      `Proyecto: ${data.get("producto")}`,
      `Ubicación: ${data.get("ubicacion")}`,
      `Descripción: ${data.get("descripcion")}`,
      `WhatsApp para responderme: ${data.get("telefono")}`,
      `Correo: ${data.get("correo")}`,
    ].join("\n");
    const url = getWhatsAppUrl(businessConfig?.whatsapp?.residential, message);
    if (!url) {
      formMessage.textContent = `${whatsappMessage} No se ha enviado ni guardado el número que ingresaste.`;
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    formMessage.textContent = "Se preparó tu mensaje en WhatsApp. Revísalo y envíalo para solicitar respuesta; el precio se definirá tras revisar el proyecto.";
  });
}
