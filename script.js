//Etapa 2

const { useState } = require("react");

const chave = "Chave";

const form = document.querySelector(".form");
const input = document.querySelector(".input");
const list = document.querySelector(".list");

let [tarefas, setTarefa] = useState(() =>{
    const tarefasSalvas = localStorage.getItem(chave);
    return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
});

//
function salvarTarefas(){
    tarefas.array.forEach(element => {
        const elemento = {chave: element, concluida: false};
        JSON.stringify(chave, elemento);
    });
}

//Etapa 3

//
function adicionarTarefa(texto){
    const li = {id:chave, textotratado:texto, concluida:false}//Conferir se está correto
    setTarefa(li);//Conferir se está correto
    salvarTarefas();
    window.location.reload();
}

function alternarTarefa(id){
    tarefas[id].concluida = !tarefas[id].concluida;
    salvarTarefas();
    window.location.reload();
}

function removerTarefa(id){
    tarefas.splice(id,1);
    salvarTarefas();
    window.location.reload();
}

//Etapa 4

function renderizarTarefas(){
    list.innerHTML = " ";
    if(tarefas.length == 0){
        list.innerHTML = "Nãe existem itens na lista";
        return;
    }
    tarefas.forEach(() =>{
        
    })
}//Incompleta

//
form.addEventListener("submit", (evento) =>{
    evento.preventDefault();
    if(input.value.Trim() == ""){
        return;
    }
});