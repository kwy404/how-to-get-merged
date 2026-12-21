<!-- nav:start -->

[English](../../../guide/09-why-was-my-pull-request-rejected.md) · **Português** · [Español](../../es/guide/09-why-was-my-pull-request-rejected.md) · [日本語](../../ja/guide/09-why-was-my-pull-request-rejected.md) · [简体中文](../../zh-CN/guide/09-why-was-my-pull-request-rejected.md)

<!-- nav:end -->

# Por que meu pull request foi rejeitado?

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-09-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-09-light.svg">
  <img src="../../../assets/art/chapter-09-light.svg" alt="Um caminho que para, e outro que dá a volta e se junta à linha principal" width="100%">
</picture>

<!-- art:end -->

A maioria dos pull requests é fechada por motivos que não são a qualidade do código: outra pessoa corrigiu antes, o projeto queria uma issue antes do código ou o comportamento era intencional. Leia o comentário de fechamento, ache o seu caso na tabela e decida se dá para salvar o trabalho.

## Causas comuns e o que fazer

| Causa | Como aparece | O que fazer |
| --- | --- | --- |
| Já corrigido | "Superseded by #123" | Confira se a outra correção cobre o seu caso, agradeça e siga em frente |
| Sem issue antes | "Please open an issue before a pull request" | Abra uma com a sua reprodução e o link da sua branch |
| Comportamento intencional | "This is not a valid use case" | Pergunte se a documentação pode dizer isso |
| Lugar errado | "This should be fixed in the parser" | Ofereça refazer lá |
| Estreito demais | "One place out of many" | Abra uma issue que mapeie todos os lugares |
| Grande demais ou misturado | "Can you split this?" | Envie a menor parte que já é útil |
| Arquivo gerado ou de terceiros | "This file is overwritten" | Encontre a origem do arquivo |
| Fora do escopo | "We do not want to maintain this" | Publique como plugin ou mantenha o seu fork |
| Sem resposta | Fechado por um robô de inatividade | Veja abaixo |

## Acontece com todo mundo

Em 2026-12-21, o autor deste guia tinha 268 pull requests aceitos em projetos públicos e 37 fechados sem merge. Em pelo menos 12 desses 37, outra mudança tinha corrigido o mesmo problema. Em mais 5, alguém do projeto levou o trabalho para uma mudança própria e manteve o crédito.

Então "fechado" nem sempre quer dizer "recusado". Leia o último comentário antes de ficar mal.

## O que fazer quando ninguém responde

Silêncio é normal. Quem mantém projetos tem emprego, férias e uma fila longa.

1. **Primeiras duas semanas:** espere. Mantenha a branch sem conflitos e as verificações verdes.
2. **Depois de duas ou três semanas:** um comentário curto e educado. Diga que está pronto e pergunte se falta algo.
3. **Um mês depois:** mais um, com informação nova se tiver, como "rebase feito, ainda acontece na 4.2".
4. **Depois disso:** deixe aberto e vá trabalhar em outra coisa. Feche se não quiser mais cuidar dele.

Nunca abra uma segunda cópia para chamar atenção e não escreva para as pessoas em particular. Um texto para copiar está nos [modelos](../templates.md#um-lembrete-educado).

## Como fechar bem

Se o seu pull request deixou de ser necessário, feche você mesmo e diga por quê:

```text
Closing this, since #940 fixed the same problem. I ran the tests from
this branch on main and they pass. Thanks!
```

Em português: fechando, porque o #940 corrigiu o mesmo problema. Rodei os testes desta branch na main e eles passam. Obrigado! Esse comentário poupa alguém de conferir, e as pessoas lembram disso.

## Posso tentar de novo?

Pode, se algo mudou: evidência nova, uma versão menor, uma issue aceita. Coloque o link do pull request antigo e diga o que está diferente. Se a resposta foi um não claro, respeite. Reabrir a mesma discussão não muda a resposta, só muda como o seu próximo pull request vai ser lido.

Para evitar a maior parte desta tabela, leia [o que não fazer](../what-not-to-do.md) e escolha [issues que você consegue provar](02-find-issues-to-work-on.md).

> Fechado é uma resposta sobre uma mudança, não sobre você.

<!-- next:start -->

Anterior: [Lidar com o CI](08-fix-failing-ci-checks.md) · Próximo: [Construir reputação](10-build-an-open-source-reputation.md)

<!-- next:end -->
