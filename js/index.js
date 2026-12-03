const URL_API = "https://fakestoreapi.com/products";
let listaProdutos = [];

async function buscarProdutos() {
  const containerProdutos = document.getElementById("produtos");

  try {
    const resposta = await fetch(URL_API);

    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

   listaProdutos = await resposta.json();

    exibirProdutos(listaProdutos);
  } catch (error) {
    containerProdutos.textContent =
      "Erro ao carregar produtos. Tente novamente mais tarde.";

    console.error("Erro ao buscar produtos:", error);
  }
}

function exibirProdutos(produtos) {
  const containerProdutos = document.getElementById("produtos");

  containerProdutos.replaceChildren();
  if (produtos.length === 0) {
  containerProdutos.textContent =
    "Nenhum produto encontrado.";

  return;
}

  for (const produto of produtos) {
    const card = criarCardProduto(produto);
    containerProdutos.appendChild(card);
  }
}

function filtrarProdutos() {
  const categoria =
    document.getElementById("categoria").value;

  const textoPesquisa =
    document.getElementById("pesquisa").value
      .trim()
      .toLowerCase();

  const produtosFiltrados = listaProdutos.filter(
    function (produto) {
      const correspondeCategoria =
        categoria === "all" ||
        produto.category === categoria;

      const correspondePesquisa =
        produto.title.toLowerCase().includes(textoPesquisa);

      return correspondeCategoria && correspondePesquisa;
    }
  );

  exibirProdutos(produtosFiltrados);
}

function criarCardProduto(produto) {
  const card = document.createElement("article");
  card.classList.add("card-produto");

const botaoDetalhes = document.createElement("a");
    botaoDetalhes.classList.add("botao-detalhes");
    botaoDetalhes.href = `/html/detalhes.html?id=${produto.id}`;
    botaoDetalhes.textContent = "Ver detalhes";

  const imagem = document.createElement("img");
  imagem.classList.add("imagem-produto");
  imagem.src = produto.image;
  imagem.alt = produto.title;
  imagem.loading = "lazy";

  const titulo = document.createElement("h3");
  titulo.classList.add("titulo-produto");
  titulo.textContent = produto.title;

  const preco = document.createElement("p");
  preco.classList.add("preco-produto");
  preco.textContent = produto.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "USD",
  });

  const botao = document.createElement("button");
  botao.classList.add("botao-carrinho");
  botao.textContent = "Adicionar ao carrinho";

  botao.addEventListener("click", function () {
    adicionarAoCarrinho(produto);
  });

card.append(
  imagem,
  titulo,
  preco,
  botaoDetalhes,
  botao
);

  return card;
}

let quantidadeCarrinho = 0;

function adicionarAoCarrinho(produto) {
  quantidadeCarrinho++;

  const contador = document.getElementById("quantidade-carrinho");
  contador.textContent = quantidadeCarrinho;

  console.log("Produto adicionado:", produto.title);
}

const seletorCategoria =
  document.getElementById("categoria");

seletorCategoria.addEventListener(
  "change",
  filtrarProdutos
);

const campoPesquisa =
  document.getElementById("pesquisa");

campoPesquisa.addEventListener(
  "input",
  filtrarProdutos
);

buscarProdutos();