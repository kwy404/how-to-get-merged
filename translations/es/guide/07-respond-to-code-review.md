<!-- nav:start -->

[English](../../../guide/07-respond-to-code-review.md) · [Português](../../pt-BR/guide/07-respond-to-code-review.md) · **Español** · [日本語](../../ja/guide/07-respond-to-code-review.md) · [简体中文](../../zh-CN/guide/07-respond-to-code-review.md)

<!-- nav:end -->

# Cómo responder a los comentarios de code review

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-07-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-07-light.svg">
  <img src="../../../assets/art/chapter-07-light.svg" alt="Dos globos de diálogo unidos por una línea que pasa entre ellos" width="100%">
</picture>

<!-- art:end -->

Responde a todos los comentarios, ya sea con un cambio y el commit que lo contiene o con un motivo para no hacerlo. Hazlo con calma, en una sola ronda, y envía el arreglo antes de contestar que está arreglado.

## La respuesta que funciona

Di qué hiciste, dónde y cómo lo comprobaste.

```text
Done in df52345: components inside <script setup> are now ignored,
with a test for the case you mentioned. The test fails without the change.
```

Es casi una respuesta real de [una función aceptada en eslint-plugin-vue](../case-studies.md#vue-script-setup). En español: hecho en tal commit, los componentes dentro de `<script setup>` ahora se ignoran, con un test para el caso que mencionaste, que falla sin el cambio. Quien revisa puede comprobarlo en segundos.

Respuestas que dan más trabajo a quien revisa:

- "Hecho." ¿Hecho dónde?
- "A mí me funciona." ¿Qué ejecutaste?
- silencio, y un push con diez commits nuevos

## Cuando la revisión tiene razón

Da las gracias una vez, arréglalo y busca el mismo problema en el resto de tu cambio. Si el comentario fue "añade un test para X", pregúntate qué más se parece a X.

Una revisión también puede pedir más de lo que planeaste. En [un arreglo de uber/h3-js](https://github.com/uber/h3-js/pull/239), la revisión aprobó y preguntó si otras cinco funciones necesitaban la misma protección. La necesitaban, y el mismo pull request las cubrió todas.

## Cuando no estás de acuerdo

Aporta evidencia, no volumen: un test, un enlace a la especificación, la salida del programa. Después ofrece una elección.

```text
I kept it as an option because the default would start reporting
errors in existing projects. If you prefer it on by default I can
change it. Which one do you want?
```

En español: lo dejé como opción porque el valor por defecto empezaría a marcar errores en proyectos existentes. Si prefieren activarlo por defecto, lo cambio. ¿Cuál quieren?

El proyecto es de quienes mantendrán tu código cuando te vayas. Si después de escucharte siguen prefiriendo la otra forma, hazlo a su manera.

## Cuando dos personas de la revisión no coinciden

No elijas un lado en silencio. Resume las dos opciones en dos líneas, di que puedes hacer cualquiera y pregunta. En [un cambio en sony/nmos-cpp](../case-studies.md#nmos-logging), dos personas tenían opiniones distintas sobre el nivel del log. El autor ofreció las dos versiones e implementó la que acordaron.

## Cuando se cuestiona el propio diseño

Duele, y a menudo es el comentario más útil que vas a recibir. En [una función de vscode-languageserver-node](../case-studies.md#lsp-message-hooks), el mantenedor preguntó, ya avanzada la revisión, si el gancho podía ser síncrono. El autor lo cambió, y toda una parte del código que gestionaba el orden dejó de hacer falta.

## Trabajar la revisión en git

```bash
git fetch upstream
git merge upstream/main     # o rebase, si el proyecto lo pide
git push                    # commits pequeños, fáciles de seguir
```

- Acepta con el botón las sugerencias que sean exactamente correctas, y luego haz pull.
- No hagas force push en medio de una revisión salvo que te lo pidan.
- Marca un hilo como resuelto solo si el proyecto deja eso a los autores.
- Actualiza la descripción cuando cambie el comportamiento. Puede convertirse en el mensaje del commit.

## Revisión automática

Muchos proyectos usan bots de revisión. Trata al bot como a un desconocido cuidadoso: a veces acierta, a veces no. Comprueba lo que dice ejecutando el código. Si acierta, arréglalo. Si se equivoca, di por qué en una línea, porque una persona lo leerá después.

Cuando las comprobaciones se pongan en rojo, mira [por qué falla el CI](08-fix-failing-ci-checks.md).

> Una revisión no es una nota. Es la segunda mitad del trabajo.

<!-- next:start -->

Anterior: [Escribir el pull request](06-write-a-pull-request-description.md) · Siguiente: [Lidiar con el CI](08-fix-failing-ci-checks.md)

<!-- next:end -->
