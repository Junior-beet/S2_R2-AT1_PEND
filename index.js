
const btn = document.getElementById('btnEnviar');
const input = document.getElementById('inputNome');
const output = document.getElementById('mensagemExibida');

btn.addEventListener('click', () => {
    const nomeDigitado = input.value;
    output.style.color = "#333";

    if (nomeDigitado.trim() !== "") {
        output.innerText = `Seja bem-vindo, ${nomeDigitado}!`;
    } else {
        output.innerText = "Erro: Digite um nome válido.";
        output.style.color = "red";
    }
});