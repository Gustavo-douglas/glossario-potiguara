let palavras = [];
let direcao = "pt-tupi";

// Uma imagem de fundo para cada categoria
const imagensCategoria = {
  "natureza": "imagens/categorias/natureza.webp",
  "números": "imagens/categorias/numeros.webp",
  "expressões": "imagens/categorias/expressoes.webp",
  "pessoas": "imagens/categorias/pessoas.webp",
  "corpo": "imagens/categorias/corpo.webp",
  "objetos": "imagens/categorias/objetos.webp",
  "comida": "imagens/categorias/comida.webp",
};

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
      exemplo: (partes[3] || "").replaceAll('"', "").trim(),
      fonte: (partes[4] || "").replaceAll('"', "").trim(),
    };
  });

  mostrarPalavraDoDia();
  mostrarCategorias();
  document.getElementById("rodape").textContent =
    "Feito para a comunidade Potiguara — " + palavras.length + " palavras";
}

function buscar(termo) {
  termo = semAcento(termo.trim().toLowerCase());

  for (const palavra of palavras) {
    if (direcao === "pt-tupi") {
      const significados = palavra.portugues.split(",");
      for (const significado of significados) {
        if (semAcento(significado.trim().toLowerCase()) === termo) {
          return palavra;
        }
      }
    } else {
      if (semAcento(palavra.tupi.toLowerCase()) === termo) {
        return palavra;
      }
    }
  }
  return null;
}

function mostrarResultado() {
  const cartao = document.getElementById("resultado-cartao");
  const termo = campo.value.trim();

  if (!termo) {
    cartao.hidden = true;
    return;
  }

  const palavra = buscar(termo);
  cartao.hidden = false;

  if (!palavra) {
    document.getElementById("resultado-rotulo").textContent = "";
    document.getElementById("resultado").textContent =
      "Essa palavra ainda não foi cadastrada.";
    document.getElementById("resultado").style.fontSize = "24px";
    document.getElementById("resultado-info").textContent = "";
    return;
  }

  document.getElementById("resultado").style.fontSize = "";
  if (direcao === "pt-tupi") {
    document.getElementById("resultado-rotulo").textContent =
      termo.toLowerCase() + " em Tupi é";
    document.getElementById("resultado").textContent = palavra.tupi;
  } else {
    document.getElementById("resultado-rotulo").textContent =
      palavra.tupi + " em Português é";
    document.getElementById("resultado").textContent = palavra.portugues;
  }

  let info = palavra.categoria;
  if (palavra.fonte) {
    info += " · fonte: " + palavra.fonte;
  }
  document.getElementById("resultado-info").textContent = info;
}

function mostrarPalavraDoDia() {
  const hoje = new Date();
  const dias = Math.floor(hoje.getTime() / 86400000);
  const palavra = palavras[dias % palavras.length];

  const cartao = document.getElementById("palavra-do-dia");
  const imagem = imagensCategoria[palavra.categoria] || imagensCategoria["natureza"];
  cartao.style.backgroundImage =
    "linear-gradient(rgba(38,21,11,0.25), rgba(38,21,11,0.55)), url('" + imagem + "')";

  document.getElementById("palavra-dia-tupi").textContent = palavra.tupi;
  document.getElementById("palavra-dia-info").textContent =
    palavra.portugues + " · " + palavra.categoria;
}

function mostrarCategorias() {
  const categorias = [...new Set(palavras.map(function (p) { return p.categoria; }))];
  const lista = document.getElementById("lista-categorias");
  lista.innerHTML = "";

  for (const categoria of categorias) {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.textContent = categoria;
    chip.addEventListener("click", function () {
      const jaEstavaAberta = chip.classList.contains("ativa");
      document.querySelectorAll(".chip").forEach(function (c) {
        c.classList.remove("ativa");
      });
      if (jaEstavaAberta) {
        document.getElementById("palavras-categoria").innerHTML = "";
      } else {
        chip.classList.add("ativa");
        mostrarPalavrasDaCategoria(categoria);
      }
    });
    lista.appendChild(chip);
  }
}

function mostrarPalavrasDaCategoria(categoria) {
  const caixa = document.getElementById("palavras-categoria");
  caixa.innerHTML = "";

  for (const palavra of palavras) {
    if (palavra.categoria === categoria) {
      const item = document.createElement("div");
      item.className = "item-palavra";
      const forte = document.createElement("strong");
      forte.textContent = palavra.tupi;
      item.appendChild(forte);
      item.appendChild(document.createTextNode(" — " + palavra.portugues));
      caixa.appendChild(item);
    }
  }
}

const campo = document.getElementById("campo-busca");
const abaPtTupi = document.getElementById("aba-pt-tupi");
const abaTupiPt = document.getElementById("aba-tupi-pt");

campo.addEventListener("input", mostrarResultado);
document.getElementById("botao-buscar").addEventListener("click", mostrarResultado);

abaPtTupi.addEventListener("click", function () {
  direcao = "pt-tupi";
  abaPtTupi.classList.add("ativa");
  abaTupiPt.classList.remove("ativa");
  mostrarResultado();
});

abaTupiPt.addEventListener("click", function () {
  direcao = "tupi-pt";
  abaTupiPt.classList.add("ativa");
  abaPtTupi.classList.remove("ativa");
  mostrarResultado();
});

document.addEventListener("click", function (evento) {
  if (!evento.target.closest("#categorias")) {
    document.querySelectorAll(".chip").forEach(function (c) {
      c.classList.remove("ativa");
    });
    document.getElementById("palavras-categoria").innerHTML = "";
  }
});

carregarPalavras();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
