<!-- nav:start -->

[English](../../../guide/10-build-an-open-source-reputation.md) · **Português** · [Español](../../es/guide/10-build-an-open-source-reputation.md) · [日本語](../../ja/guide/10-build-an-open-source-reputation.md) · [简体中文](../../zh-CN/guide/10-build-an-open-source-reputation.md)

<!-- nav:end -->

# Como construir reputação no open source

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-10-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-10-light.svg">
  <img src="../../../assets/art/chapter-10-light.svg" alt="Uma constelação de commits que cresce a partir de um único ponto" width="100%">
</picture>

<!-- art:end -->

Você constrói reputação no open source sendo uma pessoa fácil de trabalhar, muitas vezes, em lugares onde dá para ver: mudanças pequenas e corretas, descrições claras e respostas que chegam. Não existe atalho, e os números do seu perfil são um efeito colateral.

## Fique em poucos lugares

O segundo pull request no mesmo projeto é mais barato para todo mundo. Você conhece a instalação, o estilo e as pessoas. Elas sabem que você responde.

- Escolha dois ou três projetos e volte a eles.
- Acompanhe a revisão dos pull requests de outras pessoas. É um curso grátis sobre o que o projeto quer.
- Depois de alguns merges, comece a ajudar: reproduza relatos, responda perguntas, revise mudanças pequenas.

Na contagem por trás deste guia, um grupo pequeno de projetos recebeu muitos dos merges: veja [a tabela por projeto](../README.md#pull-requests-aceitos-por-projeto).

## Faça em público o trabalho que ninguém pede

Reproduzir um relato antigo e escrever "ainda acontece na main, aqui estão dez linhas que mostram" ajuda mais do que muitos patches. Fechar o seu próprio pull request quando ele não é mais necessário também.

## Termine o que você abre

Cada pull request aberto é uma promessa de resposta. Antes de abrir outro, olhe os que você já tem:

```bash
gh search prs --author @me --state open --sort updated
```

Se uma revisão está esperando por você, ela vem primeiro.

## Mostre o trabalho, não o número

No perfil ou no currículo, uma linha sobre uma mudança real diz mais do que um total.

**Antes:** "Contribuo com open source, mais de 50 pull requests."

**Depois:** "Corrigi uma perda silenciosa de precisão na gravação de inteiros grandes em SQL no aws/aws-sdk-pandas (aceito, link)."

Escolha três. Para cada um, esteja pronto para explicar o problema, a causa e o que a revisão pediu para mudar. É uma boa resposta de entrevista, porque é verdade e o link prova.

## Números podem atrapalhar

Muitos pull requests abertos em pouco tempo parecem spam, mesmo quando cada mudança está certa. O autor deste guia aprendeu isso na prática, e a história está em [o que não fazer](../what-not-to-do.md#não-abra-dezenas-de-pull-requests-em-um-dia). Quem mantém projetos olha a sua atividade recente antes de olhar o seu diff.

## Agradeça, uma vez

Quando um pull request entra, um obrigado curto basta. Se alguém melhorou a sua mudança, diga que viu. Se você aprendeu algo na revisão, anote e use no próximo projeto.

## Passe adiante

Quando tiver o seu primeiro merge:

- adicione à [lista de primeiros merges](../first-merges.md), que também é um lugar seguro para praticar
- ajude outra pessoa a abrir o dela
- corrija aquele passo da instalação que fez você perder uma hora

Exemplos reais de tudo isso estão nos [estudos de caso](../case-studies.md).

> Seja a pessoa cujo nome tranquiliza quem vai revisar.

<!-- next:start -->

Anterior: [Parado ou rejeitado](09-why-was-my-pull-request-rejected.md) · Próximo: [Estudos de caso](../case-studies.md)

<!-- next:end -->
