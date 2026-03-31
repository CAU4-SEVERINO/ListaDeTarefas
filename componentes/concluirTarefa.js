import { listaTarefa, atualizarTarefas } from "../script.js";

const BotaoConclui = (valor) => {
    const botaoConclui = document.createElement('button');
    botaoConclui.classList.add('check-button');
    botaoConclui.innerText = 'concluir';

    botaoConclui.addEventListener('click', () => concluirTarefa(botaoConclui, valor));

    return botaoConclui;
}

const concluirTarefa = (botaoConclui, valor) => {
    const tarefaCompleta = botaoConclui.parentElement;
    tarefaCompleta.classList.toggle('concluida');

    const tarefa = listaTarefa.find(t => t.id === valor.id);
    tarefa.concluido = tarefaCompleta.classList.contains('concluida');

    atualizarTarefas();

    return botaoConclui;
}

export default BotaoConclui