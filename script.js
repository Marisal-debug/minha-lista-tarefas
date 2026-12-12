//Etapa 2

const chave = "Chave";

const form = document.querySelector(".form");
const input = document.querySelector(".input");
const list = document.querySelector(".list");


let tarefas = JSON.parse(localStorage.getItem(chave)) || [];

//
function salvarTarefas() {
    localStorage.setItem(chave, JSON.stringify(tarefas));
}

//Etapa 3

//
function adicionarTarefa(texto) {
    const novaTarefa = {
        id: Date.now(),
        texto: texto,
        concluida: false
    }
    tarefas.push(novaTarefa)
    salvarTarefas();
    renderizarTarefas();
}//

function alternarTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        salvarTarefas();
        renderizarTarefas();
    }
}

function removerTarefa(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    salvarTarefas();
    renderizarTarefas();
}

//Etapa 4

function renderizarTarefas() {
    list.innerHTML = " ";

    if (tarefas.length == 0) {
        list.innerHTML = "Nãe existem itens na lista";
        return;
    }

    tarefas.forEach((tarefa) => {
        const li = document.createElement("li");

        const inp = document.createElement("input");
        inp.type = "checkbox";
        inp.checked = tarefa.concluida;
        inp.addEventListener('click', () => alternarTarefa(tarefa.id));

        const span = document.createElement("span");
        span.textContent = tarefa.texto;
        if (tarefa.concluida) {
            span.classList.toggle('concluida');
        }
        const button = document.createElement("button");
        button.textContent = 'Remover';
        button.addEventListener('click', () => removerTarefa(tarefa.id));

        li.appendChild(inp);
        li.appendChild(span);
        li.appendChild(button);
        list.appendChild(li)
    })
}//Incompleta

//
form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (input.value.trim() == "") {
        return;
    }
    adicionarTarefa(input.value.trim());
    input.value = " ";
});

renderizarTarefas();