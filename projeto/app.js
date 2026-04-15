


const express = require("express");
const { listarProdutos } = require("./produtos");

const app = express();

app.get("/produtos", (req, res) => {
  const lista = listarProdutos();
  res.json(lista);
});

module.exports = app;