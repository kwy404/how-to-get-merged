<!-- nav:start -->

[English](../../../guide/03-reproduce-a-bug.md) · **Português** · [Español](../../es/guide/03-reproduce-a-bug.md) · [日本語](../../ja/guide/03-reproduce-a-bug.md) · [简体中文](../../zh-CN/guide/03-reproduce-a-bug.md)

<!-- nav:end -->

# Como reproduzir um bug, passo a passo

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-03-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-03-light.svg">
  <img src="../../../assets/art/chapter-03-light.svg" alt="Um grande emaranhado que diminui até sobrar só uma linha quebrada" width="100%">
</picture>

<!-- art:end -->

Para reproduzir um bug, rode a menor entrada que mostra o resultado errado na branch principal atual e anote o comando exato, a saída exata e o que você esperava. Se você não consegue fazer falhar, não tem como saber que corrigiu.

## Use a branch principal, não a versão publicada

A versão que você instalou pode ter meses. Teste o código que você vai mudar:

```bash
git fetch upstream
git switch -c fix/decimal-breakpoints upstream/main
```

Se o bug sumiu na main, diga isso na issue. Esse comentário também é uma contribuição útil.

## Deixe pequeno

Comece pelo relato e vá tirando coisas até o bug desaparecer. Depois, coloque de volta a última.

**Antes:** "Meu dashboard grava ids errados no banco."

**Depois:**

```python
df = pd.DataFrame({"id": [9007199254740993, 2], "price": [1.5, 2.5]})
list(generate_placeholder_parameter_pairs(df, "%s, %s", 10))
# [('(%s, %s), (%s, %s)', [9007199254740992.0, 1.5, 2.0, 2.5])]
```

Essa é a reprodução real de [uma correção aceita no aws/aws-sdk-pandas](../case-studies.md#pandas-int64). Sem banco, sem dashboard. Duas linhas, e qualquer pessoa vê que o id mudou de 993 para 992.

## Encontre a causa, não só o sintoma

Pergunte por quê até a resposta ser uma linha de código.

1. O id está errado no banco. Por quê?
2. Ele foi enviado como decimal. Por quê?
3. A tabela inteira foi convertida para um único tipo numérico antes de ser dividida em linhas.

Pare no 3. Um remendo no nível 1 ou 2 esconde o problema em um lugar e deixa nos outros. Neste caso, cinco módulos de escrita usavam a mesma função, então uma correção na causa consertou todos.

Dois comandos que acham causas rápido:

```bash
git log -S "parseInt" --oneline -- src/compare.ts   # quando esta linha apareceu?
git bisect start && git bisect bad && git bisect good v2.1.0
```

## Confira se é mesmo um bug

Antes de chamar de bug, procure uma fonte que diga qual é o comportamento certo:

- a documentação do projeto
- uma especificação, como ECMAScript, CSS ou uma RFC
- uma função parecida que faz certo
- um comentário, um tipo ou um teste que mostre a intenção

Se a única fonte é a sua opinião, abra uma issue e pergunte. "Isso me surpreendeu, é intencional?" é uma issue muito boa.

## Escreva o relato enquanto avança

Mantenha uma nota com quatro linhas. Ela vira a primeira metade da [descrição do seu pull request](06-write-a-pull-request-description.md).

```text
Entrada:   cellToChildren('8029fffffffffff', 11)
Resultado: trava, ou outras chamadas falham depois
Esperado:  um erro de memória claro, como em gridDisk
Causa:     saída alocada sem conferir o tamanho
```

Agora transforme a reprodução em [um teste que falha](04-write-a-failing-test-first.md).

> Se você não consegue fazer falhar, não consegue provar que corrigiu.

<!-- next:start -->

Anterior: [Encontrar trabalho de verdade](02-find-issues-to-work-on.md) · Próximo: [Um teste que falha antes](04-write-a-failing-test-first.md)

<!-- next:end -->
