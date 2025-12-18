let intentos = 0;

const mensajes = [
  "Eso no es una opción 😏",
  "Vas a aceptar, no tienes de otra 😜",
  "Piensa bien tu respuesta 😎",
  "Ya te estás quedando sin salidas 💖",
  "Está bien… ya gané 😌"
];

function aceptar() {
  document.getElementById("respuesta").innerHTML =
    "💖 Sabía que dirías que sí, para confirmar manda un corazón al chat";

  const modal = document.getElementById("modal");
  modal.style.display = "flex";

  const music = document.getElementById("music");
  if (music) music.play();
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

function rechazar() {
  alert(mensajes[intentos]);

  intentos++;

  // Cuando llega al último mensaje, ocultamos el botón
  if (intentos >= mensajes.length) {
    document.getElementById("reject").style.display = "none";
  }
}

document.getElementById("reject").addEventListener("click", rechazar);


