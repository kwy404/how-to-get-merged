<!-- nav:start -->

[English](../../../guide/06-write-a-pull-request-description.md) · [Português](../../pt-BR/guide/06-write-a-pull-request-description.md) · **Español** · [日本語](../../ja/guide/06-write-a-pull-request-description.md) · [简体中文](../../zh-CN/guide/06-write-a-pull-request-description.md)

<!-- nav:end -->

# Cómo escribir la descripción de un pull request

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-06-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-06-light.svg">
  <img src="../../../assets/art/chapter-06-light.svg" alt="Un documento con cuatro secciones encendidas y un cursor escribiendo" width="100%">
</picture>

<!-- art:end -->

Una buena descripción de pull request dice qué estaba mal, por qué ocurría, qué cambiaste y cómo lo demostraste, en ese orden. Quien revisa debería entender el problema antes de abrir el diff.

Hay una plantilla lista para copiar en [plantillas](../templates.md#plantilla-de-descripción-de-pull-request).

## El título

El título se lee en listas, en changelogs y en `git log` dentro de unos años. Di qué cambia para quien lo usa, no qué archivo editaste.

| Antes | Después |
| --- | --- |
| Fix bug | Fix FoldingRange.is checking startLine twice instead of endLine |
| Update fetch.py | fix(fetch): accept float values for data |
| Improve sorting | Sort breakpoint variants with decimal values numerically |

Copia el formato de los últimos diez títulos aceptados. Si dicen `fix(core):`, tú dices `fix(core):`.

```bash
gh pr list -R owner/repo --state merged --limit 10 --json title -q '.[].title'
```

## El cuerpo, en cuatro partes cortas

**1. Qué ocurre.** Una frase y un ejemplo con entrada y salida reales.

**2. Por qué.** La causa, con el nombre de la función. Aquí empieza la confianza, porque demuestra que no parcheaste el síntoma.

**3. Qué cambiaste.** Dos o tres frases. Di también qué no cambiaste, y por qué.

**4. Cómo lo comprobaste.** El test que añadiste, que falla sin el cambio, y los comandos que ejecutaste.

## Antes y después

**Antes:**

```text
Fixed the sorting issue. Tests pass.
```

**Después**, resumido de [un pull request aceptado en Tailwind CSS](https://github.com/tailwindlabs/tailwindcss/pull/20512), en el inglés original:

```text
compareBreakpoints compared values in the same unit with parseInt,
which drops the fractional part, so 40.25rem and 40.5rem were treated
as equal. As a result min-[40.5rem] could be emitted before
min-[40.25rem], and the smaller breakpoint wins in the cascade.

This switches the comparison to parseFloat. Values that were already
sorted correctly are unaffected.

Added a test that fails without the change and passes with it.
```

Cualquiera puede revisar el segundo, incluso sin conocer el archivo.

## Enlaza la issue

`Fixes #123` cierra la issue cuando el pull request entra en la rama por defecto. Usa `Related to #123` cuando resuelvas solo una parte, para que nadie la cierre por accidente.

## Rellena la plantilla que te da el proyecto

Si aparece una plantilla, responde a todas las secciones. No la borres y no marques una casilla de algo que no hiciste. Deja la casilla vacía y explícalo en una línea.

## Di lo que no sabes

"Limité esto a `stalemate`. Puede que otros estados tengan el mismo problema. Puedo añadirlos aquí o en otro pull request, si lo prefieren." Es más o menos lo que decía [un arreglo aceptado en lichess-bot](https://github.com/lichess-bot-devs/lichess-bot/pull/1271). Muestra el límite del cambio y deja la decisión en manos de quien mantiene el proyecto.

Siguiente paso: [responder a la revisión](07-respond-to-code-review.md).

> Escribe la descripción para alguien que tiene cinco minutos y ningún contexto.

<!-- next:start -->

Anterior: [Mantenerlo pequeño](05-keep-pull-requests-small.md) · Siguiente: [Responder a la revisión](07-respond-to-code-review.md)

<!-- next:end -->
