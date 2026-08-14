const url = "https://api.open-meteo.com/v1/forecast?latitude=-26.48&longitude=-49.06&current_weather=true&hourly=relativehumidity_2m&timezone=America%2FSao_Paulo";

let temperaturaAtual = 22;

const elementoTemp = document.getElementById("temp");
const elementoCondicao = document.getElementById("condition");
const elementoStatus = document.getElementById("status");
const elementoBoneco = document.getElementById("character");
const elementoCabeca = document.getElementById("character-head");
const casacoVestido = document.getElementById("coat-worn");
const regataVestida = document.getElementById("tank-worn");
const gotaSuor1 = document.getElementById("sweat1");
const gotaSuor2 = document.getElementById("sweat2");
const zonaSoltar = document.getElementById("drop-zone");

async function buscarClima() {
    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (dados.current_weather) {
            temperaturaAtual = Math.round(dados.current_weather.temperature);
        }

        elementoTemp.innerText = `${temperaturaAtual}°C`;
        elementoCondicao.innerText = "";

        atualizarBoneco();

    } catch (erro) {
        elementoCondicao.innerText = "Erro ao conectar. Modo de teste (22°C).";
        atualizarBoneco();
    }
}

function atualizarBoneco() {

    casacoVestido.style.display = "none";
    regataVestida.style.display = "none";
    elementoBoneco.classList.remove("shivering");
    elementoCabeca.classList.remove("troll", "troll-triste");
    gotaSuor1.style.display = "none";
    gotaSuor2.style.display = "none";

    if (temperaturaAtual < 19) {
        elementoStatus.innerText = "Está tremendo de frio!";
        elementoStatus.style.color = "#00bcd4";
        elementoBoneco.classList.add("shivering");
        elementoCabeca.classList.add("troll-triste");

    } else if (temperaturaAtual > 26) {
        elementoStatus.innerText = "Que calor! Está suando!";
        elementoStatus.style.color = "#ff5722";
        gotaSuor1.style.display = "block";
        gotaSuor2.style.display = "block";
        elementoCabeca.classList.add("troll-triste");

    } else {
        elementoStatus.innerText = "O clima está agradável!";
        elementoStatus.style.color = "#4caf50";
        elementoCabeca.classList.add("troll");
    }
}

function vestir(tipoRoupa) {

    casacoVestido.style.display = "none";
    regataVestida.style.display = "none";
    elementoBoneco.classList.remove("shivering");
    gotaSuor1.style.display = "none";
    gotaSuor2.style.display = "none";
    elementoCabeca.classList.remove("troll", "troll-triste");

    if (tipoRoupa === "casaco") {

        casacoVestido.style.display = "block";

        if (temperaturaAtual < 19) {
            elementoStatus.innerText = "Casaco quentinho! Frio passou.";
            elementoStatus.style.color = "#4caf50";
            elementoCabeca.classList.add("troll");
        } else {
            elementoStatus.innerText = "Casaco no calor não é uma boa ideia!";
            elementoStatus.style.color = "#e53935";
            gotaSuor1.style.display = "block";
            gotaSuor2.style.display = "block";
            elementoCabeca.classList.add("troll-triste");
        }

    } else if (tipoRoupa === "regata") {

        regataVestida.style.display = "block";

        if (temperaturaAtual > 26) {
            elementoStatus.innerText = "Regata perfeita para o calor!";
            elementoStatus.style.color = "#4caf50";
            elementoCabeca.classList.add("troll");
        } else {
            elementoStatus.innerText = "Está frio demais para usar regata.";
            elementoStatus.style.color = "#00bcd4";
            elementoBoneco.classList.add("shivering");
            elementoCabeca.classList.add("troll-triste");
        }

    } else {
        atualizarBoneco();
    }
}

document.getElementById("drag-coat").addEventListener("dragstart", e => {
    e.dataTransfer.setData("text/plain", "casaco");
});

document.getElementById("drag-regata").addEventListener("dragstart", e => {
    e.dataTransfer.setData("text/plain", "regata");
});

zonaSoltar.addEventListener("dragover", e => e.preventDefault());

zonaSoltar.addEventListener("drop", e => {
    e.preventDefault();
    vestir(e.dataTransfer.getData("text/plain"));
});

buscarClima();
