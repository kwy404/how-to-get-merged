<!-- nav:start -->

[English](../../../guide/08-fix-failing-ci-checks.md) · **Português** · [Español](../../es/guide/08-fix-failing-ci-checks.md) · [日本語](../../ja/guide/08-fix-failing-ci-checks.md) · [简体中文](../../zh-CN/guide/08-fix-failing-ci-checks.md)

<!-- nav:end -->

# Por que o CI do meu pull request falhou?

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-08-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-08-light.svg">
  <img src="../../../assets/art/chapter-08-light.svg" alt="Uma esteira com quatro estações, com uma delas piscando" width="100%">
</picture>

<!-- art:end -->

O CI falha por um de quatro motivos: a sua mudança quebrou algo, o projeto exige um formato ou arquivo que você não incluiu, o teste já estava quebrado na main, ou a verificação precisa de uma permissão que um fork não tem. Abra o log e descubra qual deles é antes de fazer outro push.

## Leia o log a partir do primeiro erro

```bash
gh pr checks                       # quais verificações falharam
gh run view RUN_ID --log-failed    # só as etapas que falharam
```

A última linha costuma dizer "exit code 1", o que não explica nada. Suba até o primeiro erro.

## Os quatro motivos e o que fazer

| O que você vê | Causa provável | O que fazer |
| --- | --- | --- |
| Um teste na área que você mudou | A sua mudança | Rode só esse teste na sua máquina e corrija |
| Lint, formatação, tipos, changelog, título do commit | Uma regra do projeto | Rode o comando do próprio projeto e envie o resultado |
| Um teste em que você nunca mexeu | Quebrado ou instável na main | Confira a main e depois avise, com o link |
| "Waiting for approval" ou nada roda | É a sua primeira contribuição ali | Espere, alguém do projeto precisa aprovar a execução |
| Falta um segredo ou token | A execução vem de um fork | Nada do seu lado, comente uma vez |

## Rode os mesmos comandos na sua máquina

Descubra o que o CI roda de verdade. Está no repositório:

```bash
ls .github/workflows
grep -n "run:" .github/workflows/*.yml
```

Depois rode esses comandos, e não os que você imagina:

```bash
npm run lint && npm run typecheck && npm test
```

## Também está quebrado na main?

Confira antes de dizer.

```bash
git switch --detach upstream/main
npm test -- path/to/failing.test.ts
git switch -
```

Se também falhar lá, escreva uma linha: "Este teste também falha na main em `abc123`, a execução está aqui." Não corrija no mesmo pull request, a não ser que peçam.

## Passa aqui e falha lá

As diferenças de sempre:

- **Sistema operacional.** Caminhos com `\`, fim de linha, nomes de arquivo que só mudam nas maiúsculas.
- **Versão.** O CI pode testar a versão mais antiga suportada, não a sua.
- **Fuso horário e idioma.** Tente `TZ=UTC` e `LANG=C`.
- **Ordem.** Testes que compartilham estado passam sozinhos e falham juntos.

## Não faça push para ver o que acontece

Cada push pode iniciar dezenas de tarefas e mandar notificações para pessoas. Reproduza primeiro, faça push uma vez. Se precisar experimentar, ligue o Actions no seu próprio fork e teste lá.

## Às vezes nada acontece, e tudo bem

Em muitos projetos, as automações de quem contribui pela primeira vez só começam depois de uma aprovação. Em um dos [estudos de caso](../case-studies.md#nmos-logging), uma pessoa da revisão notou que nenhuma verificação tinha rodado exatamente por isso. É uma medida de segurança, não um julgamento sobre você.

Se tudo está verde e ninguém aparece, leia [o que fazer com um pull request parado](09-why-was-my-pull-request-rejected.md#o-que-fazer-quando-ninguém-responde).

> Leia o primeiro erro, não a última linha.

<!-- next:start -->

Anterior: [Responder à revisão](07-respond-to-code-review.md) · Próximo: [Parado ou rejeitado](09-why-was-my-pull-request-rejected.md)

<!-- next:end -->
