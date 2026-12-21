<!-- nav:start -->

[English](../../case-studies.md) · **Português** · [Español](../es/case-studies.md) · [日本語](../ja/case-studies.md) · [简体中文](../zh-CN/case-studies.md)

<!-- nav:end -->

# Exemplos de pull request: 18 estudos de caso reais

Estes exemplos de pull request foram todos aceitos, e cada um tem o link do original para você ler o diff e a conversa inteira. Eles cobrem correções, recursos, documentação, testes, tipos e desempenho.

Cada afirmação vem do próprio pull request. Quando não houve discussão na revisão, o texto diz isso. O tipo indica o efeito da mudança: o que está marcado como perf usou o prefixo fix no título.

## Todos os casos

| Caso | Tipo | Projeto | Tamanho |
| --- | --- | --- | --- |
| [Ordenar breakpoints com decimais no Tailwind CSS](#tailwind-decimals) | `fix` | tailwindcss | +76 / -1 |
| [Opções de início assíncronas para clientes de linguagem](#lsp-async-options) | `feat` | vscode-languageserver-node | +564 / -15 |
| [Sete links mortos no papers-we-love](#papers-links) | `docs` | papers-we-love | +7 / -7 |
| [Inteiros grandes alterados no caminho até o banco](#pandas-int64) | `fix` | aws-sdk-pandas | +24 / -1 |
| [Uma opção nova para uma regra de lint do Vue](#vue-script-setup) | `feat` | eslint-plugin-vue | +136 / -4 |
| [Arquivos gravados duas vezes no disco no Rsbuild](#rsbuild-double-write) | `perf` | rsbuild | +24 / -1 |
| [Remover um listener adicionado com once() no Puppeteer](#puppeteer-off-once) | `fix` | puppeteer | +166 / -9 |
| [Depurar só o processo certo no VS Code](#debugger-smart-attach) | `feat` | vscode-js-debug | +58 / -5 |
| [Um script de testes que escondia as próprias falhas](#meteor-exit) | `test` | meteor-base | +1 / -1 |
| [Uma declaração de tipo que faltava no NVIDIA stdexec](#stdexec-deduction) | `types` | stdexec | +10 / -0 |
| [Ganchos de mensagem para uma biblioteca JSON RPC](#lsp-message-hooks) | `feat` | vscode-languageserver-node | +675 / -12 |
| [Uma frase que faltava no curso de Rust do Google](#rust-course-path) | `docs` | comprehensive-rust | +4 / -1 |
| [Formatar números grandes no Mozilla Rhino](#rhino-bigint-locale) | `fix` | rhino | +144 / -6 |
| [Listar testes por padrão no Google Mobly](#mobly-regex) | `feat` | mobly | +47 / -2 |
| [Testes que quebravam o build na Valve](#fossilize-tests) | `test` | Fossilize | +10 / -8 |
| [Um tipo errado na documentação da API do Discord](#discord-team-user) | `docs` | discord-api-docs | +6 / -6 |
| [Deixar o Python em dia com o JavaScript no BudouX](#budoux-separators) | `feat` | budoux | +11 / -0 |
| [Um 404 silencioso no nmos-cpp da Sony](#nmos-logging) | `fix` | nmos-cpp | +7 / -0 |

<a id="tailwind-decimals"></a>

## Ordenar breakpoints com decimais no Tailwind CSS

[tailwindlabs/tailwindcss #20512](https://github.com/tailwindlabs/tailwindcss/pull/20512) · `fix` · +76 / -1

- **Problema:** Breakpoints como `40.25rem` e `40.5rem` eram comparados com `parseInt`, então contavam como iguais. O menor podia ser escrito depois na folha de estilos e vencer.
- **Mudança:** A comparação usa `parseFloat`. Uma linha de código.
- **Prova:** Um teste que ordena quatro breakpoints decimais. Ele falha sem a mudança. A suíte completa do pacote foi executada e o resultado foi escrito na descrição.
- **Revisão:** Uma revisão automática notou que container queries eram citadas no changelog, mas não testadas. Um segundo teste foi enviado poucos minutos depois. Um mantenedor aprovou no mesmo dia.
- **Lição:** Se você diz que a mudança cobre dois casos, teste os dois.

<a id="lsp-async-options"></a>

## Opções de início assíncronas para clientes de linguagem

[microsoft/vscode-languageserver-node #1958](https://github.com/microsoft/vscode-languageserver-node/pull/1958) · `feat` · +564 / -15

- **Problema:** Uma extensão podia calcular suas opções de início com uma função, mas, se a função devolvesse uma promise, o servidor recebia `{}` sem nenhum erro. A issue estava aberta desde 2023 com o rótulo help wanted.
- **Mudança:** O cliente agora espera a promise, tanto nas opções quanto em cada recurso que preenche os parâmetros de início. Quando nada é assíncrono, funciona exatamente como antes.
- **Prova:** 441 das 564 linhas adicionadas são testes de integração, incluindo um servidor que fecha enquanto as opções ainda estão pendentes.
- **Revisão:** Uma revisão automática achou uma condição de corrida real: um início antigo podia parar o servidor reiniciado. Foi corrigida com testes. Mais tarde, o mantenedor perguntou por que a mudança era necessária, e a resposta listou APIs concretas que só existem de forma assíncrona.
- **Lição:** Esteja pronto para responder "por que precisamos disso?" com usos reais, mesmo no fim da revisão.

<a id="papers-links"></a>

## Sete links mortos no papers-we-love

[papers-we-love/papers-we-love #905](https://github.com/papers-we-love/papers-we-love/pull/905) · `docs` · +7 / -7

- **Problema:** Sete links para artigos devolviam 404.
- **Mudança:** Cada link foi trocado por uma cópia do mesmo trabalho. Outros dois links mortos não tinham um bom substituto e ficaram de fora, e a descrição disse isso.
- **Prova:** O título e os autores dos artigos foram conferidos na primeira página. Para dois livros, a descrição avisou que só o começo do arquivo tinha sido confirmado.
- **Revisão:** A revisão pediu cópias vivas, de autores e universidades, em vez de versões arquivadas, e sugeriu quais. Todas foram aplicadas, e o merge saiu no dia da abertura, em menos de 19 horas.
- **Lição:** Em documentação, a fonte é o teste. Diga o que você conferiu e o que não conferiu.

<a id="pandas-int64"></a>

## Inteiros grandes alterados no caminho até o banco

[aws/aws-sdk-pandas #3547](https://github.com/aws/aws-sdk-pandas/pull/3547) · `fix` · +24 / -1

- **Problema:** Quando uma tabela só tinha colunas numéricas, os números inteiros eram enviados como decimais. Ids acima de 2 elevado a 53 eram gravados com outro valor, sem nenhum erro.
- **Mudança:** As linhas agora são convertidas sem forçar todas as colunas para um único tipo numérico. Três linhas a mais em uma função usada por cinco módulos de escrita.
- **Prova:** Dois testes que falham antes e passam depois, e uma reprodução com duas linhas de dados na descrição.
- **Revisão:** Uma das execuções de CI informadas pelo mantenedor falhou durante a revisão, e a seguinte passou. Outro commit tratou as diferenças de tempo, e veio a aprovação. Levou 50 dias.
- **Lição:** Procure a função compartilhada. Uma correção na causa consertou cinco módulos.

<a id="vue-script-setup"></a>

## Uma opção nova para uma regra de lint do Vue

[vuejs/eslint-plugin-vue #3149](https://github.com/vuejs/eslint-plugin-vue/pull/3149) · `feat` · +136 / -4

- **Problema:** A regra que exige um nome no componente ignorava componentes escritos com `<script setup>`.
- **Mudança:** Uma opção nova, `checkScriptSetup`, desligada por padrão, como proposto na issue.
- **Prova:** Casos válidos e inválidos para cada forma, documentação e um changeset para as notas da versão.
- **Revisão:** A revisão achou um caso com resultado falso, um componente definido dentro do script, e pediu um exemplo correto na documentação. Os dois entraram em um commit, com um teste que falha sem a mudança. Em uma segunda rodada, uma função auxiliar tinha mudado de nome na branch principal e o código foi atualizado.
- **Lição:** Uma opção nova desligada por padrão é fácil de aceitar. O projeto de ninguém quebra.

<a id="rsbuild-double-write"></a>

## Arquivos gravados duas vezes no disco no Rsbuild

[web-infra-dev/rsbuild #8556](https://github.com/web-infra-dev/rsbuild/pull/8556) · `perf` · +24 / -1

- **Problema:** Com `writeToDisk: true`, o compilador gravava cada arquivo e depois uma segunda etapa gravava o mesmo conteúdo de novo.
- **Mudança:** A segunda gravação é pulada quando o compilador já usa o sistema de arquivos real. O título usou o prefixo fix, mas o efeito é menos trabalho em cada build.
- **Prova:** Um teste novo que falha antes da mudança e uma execução do servidor de desenvolvimento: três arquivos gravados duas vezes antes, uma vez depois.
- **Revisão:** Sem discussão. Foi aprovado e aceito cerca de quatro horas depois de aberto.
- **Lição:** Desempenho não é só benchmark. Contar quantas vezes algo acontece também é prova.

<a id="puppeteer-off-once"></a>

## Remover um listener adicionado com once() no Puppeteer

[puppeteer/puppeteer #15806](https://github.com/puppeteer/puppeteer/pull/15806) · `fix` · +166 / -9

- **Problema:** `page.once('load', handler)` seguido de `page.off('load', handler)` não removia o listener.
- **Mudança:** `once()` agora lembra qual função interna corresponde a cada handler, e `off()` aceita qualquer uma das duas.
- **Prova:** Testes unitários em dois arquivos, incluindo a ordem em que os listeners são removidos.
- **Revisão:** A revisão pediu mudanças duas vezes. Primeiro, por uma sequência que ainda falhava com listeners de requisição. Depois, por um parágrafo desatualizado na descrição, porque a descrição vira a mensagem do commit. Cada ponto foi respondido por número, com o commit.
- **Lição:** Mantenha a descrição atualizada durante a revisão. Pode ser ela que fica no histórico.

<a id="debugger-smart-attach"></a>

## Depurar só o processo certo no VS Code

[microsoft/vscode-js-debug #2443](https://github.com/microsoft/vscode-js-debug/pull/2443) · `feat` · +58 / -5

- **Problema:** Quando um programa era iniciado com `yarn` ou `npm`, o depurador se conectava a todos os processos da cadeia. Existia uma configuração para filtrar, mas só para o terminal integrado.
- **Mudança:** O mesmo filtro pode ser usado nas configurações de execução. Uma lista vazia mantém o comportamento antigo.
- **Prova:** Dois testes de integração: um processo que combina com o filtro é depurado e outro que não combina fica em paz. A documentação das opções e o changelog também foram atualizados.
- **Revisão:** A implementação seguiu as dicas que já estavam na issue. A primeira aprovação veio no dia da abertura, e o merge saiu três dias depois, sem pedidos de mudança.
- **Lição:** Leia a issue inteira. Talvez já esteja escrito ali como o projeto quer a solução.

<a id="meteor-exit"></a>

## Um script de testes que escondia as próprias falhas

[disney/meteor-base #211](https://github.com/disney/meteor-base/pull/211) · `test` · +1 / -1

- **Problema:** Em um script de shell, uma função usava `exit` quando um teste falhava. Isso encerrava o script inteiro, então o resumo das falhas nunca aparecia e as outras versões não eram testadas.
- **Mudança:** `exit` virou `return`. Uma palavra.
- **Prova:** O script não tinha testes, então foi executado com versões falsas e pequenas de `docker`, `curl`, `npm` e `node`. A saída de antes e a de depois estão na descrição.
- **Revisão:** Sem discussão. Entrou cerca de um mês depois.
- **Lição:** Não ter testes não é desculpa. Simule as ferramentas em volta do código e mostre as duas saídas.

<a id="stdexec-deduction"></a>

## Uma declaração de tipo que faltava no NVIDIA stdexec

[NVIDIA/stdexec #2289](https://github.com/NVIDIA/stdexec/pull/2289) · `types` · +10 / -0

- **Problema:** O padrão C++ declara um guia de dedução para `inplace_stop_callback`. A biblioteca não tinha, então código válido não compilava.
- **Mudança:** O guia que faltava, copiado do padrão, logo depois da classe.
- **Prova:** Um teste em tempo de compilação que confere o tipo deduzido. A descrição também diz qual arquivo não pôde ser compilado localmente, por causa de um erro do compilador que também acontece na main.
- **Revisão:** Um mantenedor precisou iniciar o CI manualmente, por ser alguém novo no projeto. Depois veio a aprovação e o merge.
- **Lição:** Para tipos, a especificação é o melhor argumento. Coloque o link da seção exata.

<a id="lsp-message-hooks"></a>

## Ganchos de mensagem para uma biblioteca JSON RPC

[microsoft/vscode-languageserver-node #1925](https://github.com/microsoft/vscode-languageserver-node/pull/1925) · `feat` · +675 / -12

- **Problema:** Quem usava `vscode-jsonrpc` podia ver as mensagens que recebia, mas não alterar as que enviava. A issue precisava disso para rastreamento.
- **Mudança:** Dois ganchos novos, um para mensagens de saída e outro para as de entrada. As estratégias que já existiam funcionam como antes.
- **Prova:** 522 linhas a mais de testes, sobre ordem, cancelamento e erros.
- **Revisão:** O mantenedor deixou comentários detalhados, e todos foram respondidos em uma rodada. Semanas depois, questionou o próprio desenho: o gancho de saída precisava ser assíncrono? Ele passou a ser síncrono, e o código que mantinha a ordem das mensagens pendentes foi removido.
- **Lição:** O melhor comentário da revisão pode ser o que pede para você apagar a sua parte mais esperta.

<a id="rust-course-path"></a>

## Uma frase que faltava no curso de Rust do Google

[google/comprehensive-rust #3286](https://github.com/google/comprehensive-rust/pull/3286) · `docs` · +4 / -1

- **Problema:** Os slides mandavam rodar `cargo embed`, mas não diziam em qual pasta.
- **Mudança:** Três linhas a mais nas notas de quem apresenta, com o caminho.
- **Prova:** O caminho foi conferido no repositório: os arquivos de configuração necessários estão lá.
- **Revisão:** Sem discussão. Esperou mais de dois meses e foi aprovado e aceito no mesmo dia.
- **Lição:** Um caminho que falta é um problema real. Mudanças pequenas em documentação podem esperar muito, e isso não é um não.

<a id="rhino-bigint-locale"></a>

## Formatar números grandes no Mozilla Rhino

[mozilla/rhino #2534](https://github.com/mozilla/rhino/pull/2534) · `fix` · +144 / -6

- **Problema:** `(1234n).toLocaleString('en-US')` falhava, porque o idioma era lido como base numérica.
- **Mudança:** O método ganhou sua própria implementação, seguindo a especificação.
- **Prova:** Testes inspirados nos que já existiam para números comuns e um teste da suíte oficial de JavaScript que passou a funcionar.
- **Revisão:** Uma pessoa da revisão gostou da correção e sugeriu aceitar também nomes de idioma, como já acontecia com números comuns. O autor moveu a parte comum para uma função auxiliar, e os dois usam o mesmo código.
- **Lição:** Se o projeto já resolveu o mesmo problema ao lado, siga aquela solução.

<a id="mobly-regex"></a>

## Listar testes por padrão no Google Mobly

[google/mobly #1076](https://github.com/google/mobly/pull/1076) · `feat` · +47 / -2

- **Problema:** Seletores como `re:test_.*` funcionavam ao rodar os testes e falhavam ao listar. Os dois recursos tinham sido criados separadamente.
- **Mudança:** A listagem agora expande o padrão com a mesma regra usada na execução.
- **Prova:** Dois testes que falham antes, e um terceiro que passa antes e depois e protege a mensagem de erro.
- **Revisão:** A aprovação observou que a mudança combina com o comportamento existente. O merge saiu quatro semanas depois da abertura.
- **Lição:** Dois recursos que nunca se encontraram são um bom lugar para procurar trabalho.

<a id="fossilize-tests"></a>

## Testes que quebravam o build na Valve

[ValveSoftware/Fossilize #315](https://github.com/ValveSoftware/Fossilize/pull/315) · `test` · +10 / -8

- **Problema:** Dois testes precisavam de uma biblioteca que só existe com uma opção ligada. Com a opção desligada, o projeto não compilava.
- **Mudança:** Os dois testes agora ficam dentro de uma condição para essa opção.
- **Prova:** O projeto foi compilado nas duas configurações, e os testes passaram em cada uma.
- **Revisão:** Sem discussão. Entrou cinco minutos depois de aberto.
- **Lição:** Experimente as opções de build que ninguém usa. Depois diga exatamente quais você testou.

<a id="discord-team-user"></a>

## Um tipo errado na documentação da API do Discord

[discord/discord-api-docs #8626](https://github.com/discord/discord-api-docs/pull/8626) · `docs` · +6 / -6

- **Problema:** A documentação dizia que um membro de equipe tem um objeto de usuário parcial. A API devolve um completo.
- **Mudança:** Uma linha da tabela. O resto do diff é o realinhamento da tabela, e a descrição explica isso.
- **Prova:** O esquema oficial da API, que já descrevia o objeto completo.
- **Revisão:** Aprovado com um agradecimento e aceito cinco dias depois de aberto.
- **Lição:** Se o diff parece maior que a mudança, explique o motivo antes que alguém pergunte.

<a id="budoux-separators"></a>

## Deixar o Python em dia com o JavaScript no BudouX

[google/budoux #1457](https://github.com/google/budoux/pull/1457) · `feat` · +11 / -0

- **Problema:** O BudouX decide onde um texto em japonês pode quebrar. A versão em JavaScript respeitava as quebras que já estavam no texto. A versão em Python adicionava de novo.
- **Mudança:** A versão em Python agora pula essas posições. Quatro linhas de código e um teste.
- **Prova:** Um teste que falha antes e passa depois, e um exemplo com as duas saídas na descrição.
- **Revisão:** Sem discussão. Foi aprovado e aceito em menos de uma hora.
- **Lição:** Duas versões da mesma biblioteca são um mapa do trabalho que falta.

<a id="nmos-logging"></a>

## Um 404 silencioso no nmos-cpp da Sony

[sony/nmos-cpp #524](https://github.com/sony/nmos-cpp/pull/524) · `fix` · +7 / -0

- **Problema:** Quando um item de uma requisição em lote não era encontrado, a resposta dizia isso, mas o log não. Era difícil saber o que tinha falhado.
- **Mudança:** Uma linha de log para itens não encontrados ou em conflito.
- **Prova:** A mudança segue a forma como os casos vizinhos são registrados. Não há teste novo, só sete linhas a mais.
- **Revisão:** Duas pessoas da revisão tinham visões diferentes sobre onde registrar e em qual nível. O autor mudou o lugar duas vezes, ofereceu as duas opções e esperou uma decisão. Uma delas notou que as verificações nunca tinham rodado, porque uma primeira contribuição precisa de aprovação.
- **Lição:** Quando a revisão não concorda entre si, ofereça as duas versões e deixe que escolham.

Quer fazer o mesmo? Comece por [como encontrar issues para contribuir](guide/02-find-issues-to-work-on.md) e deixe o [checklist](checklist.md) aberto.

> Leia dez pull requests aceitos em um projeto antes de escrever o seu primeiro ali.

<!-- next:start -->

Anterior: [Construir reputação](guide/10-build-an-open-source-reputation.md) · Próximo: [Checklist](checklist.md)

<!-- next:end -->
