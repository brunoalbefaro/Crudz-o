import express from "express";

interface Usuario {
  id: number;
  login: string;
  senha: string;
}

let usuarios: Usuario[] = [
  { id: 1, login: "admin", senha: "1234" }
];

// LISTAR TODOS
export function listarUsuarios(req: express.Request, res: express.Response) {
  res.json(usuarios);
}

// CRIAR USUÁRIO
export function criarUsuario(req: express.Request, res: express.Response) {
  const { id, login, senha } = req.body;

  if (!id || !login || !senha) {
    return res.status(400).json({ erro: "ID, login e senha são obrigatórios." });
  }

  const existe = usuarios.find(u => u.id === Number(id));
  if (existe) {
    return res.status(400).json({ erro: "ID já cadastrado." });
  }

  usuarios.push({ id: Number(id), login, senha });

  return res.json({ mensagem: "Usuário criado com sucesso!" });
}

// APAGAR USUÁRIO
export function apagarUsuario(req: express.Request, res: express.Response) {
  const id = Number(req.params.id);

  const indice = usuarios.findIndex(u => u.id === id);
  if (indice === -1) {
    return res.status(404).json({ erro: "Usuário não encontrado." });
  }

  usuarios.splice(indice, 1);

  return res.json({ mensagem: "Usuário apagado!" });
}
