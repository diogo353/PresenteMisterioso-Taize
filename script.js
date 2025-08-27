const mensagensFotos = [
    {mensagem: "Taíze, sua amizade ilumina meus dias e me enche de alegria! ❤️", foto: "imagens/foto1.jpg", versiculo: "Salmo 139:14 - Eu te louvo porque me fizeste de modo especial e admirável."},
    {mensagem: "Taíze, sua alegria contagia todos ao seu redor! ❤️", foto: "imagens/foto2.jpg", versiculo: "Provérbios 3:6 - Reconheça-o em todos os seus caminhos, e Ele endireitará suas veredas."},
    {mensagem: "Taíze, sua presença torna tudo mais mágico e especial! ❤️", foto: "imagens/foto3.jpg", versiculo: "Filipenses 4:13 - Posso todas as coisas naquele que me fortalece."},
    {mensagem: "Taíze, sua amizade é um tesouro que alegra meus dias! ❤️", foto: "imagens/foto4.jpg", versiculo: "Jeremias 29:11 - Eu sei os planos que tenho para você, planos de paz e não de mal."},
    {mensagem: "Taíze, você é maravilhosa, única e cheia de luz! ❤️", foto: "imagens/foto5.jpg", versiculo: "Salmo 37:4 - Deleite-se no Senhor, e Ele atenderá aos desejos do seu coração."}
];

let indexAtual = 0;

const mensagemEl = document.getElementById("mensagem");
const versiculoEl = document.getElementById("versiculo");
const foto = document.getElementById("foto");
const caixa = document.getElementById("caixa");
const fecharBtn = document.getElementById("fechar");
const musica = document.getElementById("musica");

// Modal
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const closeModal = document.getElementsByClassName("close")[0];

// Função para mostrar a foto e mensagem
function mostrarPresente() {
    musica.play().catch(() => {
        console.log("A música tocará após interação do usuário.");
    });

    const atual = mensagensFotos[indexAtual];
    caixa.style.transform = "scale(0)";
    setTimeout(() => {
        caixa.style.display = "none";
        mensagemEl.classList.remove("show");
        foto.classList.remove("show");
        versiculoEl.classList.remove("show");

        setTimeout(() => {
            mensagemEl.innerText = atual.mensagem;
            mensagemEl.classList.add("show");

            foto.src = atual.foto;
            foto.classList.add("show");

            versiculoEl.innerText = atual.versiculo;
            versiculoEl.classList.add("show");
        }, 200);
    }, 300);

    indexAtual = (indexAtual + 1) % mensagensFotos.length;
}

// Fechar presente
function fecharPresente() {
    mensagemEl.classList.remove("show");
    foto.classList.remove("show");
    versiculoEl.classList.remove("show");

    setTimeout(() => {
        foto.src = "";
        caixa.style.display = "block";
        caixa.style.transform = "scale(1)";
        mensagemEl.innerText = "Clique no presente para abrir!";
        versiculoEl.innerText = "Sempre que você precisar, pode contar comigo, minha amiga Taíze, estou aqui sempre.";
        musica.pause();
        musica.currentTime = 0;
    }, 500);
}

// Modal para ampliar imagem
foto.onclick = function() {
    modal.style.display = "block";
    modalImg.src = this.src;
}

closeModal.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if(event.target == modal) modal.style.display = "none";
}

// Corações flutuantes
function criarCoracao() {
    const coracao = document.createElement("div");
    coracao.classList.add("coracao");
    coracao.innerText = "❤️";
    coracao.style.left = Math.random() * window.innerWidth + "px";
    coracao.style.fontSize = (Math.random() * 30 + 15) + "px";
    document.getElementById("coracoes").appendChild(coracao);

    setTimeout(() => {
        coracao.remove();
    }, 6000);
}
setInterval(criarCoracao, 300);

// Eventos
caixa.addEventListener("click", mostrarPresente);
fecharBtn.addEventListener("click", fecharPresente);

// TROCA AUTOMÁTICA A CADA 8 SEGUNDOS
setInterval(() => {
    if(caixa.style.display === "none") { // só troca se o presente estiver aberto
        mostrarPresente();
    }
}, 8000);
