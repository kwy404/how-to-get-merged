<!-- nav:start -->

[English](../../../guide/08-fix-failing-ci-checks.md) · [Português](../../pt-BR/guide/08-fix-failing-ci-checks.md) · **Español** · [日本語](../../ja/guide/08-fix-failing-ci-checks.md) · [简体中文](../../zh-CN/guide/08-fix-failing-ci-checks.md)

<!-- nav:end -->

# ¿Por qué falla el CI de mi pull request?

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-08-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-08-light.svg">
  <img src="../../../assets/art/chapter-08-light.svg" alt="Una cadena con cuatro estaciones, con una de ellas parpadeando" width="100%">
</picture>

<!-- art:end -->

El CI falla por uno de cuatro motivos: tu cambio rompió algo, el proyecto exige un formato o un archivo que no añadiste, el test ya estaba roto en main, o la comprobación necesita un permiso que un fork no tiene. Abre el log y averigua cuál es antes de volver a hacer push.

## Lee el log desde el primer error

```bash
gh pr checks                       # qué comprobaciones fallaron
gh run view RUN_ID --log-failed    # solo los pasos que fallaron
```

La última línea suele decir "exit code 1", que no explica nada. Sube hasta el primer error.

## Los cuatro motivos y qué hacer

| Lo que ves | Causa probable | Qué hacer |
| --- | --- | --- |
| Un test de la zona que cambiaste | Tu cambio | Ejecuta solo ese test en tu máquina y arréglalo |
| Lint, formato, tipos, changelog, título del commit | Una regla del proyecto | Ejecuta el comando del propio proyecto y sube el resultado |
| Un test que nunca tocaste | Roto o inestable en main | Comprueba main y luego dilo con un enlace |
| "Waiting for approval" o no se ejecuta nada | Es tu primera contribución ahí | Espera, alguien del proyecto tiene que aprobar la ejecución |
| Falta un secreto o un token | La ejecución viene de un fork | Nada por tu parte, menciónalo una vez |

## Ejecuta los mismos comandos en tu máquina

Averigua qué ejecuta el CI de verdad. Está en el repositorio:

```bash
ls .github/workflows
grep -n "run:" .github/workflows/*.yml
```

Después ejecuta esos comandos, no los que supones:

```bash
npm run lint && npm run typecheck && npm test
```

## ¿También está roto en main?

Compruébalo antes de decirlo.

```bash
git switch --detach upstream/main
npm test -- path/to/failing.test.ts
git switch -
```

Si también falla ahí, escribe una línea: "Este test también falla en main en `abc123`, la ejecución está aquí." No lo arregles en el mismo pull request, salvo que te lo pidan.

## A mí me pasa y ahí falla

Las diferencias habituales:

- **Sistema operativo.** Rutas con `\`, finales de línea, nombres de archivo que solo cambian en las mayúsculas.
- **Versión.** El CI puede probar la versión más antigua soportada, no la tuya.
- **Zona horaria e idioma.** Prueba con `TZ=UTC` y `LANG=C`.
- **Orden.** Los tests que comparten estado pasan solos y fallan juntos.

## No hagas push para ver qué pasa

Cada push puede iniciar decenas de tareas y enviar notificaciones a la gente. Reproduce primero, haz push una vez. Si necesitas experimentar, activa Actions en tu propio fork y prueba allí.

## A veces no pasa nada, y está bien

En muchos proyectos, las automatizaciones de quien contribuye por primera vez solo arrancan después de una aprobación. En uno de los [casos de estudio](../case-studies.md#nmos-logging), una persona de la revisión notó que no se había ejecutado ninguna comprobación justo por eso. Es una medida de seguridad, no un juicio sobre ti.

Si todo está en verde y no aparece nadie, lee [qué hacer con un pull request parado](09-why-was-my-pull-request-rejected.md#qué-hacer-cuando-nadie-responde).

> Lee el primer error, no la última línea.

<!-- next:start -->

Anterior: [Responder a la revisión](07-respond-to-code-review.md) · Siguiente: [Parado o rechazado](09-why-was-my-pull-request-rejected.md)

<!-- next:end -->
