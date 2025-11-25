import express from "express"; 
import { buscarCEP } from "./controllers/CepController.ts";
import { listarUsuarios, criarUsuario, apagarUsuario } from "./apicep.ts";

const router = express.Router();

router.get("/usuarios", listarUsuarios);
router.post("/usuarios", criarUsuario);
router.delete("/usuarios/:id", apagarUsuario);

router.get("/cep/:cep", buscarCEP);

export default router;
