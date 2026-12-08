const express = require('express');
const app = express();
app.use(express.json());

let produtos = [
    {nome: "Gabinete ", preco: 500, id: 1},
    {nome: "Mouse ", preco: 100, id: 2},
    {nome: "Teclado ", preco: 150, id: 3},
]

app.get('/produtos', (req, res) => {
    const ordenado = produtos.sort((a, b) => a.preco - b.preco);
    res.status(200).json(ordenado);
});

app.get('/produtos/:id', (req, res) => {
    const id = Number(req.params.id);
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            res.status(200).json(produtos[i]);
            return;
        }
    }
    return res.status(404).json({ message: "Produto não encontrado" });
});

app.post('/produtos', (req, res) => {
    const produtoNovo = {
        id: produtos.length + 1,
        nome: req.body.nome,
        preco: req.body.preco,
        promocao: req.body.preco < 100 ? true : false 
    };
    produtos.push(produtoNovo);
    res.status(201).json(produtoNovo);
});

app.delete('/produtos/:id', (req, res) => {
    const id = Number(req.params.id);

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            const produtoDeletado = produtos.splice(i, 1);
            return res.status(200).json(produtoDeletado);
        }
    }
    return res.status(404).json({ message: "Produto não encontrado" });
})







app.listen(3000, () => {console.log("Servidor rodando na porta http://localhost:3000")}
);