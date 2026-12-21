<!-- nav:start -->

[English](../../CONTRIBUTING.md) · **Português** · [Español](../es/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [简体中文](../zh-CN/CONTRIBUTING.md)

<!-- nav:end -->

# Como contribuir com este guia

Contribuições são bem-vindas: correções, exemplos melhores, traduções e a sua linha na [lista de primeiros merges](first-merges.md). Mantenha a mudança pequena, explique em duas frases e coloque o link de uma fonte para qualquer fato.

## O que mais ajuda

- um erro em um comando, um link ou uma tradução
- um exemplo mais claro do que o que temos
- uma pergunta que o FAQ não responde
- um idioma novo

## Regras básicas

- **Fatos precisam de fonte.** Toda afirmação sobre um pull request precisa estar visível naquele pull request.
- **Gentileza com as pessoas.** Nada de nomes em exemplos negativos.
- **Palavras simples.** Parágrafos curtos, sem enrolação, sem emoji e sem travessão. O script de verificação procura por isso.
- **Uma mudança por pull request.** Seguimos [o nosso próprio conselho](guide/05-keep-pull-requests-small.md).

## Onde ficam as coisas

| O quê | Onde |
| --- | --- |
| Capítulos | `guide/` e `translations/<idioma>/guide/` |
| README, estudos de caso, menus e texto do FAQ | `_data/i18n/<idioma>.json` |
| Números | `_data/stats.json` |
| Imagens | `assets/art/` |
| Layout do site | `_layouts/`, `_includes/`, `assets/site/` |

`README.md`, `case-studies.md`, `_config.yml` e os blocos entre comentários como `<!-- nav:start -->` são gerados. Edite o arquivo de dados e rode o script:

```bash
python3 scripts/sync.py     # writes the generated parts
python3 scripts/check.py    # links, headings, languages, style
```

Os dois usam só a biblioteca padrão do Python.

## Traduções

Os cinco idiomas têm os mesmos arquivos. Se você mudar o sentido de um texto em um idioma, mude nos outros quando puder. Se não puder, avise no pull request e outra pessoa faz.

Traduza a ideia, não as palavras. Leia em voz alta. Se ninguém falaria assim, reescreva.

## Licença

O texto está sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br). Ao contribuir, você concorda em publicar o seu trabalho com a mesma licença.
