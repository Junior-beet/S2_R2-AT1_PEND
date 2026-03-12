
const btnAdd = document.querySelector('#btnAdicionar');
const inputTarefa = document.querySelector('#inputTarefa');
const listaUl = document.querySelector('#listaTarefas');

btnAdd.addEventListener('click', () => {
    const texto = inputTarefa.value.trim();

    if (texto !== "") {
       
        const novaLi = document.createElement('li');
        novaLi.className = "list-group-item d-flex align-items-center gap-3 animate__animated animate__fadeIn px-0";

        const checkbox = document.createElement('input');
        checkbox.type = "checkbox";
        checkbox.className = "form-check-input ms-1";

       
        const spanTexto = document.createElement('span');
        spanTexto.innerText = texto;
        spanTexto.className = "flex-grow-1 text-break"; 
      
        const btnRemover = document.createElement('button');
        btnRemover.innerText = "Remover";
        btnRemover.className = "btn btn-outline-danger btn-sm";

        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
             
                spanTexto.style.textDecoration = "line-through";
                spanTexto.classList.add('text-muted'); 
                novaLi.classList.add('list-group-item-light'); 
            } else {
    
                spanTexto.style.textDecoration = "none";
                spanTexto.classList.remove('text-muted');
                novaLi.classList.remove('list-group-item-light');
            }
        });

    
        btnRemover.onclick = () => {
            novaLi.classList.replace('animate__fadeIn', 'animate__fadeOut');
            novaLi.addEventListener('animationend', () => novaLi.remove());
        };

        novaLi.appendChild(checkbox);
        novaLi.appendChild(spanTexto);
        novaLi.appendChild(btnRemover);

        listaUl.appendChild(novaLi);

        inputTarefa.value = "";
        inputTarefa.focus();

    } else {
        alert("Digite algo para a tarefa!");
    }
});