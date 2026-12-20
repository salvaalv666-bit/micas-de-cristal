const CHAT_PROPERTY_ID ="6b2833777048c643e99d3b68";
const CHAT_WIDGET_ID = "1kaagi7qn";
";
const CHAT_WIDGET_ID =  "1kaagi7qn";

const quantitySelect = document.querySelector("#quantity");
const totalLabel = document.querySelector("#total");
const chatButton = document.querySelector("#open-chat");
const chatStatus = document.querySelector("#chat-status");
let chatConfigured = false;
let chatReady = false;

function updateTotal() {
  const quantity = Number(quantitySelect.value);
  totalLabel.textContent = `$${quantity * 100} MXN`;
}

function configureChat() {
  const idsReady =
    CHAT_PROPERTY_ID !== "PEGA_AQUI_TU_PROPERTY_ID" &&
    CHAT_WIDGET_ID !== "PEGA_AQUI_TU_WIDGET_ID";

  if (!idsReady) {
    chatStatus.textContent = "El chat todavía necesita configurarse para recibir mensajes.";
    return;
  }

  chatConfigured = true;
  window.Tawk_API = window.Tawk_API || {};
  window.Tawk_API.onLoad = () => {
    chatReady = true;
    chatStatus.textContent = "Chat listo. Puedes escribirnos sin compartir tu nombre.";
  };
  window.Tawk_LoadStart = new Date();
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://embed.tawk.to/${CHAT_PROPERTY_ID}/${CHAT_WIDGET_ID}`;
  script.crossOrigin = "anonymous";
  script.onerror = () => {
    chatStatus.textContent = "No se pudo cargar el chat. Inténtalo más tarde.";
    chatStatus.classList.add("is-error");
  };
  document.head.appendChild(script);
}
quantitySelect.addEventListener("change", updateTotal);
chatButton.addEventListener("click", () => {
  if (chatReady && window.Tawk_API && typeof window.Tawk_API.maximize === "function") {
    window.Tawk_API.maximize();
    return;
  }

  chatStatus.textContent = chatConfigured
    ? "El chat está cargando. Inténtalo en unos segundos."
    : "El chat no está configurado todavía. Vuelve más tarde.";
  chatStatus.classList.add("is-error");
});

updateTotal();
configureChat();
