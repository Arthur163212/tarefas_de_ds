// Exercício 1
let nomes = ["Ana", "Bruno", "Carlos", "Diana", "Eduardo"];
document.getElementById("ex1").textContent = "Primeiro nome: " + nomes[0];

// Exercício 2
let cores = ["vermelho", "azul", "verde", "amarelo"];
document.getElementById("ex2").textContent = "Última cor: " + cores[cores.length - 1];

// Exercício 3
let frutas = ["maçã", "banana", "uva"];
frutas.push("morango");
document.getElementById("ex3").textContent = "Total de itens: " + frutas.length;

// Exercício 4
let numeros = [10, 20, 30, 40, 50];
let texto4 = "";
for (let i = 0; i < numeros.length; i++) {
    texto4 += "numeros[" + i + "] = " + numeros[i] + "\n";
}
document.getElementById("ex4").textContent = texto4.trim();

// Exercício 5
let pessoa = { nome: "Carlos", idade: 28, cidade: "São Paulo" };
document.getElementById("ex5").textContent = "Nome: " + pessoa.nome;

// Exercício 6
pessoa.idade = 35;
document.getElementById("ex6").textContent = JSON.stringify(pessoa, null, 2);

// Exercício 7
pessoa.profissao = "Engenheiro";
document.getElementById("ex7").textContent = JSON.stringify(pessoa, null, 2);

// Exercício 8
let carro = { marca: "Toyota", modelo: "Corolla", ano: 2022, cor: "prata" };
document.getElementById("ex8").textContent = JSON.stringify(carro, null, 2);

// Exercício 9
let alunos = [
    { nome: "Lucas",   nota: 9.5 },
    { nome: "Mariana", nota: 8.0 },
    { nome: "Pedro",   nota: 7.3 }
];
document.getElementById("ex9").textContent = "Nota do primeiro aluno (" + alunos[0].nome + "): " + alunos[0].nota;

// Exercício 10
alunos.push({ nome: "Fernanda", nota: 10.0 });
document.getElementById("ex10").textContent = "Novo aluno adicionado! Total: " + alunos.length;

// Exercício 11
let texto11 = "";
for (let i = 0; i < alunos.length; i++) {
    texto11 += "Aluno " + (i + 1) + ": " + alunos[i].nome + "\n";
}
document.getElementById("ex11").textContent = texto11.trim();