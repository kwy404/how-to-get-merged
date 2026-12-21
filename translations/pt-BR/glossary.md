<!-- nav:start -->

[English](../../glossary.md) · **Português** · [Español](../es/glossary.md) · [日本語](../ja/glossary.md) · [简体中文](../zh-CN/glossary.md)

<!-- nav:end -->

# Glossário de open source: o que significam LGTM, nit e rebase?

LGTM quer dizer "looks good to me", algo como "para mim está bom", e é como quem revisa diz que aprova uma mudança. Um nit é um detalhe pequeno que não deveria impedir o merge. Esta página explica as palavras que você vai encontrar em um pull request.

## Palavras da revisão

| Palavra | Significado |
| --- | --- |
| LGTM | Looks good to me, para mim está bom. Uma aprovação |
| nit | Um detalhe pequeno, em geral opcional |
| PTAL | Please take another look, dê mais uma olhada, por favor |
| WIP | Work in progress, trabalho em andamento, ainda não é para revisar |
| blocking | Precisa ser resolvido antes do merge |
| follow up | Um outro pull request, mais tarde |
| out of scope | Bom ou ruim, não pertence a esta mudança |
| bikeshedding | Um debate longo sobre algo de pouco peso |
| superseded | Outra mudança tornou esta desnecessária |
| drive by | Uma contribuição de quem passa e não fica |

## Palavras do git e do GitHub

| Palavra | Significado |
| --- | --- |
| fork | A sua própria cópia do repositório |
| upstream | O repositório original de onde veio o seu fork |
| branch | Uma linha de trabalho separada |
| draft | Um pull request aberto, mas ainda não pronto |
| rebase | Colocar os seus commits em cima da main mais recente |
| squash | Juntar todos os commits em um só no merge |
| force push | Substituir o histórico remoto da sua branch |
| conflict | Duas mudanças mexeram nas mesmas linhas |
| merge queue | Uma fila em que mudanças aprovadas são testadas uma a uma |

## Palavras dos projetos

| Palavra | Significado |
| --- | --- |
| maintainer | Mantenedor, a pessoa que decide o que entra |
| triage | Separar issues novas: real, duplicada, falta informação |
| good first issue | Uma tarefa marcada como boa para quem está começando |
| CI | Integração contínua, as verificações automáticas |
| flaky test | Um teste que falha às vezes, sem relação com a sua mudança |
| regression | Algo que funcionava e deixou de funcionar |
| changelog | A lista de mudanças de cada versão |
| changeset | Um arquivo pequeno que descreve a sua mudança para o changelog |
| CLA | Acordo de licença de quem contribui, assinado uma vez |
| DCO | Certificado de origem, uma linha `Signed-off-by` em cada commit |
| semver | Números de versão que dizem se uma atualização pode quebrar o seu código |
| backport | Levar uma correção para uma versão mais antiga |

Veja as palavras em uso nos [estudos de caso](case-studies.md) ou aprenda [como responder a uma revisão](guide/07-respond-to-code-review.md).

> Ninguém nasceu sabendo o que é PTAL. Pergunte.

<!-- next:start -->

Anterior: [Modelos](templates.md) · Próximo: [O que não fazer](what-not-to-do.md)

<!-- next:end -->
