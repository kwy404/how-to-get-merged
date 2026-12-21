<!-- nav:start -->

[English](../../../guide/02-find-issues-to-work-on.md) · **Português** · [Español](../../es/guide/02-find-issues-to-work-on.md) · [日本語](../../ja/guide/02-find-issues-to-work-on.md) · [简体中文](../../zh-CN/guide/02-find-issues-to-work-on.md)

<!-- nav:end -->

# Como encontrar issues para contribuir

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-02-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-02-light.svg">
  <img src="../../../assets/art/chapter-02-light.svg" alt="Uma varredura de radar que encontra um ponto aceso entre muitos" width="100%">
</picture>

<!-- art:end -->

As melhores issues para contribuir são as que você consegue reproduzir hoje: um bug que você mesmo encontrou, um relato confirmado sem pull request ou uma página de documentação que está errada. Rótulos como `good first issue` ajudam, mas é para lá que todo mundo está olhando.

## Busque com filtros, não rolando a página

```text
is:issue is:open label:"good first issue" no:assignee -linked:pr
is:issue is:open label:bug -linked:pr sort:updated-desc
is:issue is:open "documentation" in:title -linked:pr
```

`-linked:pr` remove as issues que já têm um pull request ligado a elas. Mesmo assim, abra a issue e leia até o fim: às vezes o último comentário diz "estou cuidando disso".

## Todo tipo de contribuição conta

A maior parte dos pull requests por trás deste guia são correções, mas um projeto precisa de mais do que isso. Veja onde procurar cada tipo.

| Tipo | Onde encontrar | O que facilita aceitar |
| --- | --- | --- |
| fix | Comportamento diferente da documentação, da especificação ou de uma função parecida | Um teste que falha antes e passa depois |
| feat | Uma issue aberta em que alguém do projeto já disse sim para a ideia | Desligado por padrão, documentado, testado |
| docs | Links mortos, tipos errados em tabelas, passos de instalação que faltam | A fonte que prova a versão certa |
| test | Caminhos do código sem cobertura, testes que nunca rodam | O bug que o teste teria pego |
| perf | Trabalho feito duas vezes, leituras ou gravações repetidas | Números de antes e de depois |
| refactor | Só quando pedido em uma issue | Nenhuma mudança de comportamento, e a prova disso |
| types | Declarações que recusam código válido ou aceitam código inválido | Um teste de tipos |
| i18n | Chaves que faltam, telas sem tradução, plurais errados | A leitura de quem fala o idioma |

Refactor merece um aviso. Uma limpeza que ninguém pediu gasta tempo de revisão e não dá nada para o mantenedor verificar. Pergunte antes.

## Quatro lugares onde os bugs reais se escondem

1. **Irmãos.** Se uma biblioteca tem versão em Python e em JavaScript, ou para pandas e para Polars, compare as duas. [Um recurso aceito no google/budoux](../case-studies.md#budoux-separators) levou para o Python o que a versão em JavaScript já fazia.
2. **Linhas copiadas.** No `vscode-languageserver-node`, uma verificação testava `startLine` duas vezes e nunca testava `endLine`. [A correção](https://github.com/microsoft/vscode-languageserver-node/pull/1866) mudou uma palavra e adicionou um teste.
3. **Bordas.** Zero, vazio, negativo, exatamente no limite, um decimal onde o código espera um inteiro.
4. **Documentação contra código.** Uma opção que está documentada e nunca é lida é um bug. No `patroni/patroni`, [uma variável de ambiente estava na documentação e era ignorada pelo código](https://github.com/patroni/patroni/pull/3831).

## Confira se ninguém já fez

```bash
gh pr list -R owner/repo --state all --search "parseInt breakpoint"
gh issue list -R owner/repo --state all --search "breakpoint order"
```

Busque pelo nome da função, pela mensagem de erro e pelo nome do arquivo. Depois olhe a branch principal: o bug pode estar corrigido e só não ter sido lançado. Trabalho duplicado é o motivo mais evitável para um pull request ser fechado.

## Preciso perguntar antes de começar?

- **Bug pequeno e óbvio:** abra o pull request, a não ser que as regras peçam uma issue antes.
- **Recurso ou mudança de comportamento:** comente seu plano na issue e espere um sim.
- **Alguém foi designado há um ano:** pergunte com educação se a pessoa ainda está cuidando disso.

Uma mensagem pronta está nos [modelos](../templates.md#pedir-para-trabalhar-em-uma-issue). Quando tiver um candidato, vá [reproduzir o problema](03-reproduce-a-bug.md).

> A boa issue não é a mais fácil. É a que você consegue provar.

<!-- next:start -->

Anterior: [Escolher um projeto](01-choose-an-open-source-project.md) · Próximo: [Reproduzir o problema](03-reproduce-a-bug.md)

<!-- next:end -->
