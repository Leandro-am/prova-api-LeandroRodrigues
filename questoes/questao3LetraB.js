let remediosPilha = [
    "Paracetamol",
    "Ibuprofeno",
    "Amoxicilina",
    "Omeprazol",
];

for (let i = remediosPilha.length - 1; i >= 0; i--) {
    console.log("Próximo remédio: " + remediosPilha.pop());
}