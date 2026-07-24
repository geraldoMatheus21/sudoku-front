# Sudoku Rankeado — API REST e Frontend Web

Sistema web fullstack de Sudoku multijogador com ranking de pontuação. Os jogadores podem se registrar, iniciar partidas com diferentes níveis de dificuldade, jogar em um tabuleiro interativo, verificar erros e competir em um ranking global. O sistema é composto por uma API REST em Spring Boot e um frontend em React com TypeScript.

## Funcionalidades

- **Autenticação JWT:** Registro e login de jogadores com senha hasheada.
- **Criação de partidas:** Salas individuais com nível de dificuldade selecionável.
- **Tabuleiro interativo:** Jogabilidade livre com inserção e limpeza de números.
- **Verificação de erros:** Validação de linhas, colunas e quadrantes ao final da partida.
- **Sistema de pontuação:** Pontos baseados na dificuldade e conclusão.
- **Ranking global:** Classificação dos jogadores por pontuação acumulada.
- **Histórico de partidas:** Consulta e exclusão de partidas ativas.
- **Interface responsiva:** Tema escuro com efeitos de glassmorphism e detalhes neon.

## Tecnologias

### Backend (API REST)
| Camada | Tecnologia |
|---|---|
| Linguagem | Java 17 |
| Framework | Spring Boot 3.2.5 |
| Persistência | Spring Data JPA / Hibernate |
| Banco de dados | SQL Server (Docker) |
| Autenticação | Spring Security + JWT |
| Documentação | SpringDoc OpenAPI (Swagger) |
| Build | Maven Wrapper |

### Frontend (Interface Web)
| Camada | Tecnologia |
|---|---|
| Linguagem | TypeScript |
| Framework | React 18+ |
| Roteamento | React Router DOM v6 |
| Requisições HTTP | Axios (com interceptors) |
| Estilização | CSS Modules (tema escuro neon) |
| Build | Vite |

## Arquitetura

O projeto segue os princípios da Clean Architecture, com separação clara de responsabilidades:

sudoku-api/
├── domain/ # Entidades, regras de negócio e interfaces de repositório
├── application/ # DTOs e serviços de aplicação (casos de uso)
└── infrastructure/ # Controllers, repositórios JPA e configurações de segurança