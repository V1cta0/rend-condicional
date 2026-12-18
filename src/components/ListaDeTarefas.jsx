import React from 'react';

// Atividade: renderizar uma lista de tarefas com uma condição.
// Recebe a prop "tarefas", um array de strings.
//  - se o array tiver elementos: cada tarefa vira um <li> (com map)
//  - se estiver vazio: mostra um <p> com a mensagem informativa
// Técnica usada: operador ternário (a dica da atividade).
function ListaDeTarefas({ tarefas = [] }) {
  return (
    <div>
      {tarefas.length > 0 ? (
        <ul>
          {tarefas.map((tarefa, indice) => (
            // A key precisa ser única entre os irmãos. Uso o índice junto com o texto
            // porque duas tarefas podem ter o mesmo nome.
            <li key={`${indice}-${tarefa}`}>{tarefa}</li>
          ))}
        </ul>
      ) : (
        <p>Nenhuma tarefa para exibir.</p>
      )}
    </div>
  );
}

export default ListaDeTarefas;
