// 2. O Módulo do Catálogo (produtos.js)
// Este arquivo gerencia o que a loja vende.
// I. Crie um array vazio e privado chamado catalogo.

// II. Crie a função cadastrarProduto(id, nome, preco). Ela deve pegar esses 3 parâmetros,
// montar um objeto e guardar no seu catálogo.

// III. Crie a função listarProdutos(). Ela deve varrer o catálogo e imprimir na tela os
// itens disponíveis. Sinta-se livre para formatar a saída como achar mais bonito.

// IV. Crie a função buscarProdutoPorId(id). A sua missão aqui é encontrar no catálogo o produto
// que tenha esse exato ID e retorná-lo.

// V. Exporte as três funções no final do arquivo.

const catalogo = [];

function cadastrarProduto(id, nome, preco) {
    const produto = {
        id,
        nome,
        preco
    };
    catalogo.push(produto);
}

function listarProdutos() {
    console.log("Produtos disponíveis:");
    catalogo.forEach(produto => {
        console.log(`ID: ${produto.id}, Nome: ${produto.nome}, Preço: R$${produto.preco.toFixed(2)}`);
    });
}

function buscarProdutoPorId(id) {
    return catalogo.find(produto => produto.id === id);
}

module.exports = {
    cadastrarProduto,
    listarProdutos,
    buscarProdutoPorId
};
