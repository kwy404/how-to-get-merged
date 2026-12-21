<!-- nav:start -->

[English](../../README.md) · **Português** · [Español](../es/README.md) · [日本語](../ja/README.md) · [简体中文](../zh-CN/README.md)

<!-- nav:end -->

# Como ter um pull request aceito

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/art/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/art/banner-light.svg">
  <img src="../../assets/art/banner-light.svg" alt="Uma branch sai da linha principal, passa por quatro verificações e volta com um brilho" width="100%">
</picture>

**Um guia prático sobre como ter um pull request aceito no open source, feito a partir de 268 pull requests que entraram em 121 repositórios públicos. Sem teoria: comandos, exemplos de antes e depois e o que as revisões realmente pediram.**

Contagem de 2026-12-21 pela API de busca do GitHub. [Veja todos](https://github.com/search?q=author%3Akwy404+is%3Apr+is%3Amerged+is%3Apublic+-user%3Akwy404+-user%3Apedrogbraz+-user%3AZeromeia22+-user%3Ahadouken-gamecenter&type=pullrequests).

## Seu primeiro merge em 7 passos

1. **[Escolha um projeto que você já usa](guide/01-choose-an-open-source-project.md).** Você sabe o que ele deveria fazer e percebe quando não faz.
2. **[Encontre um problema que você consegue provar](guide/02-find-issues-to-work-on.md).** Um resultado errado, um link morto, uma opção documentada e ignorada.
3. **[Reproduza na branch principal](guide/03-reproduce-a-bug.md).** A menor entrada, a saída exata e o que você esperava.
4. **[Escreva um teste que falha](guide/04-write-a-failing-test-first.md).** Vermelho antes da correção, verde depois.
5. **[Mude o mínimo possível](guide/05-keep-pull-requests-small.md).** Uma ideia só. A mediana aqui é de 21 linhas, com os testes.
6. **[Explique para quem tem cinco minutos](guide/06-write-a-pull-request-description.md).** Problema, causa, mudança, prova.
7. **[Responda à revisão e fique até o merge](guide/07-respond-to-code-review.md).** Responda a cada comentário e faça o push antes de dizer que está pronto.

Se isso ajudou você, [dê uma estrela ao repositório](https://github.com/kwy404/how-to-get-merged) para que outras pessoas o encontrem.

## O caminho da ideia ao merge

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/art/map-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/art/map-light.svg">
  <img src="../../assets/art/map-light.svg" alt="Mapa do caminho: encontrar, reproduzir, testar, mudar, descrever, revisar e fazer o merge, desenhado como uma linha com sete paradas" width="100%">
</picture>

## Índice

|  | Capítulo | A pergunta que ele responde |
| --- | --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-01-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-01-light.svg"><img src="../../assets/art/icon-01-light.svg" alt="" width="28" height="28"></picture> | [Escolher um projeto](guide/01-choose-an-open-source-project.md) | Como escolher um projeto open source para contribuir |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-02-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-02-light.svg"><img src="../../assets/art/icon-02-light.svg" alt="" width="28" height="28"></picture> | [Encontrar trabalho de verdade](guide/02-find-issues-to-work-on.md) | Como encontrar issues para contribuir |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-03-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-03-light.svg"><img src="../../assets/art/icon-03-light.svg" alt="" width="28" height="28"></picture> | [Reproduzir o problema](guide/03-reproduce-a-bug.md) | Como reproduzir um bug, passo a passo |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-04-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-04-light.svg"><img src="../../assets/art/icon-04-light.svg" alt="" width="28" height="28"></picture> | [Um teste que falha antes](guide/04-write-a-failing-test-first.md) | Como escrever um teste que falha primeiro |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-05-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-05-light.svg"><img src="../../assets/art/icon-05-light.svg" alt="" width="28" height="28"></picture> | [Manter pequeno](guide/05-keep-pull-requests-small.md) | Qual o tamanho ideal de um pull request? |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-06-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-06-light.svg"><img src="../../assets/art/icon-06-light.svg" alt="" width="28" height="28"></picture> | [Escrever o pull request](guide/06-write-a-pull-request-description.md) | Como escrever a descrição de um pull request |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-07-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-07-light.svg"><img src="../../assets/art/icon-07-light.svg" alt="" width="28" height="28"></picture> | [Responder à revisão](guide/07-respond-to-code-review.md) | Como responder comentários de code review |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-08-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-08-light.svg"><img src="../../assets/art/icon-08-light.svg" alt="" width="28" height="28"></picture> | [Lidar com o CI](guide/08-fix-failing-ci-checks.md) | Por que o CI do meu pull request falhou? |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-09-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-09-light.svg"><img src="../../assets/art/icon-09-light.svg" alt="" width="28" height="28"></picture> | [Parado ou rejeitado](guide/09-why-was-my-pull-request-rejected.md) | Por que meu pull request foi rejeitado? |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-10-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-10-light.svg"><img src="../../assets/art/icon-10-light.svg" alt="" width="28" height="28"></picture> | [Construir reputação](guide/10-build-an-open-source-reputation.md) | Como construir reputação no open source |

### Leve com você

- [Estudos de caso](case-studies.md): 18 exemplos de pull requests aceitos: correções, recursos, docs, testes, tipos e desempenho, com a prova, a revisão e a lição.
- [Checklist](checklist.md): Um checklist de pull request em uma página: antes do código, a mudança, a prova, a descrição e o que fazer depois de abrir.
- [Modelos](templates.md): Modelos prontos para copiar: descrição de pull request, mudança em docs, recurso novo, pedido de issue e respostas à revisão.
- [Glossário](glossary.md): O que significam LGTM, nit, PTAL, squash, rebase, CLA e outras palavras de pull requests e code review, em uma linha cada.
- [O que não fazer](what-not-to-do.md): O que não fazer no open source: pull requests demais de uma vez, ruído, caça a erros de digitação, cobranças e duplicatas.
- [Usar IA](using-ai.md): Quando pull requests feitos com ajuda de IA são aceitos, como avisar e o que conferir antes de enviar qualquer linha gerada.
- [Primeiros merges](first-merges.md): Faça sua primeira contribuição open source com um desafio de sete passos e depois adicione seu primeiro merge à lista.
- [Contribuir](CONTRIBUTING.md): Como corrigir, traduzir ou ampliar este guia sobre pull requests: onde ficam os arquivos, as regras e os scripts para rodar.

## Pull requests aceitos por tipo

| Tipo | Aceitos | Exemplo |
| --- | --- | --- |
| `fix` | 254 | [Ordenar breakpoints com decimais no Tailwind CSS](case-studies.md#tailwind-decimals) |
| `feat` | 7 | [Uma opção nova para uma regra de lint do Vue](case-studies.md#vue-script-setup) |
| `docs` | 4 | [Sete links mortos no papers-we-love](case-studies.md#papers-links) |
| `types` | 2 | [Uma declaração de tipo que faltava no NVIDIA stdexec](case-studies.md#stdexec-deduction) |
| `test` | 1 | [Testes que quebravam o build na Valve](case-studies.md#fossilize-tests) |

O tipo é o prefixo usado no título. Os títulos sem prefixo foram classificados pela leitura da mudança. Nenhum rótulo perf, refactor ou i18n aparece na contagem, então o guia explica como fazer esses tipos sem dizer que tem um exemplo.

## Pull requests aceitos por projeto

| Organização | Aceitos | Repositórios |
| --- | --- | --- |
| [google](https://github.com/google) | 40 | [budoux](https://github.com/google/budoux/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [bumble](https://github.com/google/bumble/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [comprehensive-rust](https://github.com/google/comprehensive-rust/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [mobly](https://github.com/google/mobly/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [model-viewer](https://github.com/google/model-viewer/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [sentencepiece](https://github.com/google/sentencepiece/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [wireit](https://github.com/google/wireit/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [web-infra-dev](https://github.com/web-infra-dev) | 25 | [midscene](https://github.com/web-infra-dev/midscene/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [modern.js](https://github.com/web-infra-dev/modern.js/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rsbuild](https://github.com/web-infra-dev/rsbuild/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rsdoctor](https://github.com/web-infra-dev/rsdoctor/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rslib](https://github.com/web-infra-dev/rslib/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rspress](https://github.com/web-infra-dev/rspress/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rstest](https://github.com/web-infra-dev/rstest/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [microsoft](https://github.com/microsoft) | 18 | [debugpy](https://github.com/microsoft/debugpy/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [playwright-python](https://github.com/microsoft/playwright-python/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rushstack](https://github.com/microsoft/rushstack/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [typespec](https://github.com/microsoft/typespec/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-eslint](https://github.com/microsoft/vscode-eslint/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-js-debug](https://github.com/microsoft/vscode-js-debug/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-json-languageservice](https://github.com/microsoft/vscode-json-languageservice/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-languageserver-node](https://github.com/microsoft/vscode-languageserver-node/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-python-environments](https://github.com/microsoft/vscode-python-environments/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [apple](https://github.com/apple) | 11 | [embedding-atlas](https://github.com/apple/embedding-atlas/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [pkl](https://github.com/apple/pkl/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [swift-collections](https://github.com/apple/swift-collections/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [mozilla](https://github.com/mozilla) | 11 | [pdf.js](https://github.com/mozilla/pdf.js/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [pontoon](https://github.com/mozilla/pontoon/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rhino](https://github.com/mozilla/rhino/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [react](https://github.com/react) | 8 | [metro](https://github.com/react/metro/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [yoga](https://github.com/react/yoga/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [uber](https://github.com/uber) | 8 | [h3](https://github.com/uber/h3/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [h3-js](https://github.com/uber/h3-js/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [h3-py](https://github.com/uber/h3-py/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [capitalone](https://github.com/capitalone) | 6 | [datacompy](https://github.com/capitalone/datacompy/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [dgadelha](https://github.com/dgadelha) | 6 | [Portugol-Webstudio](https://github.com/dgadelha/Portugol-Webstudio/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [github](https://github.com/github) | 6 | [gitignore](https://github.com/github/gitignore/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [markdown-toolbar-element](https://github.com/github/markdown-toolbar-element/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [relative-time-element](https://github.com/github/relative-time-element/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [meta](https://github.com/meta) | 6 | [hyperion](https://github.com/meta/hyperion/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [lexical](https://github.com/meta/lexical/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [prophet](https://github.com/meta/prophet/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [zstd](https://github.com/meta/zstd/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [aws](https://github.com/aws) | 5 | [aws-sdk-pandas](https://github.com/aws/aws-sdk-pandas/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [cloudflare](https://github.com/cloudflare) | 5 | [chanfana](https://github.com/cloudflare/chanfana/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [Netflix](https://github.com/Netflix) | 4 | [spectator-py](https://github.com/Netflix/spectator-py/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [nextlevelbuilder](https://github.com/nextlevelbuilder) | 4 | [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [vuejs](https://github.com/vuejs) | 4 | [core](https://github.com/vuejs/core/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [eslint-plugin-vue](https://github.com/vuejs/eslint-plugin-vue/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [router](https://github.com/vuejs/router/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vitepress](https://github.com/vuejs/vitepress/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |

Organizações com quatro ou mais. As outras 64 estão no link acima.

## Perguntas que as pessoas fazem

### Como consigo ter meu primeiro pull request aceito?

Escolha um projeto que você usa, encontre um problema pequeno que você consegue reproduzir, adicione um teste que falha sem a sua mudança e explique o problema e a causa na descrição. Depois, responda à revisão. Os sete passos acima são o caminho inteiro.

### Quanto tempo demora para um pull request ser aceito?

Varia muito. Dos 268 pull requests aceitos contados aqui, 100 entraram em menos de um dia, 186 em menos de uma semana e 26 levaram mais de 30 dias. Esperar duas semanas sem resposta é normal.

### Preciso ser especialista para contribuir com open source?

Não. Você precisa provar uma coisa de cada vez. Muitas mudanças dos estudos de caso têm menos de 30 linhas, e três delas só mexem em documentação.

### Por que ninguém revisa meu pull request?

Em geral porque quem mantém o projeto tem uma fila longa, e não por causa do seu código. Mantenha as verificações verdes, resolva conflitos e mande um comentário educado depois de duas ou três semanas.

### Posso contribuir sem corrigir bugs?

Pode. Documentação, testes, tipos, traduções, recursos que já foram discutidos e a reprodução de relatos antigos contam. Os estudos de caso têm exemplos de vários deles.

### Este guia garante que meu pull request vai ser aceito?

Não. A decisão é de quem mantém o projeto, e 37 pull requests do autor foram fechados sem merge. O guia elimina os motivos que dependem de você.

## Contribua

Achou um erro ou conseguiu seu primeiro merge? Leia [como contribuir](CONTRIBUTING.md) e adicione sua linha à [lista de primeiros merges](first-merges.md). É um primeiro pull request seguro.

## Licença

Texto sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br). Use, traduza, ensine com ele e coloque o link.

<!-- next:start -->

Próximo: [Escolher um projeto](guide/01-choose-an-open-source-project.md)

<!-- next:end -->
