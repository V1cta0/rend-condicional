# rend-condicional — Renderização Condicional em React

Atividade da aula de Renderização Condicional (Prof. Adriano Alvares).

**Aluno:** Victor Hugo Dos Santos

## O que tem aqui

| Componente | O que faz | Técnica |
|---|---|---|
| `PainelDeUsuario` | Exemplo da aula: mensagem de login, botão Sair e tela de entrada conforme `estaLogado` | Ternário, `&&` e `if...else` fora do JSX |
| `ListaDeTarefas` | Atividade: recebe `tarefas` (array de strings). Com itens, mostra um `<li>` por tarefa; vazia, mostra "Nenhuma tarefa para exibir." | Ternário + `map()` |

O `App` mostra o painel com um botão que alterna `estaLogado` e a lista nos dois casos
(`['Comprar pão', 'Estudar React']` e `[]`).

## Como rodar

```bash
npm install
npm start        # abre em http://localhost:5173
npm test         # 8 testes automatizados
npm run build    # versão de produção
```
