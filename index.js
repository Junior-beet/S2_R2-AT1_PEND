// Selecionando os elementos do DOM
const btn = document.getElementById('btnEnviar');
const input = document.getElementById('inputNome');
const output = document.getElementById('mensagemExibida');

// Adicionando o Event Listener
btn.addEventListener('click', () => {
    // 1. Capturar o valor utilizando .value
    const nomeDigitado = input.value;

    // Resetando a cor padrão caso tenha havido um erro antes
    output.style.color = "#333";

    // 2. Validar e exibir a mensagem
    if (nomeDigitado.trim() !== "") {
        output.innerText = `Seja bem-vindo, ${nomeDigitado}!`;
    } else {
        output.innerText = "Erro: Digite um nome válido.";
        output.style.color = "red";
    }
});