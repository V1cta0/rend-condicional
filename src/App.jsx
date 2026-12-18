import { useState } from 'react';
import PainelDeUsuario from './components/PainelDeUsuario.jsx';
import ListaDeTarefas from './components/ListaDeTarefas.jsx';

function App() {
  // O botão abaixo alterna o valor e o painel muda na hora (renderização condicional).
  const [estaLogado, setEstaLogado] = useState(true);

  return (
    <main className="pagina">
      <h1 className="titulo">Atividade: Renderização Condicional</h1>

      <section className="cartao">
        <h2 className="secao">Painel de Usuário</h2>
        <button className="alternar" onClick={() => setEstaLogado(!estaLogado)}>
          Alternar login (estaLogado = {String(estaLogado)})
        </button>
        <PainelDeUsuario estaLogado={estaLogado} />
      </section>

      <section className="cartao">
        <h2 className="secao">Lista de Tarefas</h2>
        <div className="coluna">
          <h3>Com tarefas</h3>
          <ListaDeTarefas tarefas={['Comprar pão', 'Estudar React']} />
        </div>
        <div className="coluna">
          <h3>Lista vazia</h3>
          <ListaDeTarefas tarefas={[]} />
        </div>
      </section>
    </main>
  );
}

export default App;
