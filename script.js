const botao = document.querySelector('.theme-button');
const conteudo = document.querySelector('.container');
const botaoMusica = document.getElementById('play-music');

// Sons
const audioClick = new Audio('https://api-v6.soundbuttons.com/media/sounds/1745310609-notification_o14egLP.mp3');
const musicaIndiana = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');

// Troca de Tema
botao.onclick = () => {
    conteudo.classList.toggle('dark');
    audioClick.pause();
    audioClick.currentTime = 0;
    audioClick.play();
};

// Play/Pause na Música
botaoMusica.onclick = () => {
    if (musicaIndiana.paused) {
        musicaIndiana.play();
        botaoMusica.innerText = "Pausar música";
    } else {
        musicaIndiana.pause();
        botaoMusica.innerText = "Tocar música";
    }
};

/* ---------------------------------------------------- */
/* TYPEWRITER - MÁQUINA DE ESCREVER ------------------- */
const elemento = document.getElementById("typewriter");
const texto = "Renan bonito, artista 3D e Desenvolvedor Front-end";
let i = 0;
let apagando = false;

elemento.innerText = "";

function typeWriter() {
    const velocidade = apagando ? 50 : 100; 

    if (!apagando && i < texto.length) {
        elemento.innerHTML += texto.charAt(i);
        i++;
    } else if (apagando && i > 0) {
        elemento.innerHTML = texto.substring(0, i - 1);
        i--;
    }

    if (i === texto.length) {
        apagando = true;
        setTimeout(typeWriter, 1000); 
    } else if (i === 0 && apagando) {
        apagando = false;
        setTimeout(typeWriter, 500); 
    } else {
        setTimeout(typeWriter, velocidade);
    }
}

typeWriter();