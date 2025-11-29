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
sql
  .connect(config)
  .then(() => console.log("Conexão OK"))
  .catch((err) => console.error("Erro de conexão:", err));