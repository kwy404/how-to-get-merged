<!-- nav:start -->

[English](../../../guide/09-why-was-my-pull-request-rejected.md) · [Português](../../pt-BR/guide/09-why-was-my-pull-request-rejected.md) · **Español** · [日本語](../../ja/guide/09-why-was-my-pull-request-rejected.md) · [简体中文](../../zh-CN/guide/09-why-was-my-pull-request-rejected.md)

<!-- nav:end -->

# ¿Por qué rechazaron mi pull request?

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-09-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-09-light.svg">
  <img src="../../../assets/art/chapter-09-light.svg" alt="Una rama que se detiene, y otra que da un rodeo y se une a la línea principal" width="100%">
</picture>

<!-- art:end -->

La mayoría de los pull requests se cierran por motivos que no son la calidad del código: otra persona lo arregló antes, el proyecto quería una issue antes del código o el comportamiento era intencional. Lee el comentario de cierre, busca tu caso en la tabla y decide si el trabajo se puede salvar.

## Causas habituales y qué hacer

| Causa | Cómo se ve | Qué hacer |
| --- | --- | --- |
| Ya estaba arreglado | "Superseded by #123" | Comprueba que ese arreglo cubre tu caso, da las gracias y sigue adelante |
| Faltaba una issue | "Please open an issue before a pull request" | Ábrela con tu reproducción y enlaza tu rama |
| Comportamiento intencional | "This is not a valid use case" | Pregunta si la documentación podría decirlo |
| Lugar equivocado | "This should be fixed in the parser" | Ofrece rehacerlo allí |
| Demasiado estrecho | "One place out of many" | Abre una issue que recoja todos los lugares |
| Demasiado grande o mezclado | "Can you split this?" | Envía la parte más pequeña que ya sea útil |
| Archivo generado o de terceros | "This file is overwritten" | Busca el origen del archivo |
| Fuera de alcance | "We do not want to maintain this" | Publícalo como plugin o mantén tu fork |
| Sin respuesta | Cerrado por un bot de inactividad | Mira más abajo |

## Le pasa a todo el mundo

El 2026-12-21, el autor de esta guía tenía 268 pull requests aceptados en proyectos públicos y 37 cerrados sin merge. En al menos 12 de esos 37, otro cambio había arreglado el mismo problema. En otros 5, alguien del proyecto llevó el trabajo a su propio cambio y mantuvo el crédito.

Así que "cerrado" no siempre significa "rechazado". Lee el último comentario antes de sentirte mal.

## Qué hacer cuando nadie responde

El silencio es normal. Quienes mantienen proyectos tienen trabajo, vacaciones y una cola larga.

1. **Primeras dos semanas:** espera. Mantén la rama sin conflictos y las comprobaciones en verde.
2. **Después de dos o tres semanas:** un comentario corto y amable. Di que está listo y pregunta si falta algo.
3. **Un mes más tarde:** otro más, con información nueva si la tienes, como "rebase hecho, sigue ocurriendo en la 4.2".
4. **Después de eso:** déjalo abierto y trabaja en otra cosa. Ciérralo si ya no quieres mantenerlo.

Nunca abras una segunda copia para llamar la atención ni escribas a la gente en privado. Hay un texto para copiar en las [plantillas](../templates.md#un-recordatorio-amable).

## Cómo cerrarlo bien

Si tu pull request dejó de ser necesario, ciérralo tú y di por qué:

```text
Closing this, since #940 fixed the same problem. I ran the tests from
this branch on main and they pass. Thanks!
```

En español: lo cierro, porque el #940 arregló el mismo problema. Ejecuté los tests de esta rama en main y pasan. ¡Gracias! Ese comentario le ahorra a alguien la comprobación, y la gente lo recuerda.

## ¿Puedo volver a intentarlo?

Sí, si algo cambió: evidencia nueva, una versión más pequeña, una issue aceptada. Enlaza el pull request antiguo y di qué es distinto. Si la respuesta fue un no claro, respétala. Reabrir la misma discusión no cambia la respuesta, solo cambia cómo se leerá tu próximo pull request.

Para evitar la mayor parte de esta tabla, lee [qué no hacer](../what-not-to-do.md) y elige [issues que puedas demostrar](02-find-issues-to-work-on.md).

> Cerrado es una respuesta sobre un cambio, no sobre ti.

<!-- next:start -->

Anterior: [Lidiar con el CI](08-fix-failing-ci-checks.md) · Siguiente: [Construir reputación](10-build-an-open-source-reputation.md)

<!-- next:end -->
