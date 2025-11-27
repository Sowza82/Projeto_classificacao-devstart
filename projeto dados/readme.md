.

🏋️‍♂️ Dados dos Atletas – Projeto de Certificação 2 (JavaScript)

Este repositório contém a solução completa do Projeto de Certificação 2 – Dados dos Atletas, parte da trilha de estudos do programa DevStart.
O objetivo é desenvolver uma aplicação em JavaScript capaz de receber informações de atletas, processar dados importantes e exibir resultados com clareza.

📘 Descrição do Projeto

A aplicação utiliza uma classe Atleta, responsável por centralizar todos os atributos e comportamentos relacionados a cada competidor.
Com base nos dados fornecidos (nome, idade, peso, altura e notas), o software calcula:

Categoria do atleta

IMC (Índice de Massa Corporal)

Média válida das notas (modelo do Projeto 1)

No final, o programa imprime todas as informações de maneira organizada.

🧩 Funcionalidades

A classe Atleta possui:

Atributos

nome

idade

peso

altura

notas (array)

Métodos essenciais

calculaCategoria()

calculaIMC()

calculaMediaValida()

obtemNomeAtleta()

obtemIdadeAtleta()

obtemPesoAtleta()

obtemNotasAtleta()

obtemCategoria()

obtemIMC()

obtemMediaValida()

🏷️ Regras de Negócio
Classificação por idade
Idade	Categoria
9–11	Infantil
12–13	Juvenil
14–15	Intermediário
16–30	Adulto
Outras idades	Sem categoria
Cálculo do IMC
IMC = peso / (altura * altura)

Cálculo da média válida

Ordenar as notas

Remover a menor e a maior

Calcular a média do restante

📎 Exemplo de uso
Entrada:
const atleta = new Atleta(
  "Cesar Abascal",
  30,
  80,
  1.70,
  [10, 9.34, 8.42, 10, 7.88]
);

Saída esperada:
Nome: Cesar Abascal
Idade: 30
Peso: 80
Altura: 1.7
Notas: 10,9.34,8.42,10,7.88
Categoria: Adulto
IMC: 27.68166089965398
Média válida: 9.253333333333334

🚀 Como testar o projeto

Você pode testar seu arquivo dados-atletas.js de três formas:

✔️ DEVstart (Recomendado)

Abra qualquer exercício de JavaScript.

Limpe o editor.

Cole seu código.

Execute e verifique o console.

✔️ Console do navegador

Abra o DevTools (F12).

Vá em Console.

Cole o código completo.

✔️ Node.js
node dados-atletas.js

📁 Estrutura do Repositório
📦 dados-atletas
 ┣ 📜 dados-atletas.js
 ┗ 📜 README.md
