import { listaTarefa, atualizarTarefas } from "../script.js";

const BotaoEditar = (valor) => {
    const botaoEditar = document.createElement('button');
    botaoEditar.classList.add('edit-button');
    botaoEditar.innerText = 'editar';

    botaoEditar.addEventListener('click', () => editarTarefa(botaoEditar, valor));

    return botaoEditar;
}

const editarTarefa = (botaoEditar, valor) => {
    const novaDescricao = prompt('Digite a nova descrição da tarefa:');

    if (!novaDescricao || novaDescricao.trim()) {
        return;
    }

    const tarefaNoArray = listaTarefa.find(t => t.id === valor.id);
    tarefaNoArray.descricao = novaDescricao.trim();

    //mantem o objeto local sincronizado
    valor.descricao = novaDescricao.trim();

    //atualiza o texto na tela
    const texto = botaoEditar.parentElement.querySelector('.content');
    texto.innerText = novaDescricao.trim();

    atualizarTarefas();
}

export default BotaoEditar;
