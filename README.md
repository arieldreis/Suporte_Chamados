# Chamados Web

Sistema web de gerenciamento e suporte técnico para registro, listagem, edição e exclusão de chamados, desenvolvido com uma arquitetura full-stack integrada (Navegador, API REST com Node.js e Banco de Dados MySQL).

---

## 🛠️ Tecnologias Utilizadas

* **Front-end:** HTML5, CSS3, Bootstrap 5.3 e JavaScript (ES6+ com `fetch` API)
* **Back-end:** Node.js e Express
* **Banco de Dados:** MySQL (`mysql2/promise`)
* **Configuração:** `dotenv` para variáveis de ambiente

---

## 📁 Estrutura do Projeto

Abaixo está a organização dos diretórios e arquivos que compõem a aplicação:

```text
chamados-web/
├── public/               # Arquivos estáticos servidos ao navegador
│   ├── index.html        # Interface do usuário estruturada com HTML e Bootstrap
│   └── app.js            # Lógica do cliente, manipulação do DOM e requisições HTTP
├── banco.sql             # Script SQL para criação do banco de dados e tabela
├── server.js             # Servidor backend em Node.js com Express (API REST)
├── .env                  # Variáveis de ambiente com credenciais locais (não versionado)
├── .env.example          # Modelo de documentação das variáveis de ambiente
├── .gitignore            # Arquivos e pastas ignorados pelo Git
└── package.json          # Gerenciador de dependências e metadados do projeto
```

---

## 🚀 Como Iniciar e Configurar o Projeto

Siga os passos abaixo para configurar o ambiente e executar a aplicação em sua máquina local:

### 1. Pré-requisitos
* **Node.js** e **npm** instalados
* Um servidor **MySQL** ativo e acessível

### 2. Criar a Estrutura e Instalar Dependências
Abra o terminal na pasta desejada e execute os comandos abaixo para preparar o diretório e instalar os pacotes necessários (`express`, `mysql2` e `dotenv`):

```bash
mkdir chamados-web
cd chamados-web
npm init -y
npm install express mysql2 dotenv
mkdir public
```

### 3. Configurar o Banco de Dados
Execute o script abaixo (ou importe o arquivo `banco.sql`) em seu cliente MySQL para criar o banco de dados `suporte_web` e a tabela `chamados`:

```sql
CREATE DATABASE IF NOT EXISTS suporte_web
CHARACTER SET utf8mb4;

USE suporte_web;

CREATE TABLE IF NOT EXISTS chamados (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    setor VARCHAR(60) NOT NULL,
    prioridade ENUM('baixa', 'media', 'alta') NOT NULL
);
```

### 4. Configurar as Variáveis de Ambiente
Copie o arquivo `.env.example` para um novo arquivo chamado `.env` na raiz do projeto e preencha com as suas credenciais locais do MySQL:

```env
PORT=3000
DB_HOST=localhost
DB_USER=usuario_local
DB_PASSWORD=senha_local
DB_NAME=suporte_web
```

### 5. Iniciar o Servidor
Na raiz do diretório `chamados-web`, inicie a aplicação executando:

```bash
node server.js
```

### 6. Acessar a Aplicação
Com o servidor rodando, abra o navegador e acesse:

```text
http://localhost:3000
```

---

## 🔌 Endpoints da API REST

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/chamados` | Lista todos os chamados cadastrados ordenados pelo mais recente. |
| `POST` | `/api/chamados` | Cadastra um novo chamado após validar os dados enviados. |
| `PUT` | `/api/chamados/:id` | Atualiza os dados (`titulo`, `setor`, `prioridade`) de um chamado existente. |
| `DELETE` | `/api/chamados/:id` | Remove um chamado específico do banco de dados pelo seu `id`. |
