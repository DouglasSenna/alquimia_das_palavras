/**
 * @swagger
 * tags:
 *   name: Endereços
 *   description: Gerenciamento de endereços dos clientes
 */

/**
 * @swagger
 * /enderecos:
 *   get:
 *     summary: Lista todos os endereços
 *     tags: [Endereços]
 *     security: [bearerAuth: []]
 *     responses:
 *       200:
 *         description: Lista de endereços retornada.
 *       500:
 *         description: Erro no servidor.
 *
 *   post:
 *     summary: Cria um novo endereço
 *     tags: [Endereços]
 *     security: [bearerAuth: []]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cliente_id
 *               - rua
 *               - cidade
 *               - estado
 *               - cep
 *             properties:
 *               cliente_id:
 *                 type: integer
 *               rua:
 *                 type: string
 *               cidade:
 *                 type: string
 *               estado:
 *                 type: string
 *               cep:
 *                 type: string
 *     responses:
 *       201:
 *         description: Endereço criado.
 *       400:
 *         description: Erro na criação.
 */

/**
 * @swagger
 * /enderecos/{id}:
 *   get:
 *     summary: Busca um endereço por ID
 *     tags: [Endereços]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Endereço encontrado.
 *       404:
 *         description: Endereço não encontrado.

 *   put:
 *     summary: Atualiza um endereço
 *     tags: [Endereços]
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
 *               cliente_id:
 *                 type: integer
 *               rua:
 *                 type: string
 *               cidade:
 *                 type: string
 *               estado:
 *                 type: string
 *               cep:
 *                 type: string
 *     responses:
 *       200:
 *         description: Endereço atualizado.
 *       400:
 *         description: Erro na atualização.

 *   delete:
 *     summary: Deleta um endereço
 *     tags: [Endereços]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Endereço deletado.
 *       404:
 *         description: Endereço não encontrado.
 */

import { Router } from "express";
import * as enderecoController from "../controllers/enderecoController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

// Rotas protegidas por autenticação
router.get("/", authMiddleware, enderecoController.getAllEnderecos);
router.get("/:id", authMiddleware, enderecoController.getEnderecoById);
router.post("/", authMiddleware, enderecoController.createEndereco);
router.put("/:id", authMiddleware, enderecoController.updateEndereco);
router.delete("/:id", authMiddleware, enderecoController.deleteEndereco);

export default router;
