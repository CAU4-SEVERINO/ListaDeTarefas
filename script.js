import BotaoConclui from "./componentes/concluirTarefa.js";
import BotaoExcluir from "./componentes/excluirTarefa.js";
import BotaoEditar from "./componentes/editarTarefa.js";

const lista = document.querySelector('[data-list]');
const input = document.querySelector('[data-form-input]');

export let listaTarefa = JSON.parse(localStorage.getItem('listaTarefas')) || [];

export function atualizarTarefas() {
    localStorage.setItem('listaTarefas', JSON.stringify(listaTarefa));
}

const criarElementoTarefa = (valor) => {
    const tarefa = document.createElement('li');
    tarefa.classList.add('task');

if (valor.concluido) {
    tarefa.classList.add('concluida');
}

    const texto = document.createElement('p');
    texto.classList.add('content');
    texto.innerText = valor.descricao;
    tarefa.appendChild(texto);

    tarefa.appendChild(BotaoConclui(valor));
    tarefa.appendChild(BotaoEditar(valor));
    tarefa.appendChild(BotaoExcluir(valor));
    
    
    return tarefa;
}

const criarTarefa = (evento) => {

    evento.preventDefault();

    if (!input.value.trim()) {
        alert('Digite uma tarefa válida'); 
        return;
    };
    
    const valor = {
        id: crypto.randomUUID(),
        descricao: input.value.trim(),
        concluido: false
    }

    listaTarefa.push(valor);

    const elementoTarefa = criarElementoTarefa(valor);
    lista.appendChild(elementoTarefa);

    atualizarTarefas();

    input.value = '';
}

//carregar as tarefas salvas ao iniciar a página 
listaTarefa.forEach(tarefa => {
    const elementoTarefa = criarElementoTarefa(tarefa);
    lista.appendChild(elementoTarefa);
});

const novaTarefa = document.querySelector('[data-form-button]');
novaTarefa.addEventListener('click', criarTarefa);