
let contador = 0;

const displayValor = document.getElementById('valor');
const btnMais = document.getElementById('btnMais');
const btnMenos = document.getElementById('btnMenos');
const btnReset = document.getElementById('btnReset');

const atualizarCor = () => {
    if (contador > 0) displayValor.style.color = "#28a745";
    else if (contador < 0) displayValor.style.color = "#dc3545";
    else displayValor.style.color = "#005eb8";
};


btnMais.addEventListener('click', () => {
    contador++;
    displayValor.innerText = contador;
    atualizarCor();
});

btnMenos.addEventListener('click', () => {
    contador--;
    displayValor.innerText = contador;
    atualizarCor();
});

btnReset.addEventListener('click', () => {
    contador = 0;
    displayValor.innerText = contador;
    atualizarCor();
    console.log("Contador resetado.");
});