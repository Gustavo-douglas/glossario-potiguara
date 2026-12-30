let palavras = [];
let direcao = "pt-tupi";

function semAcento(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

async function carregarPalavras() {
  const resposta = await fetch("palavras.csv");
  const texto = await resposta.text();
  const linhas = texto.trim().split("\n").slice(1);

  palavras = linhas.map(function (linha) {
    const partes = linha.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
    return {
      tupi: partes[0].trim(),
      portugues: partes[1].replaceAll('"', "").trim(),
      categoria: partes[2].trim(),
    };
  });

  mostrarPalavraDoDia();
  mostrarCategorias();
}

function buscar(termo) {
  termo = semAcento(termo.trim().toLowerCase());

  for (const palavra of palavras) {
    if (direcao === "pt-tupi") {
      const significados = palavra.portugues.split(",");
      for (const significado of significados) {
        if (semAcento(significado.trim().toLowerCase()) === termo) {
          return palavra.tupi;
        }
      }
    } else {
      if (semAcento(palavra.tupi.toLowerCase()) === termo) {
        return palavra.portugues;
      }
    }
  }
  return "Essa palavra ainda não foi cadastrada.";
}

function mostrarPalavraDoDia() {
  const hoje = new Date();
  const dias = Math.floor(hoje.getTime() / 86400000);
  const palavra = palavras[dias % palavras.length];
  document.getElementById("palavra-dia-texto").textContent =
    palavra.tupi + " - " + palavra.portugues;
}

function mostrarCategorias() {
  const categorias = [...new Set(palavras.map(function (p) { return p.categoria; }))];
  document.getElementById("lista-categorias").textContent = categorias.join(" · ");
}

const campo = document.getElementById("campo-busca");
const resultado = document.getElementById("resultado");
const botao = document.getElementById("botao-direcao");

campo.addEventListener("input", function () {
  resultado.textContent = campo.value ? buscar(campo.value) : "";
});

botao.addEventListener("click", function () {
  direcao = direcao === "pt-tupi" ? "tupi-pt" : "pt-tupi";
  botao.textContent = direcao === "pt-tupi" ? "Português → Tupi" : "Tupi → Português";
  resultado.textContent = campo.value ? buscar(campo.value) : "";
});

carregarPalavras();
