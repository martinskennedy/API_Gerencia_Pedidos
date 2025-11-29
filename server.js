const express = require("express");
const sql = require("mssql/msnodesqlv8");

const app = express();
app.use(express.json());

// Configuração do SQL Server
const config = {
  server: "DESKTOP\\SQLEXPRESS",
  database: "PedidosDB", // nome do banco de dados
  driver: "msnodesqlv8", // driver que suporta Windows Auth
  options: { trustedConnection: true },
};

// Testar conexão
// sql
//   .connect(config)
//   .then(() => console.log("Conexão OK"))
//   .catch((err) => console.error("Erro de conexão:", err));

// Função de conexão segura
async function getPool() {
  try {
    const pool = await sql.connect(config);
    return pool;
  } catch (err) {
    console.error("Erro de conexão ao banco de dados:", err.message);
    throw new Error("Não foi possível conectar ao banco de dados. Verifique a configuração");
  }
}

// Função para criar tabelas
async function createTables(pool) {
  try {
    // Criar tabela Order se não existir
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.tables WHERE name='Order')
      CREATE TABLE [Order] (
        orderId VARCHAR(50) PRIMARY KEY,
        value FLOAT,
        creationDate DATETIME
      )
    `);

    // Criar tabela Items se não existir
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.tables WHERE name='Items')
      CREATE TABLE Items (
        orderId VARCHAR(50),
        productId INT,
        quantity INT,
        price FLOAT
      )
    `);

    console.log("Tabelas criadas ou já existentes");
  } catch (err) {
    console.error("Erro ao criar tabelas:", err.message);
    throw new Error("Falha ao criar as tabelas no banco de dados");
  }
}

// Iniciar servidor
async function main() {
  try {
    const pool = await getPool();
    console.log("Conectado ao SQL Server!");
    await createTables(pool);

    app.listen(3000, () => console.log("API rodando em http://localhost:3000"));
  } catch (err) {
    console.error("Erro ao iniciar a API:", err.message);
  }
}

main();
