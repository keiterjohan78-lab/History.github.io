function reproducirDraconel() {
  const audio = document.getElementById("draconelAudio");

  if (audio.paused) {
    audio.play();
    audio.currentTime = 164.2;
  } else {
    audio.pause();
    audio.currentTime = 0;
  }
}

function reproducirKeythel() {
  const audio = document.getElementById("keythelAudio");

  if (audio.paused) {
    audio.play();
    audio.currentTime = 34.2; // Inicia la canción desde el segundo 60
  } else {
    audio.pause();
    audio.currentTime = 0;
  }
}


function reproducirFarinely() {
  const audio = document.getElementById("farinelyAudio");

  if (audio.paused) {
    audio.play();
    audio.currentTime = 69.8;
  } else {
    audio.pause();
    audio.currentTime = 0;
  }
}

function reproducirEvento() {
  const audio = document.getElementById("eventoAudio"); 

  if (audio.paused) {
    audio.play();
    audio.currentTime = 115.0;
  } else {
    audio.pause();
    audio.currentTime = 0;
  }
}
function reproducirCumple() {
  const audio = document.getElementById("cumpleAudio");
  if (audio.paused) {
    audio.play();
    audio.currentTime = 60.0;
  } else {
    audio.pause();
    audio.currentTime = 0;
  }   
}
function reproducirGhibli() {
  const audio = document.getElementById("ghibliAudio");
  if (audio.paused) {
    audio.play();
    audio.currentTime = 42.0;
  } else {
    audio.pause();
    audio.currentTime = 0;
  }   
}