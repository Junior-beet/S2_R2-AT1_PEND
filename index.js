
const btn = document.getElementById('btnAlterar');
const displayTexto = document.getElementById('textoPrincipal');

btn.addEventListener('click', () => {

    displayTexto.innerText = "Texto alterado com JavaScript!";
    
    displayTexto.style.color = "#005eb8"; 
    
    console.log("LOG: O texto foi alterado com sucesso via DOM.");
});