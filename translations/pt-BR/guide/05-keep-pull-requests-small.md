<!-- nav:start -->

[English](../../../guide/05-keep-pull-requests-small.md) · **Português** · [Español](../../es/guide/05-keep-pull-requests-small.md) · [日本語](../../ja/guide/05-keep-pull-requests-small.md) · [简体中文](../../zh-CN/guide/05-keep-pull-requests-small.md)

<!-- nav:end -->

# Qual o tamanho ideal de um pull request?

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-05-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-05-light.svg">
  <img src="../../../assets/art/chapter-05-light.svg" alt="Um bloco grande dividido em pedaços pequenos, com um deles seguindo em frente" width="100%">
</picture>

<!-- art:end -->

Um pull request deve ter uma mudança que alguém consegue entender em uma única leitura. Nos 268 pull requests aceitos contados aqui, o tamanho mediano é de 21 linhas alteradas em 2 arquivos, com os testes, e 214 deles mudaram 50 linhas ou menos.

Pequeno não é uma regra sobre números. Significa uma ideia só.

## Um pull request, um motivo

Tente descrever a mudança em uma frase sem usar a palavra "e".

- "Ordenar breakpoints decimais como números." Bom.
- "Ordenar breakpoints decimais como números e renomear as funções e atualizar o linter." São três pull requests.

Quando achar um segundo problema no caminho, anote e deixe quieto. Se for importante, cite na descrição. O autor de [uma correção de documentação no papers-we-love](../case-studies.md#papers-links) listou dois links mortos que ficaram de fora, e a revisão concordou que podiam ir em outra mudança.

## Tire o que não pertence à mudança

Leia o seu próprio diff antes de qualquer outra pessoa:

```bash
git diff upstream/main --stat
git diff upstream/main
```

Procure por:

- arquivos que o seu editor reformatou
- um arquivo de lock que mudou sem dependência nova
- prints de depuração e código comentado
- variáveis renomeadas que estavam boas antes

Para voltar um arquivo ao original:

```bash
git restore --source upstream/main -- package-lock.json
```

**Antes:** 14 arquivos, 380 linhas, e a correção está em algum lugar do `utils.ts`.

**Depois:** 2 arquivos, 21 linhas. Uma linha de correção, o resto é o teste.

## Quando a mudança precisa ser grande

Alguns recursos precisam de centenas de linhas. Dois recursos aceitos no `vscode-languageserver-node` adicionaram [564](../case-studies.md#lsp-async-options) e [675](../case-studies.md#lsp-message-hooks) linhas, a maioria de testes. O que permitiu revisar:

- uma issue aberta em que a ideia já tinha sido discutida
- o comportamento existente mantido exatamente igual quando o recurso não é usado
- uma descrição com uma seção de design, e não só uma lista de arquivos
- testes para cada promessa feita nessa seção

Se dá para dividir, divida: primeiro o refactor que não muda nada, depois o comportamento. Avise no primeiro que vem um segundo.

## Commits: arrumados, mas sem sofrimento

Veja como o projeto faz o merge. Se ele usa squash, o histórico de commits não sobrevive, e só o título e a descrição importam. Se ele mantém os commits, dê uma mensagem clara a cada um.

Depois que a revisão começa, prefira adicionar commits a reescrever o histórico. Assim quem revisa vê o que mudou desde a última leitura. Só faça squash se o projeto pedir.

Próximo passo: [escrever a descrição](06-write-a-pull-request-description.md).

> Cada linha que você não muda é uma linha que ninguém precisa revisar.

<!-- next:start -->

Anterior: [Um teste que falha antes](04-write-a-failing-test-first.md) · Próximo: [Escrever o pull request](06-write-a-pull-request-description.md)

<!-- next:end -->
