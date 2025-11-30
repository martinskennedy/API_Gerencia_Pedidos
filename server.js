const express = require("express");
const sql = require("mssql/msnodesqlv8");

const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const jwt = require("jsonwebtoken");
const SECRET_KEY = "minha_chave_secreta";

const app = express();
app.use(express.json());

// Autenticação JWT
function auth(req, res, next) {
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ error: "Token não enviado" });

  try {
    jwt.verify(token.replace("Bearer ", ""), SECRET_KEY);
    next();
  } catch (err) {
    return res.status(403).json({ error: "Token inválido" });
  }
}

// Rota de login para obter o token
app.post("/login", (req, res) => {
  const { user, pass } = req.body || {};

  if (!user || !pass) {
    return res.status(400).json({ error: "Envie user e pass no body" });
  }

  if (user !== "admin" || pass !== "123") {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }

  const token = jwt.sign({ user }, SECRET_KEY, { expiresIn: "1h" });
  res.json({ token });
});

// Configuração do Swagger
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "API Pedidos",
      version: "1.0.0",
      description: "API para gerenciamento de Pedidos e Itens",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./server.js"], // Arquivo onde serão documentadas as rotas
};

const swaggerSpecs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

/**
 * @swagger
 * components:
 *   schemas:
 *     Item:
 *       type: object
 *       properties:
 *         productId:
 *           type: integer
 *         quantity:
 *           type: integer
 *         price:
 *           type: number
 *       required:
 *         - productId
 *         - quantity
 *         - price
 *     Order:
 *       type: object
 *       properties:
 *         orderId:
 *           type: string
 *         value:
 *           type: number
 *         creationDate:
 *           type: string
 *           format: date-time
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Item'
 *       required:
 *         - orderId
 *         - value
 *         - creationDate
 */

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login para obter o token JWT
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user:
 *                 type: string
 *               pass:
 *                 type: string
 *             example:
 *               user: ""
 *               pass: ""
 *     responses:
 *       200:
 *         description: Token gerado com sucesso
 */

/**
 * @swagger
 * /order:
 *   post:
 *     summary: Cria um novo pedido
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               numeroPedido:
 *                 type: string
 *               valorTotal:
 *                 type: number
 *               dataCriacao:
 *                 type: string
 *                 format: date-time
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     idItem:
 *                       type: integer
 *                     quantidadeItem:
 *                       type: integer
 *                     valorItem:
 *                       type: number
 *     responses:
 *       201:
 *         description: Pedido criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       400:
 *         description: Campos obrigatórios faltando
 *       500:
 *         description: Erro interno ao criar pedido
 */

/**
 * @swagger
 * /order/list:
 *   get:
 *     summary: Lista todos os pedidos
 *     responses:
 *       200:
 *         description: Lista de pedidos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Order'
 *       500:
 *         description: Erro interno ao listar pedidos
 */

/**
 * @swagger
 * /order/{id}:
 *   get:
 *     summary: Obtém um pedido pelo ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID do pedido
 *     responses:
 *       200:
 *         description: Pedido encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       404:
 *         description: Pedido não encontrado
 *       500:
 *         description: Erro interno ao obter pedido
 */

/**
 * @swagger
 * /order/{id}:
 *   put:
 *     summary: Atualiza um pedido pelo ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID do pedido a ser atualizado
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               numeroPedido:
 *                 type: string
 *               valorTotal:
 *                 type: number
 *               dataCriacao:
 *                 type: string
 *                 format: date-time
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     idItem:
 *                       type: integer
 *                     quantidadeItem:
 *                       type: integer
 *                     valorItem:
 *                       type: number
 *     responses:
 *       200:
 *         description: Pedido atualizado com sucesso
 *       400:
 *         description: Falha ao atualizar pedido
 *       404:
 *         description: Pedido não encontrado
 */

/**
 * @swagger
 * /order/{id}:
 *   delete:
 *     summary: Deleta um pedido pelo ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID do pedido a ser deletado
 *     responses:
 *       200:
 *         description: Pedido deletado com sucesso
 *       404:
 *         description: Pedido não encontrado
 *       400:
 *         description: Falha ao deletar pedido
 */

// Configuração do SQL Server
const config = {
  server: "DESKTOP\\SQLEXPRESS", // nome do do servidor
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
    throw new Error(
      "Não foi possível conectar ao banco de dados. Verifique a configuração"
    );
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

// Mapeamento do JSON recebido
function mapBody(body) {
  if (!body.numeroPedido || !body.valorTotal || !body.dataCriacao)
    throw new Error(
      "Campos obrigatórios ausentes: numeroPedido, valorTotal ou dataCriacao"
    );

  return {
    orderId: body.numeroPedido.replace("-01", ""),
    value: body.valorTotal,
    creationDate: new Date(body.dataCriacao),
    items: (body.items || []).map((i) => ({
      productId: parseInt(i.idItem),
      quantity: i.quantidadeItem,
      price: i.valorItem,
    })),
  };
}

// Criar pedido
app.post("/order", auth, async (req, res) => {
  try {
    const o = mapBody(req.body);
    const pool = await getPool();

    await pool
      .request()
      .input("orderId", sql.VarChar(50), o.orderId)
      .input("value", sql.Float, o.value)
      .input("creationDate", sql.DateTime, o.creationDate)
      .query(
        "INSERT INTO [Order] (orderId, value, creationDate) VALUES (@orderId, @value, @creationDate)"
      );

    for (const i of o.items) {
      await pool
        .request()
        .input("orderId", sql.VarChar(50), o.orderId)
        .input("productId", sql.Int, i.productId)
        .input("quantity", sql.Int, i.quantity)
        .input("price", sql.Float, i.price)
        .query(
          "INSERT INTO Items (orderId, productId, quantity, price) VALUES (@orderId, @productId, @quantity, @price)"
        );
    }

    res
      .status(201)
      .json({ message: "Pedido criado com sucesso", orderId: o.orderId });
  } catch (err) {
    console.error("Erro ao criar pedido:", err.message);
    res.status(400).json({ error: "Falha ao criar pedido: " + err.message });
  }
});

// Listar todos os pedidos
app.get("/order/list", auth, async (req, res) => {
  try {
    const pool = await getPool();
    const ordersResult = await pool.request().query("SELECT * FROM [Order]");
    const orders = ordersResult.recordset;

    for (const o of orders) {
      const itemsResult = await pool
        .request()
        .input("orderId", sql.VarChar(50), o.orderId)
        .query("SELECT * FROM Items WHERE orderId = @orderId");
      o.items = itemsResult.recordset;
    }

    res.json(orders);
  } catch (err) {
    console.error("Erro ao listar pedidos:", err.message);
    res
      .status(500)
      .json({ error: "Não foi possível listar os pedidos: " + err.message });
  }
});

// Obter pedido por ID
app.get("/order/:id", auth, async (req, res) => {
  try {
    const pool = await getPool();
    const orderResult = await pool
      .request()
      .input("orderId", sql.VarChar(50), req.params.id)
      .query("SELECT * FROM [Order] WHERE orderId = @orderId");

    const order = orderResult.recordset[0];
    if (!order)
      return res.status(404).json({ message: "Pedido não encontrado" });

    const itemsResult = await pool
      .request()
      .input("orderId", sql.VarChar(50), req.params.id)
      .query("SELECT * FROM Items WHERE orderId = @orderId");

    order.items = itemsResult.recordset;
    res.json(order);
  } catch (err) {
    console.error(`Erro ao obter pedido ${req.params.id}:`, err.message);
    res.status(500).json({ error: "Falha ao obter pedido: " + err.message });
  }
});

// Atualizar pedido
app.put("/order/:id", auth, async (req, res) => {
  try {
    const o = mapBody(req.body);
    const pool = await getPool();

    const updateResult = await pool
      .request()
      .input("orderId", sql.VarChar(50), req.params.id)
      .input("value", sql.Float, o.value)
      .input("creationDate", sql.DateTime, o.creationDate)
      .query(
        "UPDATE [Order] SET value=@value, creationDate=@creationDate WHERE orderId=@orderId"
      );

    if (updateResult.rowsAffected[0] === 0)
      return res
        .status(404)
        .json({ message: "Pedido não encontrado para atualização" });

    await pool
      .request()
      .input("orderId", sql.VarChar(50), req.params.id)
      .query("DELETE FROM Items WHERE orderId=@orderId");

    for (const i of o.items) {
      await pool
        .request()
        .input("orderId", sql.VarChar(50), req.params.id)
        .input("productId", sql.Int, i.productId)
        .input("quantity", sql.Int, i.quantity)
        .input("price", sql.Float, i.price)
        .query(
          "INSERT INTO Items (orderId, productId, quantity, price) VALUES (@orderId, @productId, @quantity, @price)"
        );
    }

    res.json({ message: "Pedido atualizado com sucesso" });
  } catch (err) {
    console.error(`Erro ao atualizar pedido ${req.params.id}:`, err.message);
    res
      .status(400)
      .json({ error: "Falha ao atualizar pedido: " + err.message });
  }
});

// Deletar pedido
app.delete("/order/:id", auth, async (req, res) => {
  try {
    const pool = await getPool();
    await pool
      .request()
      .input("orderId", sql.VarChar(50), req.params.id)
      .query("DELETE FROM Items WHERE orderId=@orderId");
    const del = await pool
      .request()
      .input("orderId", sql.VarChar(50), req.params.id)
      .query("DELETE FROM [Order] WHERE orderId=@orderId");

    if (del.rowsAffected[0] === 0)
      return res
        .status(404)
        .json({ message: "Pedido não encontrado para exclusão" });

    res.json({ message: "Pedido deletado" });
  } catch (err) {
    console.error(`Erro ao deletar pedido ${req.params.id}:`, err.message);
    res.status(400).json({ error: "Falha ao deletar pedido: " + err.message });
  }
});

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
