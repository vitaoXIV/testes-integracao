const produtos = [
  { id: 1, nome: "Notebook", preco: 3000 },
  { id: 2, nome: "Mouse", preco: 50 }
];

function listarProdutos() {
  return produtos;
}

module.exports = { listarProdutos };