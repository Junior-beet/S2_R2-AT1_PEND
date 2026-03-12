
const btnAdd = document.querySelector('#btnAdicionar');
const inputTarefa = document.querySelector('#inputTarefa');
const listaUl = document.querySelector('#listaTarefas');

btnAdd.addEventListener('click', () => {
    const texto = inputTarefa.value.trim();

    if (texto !== "") {
        const novaLi = document.createElement('li');
        novaLi.className = "list-group-item d-flex justify-content-between align-items-center animate__animated animate__fadeIn";
        
        const spanTexto = document.createElement('span');
        spanTexto.innerText = texto;

        const btnRemover = document.createElement('button');
        btnRemover.innerText = "Remover";
        
        btnRemover.className = "btn btn-danger btn-sm";
        btnRemover.onclick = function() {
            novaLi.remove(); 
            console.log(`Tarefa "${texto}" removida.`);
        };

        novaLi.appendChild(spanTexto);
        novaLi.appendChild(btnRemover);

        listaUl.appendChild(novaLi);
        inputTarefa.value = "";
        inputTarefa.focus();
    } else {
        alert("Digite algo, senão não tem o que remover, né? kkk");
    }
});