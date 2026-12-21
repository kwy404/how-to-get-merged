<!-- nav:start -->

[English](../../../guide/01-choose-an-open-source-project.md) · **Português** · [Español](../../es/guide/01-choose-an-open-source-project.md) · [日本語](../../ja/guide/01-choose-an-open-source-project.md) · [简体中文](../../zh-CN/guide/01-choose-an-open-source-project.md)

<!-- nav:end -->

# Como escolher um projeto open source para contribuir

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-01-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-01-light.svg">
  <img src="../../../assets/art/chapter-01-light.svg" alt="Uma lupa sobre um campo de pequenos repositórios, com um deles brilhando" width="100%">
</picture>

<!-- art:end -->

Escolha um projeto que você já usa, que aceitou pull requests de gente de fora no último mês e que você consegue compilar e testar na sua máquina. Se faltar uma dessas três coisas, seu primeiro pull request provavelmente vai esperar ou falhar por motivos que não têm nada a ver com o seu código.

## Comece pelo que você já usa

Abra o arquivo de lock de algo em que você trabalha. Cada nome ali é um projeto que tem você entre os usuários, e você já sabe o que ele deveria fazer.

```bash
npm ls --depth=0        # JavaScript
pip list                # Python
cargo tree --depth 1    # Rust
```

Olhe também para as ferramentas em volta do código: o linter, o executor de testes, o site de documentação que você abriu hoje cedo. Quem usa percebe problemas que um visitante nunca vai perceber.

## Veja se o projeto está vivo

Um repositório parado pode estar pronto ou pode estar abandonado. Três verificações levam dois minutos:

1. **Merges recentes.** Abra os pull requests fechados e filtre com `is:pr is:merged sort:updated-desc`. Olhe as datas.
2. **Merges de gente de fora.** Abra cinco pull requests aceitos. Se os cinco forem das mesmas duas pessoas, talvez o trabalho de fora não seja bem-vindo ou nem seja visto.
3. **Respostas.** Abra três pull requests recentes de quem está chegando. Alguém respondeu?

Com o GitHub CLI:

```bash
gh pr list -R owner/repo --state merged --limit 20 \
  --json number,title,author,mergedAt
```

## Leia as regras antes do código

Encontre o `CONTRIBUTING.md`, o modelo de pull request e a parte sobre testes. Eles dizem coisas que você não tem como adivinhar:

- se precisa existir uma issue antes do pull request
- qual é o formato dos commits e dos títulos
- se você precisa assinar um CLA ou incluir uma linha de sign off
- se trabalho feito com ajuda de IA é aceito e como avisar

Alguns projetos fecham qualquer pull request sem issue vinculada, mesmo que esteja correto. Está nas regras, então saber disso é com você. Veja mais em [por que pull requests são rejeitados](09-why-was-my-pull-request-rejected.md).

## Prove que você consegue rodar

Antes de procurar algo para mudar, faça o projeto funcionar sem mudar nada.

```bash
git clone https://github.com/you/repo && cd repo
git remote add upstream https://github.com/owner/repo
# depois, os comandos de instalação e teste do CONTRIBUTING.md
```

Se os testes passam em uma cópia limpa, você tem um ponto de partida. Se falham, anote quais. Você vai precisar dessa lista para mostrar que não foi a sua mudança que os quebrou. E, se as instruções de instalação estiverem erradas, você acabou de achar sua primeira contribuição.

## Projeto grande ou projeto pequeno?

| | Projeto grande | Projeto pequeno |
| --- | --- | --- |
| Revisão | Mais gente, mais regras, mais espera | Uma pessoa, rápido ou nunca |
| Instalação | Muitas vezes pesada | Em geral leve |
| Testes | Rigorosos, o que protege você | Às vezes nenhum |
| Bom para | Uma correção pequena e precisa | Aprender o ciclo completo |

Não existe resposta errada. Os pull requests aceitos por trás deste guia estão em 121 repositórios, dos muito grandes aos mantidos por uma única pessoa.

> Contribua primeiro onde você já é usuário. Você já sabe como é o certo.

<!-- next:start -->

Anterior: [Início](../README.md) · Próximo: [Encontrar trabalho de verdade](02-find-issues-to-work-on.md)

<!-- next:end -->
