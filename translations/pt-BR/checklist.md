<!-- nav:start -->

[English](../../checklist.md) · **Português** · [Español](../es/checklist.md) · [日本語](../ja/checklist.md) · [简体中文](../zh-CN/checklist.md)

<!-- nav:end -->

# Checklist de pull request

Use este checklist de uma página antes de abrir um pull request. Se você consegue marcar todas as linhas, quem revisa tem o que precisa para dizer sim. Na [versão do site](https://kwy404.github.io/how-to-get-merged/pt-br/checklist/), o seu progresso fica salvo no navegador.

## Antes de escrever código

- [ ] Li o `CONTRIBUTING.md` e o modelo de pull request
- [ ] Procurei a mesma mudança em pull requests e issues, abertos e fechados
- [ ] O problema ainda existe na branch principal atual
- [ ] Existe uma issue ou um sim de alguém do projeto, se for exigido
- [ ] Os testes passam em uma cópia limpa, ou eu sei quais não passam

## A mudança

- [ ] Faz uma coisa só, e consigo dizer qual em uma frase
- [ ] Corrige a causa, não só o sintoma
- [ ] O diff não tem formatação solta, arquivo de lock nem linhas de depuração
- [ ] Consigo explicar cada linha

## A prova

- [ ] Existe um teste que falha sem a mudança e passa com ela
- [ ] Rodei os testes, o linter e a verificação de tipos do projeto
- [ ] Em documentação, coloquei o link da fonte que prova o texto novo

## A descrição

- [ ] O título diz o que muda, no formato que o projeto usa
- [ ] Ela explica o problema, a causa, a mudança e a prova
- [ ] A issue está vinculada com `Fixes` ou `Related to`
- [ ] Ela diz o que eu não testei ou não mudei
- [ ] Segui a política de IA do projeto, se houver

## Depois de abrir

- [ ] Esperei as verificações terminarem e li o primeiro erro, se alguma falhou
- [ ] Tenho tempo para responder à revisão nesta semana

Cada bloco tem um capítulo por trás: [encontrar trabalho](guide/02-find-issues-to-work-on.md), [mudanças pequenas](guide/05-keep-pull-requests-small.md), [testes que falham](guide/04-write-a-failing-test-first.md), [descrições](guide/06-write-a-pull-request-description.md) e [CI](guide/08-fix-failing-ci-checks.md).

> Se precisar pular uma linha, diga qual na descrição.

<!-- next:start -->

Anterior: [Estudos de caso](case-studies.md) · Próximo: [Modelos](templates.md)

<!-- next:end -->
