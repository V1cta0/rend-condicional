import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PainelDeUsuario from './components/PainelDeUsuario.jsx';
import ListaDeTarefas from './components/ListaDeTarefas.jsx';
import App from './App.jsx';

describe('ListaDeTarefas', () => {
  it('com tarefas: mostra um <li> por tarefa e não mostra a mensagem', () => {
    render(<ListaDeTarefas tarefas={['Comprar pão', 'Estudar React']} />);
    const itens = screen.getAllByRole('listitem');
    expect(itens).toHaveLength(2);
    expect(itens[0]).toHaveTextContent('Comprar pão');
    expect(itens[1]).toHaveTextContent('Estudar React');
    expect(screen.queryByText('Nenhuma tarefa para exibir.')).not.toBeInTheDocument();
  });

  it('com array vazio: mostra só o parágrafo com a mensagem, sem lista', () => {
    render(<ListaDeTarefas tarefas={[]} />);
    expect(screen.getByText('Nenhuma tarefa para exibir.').tagName).toBe('P');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('sem a prop tarefas também mostra a mensagem (não quebra)', () => {
    render(<ListaDeTarefas />);
    expect(screen.getByText('Nenhuma tarefa para exibir.')).toBeInTheDocument();
  });

  it('aceita tarefas repetidas', () => {
    render(<ListaDeTarefas tarefas={['Estudar', 'Estudar']} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});

describe('PainelDeUsuario', () => {
  it('estaLogado = true: ternário, boas-vindas e botão Sair (&&)', () => {
    render(<PainelDeUsuario estaLogado={true} />);
    expect(screen.getByText('Você está logado.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bem-vindo ao Painel de Controle!' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sair' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Entrar' })).not.toBeInTheDocument();
  });

  it('estaLogado = false: mensagem de login e botão Entrar, sem botão Sair', () => {
    render(<PainelDeUsuario estaLogado={false} />);
    expect(screen.getByText('Você não está logado.')).toBeInTheDocument();
    expect(screen.getByText('Por favor, faça login para continuar.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Sair' })).not.toBeInTheDocument();
  });
});

describe('App', () => {
  it('mostra as duas listas da atividade (com tarefas e vazia)', () => {
    render(<App />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Nenhuma tarefa para exibir.')).toBeInTheDocument();
  });

  it('o botão alterna o painel entre logado e não logado', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByText('Você está logado.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Alternar login/ }));
    expect(screen.getByText('Você não está logado.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Alternar login/ }));
    expect(screen.getByRole('button', { name: 'Sair' })).toBeInTheDocument();
  });
});
