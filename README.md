📦 API de Pedidos – Node.js + SQL Server

Esta é uma API simples para gerenciamento de pedidos, desenvolvida em Node.js, utilizando Microsoft SQL Server como banco de dados e documentação via Swagger.

🧰 Tecnologias Utilizadas

Node.js + Express

Microsoft SQL Server

mssql/msnodesqlv8 (conexão com autenticação do Windows)

JWT – JSON Web Token

Swagger UI (OpenAPI 3.0)

🗄 Banco de Dados

Antes de iniciar o projeto, crie o banco de dados manualmente:

PedidosDB


O projeto usa Autenticação do Windows, portanto não é necessário configurar usuário e senha no SQL Server.

Exemplo de configuração do servidor:
server: "DESKTOP\\SQLEXPRESS",
database: "PedidosDB",
driver: "msnodesqlv8",
options: { trustedConnection: true }


Certifique-se de substituir "DESKTOP\\SQLEXPRESS" pelo nome correto do seu servidor SQL.

🔐 Autenticação

A API possui autenticação baseada em JWT.

Credenciais padrão:

Usuário: admin

Senha: 123

Use a rota /login para obter um token.

📘 Documentação (Swagger)

Após iniciar o servidor, acesse:

👉 http://localhost:3000/api-docs

Aqui você pode visualizar e testar todas as rotas disponíveis.

▶️ Como executar a API

Instale os pacotes:

npm install


Inicie o servidor:

node server.js


A API estará disponível em:

http://localhost:3000

📌 Observações

Certifique-se de que o SQL Server esteja rodando.

O serviço requer que o driver ODBC esteja corretamente configurado para conexões usando msnodesqlv8.

Caso haja erro de conexão, confirme o nome do servidor SQL e se a Autenticação do Windows está habilitada.
