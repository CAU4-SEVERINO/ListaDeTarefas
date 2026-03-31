import { listaTarefa, atualizarTarefas } from '../script.js';

const BotaoExcluir = (valor) => {
    const botaoExcluir = document.createElement('button');
    botaoExcluir.classList.add('delete-button');
    botaoExcluir.innerText = 'excluir';

    botaoExcluir.addEventListener('click', () => deletarTarefa(botaoExcluir, valor));

    return botaoExcluir;
}

const deletarTarefa = (botaoExcluir, valor) => {
    
    const tarefaCompleta = botaoExcluir.parentElement;

    //removendo da lista
    const indice = listaTarefa.findIndex(t => t.id === valor.id);
    listaTarefa.splice(indice, 1);

    //removendo da tela
    tarefaCompleta.remove();

    //atualizando o localStorage
    atualizarTarefas();
}

export default BotaoExcluir