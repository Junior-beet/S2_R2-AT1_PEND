
const btnAdicionar = document.querySelector('#btnAdicionar');
const inputTarefa = document.querySelector('#inputTarefa');
const listaUl = document.querySelector('#listaTarefas');
const feedbackMensagem = document.querySelector('#feedback');

btnAdicionar.addEventListener('click', () => {
    
    const tarefaTexto = inputTarefa.value.trim();

    if (tarefaTexto === "") {
        feedbackMensagem.innerHTML = '<span class="text-danger fw-bold">Erro: Tarefa vazia!</span>';
        inputTarefa.classList.add('is-invalid'); 
        return; 
    }

    const novaLi = document.createElement('li');
    
    novaLi.className = "list-group-item d-flex justify-content-between align-items-center animate__animated animate__fadeIn";
    
    novaLi.innerText = tarefaTexto;

    listaUl.appendChild(novaLi);

    inputTarefa.value = "";
    inputTarefa.classList.remove('is-invalid');
    inputTarefa.focus();

    feedbackMensagem.innerHTML = `<span class="text-success fw-bold">Sucesso: "${tarefaTexto}" adicionada!</span>`;
    
    setTimeout(() => {
        feedbackMensagem.innerHTML = "";
    }, 3000);
});