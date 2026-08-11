function buscarProduto(id) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(produtos.find(p => p.id === id));
    }, 300);
  });
}

async function buscarProduto2() {
  const produto = await buscarProduto(2);
  console.log(produto);
}

buscarProduto2();