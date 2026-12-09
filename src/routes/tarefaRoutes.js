const express = require("express");
const router = express.Router();
const tarefaController = require("../controllers/tarefaController");
const validarId = require("../middlewares/validarId");

router.get("/", tarefaController.listar);

module.exports = router;
