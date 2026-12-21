<!-- nav:start -->

[English](../../../guide/03-reproduce-a-bug.md) · [Português](../../pt-BR/guide/03-reproduce-a-bug.md) · **Español** · [日本語](../../ja/guide/03-reproduce-a-bug.md) · [简体中文](../../zh-CN/guide/03-reproduce-a-bug.md)

<!-- nav:end -->

# Cómo reproducir un bug, paso a paso

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-03-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-03-light.svg">
  <img src="../../../assets/art/chapter-03-light.svg" alt="Una gran maraña que se reduce hasta que solo queda una línea rota" width="100%">
</picture>

<!-- art:end -->

Para reproducir un bug, ejecuta la entrada más pequeña que muestre el resultado incorrecto en la rama principal actual y apunta el comando exacto, la salida exacta y lo que esperabas. Si no consigues que falle, no puedes saber que lo arreglaste.

## Usa la rama principal, no la versión publicada

La versión que instalaste puede tener meses. Prueba el código que vas a cambiar:

```bash
git fetch upstream
git switch -c fix/decimal-breakpoints upstream/main
```

Si el bug ya no está en main, dilo en la issue. Ese comentario también es una contribución útil.

## Hazlo pequeño

Empieza por el informe y quita cosas hasta que el bug desaparezca. Luego vuelve a poner la última.

**Antes:** "Mi panel guarda ids incorrectos en la base de datos."

**Después:**

```python
df = pd.DataFrame({"id": [9007199254740993, 2], "price": [1.5, 2.5]})
list(generate_placeholder_parameter_pairs(df, "%s, %s", 10))
# [('(%s, %s), (%s, %s)', [9007199254740992.0, 1.5, 2.0, 2.5])]
```

Esa es la reproducción real de [un arreglo aceptado en aws/aws-sdk-pandas](../case-studies.md#pandas-int64). Sin base de datos, sin panel. Dos filas, y cualquiera puede ver que el id pasó de 993 a 992.

## Encuentra la causa, no solo el síntoma

Pregunta por qué hasta que la respuesta sea una línea de código.

1. El id está mal en la base de datos. ¿Por qué?
2. Se envió como decimal. ¿Por qué?
3. La tabla entera se convirtió a un solo tipo numérico antes de dividirse en filas.

Párate en el 3. Un parche en el nivel 1 o 2 esconde el problema en un sitio y lo deja en los demás. En este caso, cinco módulos de escritura compartían la misma función, así que un arreglo en la causa los reparó todos.

Dos comandos que encuentran causas rápido:

```bash
git log -S "parseInt" --oneline -- src/compare.ts   # ¿cuándo apareció esta línea?
git bisect start && git bisect bad && git bisect good v2.1.0
```

## Comprueba que de verdad es un bug

Antes de llamarlo bug, busca una fuente que diga cuál es el comportamiento correcto:

- la documentación del proyecto
- una especificación, como ECMAScript, CSS o una RFC
- una función hermana que lo hace bien
- un comentario, un tipo o un test que muestre la intención

Si la única fuente es tu opinión, abre una issue y pregunta. "Esto me sorprendió, ¿es intencional?" es una issue perfectamente buena.

## Escribe el informe sobre la marcha

Lleva una nota con cuatro líneas. Será la primera mitad de la [descripción de tu pull request](06-write-a-pull-request-description.md).

```text
Entrada:   cellToChildren('8029fffffffffff', 11)
Resultado: se cuelga, o fallan después otras llamadas
Esperado:  un error de memoria claro, como en gridDisk
Causa:     salida reservada sin comprobar el tamaño
```

Ahora convierte la reproducción en [un test que falla](04-write-a-failing-test-first.md).

> Si no consigues que falle, no puedes demostrar que lo arreglaste.

<!-- next:start -->

Anterior: [Encontrar trabajo real](02-find-issues-to-work-on.md) · Siguiente: [Un test que falla antes](04-write-a-failing-test-first.md)

<!-- next:end -->
