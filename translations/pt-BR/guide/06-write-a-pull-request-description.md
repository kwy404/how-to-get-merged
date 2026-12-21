<!-- nav:start -->

[English](../../../guide/06-write-a-pull-request-description.md) · **Português** · [Español](../../es/guide/06-write-a-pull-request-description.md) · [日本語](../../ja/guide/06-write-a-pull-request-description.md) · [简体中文](../../zh-CN/guide/06-write-a-pull-request-description.md)

<!-- nav:end -->

# Como escrever a descrição de um pull request

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-06-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-06-light.svg">
  <img src="../../../assets/art/chapter-06-light.svg" alt="Um documento com quatro seções acesas e um cursor escrevendo" width="100%">
</picture>

<!-- art:end -->

Uma boa descrição de pull request diz o que estava errado, por que acontecia, o que você mudou e como provou, nessa ordem. Quem revisa deve entender o problema antes de abrir o diff.

Um modelo pronto para copiar está em [modelos](../templates.md#modelo-de-descrição-de-pull-request).

## O título

O título é lido em listas, em changelogs e no `git log` daqui a anos. Diga o que muda para quem usa, não qual arquivo você editou.

| Antes | Depois |
| --- | --- |
| Fix bug | Fix FoldingRange.is checking startLine twice instead of endLine |
| Update fetch.py | fix(fetch): accept float values for data |
| Improve sorting | Sort breakpoint variants with decimal values numerically |

Copie o formato dos últimos dez títulos aceitos. Se eles dizem `fix(core):`, você diz `fix(core):`.

```bash
gh pr list -R owner/repo --state merged --limit 10 --json title -q '.[].title'
```

## O corpo, em quatro partes curtas

**1. O que acontece.** Uma frase e um exemplo com entrada e saída reais.

**2. Por quê.** A causa, com o nome da função. É aqui que a confiança começa, porque mostra que você não remendou o sintoma.

**3. O que você mudou.** Duas ou três frases. Diga também o que você não mudou, e por quê.

**4. Como você conferiu.** O teste que adicionou, que ele falha sem a mudança, e os comandos que rodou.

## Antes e depois

**Antes:**

```text
Fixed the sorting issue. Tests pass.
```

**Depois**, resumido de [um pull request aceito no Tailwind CSS](https://github.com/tailwindlabs/tailwindcss/pull/20512), no inglês original:

```text
compareBreakpoints compared values in the same unit with parseInt,
which drops the fractional part, so 40.25rem and 40.5rem were treated
as equal. As a result min-[40.5rem] could be emitted before
min-[40.25rem], and the smaller breakpoint wins in the cascade.

This switches the comparison to parseFloat. Values that were already
sorted correctly are unaffected.

Added a test that fails without the change and passes with it.
```

Qualquer pessoa consegue revisar o segundo, mesmo sem conhecer o arquivo.

## Vincule a issue

`Fixes #123` fecha a issue quando o pull request entra na branch padrão. Use `Related to #123` quando você resolve só uma parte, para que ninguém a feche por acidente.

## Preencha o modelo que o projeto oferece

Se aparecer um modelo, responda a todas as seções. Não apague nada e não marque uma caixa de algo que você não fez. Deixe a caixa vazia e explique em uma linha.

## Diga o que você não sabe

"Mantive isto só para `stalemate`. Outros estados podem ter o mesmo problema. Posso incluir aqui ou em outro pull request, se preferirem." É mais ou menos o que dizia [uma correção aceita no lichess-bot](https://github.com/lichess-bot-devs/lichess-bot/pull/1271). Isso mostra o limite da mudança e deixa a decisão com quem mantém o projeto.

Próximo passo: [responder à revisão](07-respond-to-code-review.md).

> Escreva a descrição para alguém que tem cinco minutos e nenhum contexto.

<!-- next:start -->

Anterior: [Manter pequeno](05-keep-pull-requests-small.md) · Próximo: [Responder à revisão](07-respond-to-code-review.md)

<!-- next:end -->
