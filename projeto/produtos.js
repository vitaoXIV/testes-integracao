const produtos = [
  { id: 1, nome: "Notebook", preco: 3000 },
  { id: 2, nome: "Mouse", preco: 50 }
];

function listarProdutos() {
  return produtos;
}

function criarProduto (nome, preco) {
  const novoProduto = {nome, preco}
}

module.exports = { listarProdutos };