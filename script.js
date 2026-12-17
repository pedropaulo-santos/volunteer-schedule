// Cultos da semana. dia: 0 = domingo, 3 = quarta
const cultos = [
  { nome: "Quarta à noite", dia: 3, hora: 19, minuto: 30, ordem: 0 },
  { nome: "Domingo de manhã", dia: 0, hora: 9, minuto: 0, ordem: 1 },
  { nome: "Domingo à noite", dia: 0, hora: 18, minuto: 0, ordem: 2 },
];

// Equipe técnica: cada pessoa é um objeto com nome e função
const equipe = [
  { nome: "Mazinho", funcao: "Som" },
  { nome: "Laert", funcao: "Som" },
  { nome: "Lucas C", funcao: "Som" },
  { nome: "Claudio", funcao: "Som" },
  { nome: "Pedro", funcao: "Projeção" },
  { nome: "Davi", funcao: "Projeção" },
  { nome: "Lucas", funcao: "Projeção" },
  { nome: "Luiz", funcao: "Transmissão" },
  { nome: "Pedro", funcao: "Transmissão" },
  { nome: "Marcos", funcao: "Iluminação" },
  { nome: "Gabriel", funcao: "Iluminação" },
];

function proximoCulto(agora) {
  let maisPerto = null;

  for (const culto of cultos) {
    const data = new Date(agora);
    data.setHours(culto.hora, culto.minuto, 0, 0);

    const diasQueFaltam = (culto.dia - agora.getDay() + 7) % 7;
    data.setDate(data.getDate() + diasQueFaltam);

    if (data < agora) {
      data.setDate(data.getDate() + 7);
    }

    if (maisPerto === null || data < maisPerto.data) {
      maisPerto = { nome: culto.nome, data: data, ordem: culto.ordem };
    }
  }

  return maisPerto;
}

 const proximo = proximoCulto(new Date());
const data = proximo.data.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
const hora = proximo.data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
document.getElementById("proximo-culto").textContent = `${proximo.nome}, ${data} às ${hora}`;

const lista = document.getElementById("lista-equipe");

for (const pessoa of equipe) {
  const item = document.createElement("li");
  item.textContent = `${pessoa.funcao}: ${pessoa.nome}`;
  lista.appendChild(item);
}