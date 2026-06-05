const http = require("http");

const alunos = [
  {
    nome: "Maria",
    idade: 18
  },
  {
    nome: "Pedro",
    idade: 20
  }
];

const servidor = http.createServer((req, res) => {

  res.end(JSON.stringify(alunos));

});

servidor.listen(3000);