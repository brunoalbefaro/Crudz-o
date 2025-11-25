import express from "express";
import axios from "axios";

export async function buscarCEP(req: express.Request, res: express.Response) {
  const { cep } = req.params;

  try {
    const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
    return res.json(response.data);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar CEP" });
  }
}
