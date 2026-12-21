<!-- nav:start -->

[English](../../what-not-to-do.md) · [Português](../pt-BR/what-not-to-do.md) · **Español** · [日本語](../ja/what-not-to-do.md) · [简体中文](../zh-CN/what-not-to-do.md)

<!-- nav:end -->

# Errores al contribuir a open source: qué no hacer

Los errores que hacen que te ignoren tienen que ver con el volumen y la atención: demasiados pull requests a la vez, cambios que nadie necesita y presión sobre gente que trabaja gratis. Cada uno de los de abajo tiene una opción mejor.

## No abras decenas de pull requests en un día

Este viene del autor de la guía. En diciembre de 2026 abrió pull requests en 51 repositorios en 24 horas. Un mantenedor miró la actividad, se quejó en público y le pidió que se centrara en problemas conocidos, porque ese proyecto ya tenía una cola larga.

La queja era justa. Desde el otro lado, una ráfaga así se ve igual que el spam. Quien mantiene el proyecto no puede ver cuánto cuidado llevó cada uno. Lo que ve es a una persona desconocida que quizá no esté ahí para responder a la revisión.

**La lección:** hasta un cambio correcto puede costar más atención de la que devuelve.

**Mejor así:** pocos pull requests abiertos a la vez, en proyectos que sigues, y responde a esos antes de abrir más.

## No envíes ruido de paso

Un pull request que solo cambia una palabra por otra que te gusta más, añade una insignia o pone en el `README` un enlace a tu propia herramienta es trabajo para quien mantiene y ganancia para ti.

**Mejor así:** pregunta qué necesita el proyecto. La lista de issues suele decirlo.

## No coseches espacios en blanco y erratas

Arreglar una errata que confunde a quien lee está bien. Abrir diez pull requests con una coma cada uno para inflar un número, no. Eventos como Hacktoberfest tienen reglas contra eso, y la gente recuerda los nombres.

**Mejor así:** lee la página entera, arregla todo lo que esté mal en ella y envía un solo pull request.

## No menciones a la gente sin parar

Mencionar a cinco mantenedores, preguntar "¿alguna novedad?" cada dos días o escribir a la dirección privada de alguien no acelera una revisión.

**Mejor así:** un comentario amable después de dos o tres semanas. Mira [qué hacer cuando nadie responde](guide/09-why-was-my-pull-request-rejected.md#qué-hacer-cuando-nadie-responde).

## No te saltes la búsqueda

Dos personas arreglando el mismo bug significa que una de ellas trabajó para nada.

```bash
gh pr list -R owner/repo --state all --search "function name"
```

**Mejor así:** busca en los pull requests abiertos y cerrados, luego en la rama principal, y entonces empieza.

## No pidas que te lo asignen todo

"Por favor, asígnenmela" en ocho issues bloquea ocho issues.

**Mejor así:** toma una, cuenta lo que encontraste y abre el pull request.

## No envíes código que no sabes explicar

Si alguien pregunta "¿por qué esta línea?" y no lo sabes, la revisión se acabó. Da igual de dónde salió la línea. Mira [cómo usar IA con honestidad](using-ai.md).

## No discutas para ganar

Puedes tener razón y aun así no conseguir el merge. Quienes mantienen el proyecto eligen qué quieren mantener.

**Mejor así:** muestra la evidencia una vez, ofrece una alternativa, acepta la decisión.

## No desaparezcas

Una revisión abierta sin respuesta bloquea un arreglo que otros pueden necesitar.

**Mejor así:** si no puedes seguir, dilo. "No tengo tiempo para esto, quien quiera puede retomarlo" es un buen mensaje.

Antes de enviar nada, repasa la [checklist](checklist.md).

> La atención es el recurso más escaso del open source. Gástala como si fuera tuya.

<!-- next:start -->

Anterior: [Glosario](glossary.md) · Siguiente: [Usar IA](using-ai.md)

<!-- next:end -->
