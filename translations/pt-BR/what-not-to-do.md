<!-- nav:start -->

[English](../../what-not-to-do.md) · **Português** · [Español](../es/what-not-to-do.md) · [日本語](../ja/what-not-to-do.md) · [简体中文](../zh-CN/what-not-to-do.md)

<!-- nav:end -->

# Erros ao contribuir com open source: o que não fazer

Os erros que fazem alguém ser ignorado têm a ver com volume e atenção: pull requests demais de uma vez, mudanças de que ninguém precisa e pressão sobre quem trabalha de graça. Cada um abaixo tem uma opção melhor.

## Não abra dezenas de pull requests em um dia

Este vem do autor do guia. Em dezembro de 2026, ele abriu pull requests em 51 repositórios em 24 horas. Um mantenedor olhou a atividade, reclamou em público e pediu que ele se concentrasse em problemas conhecidos, porque aquele projeto já tinha uma fila longa.

A reclamação foi justa. Do outro lado, uma rajada dessas é igual a spam. Quem mantém o projeto não consegue ver quanto cuidado cada um recebeu. O que se vê é uma pessoa desconhecida que talvez não esteja lá para responder à revisão.

**A lição:** até uma mudança correta pode custar mais atenção do que devolve.

**Faça assim:** poucos pull requests abertos por vez, em projetos que você acompanha, e responda a esses antes de abrir outros.

## Não mande ruído de passagem

Um pull request que só troca uma palavra pela que você prefere, coloca um selo ou põe no `README` o link da sua própria ferramenta é trabalho para quem mantém e ganho para você.

**Faça assim:** pergunte do que o projeto precisa. A lista de issues costuma dizer.

## Não cace espaços em branco e erros de digitação

Corrigir um erro que confunde quem lê é ótimo. Abrir dez pull requests com uma vírgula em cada um para aumentar um número, não. Eventos como o Hacktoberfest têm regras contra isso, e as pessoas lembram dos nomes.

**Faça assim:** leia a página inteira, corrija tudo o que estiver errado nela e mande um pull request.

## Não fique marcando pessoas

Marcar cinco mantenedores, perguntar "alguma novidade?" a cada dois dias ou escrever para o endereço particular de alguém não acelera a revisão.

**Faça assim:** um comentário educado depois de duas ou três semanas. Veja [o que fazer quando ninguém responde](guide/09-why-was-my-pull-request-rejected.md#o-que-fazer-quando-ninguém-responde).

## Não pule a busca

Duas pessoas corrigindo o mesmo bug significa que uma delas trabalhou à toa.

```bash
gh pr list -R owner/repo --state all --search "function name"
```

**Faça assim:** procure nos pull requests abertos e fechados, depois na branch principal, e só então comece.

## Não peça para ficar com tudo

"Por favor, me designem" em oito issues trava oito issues.

**Faça assim:** pegue uma, conte o que descobriu e abra o pull request.

## Não mande código que você não sabe explicar

Se alguém perguntar "por que esta linha?" e você não souber, a revisão acabou. Não importa de onde a linha veio. Veja [como usar IA com honestidade](using-ai.md).

## Não discuta para ganhar

Você pode ter razão e mesmo assim não ter o merge. Quem mantém o projeto escolhe o que quer manter.

**Faça assim:** mostre a evidência uma vez, ofereça uma alternativa, aceite a decisão.

## Não desapareça

Uma revisão aberta sem resposta trava uma correção de que outras pessoas podem precisar.

**Faça assim:** se não puder continuar, avise. "Estou sem tempo para isto, quem quiser pode assumir" é uma boa mensagem.

Antes de enviar qualquer coisa, passe pelo [checklist](checklist.md).

> Atenção é o recurso mais escasso do open source. Gaste como se fosse sua.

<!-- next:start -->

Anterior: [Glossário](glossary.md) · Próximo: [Usar IA](using-ai.md)

<!-- next:end -->
