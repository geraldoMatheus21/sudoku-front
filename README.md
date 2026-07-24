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

**Frontend:**

src/
├── components/ # Componentes reutilizáveis (Board, etc.)
├── contexts/ # Contexto de autenticação (AuthContext)
├── pages/ # Telas (Login, Register, Dashboard, Game, Ranking)
├── services/ # Configuração do Axios e interceptors
└── utils/ # Utilitários (conversão de tabuleiro, etc.)


## Pré-requisitos

- Docker e Docker Compose (para o banco de dados)
- Java 21 (opcional, para desenvolvimento local)
- Maven 3.9+ (opcional)
- Node.js 20+ e npm (para o frontend)

## Como executar

### Backend (API)

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/sudoku-api.git
cd sudoku-api

# Inicie o banco de dados
docker-compose up -d

# Execute a API
./mvnw spring-boot:run

A API estará disponível em http://localhost:8080. O Swagger pode ser acessado em http://localhost:8080/swagger-ui.html.

Frontend

cd sudoku-frontend
npm install
npm run dev

O frontend estará disponível em http://localhost:5173.
Endpoints Principais
Método	Rota	Descrição	Autenticação
POST	/api/auth/register	Registro de jogador	Não
POST	/api/auth/login	Login e obtenção de token JWT	Não
GET	/api/auth/me	Dados do usuário autenticado	Sim
POST	/api/sudoku/partidas	Criar nova partida	Sim
GET	/api/sudoku/partidas/{id}	Buscar partida por ID	Sim
POST	/api/sudoku/partidas/{id}/verificar	Verificar tabuleiro	Sim
DELETE	/api/sudoku/partidas/{id}/celula	Limpar uma célula	Sim
DELETE	/api/sudoku/partidas/{id}	Deletar partida	Sim
GET	/api/ranking	Ranking global	Não

Testes

./mvnw test

Autor

Desenvolvido por Geraldo Matheus Garcia como parte do portfólio de desenvolvimento fullstack.