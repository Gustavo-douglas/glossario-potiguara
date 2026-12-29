import unicodedata
import csv
import datetime
import random


glossario = {}
categorias = {}

with open("palavras.csv", encoding="utf-8-sig", newline="") as arquivo:
    for linha in csv.DictReader(arquivo):
        categorias[linha["tupi"]] = linha["categoria"]
        for significado in linha["portugues"].split(","):
            glossario[significado.strip()] = linha["tupi"]


def sem_acento(texto):
    texto = unicodedata.normalize("NFD", texto)
    texto = "".join(letra for letra in texto if not unicodedata.combining(letra))
    return texto


def buscar(palavra):
    palavra = sem_acento(palavra.strip().lower())
    for portugues, tupi in glossario.items():
        if sem_acento(portugues) == palavra:
            return tupi
    return "Essa palavra ainda não foi cadastrada."


def buscar_tupi(palavra):
    palavra = sem_acento(palavra.strip().lower())
    significados = []
    for portugues, tupi in glossario.items():
        if sem_acento(tupi.lower()) == palavra:
            significados.append(portugues)
    if significados:
        return ", ".join(significados)
    return "Essa palavra ainda não foi cadastrada."


def listar_categoria(categoria):
    categoria = sem_acento(categoria.strip().lower()).rstrip("s")
    palavras = []
    for tupi, cat in categorias.items():
        if sem_acento(cat).rstrip("s") == categoria:
            palavras.append(tupi)
    if palavras:
        return ", ".join(palavras)
    return "Essa categoria ainda não tem palavras."


def palavra_do_dia():
    palavras = list(categorias.keys())
    indice = datetime.date.today().toordinal() % len(palavras)
    tupi = palavras[indice]
    return f"{tupi} - {buscar_tupi(tupi)}"


def quiz():
    tupi = random.choice(list(categorias.keys()))
    significados = [pt for pt, tp in glossario.items() if tp == tupi]
    resposta = input(f"O que significa {tupi}? ")
    resposta = sem_acento(resposta.strip().lower())
    for significado in significados:
        if sem_acento(significado) == resposta:
            return f"Acertou! {tupi} significa {', '.join(significados)}."
    return f"Não foi dessa vez. {tupi} significa {', '.join(significados)}."


direcao = input(
    "Português para Tupi (1), Tupi para português (2), listar categoria (3), "
    "palavra do dia (4) ou quiz (5)? "
)

if direcao == "4":
    print(palavra_do_dia())
elif direcao == "5":
    print(quiz())
elif direcao in ("1", "2", "3"):
    palavra = input("Digite a palavra ou a categoria: ")
    if direcao == "1":
        print(buscar(palavra))
    elif direcao == "2":
        print(buscar_tupi(palavra))
    else:
        print(listar_categoria(palavra))
else:
    print("Opção inválida. Digite 1, 2, 3, 4 ou 5.")
