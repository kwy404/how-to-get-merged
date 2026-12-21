<!-- nav:start -->

[English](../../../guide/07-respond-to-code-review.md) · **Português** · [Español](../../es/guide/07-respond-to-code-review.md) · [日本語](../../ja/guide/07-respond-to-code-review.md) · [简体中文](../../zh-CN/guide/07-respond-to-code-review.md)

<!-- nav:end -->

# Como responder comentários de code review

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-07-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-07-light.svg">
  <img src="../../../assets/art/chapter-07-light.svg" alt="Dois balões de conversa ligados por uma linha que passa entre eles" width="100%">
</picture>

<!-- art:end -->

Responda a todos os comentários, com uma mudança e o commit que a contém ou com um motivo para não mudar. Faça isso com calma, em uma rodada só, e envie a correção antes de responder que está corrigido.

## A resposta que funciona

Diga o que fez, onde fez e como conferiu.

```text
Done in df52345: components inside <script setup> are now ignored,
with a test for the case you mentioned. The test fails without the change.
```

É quase uma resposta real de [um recurso aceito no eslint-plugin-vue](../case-studies.md#vue-script-setup). Em português: feito no commit tal, os componentes dentro de `<script setup>` agora são ignorados, com um teste para o caso citado, que falha sem a mudança. Quem revisa confere em segundos.

Respostas que dão mais trabalho para quem revisa:

- "Feito." Feito onde?
- "Aqui funciona." O que você rodou?
- silêncio, e um push com dez commits novos

## Quando a revisão tem razão

Agradeça uma vez, corrija e procure o mesmo problema no resto da sua mudança. Se o comentário foi "adicione um teste para X", pergunte a si mesmo o que mais é parecido com X.

Uma revisão também pode pedir mais do que você planejou. Em [uma correção no uber/h3-js](https://github.com/uber/h3-js/pull/239), a revisão aprovou e perguntou se outras cinco funções precisavam da mesma proteção. Precisavam, e o mesmo pull request cobriu todas.

## Quando você não concorda

Traga evidência, não volume: um teste, um link para a especificação, a saída do programa. Depois ofereça uma escolha.

```text
I kept it as an option because the default would start reporting
errors in existing projects. If you prefer it on by default I can
change it. Which one do you want?
```

Em português: mantive como opção porque o padrão passaria a acusar erros em projetos que já existem. Se preferirem ligado por padrão, eu mudo. Qual vocês querem?

O projeto é de quem vai manter o seu código depois que você for embora. Se a pessoa ouviu você e ainda prefere o outro jeito, faça do jeito dela.

## Quando duas pessoas da revisão discordam

Não escolha um lado em silêncio. Resuma as duas opções em duas linhas, diga que pode fazer qualquer uma e pergunte. Em [uma mudança no sony/nmos-cpp](../case-studies.md#nmos-logging), duas pessoas tinham visões diferentes sobre o nível do log. O autor ofereceu as duas versões e implementou a que elas escolheram.

## Quando o próprio desenho é questionado

Dói, e muitas vezes é o comentário mais útil que você vai receber. Em [um recurso no vscode-languageserver-node](../case-studies.md#lsp-message-hooks), o mantenedor perguntou, já no fim da revisão, se o gancho podia ser síncrono. O autor mudou, e uma parte inteira do código que cuidava da ordem deixou de ser necessária.

## Trabalhar a revisão no git

```bash
git fetch upstream
git merge upstream/main     # ou rebase, se o projeto pedir
git push                    # commits pequenos, fáceis de acompanhar
```

- Aceite pelo botão as sugestões que estão exatamente certas, depois faça pull.
- Não faça force push no meio de uma revisão, a não ser que peçam.
- Só marque uma conversa como resolvida se o projeto deixa isso com quem abriu.
- Atualize a descrição quando o comportamento mudar. Ela pode virar a mensagem do commit.

## Revisão automática

Muitos projetos usam robôs de revisão. Trate o robô como um desconhecido cuidadoso: às vezes acerta, às vezes não. Confira a afirmação rodando o código. Se estiver certo, corrija. Se estiver errado, diga por quê em uma linha, porque uma pessoa vai ler depois.

Quando as verificações ficarem vermelhas, veja [por que o CI falha](08-fix-failing-ci-checks.md).

> Uma revisão não é uma nota. É a segunda metade do trabalho.

<!-- next:start -->

Anterior: [Escrever o pull request](06-write-a-pull-request-description.md) · Próximo: [Lidar com o CI](08-fix-failing-ci-checks.md)

<!-- next:end -->
