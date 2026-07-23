# Ticket de soporte #001

**Reportado por:** Maria Gomez (usuaria final)
**Fecha:** 2026-07-21
**Producto:** Todo App
**Prioridad:** Alta
**Estado:** Abierto

## Resumen

No puedo guardar mis tareas. La app se ve bien pero algo falla cuando la uso.

## Descripcion

Hola, buenas. Estoy usando la aplicacion de tareas que nos pasaron para probar y tengo un problema. Escribo mi tarea, le doy click en el boton de agregar, y la tarea no queda guardada en la lista. A veces me sale un mensaje en rojo arriba de la lista pero no entiendo bien que dice, algo tecnico que no reconozco.

Ya intente:

* Recargar la pagina.
* Escribir tareas mas cortas.
* Probar en otro navegador (Chrome y Edge), pasa igual en los dos.
* Borrar el historial del navegador, tampoco funciono.

Lo raro es que si marco una tarea como completada o la elimino (cuando alguna vez si logro agregarla), eso si funciona bien. El problema parece ser solo cuando quiero agregar una tarea nueva.

## Pasos para reproducir

1. Abrir la aplicacion.
2. Escribir cualquier texto en el campo de "Escribe una tarea...".
3. Hacer click en "Agregar".

## Resultado esperado

La tarea deberia aparecer en la lista de pendientes.

## Resultado actual

La tarea no aparece en la lista y se ve un aviso de error.

## Notas adicionales

Necesitamos que esto se resuelva pronto porque el equipo quiere empezar a usar la app para organizar el trabajo diario. Cualquier cosa me avisan si necesitan mas info, aunque la verdad no soy muy tecnica asi que no se muy bien que otro dato darles.





Candidato: Albert Daniel Valdemora Suarez





Solución:

lo que hice para resolver el problema fue, remplace la columna llamada text por 'title' ya que el error indicaba que no podia acceder a la tabla de title la cual no existia.Tambien sustituí el campo de text que se enviaba en el addTodo (y en los demás sitios correspondiente).

