<!-- nav:start -->

[English](../../templates.md) · **Português** · [Español](../es/templates.md) · [日本語](../ja/templates.md) · [简体中文](../zh-CN/templates.md)

<!-- nav:end -->

# Modelo de descrição de pull request e mensagens para copiar

Copie o modelo abaixo para o seu pull request e troque cada linha. Se o projeto tem um modelo próprio, use o dele e leve daqui só as ideias. Os textos estão em inglês porque é o idioma da maioria dos projetos, e o sentido de cada um está explicado em português.

## Modelo de descrição de pull request

```markdown
## Problem

<O que acontece, em uma frase.>

<Menor entrada, saída real, saída esperada.>

## Cause

`<function>` in `<file>` does <X>, so <Y>.

## Change

<O que você mudou, em duas ou três frases.>
<O que deixou de fora de propósito, e por quê.>

## How I checked it

- Added `<nome do teste>`. It fails without the change and passes with it.
- Ran `<comando>`: <resultado>.
- Not tested: <o quê, e por quê>.

Fixes #<issue>
```

A ideia por trás de cada parte está em [como escrever a descrição de um pull request](guide/06-write-a-pull-request-description.md).

## Descrição para uma mudança de documentação

```markdown
<Página> says <frase antiga>, but <fonte> shows <frase certa>.

Source: <link para o código, a especificação ou o esquema da API>

I checked <o que você abriu ou rodou>. No other text was changed.
```

## Descrição para um recurso novo

```markdown
Closes #<issue>

## What users can do now

<Uma frase e um exemplo curto.>

## Design

- Default behavior: unchanged, because <motivo>.
- <Decisão>, because <motivo>.
- Not included: <o quê>, because <motivo>.

## Tests and docs

<O que está coberto e onde está documentado.>
```

## Pedir para trabalhar em uma issue

```text
I can reproduce this on main at <commit>. The cause seems to be
<function> in <file>. My plan is to <change> and add a test for
<case>. Does that direction work for you?
```

Diz que você reproduziu na main, onde parece estar a causa, qual é o seu plano com o teste, e pergunta se essa direção serve.

## Um lembrete educado

```text
This is rebased on main and the checks are green. Is there anything
else you need from me before it can be reviewed?
```

Diz que o rebase está feito e tudo está verde, e pergunta se falta algo para a revisão. Mande uma vez, depois de duas ou três semanas.

## Responder a um comentário da revisão

```text
Done in <commit>: <what changed>. Added a test for <case>, it fails
without the change.
```

Feito em tal commit, com o que mudou e um teste que falha sem a mudança.

```text
I kept <X> because <evidence or link>. If you prefer <Y> I can change
it. Which one do you want?
```

Mantive X por tal evidência. Se preferirem Y, eu mudo. Qual vocês querem?

## Fechar o seu próprio pull request

```text
Closing this, since #<number> fixed the same problem. I checked that
my test passes on main. Thanks!
```

Fechando porque outro pull request corrigiu o mesmo problema, e você conferiu que o seu teste passa na main.

Antes de apertar o botão, passe pelo [checklist](checklist.md).

> Um modelo economiza digitação. Não economiza pensamento.

<!-- next:start -->

Anterior: [Checklist](checklist.md) · Próximo: [Glossário](glossary.md)

<!-- next:end -->
