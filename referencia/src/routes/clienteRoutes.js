/**
 * @swagger
 * tags:
 *   name: Clientes
 *   description: Gerenciamento de clientes
 */

/**
 * @swagger
 * /clientes:
 *   get:
 *     summary: Lista todos os clientes
 *     tags: [Clientes]
 *     security: [bearerAuth: []]
 *     responses:
 *       200:
 *         description: Lista de clientes retornada.
 *       500:
 *         description: Erro no servidor.
 *
 *   post:
 *     summary: Cria um novo cliente
 *     tags: [Clientes]
 *     security: [bearerAuth: []]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - email
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *               telefone:
 *                 type: string
 *     responses:
 *       201:
 *         description: Cliente criado.
 *       400:
 *         description: Erro na criação.
 */

/**
 * @swagger
 * /clientes/{id}:
 *   get:
 *     summary: Busca um cliente por ID
 *     tags: [Clientes]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cliente encontrado.
 *       404:
 *         description: Cliente não encontrado.

 *   put:
 *     summary: Atualiza um cliente
 *     tags: [Clientes]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *               telefone:
 *                 type: string
 *     responses:
 *       200:
 *         description: Cliente atualizado.
 *       400:
 *         description: Erro na atualização.

 *   delete:
 *     summary: Deleta um cliente
 *     tags: [Clientes]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cliente deletado.
 *       404:
 *         description: Cliente não encontrado.
 */

import { Router } from "express";
import * as clienteController from "../controllers/clienteController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

// Rotas protegidas por autenticação
router.get("/", authMiddleware, clienteController.getAllClientes);
router.get("/:id", authMiddleware, clienteController.getClienteById);
router.post("/", authMiddleware, clienteController.createCliente);
router.put("/:id", authMiddleware, clienteController.updateCliente);
router.delete("/:id", authMiddleware, clienteController.deleteCliente);

export default router;
