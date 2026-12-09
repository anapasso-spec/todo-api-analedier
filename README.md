# API de Tarefas

**Aluno(a):** Ana Julia Ledier Del Passo

API de gestão de tarefas feita com Node.js, Express e MySQL, no padrão MVC.

## Como rodar

1. `npm install`
2. Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL.
3. No MySQL Workbench, abra e rode o arquivo `src/database/todo.sql` (raio ⚡).
4. `npm run dev` → o terminal mostra `Conectado ao MySQL!`.
5. Para conferir a API, em outro terminal: `npm run conferir`.

## Endpoints

_(Sprint 2: uma linha para cada rota da API)_

| Método | Rota | O que faz | Status de sucesso |
| :--- | :--- | :--- | :--- |
| GET | /tarefas | Lista todas as tarefas (aceita filtros `?status=` e `?prioridade=`) | 200 |
| GET | /tarefas/:id | Busca uma tarefa pelo ID | 200 |
| POST | /tarefas | Cadastra uma nova tarefa | 201 |
| PUT | /tarefas/:id | Atualiza todos os dados de uma tarefa | 200 |
| PATCH | /tarefas/:id | Atualiza parcialmente os dados de uma tarefa | 200 |
| DELETE | /tarefas/:id | Remove uma tarefa pelo ID | 204 |
| GET | /categorias | Lista todas as categorias | 200 |
| GET | /categorias/:id | Busca uma categoria pelo ID | 200 |
| POST | /categorias | Cadastra uma nova categoria | 201 |
| PUT | /categorias/:id | Atualiza o nome de uma categoria | 200 |
| PATCH | /categorias/:id | Atualiza parcialmente o nome de uma categoria | 200 |
| DELETE | /categorias/:id | Remove uma categoria (se não tiver tarefas) | 204 |

## Diagrama de classes

![Diagrama de classes](docs/diagrama-classes.png)

---

# Acompanhamento do projeto

**Quadro usado:** GitHub Projects 

## Sprint 1 — Tarefas

**Quadro no início:**

![Quadro no início do Sprint 1](docs/sprint1-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 1](docs/sprint1-fim.png)

**Placar do `npm run conferir`:** Sprint 1: 14 de 14 · Bônus: 2 de 5

## Sprint 2 — Categorias e relacionamento

**Quadro no início:**

![Quadro no início do Sprint 2](docs/sprint2-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 2](docs/sprint2-fim.png)

**Placar do `npm run conferir`:** Sprint 1: 14 de 14 · Sprint 2: 8 de 8 · Bônus: 5 de 5

## Reflexão final

- **O que aprendi:** Aprendi a relacionar tabelas no banco de dados usando chave estrangeira (FOREIGN KEY), trazer dados combinados com LEFT JOIN e tratar erros específicos do MySQL e de sintaxe JSON (como 400 e 409) no middleware global.
- **O que foi mais difícil:**Garantir que as consultas SQL com JOIN especificassem a tabela correta no WHERE (tarefas.id) para evitar ambiguidade e organizar o middleware tratarErros.js sem duplicar blocos de código.
- **O que eu faria diferente:** Testaria as rotas de erro no cliente HTTP logo após cada alteração no código e revisaria o arquivo inteiro antes de salvar para evitar sobras de código antigo.
