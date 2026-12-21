<!-- nav:start -->

[English](../../CONTRIBUTING.md) · [Português](../pt-BR/CONTRIBUTING.md) · **Español** · [日本語](../ja/CONTRIBUTING.md) · [简体中文](../zh-CN/CONTRIBUTING.md)

<!-- nav:end -->

# Cómo contribuir a esta guía

Las contribuciones son bienvenidas: correcciones, mejores ejemplos, traducciones y tu línea en la [lista de primeros merges](first-merges.md). Mantén el cambio pequeño, explícalo en dos frases y enlaza una fuente para cualquier dato.

## Lo que más ayuda

- un error en un comando, un enlace o una traducción
- un ejemplo más claro que el que tenemos
- una pregunta que las preguntas frecuentes no responden
- un idioma nuevo

## Reglas básicas

- **Los datos necesitan una fuente.** Toda afirmación sobre un pull request debe poder verse en ese pull request.
- **Amabilidad con las personas.** Sin nombres en los ejemplos negativos.
- **Palabras sencillas.** Párrafos cortos, sin relleno, sin emojis y sin rayas largas. El script de comprobación lo busca.
- **Un cambio por pull request.** Seguimos [nuestro propio consejo](guide/05-keep-pull-requests-small.md).

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Capítulos | `guide/` y `translations/<idioma>/guide/` |
| README, casos de estudio, menús y preguntas frecuentes | `_data/i18n/<idioma>.json` |
| Números | `_data/stats.json` |
| Imágenes | `assets/art/` |
| Diseño de la web | `_layouts/`, `_includes/`, `assets/site/` |

`README.md`, `case-studies.md`, `_config.yml` y los bloques entre comentarios como `<!-- nav:start -->` son generados. Edita el archivo de datos y ejecuta el script:

```bash
python3 scripts/sync.py     # writes the generated parts
python3 scripts/check.py    # links, headings, languages, style
```

Los dos usan solo la biblioteca estándar de Python.

## Traducciones

Los cinco idiomas tienen los mismos archivos. Si cambias el sentido de un texto en un idioma, cámbialo en los demás cuando puedas. Si no puedes, dilo en el pull request y otra persona lo hará.

Traduce la idea, no las palabras. Léelo en voz alta. Si nadie lo diría así, reescríbelo.

## Licencia

El texto está bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Al contribuir, aceptas publicar tu trabajo con la misma licencia.
