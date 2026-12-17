# Vigilio DJ con rekordbox en Windows

[Volver a Vigilio DJ](../README.md) · [Abrir la mesa web](https://vigilioyonatan.github.io/Pioneer-DJ-DDJ-1000---virtual/)

**Objetivo** — Pulsa **Q** en Vigilio DJ y comprueba que avanza la pista del Deck 1 **en rekordbox**. Pulsa otra vez para pausarla. El sonido sale por el dispositivo elegido en rekordbox.

[Descargar Vigilio-DJ.csv](https://raw.githubusercontent.com/VigilioYonatan/Pioneer-DJ-DDJ-1000---virtual/main/Vigilio-DJ.csv) · [Diagnóstico](#diagnóstico) · [Atajos](#atajos-de-los-decks) · [Puente para Windows](#alternativa-con-python-en-windows)

Si ya importaste el perfil y ves las asignaciones, abre loopMIDI, inicia rekordbox en **PERFORMANCE** y ve directamente al [paso 3](#3-conectar-la-mesa-web).

## 1. Preparar Windows

1. Instala [rekordbox](https://rekordbox.com/en/download/). Comprueba que tienes acceso al control MIDI en **PERFORMANCE**. En rekordbox 7 consulta [los planes con MIDI LEARN](https://rekordbox.com/en/plan/) o [los equipos Hardware Unlock compatibles con esa función](https://rekordbox.com/en/support/faq/v7/#faq-q700017). Vigilio DJ y loopMIDI por sí solos no desbloquean funciones.
2. Descarga [loopMIDI de Tobias Erichsen](https://www.tobias-erichsen.de/software/loopmidi.html), instálalo y ábrelo. Si **loopMIDI Port** ya está en la lista, úsalo. Si falta, escribe ese nombre en **New port-name** y pulsa **+**. Déjalo ejecutándose, aunque esté minimizado en la bandeja de Windows.
3. Guarda el [perfil del repositorio](../Vigilio-DJ.csv) con **Download raw file**. Si el enlace directo muestra texto, usa **Ctrl + S** y comprueba que el archivo termina en `.csv`. Evita abrirlo y volverlo a guardar en Excel, porque puede alterar los códigos y separadores.

La vía web usa [Web MIDI](https://developer.mozilla.org/en-US/docs/Web/API/Web_MIDI_API) en el mismo equipo que rekordbox. Prueba Chrome o Edge de escritorio. Python solo hace falta para la alternativa local.

## 2. Importar el perfil en rekordbox

1. Abre rekordbox después de crear el puerto, elige **PERFORMANCE** y carga una pista local en el Deck 1. A volumen bajo, prueba Play y pausa en el propio rekordbox. Así verificas el audio antes de conectar el controlador.
2. Abre **MIDI → Ajuste MIDI** y elige **loopMIDI Port** en **Connected device**. Si también aparece **Vigilio DJ**, son puertos distintos. Elige el mismo en ambos programas. El puente de Windows requiere el nombre exacto **loopMIDI Port**.
3. **Guarda una copia con EXPORT antes de importar.** IMPORT reemplaza el mapa del dispositivo seleccionado. Si ya tienes este perfil y funciona, conserva tus ajustes. Para instalarlo, pulsa **IMPORT**, selecciona `Vigilio-DJ.csv` y acepta. Para volver atrás, importa la copia guardada. Consulta las secciones 3.6 y 3.7 de la [guía oficial de MIDI Learn](https://cdn.rekordbox.com/files/20241203210623/rekordbox7.0.5_midi_learn_operation_guide_EN.pdf#page=8).
4. Busca **PlayPause** en DECK y **ChannelFader** y **CrossFader** en MIXER. Desactiva **LEARN** y cierra Ajuste MIDI. Si el panel está vacío, comprueba el puerto antes de volver a importar.

## 3. Conectar la mesa web

1. Abre [Vigilio DJ](https://vigilioyonatan.github.io/Pioneer-DJ-DDJ-1000---virtual/) en una sola pestaña. Pulsa **F7** o **MIDI**. Si la barra está oculta, abre **Mostrar herramientas**. Autoriza el acceso MIDI del sitio.
2. En **Salida del controlador** selecciona **loopMIDI Port**. Activa **Solo MIDI** para que la mesa deje de reproducir sus demos y controle rekordbox. Hazlo antes de empezar la sesión porque detiene el audio local.
3. Con **LEARN** apagado, pulsa **Probar retorno**. El mensaje «Retorno confirmado · prueba Play en rekordbox» indica que el mensaje de prueba volvió por el puerto virtual. Todavía falta comprobar el deck.
4. Cierra con **Esc** o **×**. **F7 abre el panel**. Con el panel abierto se bloquean los atajos de interpretación. Haz clic en una zona libre de la mesa para devolverle el foco.

## 4. Comprobar el recorrido completo

Pulsa **Q** con el Deck 1 visible. Mira el contador en rekordbox y vuelve a pulsar **Q** para pausar. Con otra pista en el Deck 2 repite con **P**. Si has reasignado teclas, consulta **Atajos** o **F2**.

| Qué observas | Qué confirma | Qué comprobar después |
| --- | --- | --- |
| Retorno confirmado | Funciona el recorrido de prueba por loopMIDI, CC 119 del canal 16 | Cierra el panel y pulsa Play |
| **F7 → Último control enviado** muestra `9000 · 127` | Vigilio envió Play/Pausa del Deck 1 | Comprueba que el contador se mueve en rekordbox |
| El contador avanza y se detiene con Q | rekordbox responde al control | Revisa el audio y prueba un fader a volumen bajo |
| **MIDI IN/OUT** y punto verde en la pantalla del deck | Llegó al menos un mensaje de luces para ese deck | Verifica Play y pausa en rekordbox, ya que un indicador puede parpadear en espera |

El botón superior puede seguir mostrando **MIDI OUT** aunque el deck ya reciba luces. El perfil incluye **471 asignaciones de entrada** y **32 de retorno**. Las órdenes usan los canales 1–4 y los indicadores usan 5–8.

| Deck | Tecla inicial | PlayPause MIDI IN | Luz MIDI OUT |
| --- | --- | --- | --- |
| 1 | Q | `9000` | `9400` |
| 2 | P | `9100` | `9500` |
| 3 | 5 para cambiar de capa y luego Q | `9200` | `9600` |
| 4 | 6 para cambiar de capa y luego P | `9300` | `9700` |

## Diagnóstico

| Síntoma | Qué hacer |
| --- | --- |
| Falta el puerto | Comprueba que loopMIDI sigue abierto y que el puerto aparece en su lista. Vuelve a abrir rekordbox y recarga la mesa después de crear el puerto. |
| F7 no ofrece salidas | Revisa el permiso MIDI del sitio en el navegador. Usa la página HTTPS en Chrome o Edge. Si Web MIDI sigue indisponible, prueba el puente. |
| Hay retorno y sale `9000`, pero el deck no arranca | Verifica PERFORMANCE, el puerto, la fila PlayPause del Deck 1 y que la pista esté cargada y fuera del final. Cierra los dos paneles MIDI con LEARN apagado. |
| Se mueve el deck equivocado | Mira los números de capa. **5** alterna 1/3 y **6** alterna 2/4. |
| Funciona Play, pero faltan luces | Comprueba la columna MIDI OUT del perfil y que la entrada y salida del puerto tengan el mismo nombre. Una asignación manual de Play puede carecer del retorno esperado. |
| El reloj avanza en silencio | En rekordbox revisa dispositivo de audio, salida Master, trim, fader de canal y crossfader. Para auriculares configura una salida independiente. |
| Oyes también la demo o recibes órdenes duplicadas | Activa Solo MIDI y deja una sola mesa conectada. Evita ejecutar el puente y la pestaña web al mismo tiempo. |
| Quieres volver al audio local | En **F7** elige **Desconectado**. Apagar solo **Solo MIDI** permite que sigan saliendo órdenes MIDI. |

### Diagnosticar una sola tecla con LEARN

Hazlo únicamente si necesitas comprobar una asignación y ya guardaste tu perfil. En rekordbox elige **DECK → PlayPause → Deck 1**. Activa **LEARN**. Cierra el panel de Vigilio y pulsa **Play** en el deck izquierdo con el 1 visible. Comprueba `9000` en MIDI IN, desactiva **LEARN** y cierra Ajuste MIDI. Evita **Probar retorno** durante el aprendizaje para no asignar por error el mensaje de prueba.

## Alternativa con Python en Windows

El puente usa WinMM en el equipo local. Conserva los pasos 1 y 2. Sustituye la conexión web del paso 3 por lo siguiente.

1. Desconecta la pestaña web. Instala [Python para Windows](https://www.python.org/downloads/windows/) 3.10 o posterior y comprueba en PowerShell que `python --version` funciona. El puente utiliza la biblioteca estándar.
2. [Descarga el ZIP del proyecto](https://github.com/VigilioYonatan/Pioneer-DJ-DDJ-1000---virtual/archive/refs/heads/main.zip) y extrae la carpeta completa. Conserva juntos [Vigilio DJ MIDI.cmd](../Vigilio%20DJ%20MIDI.cmd), [midi_windows.py](../midi_windows.py) e [index.html](../index.html).
3. Con **loopMIDI Port** abierto, ejecuta **Vigilio DJ MIDI.cmd**. También puedes abrir PowerShell en la carpeta extraída y ejecutar `python -B midi_windows.py`. Si tienes el lanzador de Windows disponible como `py`, usa `py -3 -B midi_windows.py`.
4. Espera **retorno OK** y utiliza la pestaña [local](http://127.0.0.1:18739/) que abre el puente. Mantén abierta la consola. La mesa elige el puerto y activa Solo MIDI automáticamente. Repite el paso 4 de comprobación con **Q**.

Si aparece «Sin retorno», revisa el nombre del puerto y vuelve a ejecutar el lanzador. El puente escucha en `127.0.0.1:18739` y termina tras dos minutos sin solicitudes de la página. Para cerrarlo al terminar, desconecta la mesa, cierra la pestaña local y pulsa **Ctrl + C** en su consola. GitHub Pages sirve la mesa web y no ejecuta Python.

## Atajos de los decks

| Acción | Izquierda | Derecha |
| --- | --- | --- |
| Play / pausa | Q | P |
| Cue | A | Ñ o ; según teclado |
| Sync | W | O |
| Bucle de cuatro pulsos | E | I |
| Preescucha del canal | R | U |
| Frenar / acelerar mientras mantienes la tecla | Z / X | N / M |
| SEARCH hacia atrás / adelante | Ins + Z / X | Ins + N / M |
| Pads 1 a 4 | 1 a 4 | 7 a 0 |
| Alternar decks 1 y 3 o 2 y 4 | 5 | 6 |

Usa Mayús con los pads para acceder a los cuatro siguientes. **F2** muestra los atajos, **F3** permite cambiarlos y **F7** abre la conexión. Los atajos requieren que Vigilio DJ tenga el foco. En el modo Hot Cue, pulsar un pad vacío puede guardar un punto en la pista.

### Si Alt abre una extensión o cambia la página

En **Teclado → Proteger atajos de la mesa** (F3) puedes activar o desactivar la protección. Viene activada. Con la mesa enfocada, bloquea la navegación de historial con Alt + flechas y evita recargas accidentales con F5 o Ctrl + R cuando el navegador permite cancelarlas. Los paneles y campos de texto conservan sus atajos.

Si una extensión recibe las teclas antes que la página, mantén pulsado **Insert** o la tecla física inmediatamente a la izquierda del **1**. En Atajos (F2) verás **DJ**. En Solo MIDI usa **DJ + ↑ ↓** para recorrer temas, **DJ + ← →** para carpetas, **DJ + A** para cambiar de área y **DJ + Enter** para cargar en el canal seleccionado. **DJ + 1–6** controla Beat FX. Las flechas solas conservan su función de mezcla.

### SEARCH y biblioteca

Los botones **◀◀ / ▶▶** están encima de CUE en cada deck. Mantén pulsado para desplazarte dentro del tema y suelta para terminar. En local, un toque mueve 0,25 segundos. En Solo MIDI se envían **SearchRev / SearchFwd** a rekordbox. En el Deck 1 corresponden a `9021` y `9022`. Si cambias las teclas de frenar y acelerar, SEARCH sigue esa asignación con la tecla DJ.

Para buscar por nombre usa **F9** en modo local o el buscador de rekordbox en Solo MIDI. El [diagrama oficial del DDJ‑1000](https://www.pioneerdj.com/-/media/pioneerdj/software-info/controller/ddj-1000/ddj-1000_hardwarediagram_rekordboxdj_e1.pdf#page=2) distingue pulsación breve, sostenida y con SHIFT. En Vigilio la pulsación breve de SEARCH conserva la pista cargada. MEM y CALL están separados. El perfil actual incluye CallNext y no ofrece CallPrev ni Instant Doubles dedicado.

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

## Reset con rekordbox

1. Selecciona el canal con F o J y abre **↺ Reset** junto a MIDI. En horizontal, abre primero **☰** si la barra está oculta.
2. Selecciona **Canal**, **Deck**, **Mixer**, **FX** o **Todo**. Abre **Ver controles y estado MIDI** para consultar los envíos previstos, el retorno reciente y los controles protegidos.
3. Deja la protección activa durante una mezcla. Para incluir niveles, Trim, mezcla de auriculares, crossfader y Depth, pausa primero rekordbox, baja la escucha y marca la casilla. Comprueba el resultado antes de pulsar Play. La EQ y el filtro pueden cambiar mucho el nivel percibido.
4. Si ves naranja, Vigilio envió una orden y no tiene confirmación. El perfil actual no devuelve las posiciones de las perillas. Verifica los valores en rekordbox. El verde marca diferencias frente a fábrica en la consola.

**Mayús + Enter** restaura el canal, **Ins + Inicio** el mixer e **Ins + Mayús + Enter** abre la revisión completa. **Ins + Enter** sigue cargando la pista en Solo MIDI.

Si llega una luz de Play, Vigilio desmarca de inmediato la autorización para cambiar niveles. Esto puede ocurrir con el parpadeo de espera. Si la casilla permanece bloqueada, revisa la reproducción de los cuatro decks y ajusta esos niveles manualmente en rekordbox.

En local, si **Deshacer** mantiene niveles protegidos mientras suena música, pausa y vuelve a elegir **Deshacer** para recuperar solo los pendientes. Se respetan los cambios posteriores de tempo y Sync. Cargar otra pista invalida la recuperación anterior.

Con el mapa incluido, Tempo Reset y Key Reset tienen órdenes propias. En Solo MIDI, Vigilio solo alterna Sync, PFL, Loop, Quantize, Slip, Vinyl y Master Tempo si recibió su luz durante los últimos diez segundos y el estado difiere del objetivo. Después de enviar la orden espera otro retorno antes de repetirla.

**FX** centra los controles Color en los cuatro canales. Comprueba el botón FX 1, Master Cue y Sampler Cue en rekordbox porque carecen de retorno en este mapa. Depth controla el parámetro asignado en tu perfil. En modo local con salida MIDI abierta también se envían valores absolutos, mientras que los botones de estado se restauran localmente. **Deshacer** solo está disponible sin salida MIDI. El reset conserva los puntos de cue, los temas cargados y el puerto.

## Vinilo y Pad FX

Activa **Solo MIDI** en F7. Cierra el diálogo y pulsa **Insert + G**. La ventana de Vinilo muestra las teclas de cada deck. **Insert + H** oculta el panel sin apagar el modo. **Insert + G** recupera los atajos normales.

En este modo, **Z/X** y **N/M** envían Pitch Bend. Con Insert siguen haciendo SEARCH. El CSV actual no transmite el movimiento continuo de un plato para scratch. Para practicar scratch real sobre el audio cargado en el navegador, sal de Solo MIDI y utiliza una pista local.

1. Revisa el mapa `Vigilio-DJ.csv` y elige en rekordbox un banco Pad FX que puedas personalizar. Guarda tus ajustes anteriores.
2. Configura en ese banco los efectos disponibles que quieras disparar. Usa una respuesta momentánea cuando la opción exista. Comprueba primero qué sucede al pulsar y soltar cada pad en rekordbox.
3. En Vinilo elige **Banco confirmado** y selecciona el mismo banco. Empieza con el volumen bajo. Los nombres de Vigilio son sugerencias. Cada tecla dispara la posición de pad que figura en la tabla y el efecto depende de tu configuración en rekordbox.

| Teclas izquierda / derecha | Posición | Efecto sugerido | Nota decimal FX 1 / FX 2 |
| --- | --- | --- | --- |
| S / K | 1 | Backspin | 60 / 84 |
| D / L | 2 | Vinyl Brake | 61 / 85 |
| V / punto | 3 | Echo | 62 / 86 |
| G / H | 4 | Roll | 63 / 87 |
| C / coma | 5 | Trans | 64 / 88 |

Prueba **S** en el deck 1. Para Pad FX 1 se envía `90 3C 7F` al pulsar y `90 3C 00` al soltar. Los decks usan los canales 1 a 4. Confirma el resultado de oído y en la pantalla de rekordbox. El indicador de salida de Vigilio solo confirma el envío. Si el efecto queda encendido, comprueba el modo de activación en rekordbox.

El banco de estos atajos vuelve a **No enviar FX** al salir de Vinilo o cambiar la conexión. El selector afecta a los atajos de Vinilo. Los pads normales de la mesa mantienen sus asignaciones. Las rutinas asistidas, Mi giro, el corte de canal, las curvas de frenado e Instant Doubles funcionan en audio local.

## Alcance

Consulta títulos, formas de onda, porcentajes y valores de mezcla en rekordbox. Elige allí la curva y asignación del crossfader y el tipo de Color FX. La preescucha separada requiere configurar salidas distintas para Master y auriculares en las preferencias de audio de rekordbox. MIDI solo transporta órdenes e indicadores.
