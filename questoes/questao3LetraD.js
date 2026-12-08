let senhas = ["A1", "A2", "A3"];
senhas.push("A4");
let chamado = senhas.shift();
senhas.shift();
senhas.push("A5");
console.log("Chamado:", chamado);
console.log(senhas);
