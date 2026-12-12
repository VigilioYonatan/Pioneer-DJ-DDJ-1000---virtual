# Vigilio DJ con rekordbox en Windows

[Volver a Vigilio DJ](../README.md) · [Abrir la mesa web](https://vigilioyonatan.github.io/Pioneer-DJ-DDJ-1000---virtual/)

Para practicar con las dos pistas de demostración basta la versión web. Para usar el puente de Windows, descarga el [ZIP del proyecto](https://github.com/VigilioYonatan/Pioneer-DJ-DDJ-1000---virtual/archive/refs/heads/main.zip), descomprímelo y conserva juntos los archivos. La página de GitHub Pages no ejecuta el puente de Python.

## Para tocar

1. Mantén abierto loopMIDI con el puerto **loopMIDI Port**. La herramienta local de Windows busca ese nombre exacto.
2. En rekordbox abre **Performance**, carga una canción y cierra Ajuste MIDI con **LEARN** desactivado.
3. Ejecuta [Vigilio DJ MIDI.cmd](../Vigilio%20DJ%20MIDI.cmd). Requiere Python 3.10 o posterior disponible como `python`. El puente local sirve [la mesa](http://127.0.0.1:18739/) y comprueba el retorno del puerto. Deja la consola abierta.
4. Con **MIDI OUT** visible, haz clic dentro de la mesa y cierra los paneles. Pulsa **Q** o **P**. Repite para pausar. La canción, el reloj y la salida de audio están en rekordbox.

| Acción | Izquierda | Derecha |
| --- | --- | --- |
| Play / pausa | Q | P |
| Cue | A | Ñ o ; según teclado |
| Sync | W | O |
| Bucle de cuatro pulsos | E | I |
| Preescucha del canal | R | U |
| Frenar / acelerar mientras mantienes la tecla | Z / X | N / M |
| Pads 1 a 4 | 1 a 4 | 7 a 0 |
| Alternar decks 1 y 3 o 2 y 4 | 5 | 6 |

Usa Mayús con los pads para acceder a los cuatro siguientes. **F2** muestra los atajos, **F3** permite cambiarlos y **F7** abre la conexión. Los atajos requieren que Vigilio DJ tenga el foco. En el modo Hot Cue, pulsar un pad vacío puede guardar un punto en la pista.

## Mezcla sin ratón

| Objetivo | Atajo |
| --- | --- |
| Elegir canal | F o J selecciona el volumen del lado izquierdo o derecho. Mayús + F o J conserva el parámetro. |
| Cambiar de control | T avanza y Mayús + T retrocede. Mantén T para ver los números sobre el canal activo. |
| Ir directamente a una perilla | T + 1 TRIM, 2 HI, 3 MID, 4 LOW, 5 FILTER o 6 VOL. Mantén T mientras pulsas el número. |
| Ajustar | ↑ o ↓ da un paso. Mantén para continuar. Mayús multiplica el paso por cinco. |
| Restaurar | Enter, Inicio o doble clic devuelve solo el control elegido al valor inicial. Ganancia y EQ a 0 dB, filtro al centro y volumen de canal al 80 %. El master vuelve al 75 % con doble clic. |
| Alternar graves | C a la izquierda y coma a la derecha. Una segunda pulsación recupera el valor previo. |
| Mover el crossfader | ← o → da un paso corto. Mantén la flecha para recorrer la mezcla. Espacio o doble clic centra. |
| Cortar | Mayús + ← lleva a A y Mayús + → a B. |
| Cambiar velocidad | Re Pág acelera, Av Pág frena. F3 permite seleccionar 4, 2, 1, 0,5 o 0,25 segundos de A a B. En Corte basta una flecha. |

**Práctica rápida.** Selecciona el canal izquierdo con F. Mantén T y pulsa 5. Suelta ambas teclas y mantén ↓ para cerrar el filtro. Pulsa Enter para volver al centro. Usa Mayús + J para trabajar el filtro del lado derecho. Los valores que ves en la mesa son las posiciones de sus controles. Verifica el resultado en rekordbox, que aplica sus propios rangos, curvas y efectos.

Si estás editando un campo o usando otro deslizador, sus flechas pueden controlar ese elemento. Pulsa F o J para volver al mezclador. El navegador guarda la velocidad por sitio. La página publicada y el puente local guardan sus ajustes por separado.

## Perfil y recuperación

El perfil se importa una vez por puerto. En otro equipo, abre **MIDI** en rekordbox, selecciona **loopMIDI Port**, exporta cualquier mapeo que quieras conservar y usa **IMPORT** con [Vigilio-DJ.csv](../Vigilio-DJ.csv). El perfil contiene 471 asignaciones de entrada y 32 de salida. Las luces usan exclusivamente los canales 5–8, separados de los mensajes de control de los canales 1–4. Si necesitas volver a la configuración anterior, importa la copia que exportaste antes de cambiar de perfil.

- **Q debe mostrar 9000** en el Deck 1 y **P debe mostrar 9100** en el Deck 2. Si ves 9200 o 9300, cambia de capa con 5 o 6. Si el tema llegó al final, vuelve al inicio en rekordbox antes de probar.
- **F7 → Probar retorno** comprueba el recorrido por loopMIDI con un mensaje de prueba en el canal 16. Desactiva LEARN antes de probarlo. Verifica después que avanza el reloj del deck.
- Si el puente se cierra, vuelve a ejecutar el lanzador y usa la pestaña nueva. El puente escucha solo en el equipo local y termina tras dos minutos sin actividad de la página.

## Solo MIDI · perfil v2

- **Biblioteca**. Selecciona el deck con F o J. Alt + ↑ o ↓ recorre las pistas, Alt + ← o → cambia de carpeta y Alt + Enter carga la selección. AREA cambia de panel.
- **Jog**. Gira el borde para corregir el tempo mientras mueves el ratón. Gira el centro para buscar. Con Mayús y Z/X o N/M saltas cuatro pulsos. El scratch de vinilo sigue disponible en el motor local.
- **Transporte**. CUE en pausa marca la posición. Mayús + CUE vuelve al principio. Mayús + SYNC elige el maestro. El rango de tempo se consulta en rekordbox.
- **Sampler**. BK + y BK − cambian de banco en rekordbox. También puedes usar Alt + P y Alt + Mayús + P en el deck seleccionado. Los pads S1–S8 se refieren al banco activo. Comprueba el banco y el modo en rekordbox antes de disparar sonidos.
- **Beat FX**. Alt + 1/2 selecciona el efecto anterior o siguiente de la unidad 1. Alt + 3/4 ajusta la división, Alt + 5 alterna la asignación al canal seleccionado y Alt + 6 al master. FX 1 activa la unidad. Elige el modo de FX en rekordbox.
- **Luces**. MIDI IN/OUT aparece al recibir indicadores. Play puede parpadear en pausa. Los indicadores reflejan los mensajes enviados por rekordbox desde la conexión. No representan un reloj ni confirman que haya señal audible.

## Iluminación y pads

El botón del sol junto a REC abre **Iluminación y pads**. Studio es el modo inicial. Club aumenta el brillo, Daylight mejora el contraste, Minimal deja franjas de color y Performance reduce los efectos visuales. Puedes asignar ocho colores a Hot Cue. Cada pareja de posiciones, como A e I, comparte un color. El navegador recuerda los ajustes sin modificar el perfil MIDI.

Un destello breve confirma que pulsaste el control. En Solo MIDI, las luces de estado dependen del retorno de rekordbox. El punto verde en cada pantalla indica que se ha recibido al menos un mensaje de ese deck. Los colores de los pads indican su función y posición. Consulta en rekordbox si hay un cue o sample guardado. F7 muestra el último código MIDI enviado.

En modo local, los pads vacíos se ven tenues. Los medidores muestran picos de muestra y mantienen el máximo durante 700 ms. El indicador de Beat FX muestra el intervalo configurado en milisegundos. En Solo MIDI consulta los niveles y el tiempo del efecto en rekordbox.

## Alcance

Consulta títulos, formas de onda, porcentajes y valores de mezcla en rekordbox. Elige allí la curva y asignación del crossfader y el tipo de Color FX. La preescucha separada requiere configurar salidas distintas para Master y auriculares en las preferencias de audio de rekordbox. MIDI solo transporta órdenes e indicadores.

Para mezclar en el navegador sin enviar datos a rekordbox, elige **F7 → Desconectado** o abre [index.html](../index.html) directamente. Desactivar solo el botón **Solo MIDI** permite usar audio local y seguir enviando MIDI.
