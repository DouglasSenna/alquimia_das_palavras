import * as clienteRepository from "../repositories/clienteRepository.js";

// Buscar todos os clientes
export async function getAllClientes(req, res) {
  try {
    const clientes = await clienteRepository.findAllClientes();
    return res.json(clientes);
  } catch (error) {
    console.error("Erro ao buscar clientes:", error);
    return res.status(500).json({ message: "Erro ao buscar clientes." });
  }
}

// Buscar cliente por ID
export async function getClienteById(req, res) {
  const { id } = req.params;

  try {
    const cliente = await clienteRepository.findClienteById(id);

    if (!cliente) {
      return res.status(404).json({ message: "Cliente não encontrado." });
    }

    return res.json(cliente);
  } catch (error) {
    console.error("Erro ao buscar cliente:", error);
    return res.status(500).json({ message: "Erro ao buscar cliente." });
  }
}

// Criar novo cliente
export async function createCliente(req, res) {
  const { nome, email, telefone } = req.body;

  try {
    const cliente = await clienteRepository.createCliente({
      nome,
      email,
      telefone,
    });
    return res.status(201).json(cliente);
  } catch (error) {
    console.error("Erro ao criar cliente:", error);
    return res.status(400).json({ message: "Erro ao criar cliente." });
  }
}

// Atualizar cliente
export async function updateCliente(req, res) {
  const { id } = req.params;
  const { nome, email, telefone } = req.body;

  try {
    const cliente = await clienteRepository.updateCliente(id, {
      nome,
      email,
      telefone,
    });

    if (!cliente) {
      return res.status(404).json({ message: "Cliente não encontrado." });
    }

    return res.json(cliente);
  } catch (error) {
    console.error("Erro ao atualizar cliente:", error);
    return res.status(400).json({ message: "Erro ao atualizar cliente." });
  }
}

// Deletar cliente
export async function deleteCliente(req, res) {
  const { id } = req.params;

  try {
    const cliente = await clienteRepository.deleteCliente(id);

    if (!cliente) {
      return res.status(404).json({ message: "Cliente não encontrado." });
    }

    return res.json({ message: "Cliente deletado com sucesso!" });
  } catch (error) {
    console.error("Erro ao deletar cliente:", error);
    return res.status(500).json({ message: "Erro ao deletar cliente." });
  }
}
