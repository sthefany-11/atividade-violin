const produtos = [
  { id: 1, nome: 'Caneta', preco: 2.5 },
  { id: 2, nome: 'Caderno', preco: 25 },
  { id: 3, nome: 'Lapis', preco: 1.2 }
];

const produtosAte5Reais = produtos
  .filter(produto => produto.preco <= 5)
  .map(produto => produto.nome);

console.log(produtosAte5Reais);