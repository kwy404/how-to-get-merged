<!-- nav:start -->

[English](../../../guide/10-build-an-open-source-reputation.md) · [Português](../../pt-BR/guide/10-build-an-open-source-reputation.md) · **Español** · [日本語](../../ja/guide/10-build-an-open-source-reputation.md) · [简体中文](../../zh-CN/guide/10-build-an-open-source-reputation.md)

<!-- nav:end -->

# Cómo construir reputación en open source

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-10-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-10-light.svg">
  <img src="../../../assets/art/chapter-10-light.svg" alt="Una constelación de commits que crece desde un solo punto" width="100%">
</picture>

<!-- art:end -->

La reputación en open source se construye siendo alguien con quien es fácil trabajar, muchas veces y en lugares donde se ve: cambios pequeños y correctos, descripciones claras y respuestas que llegan. No hay atajos, y los números de tu perfil son un efecto secundario.

## Quédate en pocos sitios

Un segundo pull request al mismo proyecto es más barato para todos. Tú conoces la instalación, el estilo y a la gente. Ellos saben que respondes.

- Elige dos o tres proyectos y vuelve a ellos.
- Sigue la revisión de los pull requests de otras personas. Es un curso gratis sobre lo que quiere el proyecto.
- Después de algunos merges, empieza a ayudar: reproduce informes, responde preguntas, revisa cambios pequeños.

En el recuento que hay detrás de esta guía, un grupo pequeño de proyectos recibió muchos de los merges: mira [la tabla por proyecto](../README.md#pull-requests-aceptados-por-proyecto).

## Haz en público el trabajo que nadie pide

Reproducir un informe antiguo y escribir "sigue ocurriendo en main, aquí hay diez líneas que lo muestran" ayuda más que muchos parches. También ayuda cerrar tu propio pull request cuando ya no hace falta.

## Termina lo que abres

Cada pull request abierto es una promesa de responder. Antes de abrir otro, mira los que ya tienes:

```bash
gh search prs --author @me --state open --sort updated
```

Si hay una revisión esperándote, eso va primero.

## Muestra el trabajo, no el número

En tu perfil o en tu currículum, una línea sobre un cambio real dice más que un total.

**Antes:** "Contribuyo a open source, más de 50 pull requests."

**Después:** "Arreglé una pérdida silenciosa de precisión al escribir enteros grandes en SQL en aws/aws-sdk-pandas (aceptado, enlace)."

Elige tres. Para cada uno, prepárate para explicar el problema, la causa y qué te pidió cambiar la revisión. Es una buena respuesta de entrevista, porque es verdad y el enlace lo demuestra.

## Los números pueden perjudicarte

Muchos pull requests abiertos en poco tiempo parecen spam, aunque cada cambio sea correcto. El autor de esta guía lo aprendió en la práctica, y la historia está en [qué no hacer](../what-not-to-do.md#no-abras-decenas-de-pull-requests-en-un-día). Quienes mantienen proyectos miran tu actividad reciente antes de mirar tu diff.

## Da las gracias, una vez

Cuando aceptan un pull request, basta con un gracias corto. Si alguien mejoró tu cambio, di que lo viste. Si aprendiste algo en la revisión, apúntalo y úsalo en el próximo proyecto.

## Pásalo

Cuando tengas tu primer merge:

- añádelo a la [lista de primeros merges](../first-merges.md), que también es un lugar seguro para practicar
- ayuda a otra persona a abrir el suyo
- arregla ese paso de la instalación que te hizo perder una hora

Encontrarás ejemplos reales de todo esto en los [casos de estudio](../case-studies.md).

> Sé la persona cuyo nombre tranquiliza a quien va a revisar.

<!-- next:start -->

Anterior: [Parado o rechazado](09-why-was-my-pull-request-rejected.md) · Siguiente: [Casos de estudio](../case-studies.md)

<!-- next:end -->
