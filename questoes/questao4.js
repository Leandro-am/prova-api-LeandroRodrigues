const prompt = require("prompt-sync")();
let valor = Number(prompt("Quanto você tem para gastar? "));
let achouProduto = false;

let produtos = [
  { nome: "Camiseta", preco: 45 },
  { nome: "Bermuda", preco: 60 },
  { nome: "Boné", preco: 30 },
  { nome: "Meia", preco: 15 },
];


for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].preco <= valor) {
        console.log(`você pode comprar um(a) ${produtos[i].nome} que custa : R$${produtos[i].preco}`);
        achouProduto = true;
        break;
    }
}
if (!achouProduto) {
    console.log("nenhum produto cabe no seu bolso");
}

