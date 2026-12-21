<!-- nav:start -->

[English](../../glossary.md) · [Português](../pt-BR/glossary.md) · **Español** · [日本語](../ja/glossary.md) · [简体中文](../zh-CN/glossary.md)

<!-- nav:end -->

# Glosario open source: ¿qué significan LGTM, nit y rebase?

LGTM significa "looks good to me", es decir, "a mí me parece bien", y es como quien revisa dice que aprueba un cambio. Un nit es un detalle pequeño que no debería bloquear el merge. Esta página explica las palabras que vas a encontrar en un pull request.

## Palabras de la revisión

| Palabra | Significado |
| --- | --- |
| LGTM | Looks good to me, me parece bien. Una aprobación |
| nit | Un detalle pequeño, normalmente opcional |
| PTAL | Please take another look, échale otro vistazo, por favor |
| WIP | Work in progress, trabajo en curso, aún no está para revisar |
| blocking | Hay que resolverlo antes del merge |
| follow up | Otro pull request, más adelante |
| out of scope | Bueno o malo, no pertenece a este cambio |
| bikeshedding | Un debate largo sobre algo de poco peso |
| superseded | Otro cambio hizo que este ya no sea necesario |
| drive by | Una contribución de alguien que pasa y no se queda |

## Palabras de git y GitHub

| Palabra | Significado |
| --- | --- |
| fork | Tu propia copia del repositorio |
| upstream | El repositorio original del que hiciste el fork |
| branch | Rama, una línea de trabajo separada |
| draft | Un pull request abierto que todavía no está listo |
| rebase | Poner tus commits encima del main más reciente |
| squash | Juntar todos los commits en uno al hacer el merge |
| force push | Reemplazar el historial remoto de tu rama |
| conflict | Dos cambios tocaron las mismas líneas |
| merge queue | Una cola donde los cambios aprobados se prueban uno a uno |

## Palabras de los proyectos

| Palabra | Significado |
| --- | --- |
| maintainer | Mantenedor, la persona que decide qué entra |
| triage | Clasificar issues nuevas: real, duplicada, falta información |
| good first issue | Una tarea marcada como adecuada para quien empieza |
| CI | Integración continua, las comprobaciones automáticas |
| flaky test | Un test que falla a veces, sin relación con tu cambio |
| regression | Algo que funcionaba y dejó de funcionar |
| changelog | La lista de cambios de cada versión |
| changeset | Un archivo pequeño que describe tu cambio para el changelog |
| CLA | Acuerdo de licencia de quien contribuye, se firma una vez |
| DCO | Certificado de origen, una línea `Signed-off-by` en cada commit |
| semver | Números de versión que dicen si una actualización puede romper tu código |
| backport | Llevar un arreglo a una versión más antigua |

Mira estas palabras en uso en los [casos de estudio](case-studies.md) o aprende [cómo responder a una revisión](guide/07-respond-to-code-review.md).

> Nadie nació sabiendo qué es PTAL. Pregunta.

<!-- next:start -->

Anterior: [Plantillas](templates.md) · Siguiente: [Qué no hacer](what-not-to-do.md)

<!-- next:end -->
