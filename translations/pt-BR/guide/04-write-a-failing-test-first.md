<!-- nav:start -->

[English](../../../guide/04-write-a-failing-test-first.md) · **Português** · [Español](../../es/guide/04-write-a-failing-test-first.md) · [日本語](../../ja/guide/04-write-a-failing-test-first.md) · [简体中文](../../zh-CN/guide/04-write-a-failing-test-first.md)

<!-- nav:end -->

# Como escrever um teste que falha primeiro

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-04-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-04-light.svg">
  <img src="../../../assets/art/chapter-04-light.svg" alt="Duas luzes como as de um semáforo, uma com um xis e outra com um visto, ligadas por uma linha" width="100%">
</picture>

<!-- art:end -->

Escreva o teste antes da correção, rode e veja se ele falha pelo motivo que você espera. Depois mude o código e veja o mesmo teste passar. Esse par de resultados, vermelho e depois verde, é o argumento mais forte que um pull request pode ter.

Dos 268 pull requests aceitos contados para este guia, 253 mudaram pelo menos um arquivo de teste.

## O ciclo

```bash
# 1. adicione o teste, sem mexer no código
npx vitest run src/variants.test.ts -t "decimal values"   # tem que FALHAR

# 2. corrija o código
npx vitest run src/variants.test.ts -t "decimal values"   # tem que PASSAR

# 3. rode tudo
npx vitest run
```

Já escreveu a correção? Ainda dá para conferir o teste com honestidade. Volte o código antigo e rode de novo:

```bash
git stash push -- src/variants.ts   # esconde só a correção
npx vitest run src/variants.test.ts # tem que FALHAR
git stash pop
```

Um teste que passa com e sem a sua mudança não prova nada.

## Coloque onde o projeto colocaria

Ache o arquivo de teste da função que você mudou e copie o estilo dos vizinhos: os mesmos nomes, as mesmas funções auxiliares, as mesmas asserções. Não traga uma biblioteca de testes nova. Não crie uma pasta nova.

**Antes:** um `my-fix.test.js` novo, com configuração própria.

**Depois:** mais uma linha na tabela que já existe. O teste inteiro de [uma correção aceita no playwright-python](https://github.com/microsoft/playwright-python/pull/3209) é uma linha:

```python
        ("", ""),
        (1.5, "1.5"),
```

## Teste a borda, não só o exemplo

Um caso mostra o bug. Um segundo caso protege o comportamento que não pode mudar.

- a entrada que falhava
- a entrada mais próxima que já funcionava
- o mesmo caminho na função irmã, se houver

Em [uma correção aceita no Tailwind CSS](../case-studies.md#tailwind-decimals), uma revisão automática notou que container queries tinham um caminho próprio no código. Um segundo teste para esse caminho foi enviado poucos minutos depois.

## E se o projeto não tiver testes?

Então mostre a evidência de outro jeito e diga que fez isso.

- **Scripts de shell:** rode com comandos falsos e pequenos no `PATH` e cole a saída de antes e de depois. Foi assim que [uma correção no disney/meteor-base](../case-studies.md#meteor-exit) mostrou que funcionava.
- **Documentação:** coloque o link da fonte que prova o texto novo.
- **Arquivos de build:** liste as configurações que você compilou.
- **Mudanças visuais:** duas capturas de tela, do mesmo tamanho, antes e depois.

## Só afirme o que você rodou

Escreva o comando exato e o resultado exato. Se não conseguiu rodar parte da suíte, diga qual parte e por quê. "Não consegui rodar os testes de Spark aqui" faz a revisão confiar no resto. Um "todos os testes passam" falso é descoberto pelo CI em dez minutos e custa muito mais caro.

Próximo passo: [manter a mudança pequena](05-keep-pull-requests-small.md).

> Vermelho, depois verde. Todo o resto em um pull request é comentário.

<!-- next:start -->

Anterior: [Reproduzir o problema](03-reproduce-a-bug.md) · Próximo: [Manter pequeno](05-keep-pull-requests-small.md)

<!-- next:end -->
