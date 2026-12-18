import React from 'react';

// Componentes simples, usados na renderização do conteúdo (exemplo 3).
const MensagemDeBoasVindas = () => {
  return <h1>Bem-vindo ao Painel de Controle!</h1>;
};

const MensagemDeLogin = () => {
  return <p>Por favor, faça login para continuar.</p>;
};

// Componente principal que usa renderização condicional.
// Recebe a prop booleana "estaLogado".
function PainelDeUsuario({ estaLogado }) {
  // Exemplo 1: Operador ternário (condição ? se verdadeiro : se falso)
  const mensagem = estaLogado ? 'Você está logado.' : 'Você não está logado.';

  // Exemplo 2: Operador && (só renderiza o botão se estaLogado for verdadeiro;
  // se for falso, a expressão vira "false" e o React não mostra nada)
  const BotaoDeLogout = () => {
    return estaLogado && <button>Sair</button>;
  };

  // Exemplo 3: lógica fora do JSX, com if...else (melhor para lógica complexa)
  const renderizarConteudo = () => {
    if (estaLogado) {
      return (
        <div>
          <MensagemDeBoasVindas />
          <BotaoDeLogout />
        </div>
      );
    } else {
      return (
        <div>
          <MensagemDeLogin />
          <button>Entrar</button>
        </div>
      );
    }
  };

  return (
    <div>
      <h2>Renderização Condicional</h2>
      <p>{mensagem}</p>
      {renderizarConteudo()}
    </div>
  );
}

export default PainelDeUsuario;
