import express from "express";
import { User } from "../types/User";
import fs from "fs";
import path from "path";

const dbPath = path.join(__dirname, "..", "database", "users.json");

function readUsers(): User[] {
  const data = fs.readFileSync(dbPath, "utf8");
  return JSON.parse(data);
}

function writeUsers(users: User[]): void {
  fs.writeFileSync(dbPath, JSON.stringify(users, null, 2));
}

export const UserController = {
  
  list(req: express.Request, res: express.Response) {
    const users = readUsers();
    res.json(users);
  },

  create(req: express.Request, res: express.Response) {
    const users = readUsers();
    const { login, senha } = req.body;

    const newUser: User = {
      id: users.length ? users[users.length - 1].id + 1 : 1,
      login,
      senha
    };

    users.push(newUser);
    writeUsers(users);

    res.json(newUser);
  },

  update(req: Request, res: Response) {
    const users = readUsers();
    const { id } = req.params;
    const { login, senha } = req.body;

    const index = users.findIndex(u => u.id === Number(id));
    if (index === -1) return res.status(404).json({ error: "Usuário não encontrado" });

    users[index] = { id: Number(id), login, senha };
    writeUsers(users);

    res.json(users[index]);
  },

  delete(req: express.Request, res: express.Response) {
    const users = readUsers();
    const { id } = req.params;

    const newList = users.filter(u => u.id !== Number(id));
    writeUsers(newList);

    res.json({ message: "Usuário removido" });
  }

};
