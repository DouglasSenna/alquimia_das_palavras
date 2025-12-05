import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import * as authRepository from "../repositories/authRepository.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "2h";

// Registrar novo usuário
export async function register(req, res) {
  const { nome, email, senha } = req.body;

  try {
    const senhaHash = await bcrypt.hash(senha, 10);
    await authRepository.createUser({ nome, email, senhaHash });

    return res.status(201).json({ message: "Usuário criado com sucesso!" });
  } catch (error) {
    console.error("Erro ao criar usuário:", error);
    return res.status(400).json({ message: "Erro ao criar usuário." });
  }
}

// Login do usuário
export async function login(req, res) {
  const { email, senha } = req.body;

  try {
    const usuario = await authRepository.findUserByEmail(email);

    if (!usuario) {
      return res.status(401).json({ message: "Usuário não encontrado." });
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(401).json({ message: "Senha inválida." });
    }

    const token = jwt.sign({ id: usuario.id, nome: usuario.nome }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // Coloque true se estiver em produção com HTTPS
      sameSite: "lax",
      maxAge: 2 * 60 * 60 * 1000, // 2 horas
    });

    return res.json({ message: "Login realizado com sucesso!" });
  } catch (error) {
    console.error("Erro no login:", error);
    return res.status(500).json({ message: "Erro interno no servidor." });
  }
}

// Logout do usuário
export function logout(req, res) {
  res.clearCookie("token");
  return res.json({ message: "Logout realizado com sucesso!" });
}

// Perfil do usuário logado
export async function perfil(req, res) {
  const usuarioId = req.user.id;

  try {
    const usuario = await authRepository.findUserById(usuarioId);

    if (!usuario) {
      return res.status(404).json({ message: "Usuário não encontrado." });
    }

    return res.json(usuario);
  } catch (error) {
    console.error("Erro ao buscar perfil:", error);
    return res.status(500).json({ message: "Erro interno no servidor." });
  }
}
