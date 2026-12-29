<p align="center">
  <img src="logo.png" alt="Logo GD — grafismo de colmeia Potiguara com símbolo de código" width="320">
</p>

# Glossário Potiguara

Um glossário digital Tupi ⇄ Português, feito em Python, para ajudar
a estudar a língua Tupi Potiguara fora da sala de aula.

## Por que este projeto existe

Eu sou indígena Potiguara, ex-aluno da Escola Pedro Poti, em Baía
da Traição-PB, onde me formei em 2013, e hoje sou estudante de
Análise e Desenvolvimento de Sistemas. Entendo pouco de Tupi e
estou aprendendo.

A língua da minha comunidade está em processo de revitalização e é
ensinada na escola indígena. Existem materiais produzidos com a
participação de professores e escritores da própria comunidade,
como o livro *Tupi Potiguara Kuapa — Conhecendo a língua Tupi
Potiguara* (Governo da Paraíba, 2023) — mas ele não é repassado aos
alunos nas escolas; quando muito, está na biblioteca.

Este projeto nasce de uma pergunta simples: como estudar a língua
no celular, em casa, fora da sala de aula? A resposta que estou
construindo é este glossário — e, no caminho, aprendo programação
construindo uma ferramenta para a minha comunidade.

## O que ele faz

- **Busca português → Tupi**: digite "sol", receba KUARASY.
- **Busca Tupi → português**: digite "eíra", receba "abelha, mel"
  (todos os significados da palavra).
- **Lista por categoria**: natureza, pessoas, comida, objetos, corpo,
  expressões e números.
- **Cadastro de palavra nova**: pelo próprio programa, com fonte
  registrada e trava contra duplicado.
- **Lista completa**: todas as palavras em ordem alfabética.
- **Palavra do dia**: uma palavra nova a cada dia, a mesma para todo
  mundo que abrir no mesmo dia.
- **Quiz**: o programa sorteia uma palavra e confere a sua resposta.

A busca perdoa o jeito de digitar: maiúscula, espaço sobrando,
falta de acento e singular/plural. "agua" encontra 'Y, "coracao"
encontra NHY'Ã, "pessoa" lista a categoria pessoas.

## Como as palavras entram

As palavras moram no arquivo `palavras.csv`, com tradução, categoria
e **fonte registrada**. A base começou com 22 palavras confirmadas com a comunidade e
cresceu com expressões do dia a dia e numerais do livro *Tupi
Potiguara Kuapa*, validados com a comunidade — hoje são 70 palavras.

Regras do projeto:

- A grafia guardada é a da comunidade e nunca é alterada pelo
  código; toda a limpeza acontece só na comparação durante a busca.
- Cada palavra entra com a fonte de onde veio.
- Conhecimento da comunidade só é publicado com permissão de quem
  o detém.

Cadastrar palavra nova pode ser pelo menu do programa (opção 6)
ou editando uma linha do CSV, sem tocar no código.

## Como rodar

Requer Python 3. Na pasta do projeto:

```bash
python glossario.py
```

O menu pergunta o que você quer fazer: buscar nos dois sentidos,
listar uma categoria, ver a palavra do dia, jogar o quiz, cadastrar
palavra nova ou listar todas. O menu repete até você sair (0).

## Tecnologias e conceitos

Python puro, sem bibliotecas externas: dicionários, funções,
listas, `csv.DictReader`, `unicodedata` para busca sem acento,
`datetime` para a palavra do dia e `random` para o quiz.

## Próximos passos

- Mais palavras em levas validadas com a comunidade: família,
  verbos, corpo e saúde, tempo e cores, escola e tecnologia.
- Banco de dados SQL no lugar do CSV.
- Página simples para celular.
- Áudio de pronúncia gravado com quem fala a língua.

---

Projeto 3 do meu bootcamp de Python, construído em sessões diárias
de estudo. Os projetos anteriores são o
[Organizador de Arquivos](https://github.com/Gustavo-douglas/organizador-arquivos)
e o
[Gerador de Legendas](https://github.com/Gustavo-douglas/gerador-legendas).
