<!-- nav:start -->

[English](../../../guide/04-write-a-failing-test-first.md) · [Português](../../pt-BR/guide/04-write-a-failing-test-first.md) · **Español** · [日本語](../../ja/guide/04-write-a-failing-test-first.md) · [简体中文](../../zh-CN/guide/04-write-a-failing-test-first.md)

<!-- nav:end -->

# Cómo escribir primero un test que falla

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-04-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-04-light.svg">
  <img src="../../../assets/art/chapter-04-light.svg" alt="Dos luces como las de un semáforo, una con una equis y otra con una marca de verificación, unidas por una línea" width="100%">
</picture>

<!-- art:end -->

Escribe el test antes del arreglo, ejecútalo y mira cómo falla por el motivo que esperas. Después cambia el código y mira cómo pasa el mismo test. Ese par de resultados, rojo y luego verde, es el argumento más fuerte que puede llevar un pull request.

De los 268 pull requests aceptados que contamos para esta guía, 253 cambiaron al menos un archivo de tests.

## El ciclo

```bash
# 1. añade el test, sin tocar el código
npx vitest run src/variants.test.ts -t "decimal values"   # tiene que FALLAR

# 2. arregla el código
npx vitest run src/variants.test.ts -t "decimal values"   # tiene que PASAR

# 3. ejecuta todo
npx vitest run
```

¿Ya escribiste el arreglo? Todavía puedes comprobar el test con honestidad. Recupera el código antiguo y ejecútalo otra vez:

```bash
git stash push -- src/variants.ts   # esconde solo el arreglo
npx vitest run src/variants.test.ts # tiene que FALLAR
git stash pop
```

Un test que pasa con y sin tu cambio no demuestra nada.

## Ponlo donde lo pondría el proyecto

Busca el archivo de tests de la función que cambiaste y copia el estilo de sus vecinos: los mismos nombres, las mismas funciones auxiliares, las mismas aserciones. No traigas una biblioteca de tests nueva. No crees una carpeta nueva.

**Antes:** un `my-fix.test.js` nuevo con su propia configuración.

**Después:** una fila más en la tabla que ya existe. El test completo de [un arreglo aceptado en playwright-python](https://github.com/microsoft/playwright-python/pull/3209) es una línea:

```python
        ("", ""),
        (1.5, "1.5"),
```

## Prueba el borde, no solo el ejemplo

Un caso muestra el bug. Un segundo caso protege el comportamiento que no debe cambiar.

- la entrada que fallaba
- la entrada más cercana que ya funcionaba
- el mismo camino en su función hermana, si la hay

En [un arreglo aceptado en Tailwind CSS](../case-studies.md#tailwind-decimals), una revisión automática señaló que las container queries tenían su propio camino en el código. Unos minutos después se envió un segundo test para ese camino.

## ¿Y si el proyecto no tiene tests?

Entonces muestra la evidencia de otra forma, y di que lo hiciste.

- **Scripts de shell:** ejecútalos con comandos falsos y pequeños en el `PATH` y pega la salida de antes y de después. Así demostró que funcionaba [un arreglo en disney/meteor-base](../case-studies.md#meteor-exit).
- **Documentación:** enlaza la fuente que demuestra el texto nuevo.
- **Archivos de build:** enumera las configuraciones que compilaste.
- **Cambios visuales:** dos capturas del mismo tamaño, antes y después.

## Afirma solo lo que ejecutaste

Escribe el comando exacto y el resultado exacto. Si no pudiste ejecutar parte de la suite, di qué parte y por qué. "Aquí no pude ejecutar los tests de Spark" hace que la revisión confíe en el resto. Un "todos los tests pasan" falso lo descubre el CI en diez minutos y te cuesta mucho más.

Siguiente paso: [mantener el cambio pequeño](05-keep-pull-requests-small.md).

> Rojo, luego verde. Todo lo demás en un pull request es comentario.

<!-- next:start -->

Anterior: [Reproducir el problema](03-reproduce-a-bug.md) · Siguiente: [Mantenerlo pequeño](05-keep-pull-requests-small.md)

<!-- next:end -->
