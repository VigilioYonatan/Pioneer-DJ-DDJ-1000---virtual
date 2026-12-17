/* DJ Academy dj-22 */
'use strict';
(()=>{
 const style=document.createElement('style');
 style.textContent=`#academy #acLab summary{color:#8ceacc}
#acStudio{background:#0d141d;border:1px solid #263c49;border-radius:9px;padding:9px;margin-bottom:10px}
#acStudio .acMeta{display:flex;align-items:center;gap:6px;justify-content:space-between;font-size:12px}
#acSpeed,#acScore{font:600 11px ui-monospace,monospace;white-space:nowrap;color:#ffca86}
#acScore{float:right}
#acChart{width:100%;height:auto;display:block;border-radius:6px;background:#090f17;margin:6px 0}
#acChart text{font:600 10px system-ui;fill:#c4cfde}
#acChart .acCursor{stroke:white;stroke-width:1.6}
#acStudio .acLine,#acRecap .acLine{margin:6px 0}
.acClips{display:grid;gap:5px;grid-template-columns:repeat(2,minmax(0,1fr))}
#academy :is(#acStudio,#acRecap) button{white-space:normal;height:auto;line-height:1.35;min-height:36px}
#academy :is(#acListenA,#acGuessA){color:#9ed6ff;border-color:#375a7a;background:#162738}
#academy :is(#acListenB,#acGuessB,#acToDeck){color:#a0f3d7;border-color:#2a5e55;background:#13322e}
#academy #acStudio button[aria-pressed=true]{box-shadow:inset 0 0 0 2px currentColor}
.acMixPad{display:flex;align-items:center;gap:7px;margin:7px 0}
#academy #acBlend{min-width:32px;width:0;flex:1;accent-color:#8ceacc;cursor:pointer}
#acRatio{font:11px monospace;color:#bde4ff}
#academy #acResult{min-height:2.8em;color:#ffda99;font-size:12px}
#acStudio small,#acRecap small{display:block;color:#abbfd3;line-height:1.5;font-size:11.5px}
#acRecord{border-left:2px solid #67ddbd;padding:5px 9px;background:#16252e;margin:7px 0;color:#bceadd}
#academy #acMemo{width:100%;min-height:56px;resize:vertical;box-sizing:border-box;padding:7px;border-radius:6px;font:13px system-ui;line-height:1.45;background:#0d141d;color:white;border:1px solid #3b5266;user-select:text}
#acRecap{padding-bottom:6px}
#academy :focus-visible{outline:2px solid #ffe191;outline-offset:1px}
@media(pointer:coarse){#academy :is(#acStudio,#acRecap) button{min-height:44px}}


#academy{position:fixed;z-index:9990;width:min(332px,calc(100vw - 12px));min-width:min(270px,95vw);max-width:98vw;max-height:95dvh;overflow:auto;resize:none;overscroll-behavior:contain;background:#11161e;border:1px solid #465360;box-shadow:0 10px 32px #0009;border-radius:12px;font:13px/1.45 system-ui;color:#ecf2fa;opacity:var(--alpha);text-align:left;box-sizing:border-box}
#academy[hidden],#academy [hidden],#academy.mini .acMain{display:none!important}
#academy.mini{height:auto!important;resize:none}
#academy.acAuto:not(:hover):not(:focus-within){opacity:min(.48,var(--alpha))}
#academy.acPass{pointer-events:none}#academy.acPass :is(.acHead,#acOptions){pointer-events:auto}
#academy :is(button,select){font:600 12px system-ui;min-height:31px;padding:5px 8px;min-width:0;max-width:100%}
.acHead,.acLine,#acOptions label{display:flex;gap:6px;align-items:center}
.acHead{position:sticky;top:0;padding:6px 9px;background:#202936;z-index:1}
.acHead strong{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:move;color:#85f1ce;touch-action:none;user-select:none}
.acHead button{width:32px}
.acMain,#acOptions{padding:10px 12px}
#acOptions{background:#1a212d}#acOptions label{margin-bottom:7px}
#acOptions input[type=checkbox]{width:16px;height:16px;appearance:auto}
#acOptions input[type=range]{flex:1;min-width:60px}
.acLine>*{flex:1}#acPrev,#acNext{flex:0 0 38px}
#academy #acTopic{width:100%;color:#fff;margin:8px 0 4px;font-size:14px}
#acProgress{height:6px;accent-color:#6fe2c7}#acCount{text-align:right;color:#afbdd1}
#academy p{margin:8px 0;line-height:1.45;font-size:13px}
#acWhy{color:#bbcbdb;margin-bottom:10px}#acWhy summary{cursor:pointer;color:#ffd183}
#acCheck,#acMedia{font-size:12px;color:#adbed1;margin:7px 0}
#acExplore{margin-top:10px;border-top:1px solid #384356;padding-top:10px}#acExplore p:last-child{font-size:12px;color:#ffd183}#acMedia a,#acExplore b,#acCheck.met{color:#79e6cb}
#academy #acDone{background:#174139;color:#adffe4;border-color:#337668}
body .acMark{outline:2px solid #ffbe46!important;outline-offset:1px;box-shadow:0 0 10px #ffb229aa!important}
@media(max-height:520px){#academy{font-size:12px}#academy .acMain{padding:6px 10px}#academy p{margin:5px 0}}
#academy{max-width:calc(100vw - 8px);max-height:calc(100dvh - 8px);scrollbar-width:thin;scrollbar-color:#506278 transparent}
#academy:not(.mini){min-height:min(210px,90dvh)}
#academy.mini #acFoot{display:none}
#acFoot{position:sticky;bottom:0;display:flex;justify-content:flex-end;background:#11161e}
#academy.flip #acFoot{justify-content:flex-start}
#academy #acGrip{background:none;border:0;color:#8eb4c6;touch-action:none;cursor:nwse-resize;font-size:19px;width:36px;line-height:22px;padding:0}
#academy.flip #acGrip{transform:scaleX(-1);cursor:nesw-resize}
#academy.sizing iframe{pointer-events:none}
#academy #acCourse details{border-top:1px solid #30404b;padding:0;margin:0;color:#cad7e6}
#academy #acCourse summary{cursor:pointer;line-height:1.4;padding:9px 0;font-weight:600;color:#d8e6f1}
#academy #acCourse details[open] summary{color:#8ceacc}
#acIntro{overflow-wrap:anywhere;line-height:1.55}#acIntro summary{color:#97ede0}#acIntro h4,#acIntro b{color:#b3d9ff}#acIntro h4{font-size:1em;margin:10px 0 4px}#acIntro dl{display:grid;grid-template-columns:minmax(0,32%) 1fr;gap:1px;margin:8px 0}#acIntro dt,#acIntro dd{padding:6px;background:#17293b;margin:0}#acIntro dt{font-weight:700;color:#99ede0}#acIntro ol{margin:5px 0 10px;padding-left:21px}#acIntro li{margin-bottom:5px}#acIntro li::marker{color:#8cd9fc;font-weight:700}#acIntro .memory{background:#14342f;padding:8px;border-left:3px solid #7ae6cc;color:#edfdf9}
#acIntro{margin:9px 0}
#academy #acHeading{margin:8px 0;font-size:16px;line-height:1.3;color:#f1f7ff}
#acExam,#acSteady{background:#102631;padding:9px;margin:6px 0;border:1px solid #336173;border-radius:8px}
#acExam button,#acNoteConfirm{width:100%;margin-top:5px;min-height:36px}
#academy #acExam button.earned{color:#afffe2;border-color:#347565;background:#153b34}
@media(pointer:coarse){#academy #acExam button{min-height:44px}}
#acSteady progress{width:100%;accent-color:#76e6c2}
#acDelta{font-variant-numeric:tabular-nums;color:#cfeaff}
#acScale{position:relative;margin:10px 4px;height:9px;border-radius:5px;background:linear-gradient(to right,#544447 38%,#238467 38% 62%,#544447 62%)}
#acScale:before,#acNeedle{position:absolute;top:-4px;bottom:-4px;left:50%;width:1px;background:#b3ffee;content:''}
#acNeedle{width:4px;border-radius:2px;background:#ffb959}
#acVisual{display:flex;gap:3px;margin:10px 0;align-items:stretch;flex-wrap:wrap}
#acVisual span{border:1px solid #407389;flex:1;text-align:center;border-radius:4px;padding:5px 2px;background:#18354b;color:#c5eaff;font-size:11px}
#acVisual span:nth-child(even){border-color:#318775;color:#acffdd;background:#143c38}
#acVisual span.hot{background:#704814;color:#fff1b1;border-color:#ffd272}
#acVisual.track{align-items:end;height:54px}
#acVisual.track span{padding:0;min-height:3px}
#acLinks button,#acReturn{min-height:32px;white-space:normal;height:auto;text-align:left;width:100%;margin:3px 0}
#acIntro>b{color:#99edda}
#acIntro .acCase{margin:9px 0;padding:8px 10px;background:#193046;border-radius:6px;border-left:3px solid #84c7ff;color:#edf6ff}
#academy #acExample{margin:2px 0}
#academy #acStart{width:100%;margin-bottom:7px;border-color:#397e77;background:#154139;color:#caffef}
#academy #acStep:focus-visible{outline:2px solid #87e7cd;outline-offset:2px}
#acMeaning{margin:6px 0 10px;color:#edf6ff}#acAim{margin:3px 0 9px}#acGuide .memory{margin:8px 0}
#acCourse details:last-of-type{margin-bottom:8px}
#acWalk{display:flex;align-items:center;gap:6px;margin:6px 0 9px;color:#a4bdd1;font-size:12px}
#acTrail{display:flex;gap:5px;flex-wrap:wrap;margin-top:7px}
#acTrail span{border-radius:50%;background:#293444;color:#d2dcea;text-align:center;width:20px;line-height:20px}
#acTrail .passed{background:#165046;color:#98ffe1}
#acTrail .now{background:#ffc267;color:#181d25;font-weight:bold}
#acWalk span{flex:1;text-align:center}
#academy #acWalk button{color:#8ceacc;background:#152c2b}
#academy #acStep{color:#f2f5fa;font-size:14px;line-height:1.48}
#academy .acMain{overflow-wrap:anywhere}
#acChoices{display:grid;gap:6px;grid-template-columns:minmax(0,1fr)}
#academy #acChoices button{white-space:normal;line-height:1.45;text-align:left;padding:9px}
#academy #acChoices .rightPick,#academy #acChoices .wrongPick{opacity:1;border-color:#69e8c2;color:#91ffdf}
#academy #acChoices .wrongPick{border-color:#ffab80;color:#ffc198}
#acBeats{display:flex;gap:4px;margin:10px 0}
#acBeats span{background:#253240;border-radius:4px;flex:1;text-align:center;line-height:24px;font-variant-numeric:tabular-nums}
#acBeats span:nth-child(4n+1){border-bottom:2px solid #ffba6a}
#acBeats.long{display:grid;grid-template-columns:repeat(8,1fr)}
#acBeats.long:before{grid-column:1/-1;justify-self:center}
#acBeats span.hit{background:#186653;color:white}
#acBeats span.miss{background:#51381d;color:#ffd69d}
#acBeats:before{content:"";width:9px;height:9px;align-self:center;border-radius:50%;background:#85ffce}
#acRhythm[open] #acBeats:before{animation:acPulse var(--period) linear infinite}
@keyframes acPulse{0%{opacity:1;transform:scale(1.2)}45%,100%{opacity:.2;transform:scale(.8)}}
@media(prefers-reduced-motion:reduce){#acRhythm[open] #acBeats:before{animation:none}}
#academy #acTap{touch-action:manipulation;min-height:46px;background:#16483e;color:#bcffeb;flex:1}
#acValue{color:#ffca8d;font-variant-numeric:tabular-nums}
#academy #acRestart{font-size:11px;padding:3px 6px}
#academy #acVideo[open]{padding-bottom:6px}
#acWhere{font-size:12px;color:#ffca74;margin:6px 0}
#acGood{color:#95ecc7}#acBad{color:#ffb89d}
#acRep{margin-bottom:9px}
#acPlayer iframe{display:block;border:0;border-radius:6px;width:100%;aspect-ratio:16/9;min-height:200px;background:#05080b}
#acArrow{position:fixed;pointer-events:none;z-index:9989;left:0;top:0;width:28px;height:28px;filter:drop-shadow(0 0 3px #000)}
#acArrow:before{content:"";display:block;width:100%;height:100%;background:#ffc255;clip-path:polygon(0 38%,54% 38%,54% 12%,100% 50%,54% 88%,54% 62%,0 62%)}
`;
 document.head.append(style);
})();
// DJ Academy · static lessons, live console state and chapter links. Video loaded only on request.
(()=>{
 const launch=$('#tutorial'), box=document.createElement('section');
 box.id='academy';box.hidden=true;box.setAttribute('aria-label','Tutorial de mezcla');
 document.body.append(box);
 const key='vigilio.dj.academy.v1';
 let prefs={};
 try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&typeof saved==='object'&&!Array.isArray(saved))prefs=saved}catch{}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}};
 // Chapter times are absolute. A blank end marks a video without a verified chapter boundary.
 const cdj='lQthNwapL3w',monitor='Y9bKWXDV3C8',manualMix='lZasjsZ-5js',blend='gYhMCKl2odM',beatFx='A708IpCsRng';
 const videos={
  rec:['2a2mZ4A2xTI','1:19','2:16','Grabación en rekordbox'],
  sampler:['UyTvpUDUoPs','0:00','','Sampler de rekordbox'],
  midi:['acH89m2OtJA','0:00','','Ejemplo de mapeo en rekordbox con Xone K2'],
  desk:['khDUrG699KU','0:00','','Controles de una mesa DJ'],
  bpm:['Ie5pmFr-Wbs','0:00','','Sincronización de BPM'],
  tone:['1sdPqvzApwY','0:00','','Rueda de Camelot y mezcla armónica'],
  cue:['zxIiveIVlFk','4:37','5:58','Asignar Hot Cues con controlador'],
  phrase:['eIFHk3B30HE','0:00','','Pulsos, compases y frases'],
  align:[manualMix,'1:30','5:00','Sincronización manual con vinilos'],
  phones:[monitor,'3:11','4:48','Salida de audio y preescucha'],
  eq:['1Ns8D30A7CQ','0:00','','Ecualización en una DDJ-SX2'],
  mix:['_tEWhFMHWL8','0:00','','Mezcla y transiciones'],
  ear:[manualMix,'3:00','5:00','Reconocer el bombo de oído'],
  tempo:[manualMix,'5:00','8:00','Ajustar velocidad con pitch'],
  exit:['NxR6SdHP2jI','2:01:58','2:05:58','Transición de emergencia','EN'],
  mash:[blend,'1:03','2:51','Montar una voz sobre una base'],
  gain:[monitor,'6:25','7:58','Niveles y volumen'],
  bass:['rcXFmI6Uh3U','9:57','12:23','Cambio de bajos con fader · ejemplo en psytrance'],
  color:[monitor,'9:38','10:50','Introducción a los efectos'],
  loop:[blend,'1:28','1:53','Preparar un bucle de ocho tiempos'],
  jump:['hFTGzE1a68c','0:00','','Saltos con Beat Jump en rekordbox'],
  pads:[cdj,'4:30','5:30','Hot Cues y loops en CDJ'],
  keys:['_d1xMOSn738','24:16','25:16','Modo Keyboard','EN'],
  echo:['U7M_mTIPTq0','0:46','1:46','Echo'],
  double:['my9n3W3uJDE','10:14','12:00','Entrada al drop','EN'],
  three:['zxqXs7i2mzY','0:00','','Mezcla a tres decks'],
  scratch:['_7B6_SL4dTI','0:00','','Primeros gestos de scratch'],
  fx:[beatFx,'1:30','3:11','Ejemplos de Beat FX'],
  padfx:['Gqlldh6Jikc','0:00','','Hot Cues, loops y Pad FX']
 };
 videos.sync=videos.bpm;videos.drop=videos.align;
 const transport=[cdj,'2:50','3:50','Transporte en CDJ'];
 const grid=[cdj,'5:30','6:20','Slip y Quantize en CDJ'];
 const chapters={
  'Carga un tema':[cdj,'2:00','2:50','Navegar y cargar en CDJ'],
  'Pon en marcha el izquierdo':transport,'Marca el inicio':transport,
  'Fader del canal':[blend,'2:17','2:51','Contar tiempos con el fader'],
  Crossfader:[monitor,'4:48','6:25','Posición del crossfader'],
  'Cuadrícula y Quantize':grid,'Slip y retorno':grid,
  'Master Tempo':[cdj,'3:50','4:30','Pitch y Master Tempo'],
  'Slip Roll':[beatFx,'3:11','5:00','Slip Roll y Slip Loop'],
  'Loop de enlace':videos.loop,'Prepara el doble':videos.jump,
  'Separa sub y textura':videos.eq,'Regreso a velocidad DnB':videos.bass,
  'Pregunta y respuesta':[blend,'2:17','2:51','Ritmo y fader'],
  'Open format':videos.echo,'Echo':videos.echo
 };
 const embedded=row=>chapters[row.title]||videos[row.video];
 const levels=['Básico','Intermedio','Avanzado','Senior','Por género','Efectos','DnB','Dubstep','Neurofunk','Halftime','Cabina profesional','Trucos de mezcla','Exámenes'];
 const rows=[];
 const L=()=>decks[sides[0]],R=()=>decks[sides[1]];
 // These IDs are the original storage keys. Changing the syllabus never renumbers saved work.
 const add=(level,title,target,tip,listen,video,test)=>rows.push({id:rows.length,level,title,target,tip,listen,video,test});
 const playing=()=>!!L().src&&!!R().src;
 const aligned=()=>Math.abs(L().rate*L().bpm-R().rate*R().bpm)<.2;
 add(0,'Conoce la mesa','.left .number','Localiza los dos lados y el mezclador central. Cambia el número iluminado de cada lado.','Cada lado controla un reproductor a la vez. No hace falta cargar ni reproducir música.','desk');
 add(0,'Carga un tema','#library','Abre Biblioteca con F9. Elige una canción para cada lado. Para practicar también puedes cargar demos.','Comprueba los dos títulos sin iniciar la reproducción. Usa pistas de práctica para no reemplazar material que estés utilizando.','desk');
 add(0,'Pon en marcha el izquierdo','.left .play','A volumen cómodo, pulsa Play a la izquierda. Pulsa otra vez para pausar y una vez más para continuar.','Observa si al reanudar escuchas la continuación o el comienzo.','desk',()=>!!L().src);
 add(0,'Marca el inicio','.left .cue','Con la pista pausada busca un golpe en la onda. Pulsa CUE. Reproduce y pulsa CUE otra vez para regresar.','El primer golpe debe entrar entero. El botón redondo pertenece al reproductor.','cue',()=>!L().src&&Math.abs(L().pos-L().cue)<.03);
 add(0,'Cuenta una frase','.left .screen canvas','En música de 4/4 cuenta cuatro pulsos por compás. Empieza por cuatro compases y une dos bloques para llegar a ocho.','Busca un cambio al empezar el noveno compás. Compara después con frases de 16 y 32 compases.','phrase');
 add(0,'Tempo y BPM','.right .pitchpanel input','Escucha el lado derecho. Sube el tempo al menos un 5 %, escucha unos segundos y vuelve a 0 %.','Compara la separación entre golpes. A 120 BPM hay dos pulsos por segundo.','tempo');
 add(0,'Sincroniza los decks','.right [data-action=sync]','Reproduce el izquierdo y pulsa SYNC a la derecha para seguirlo. Otra pulsación lo desvincula.','Si oyes dos golpes separados, revisa la cuadrícula de ambas canciones.','sync',()=>R().leader===L());
 add(0,'Iguala el nivel','L.TRIM','Compara dos partes de intensidad similar, una por vez. Baja el TRIM de la que entra más fuerte y vuelve a escuchar.','La entrada alimenta el canal. Observa los medidores y conserva margen al sumar.','gain');
 add(0,'Fader del canal','R.VOL','Con el derecho reproduciendo, baja su deslizador vertical a la mitad (45–55 %) y vuelve al 80 % aproximadamente (75–85 %).','El fader regula cuánto aporta ese canal. TRIM ajusta la entrada.','mix',()=>!!R().src&&Math.abs(R().values.VOL-80)<=5);
 add(0,'Crossfader','#cross','Con ambos decks sonando y asignados a A y B, recorre A, centro, B y centro. Usa Espacio para centrar.','Escucha cómo sale A. Los canales en THRU ignoran el crossfader.','mix',()=>playing()&&Math.abs(+$('#cross').value)<=2);
 add(0,'Ecualiza por bandas','L.LOW','Baja LOW del izquierdo. Después prueba MID para voces y HI para platos. Doble clic centra cada perilla.','Quitar una banda deja sitio al otro tema. Compara una banda a la vez.','eq',()=>L().values.LOW<=-12);
 add(0,'Preescucha','R.PFL','En Audio configura la salida de auriculares. Cierra del todo el fader derecho, activa su CUE y reproduce ese lado. Sin otra salida, compara los ejemplos del laboratorio en modo Aprender.','Ajusta CUE/MST para comparar el tema entrante con la mezcla antes de abrirlo.','phones',()=>cueEnabled&&R().pflOn);
 add(0,'Primera transición','#cross','Con A sonando, inicia B en el primer golpe de una frase. Cuenta ocho compases de 4/4 mientras cruzas hacia B. Pausa A al terminar.','Comprueba que el ritmo siga estable y no haya un salto de volumen.','mix',()=>!L().src&&R().src&&+$('#cross').value>=95);
 add(0,'Graba y revisa','#record','Pulsa REC, haz una mezcla corta y vuelve a pulsar para terminar. Guarda la toma.','Escucha con los ojos cerrados. Apunta dónde cambia bruscamente el nivel.','rec');
 add(1,'Cuadrícula y Quantize','.left [data-action=quant]','Alinea GRID con un golpe claro y activa QNT. Comprueba la posición de un bucle de cuatro pulsos.','La cuantización aproxima al pulso calculado. Una cuadrícula incorrecta desplaza los cortes.','bpm',()=>L().quant);
 add(1,'Beatmatching manual','.right .platter','Apaga SYNC. Iguala BPM y empuja suavemente el borde del jog derecho hasta unir los bombos.','Si se separan cada vez más, corrige tempo. Si el desfase es constante, corrige posición.','align',()=>playing()&&!R().leader&&aligned());
 add(1,'Hot Cue y Memory','.left [data-mode="0"]','Elige HOT CUE y pulsa un pad vacío al inicio de una frase. MEM guarda una referencia para CALL.','Un pad ocupado salta a su marca. Usa un espacio libre para conservar las anteriores.','cue',()=>L().mode===0&&L().hot.some(v=>v!=null));
 add(1,'Loop automático','.left [data-action=loop]','Con Play activo, pulsa 4 ↻ en el primer golpe. Repite el botón para salir.','El último golpe debe enlazar con el primero sin tropiezo.','pads',()=>!!L().loop);
 add(1,'Loop manual','.left [data-action=loopIn]','Sin loop activo, marca IN y pulsa OUT cuatro pulsos después. Prueba ½ y 2× dentro del loop.','Acorta el final hasta que no se repita el primer golpe de la frase siguiente.','loop',()=>!!L().loop);
 add(1,'Beat Jump','.left [data-mode="2"]','Selecciona JUMP. El último pad avanza 16 pulsos y el primero vuelve 16.','En 4/4 son cuatro compases. Comprueba la frase antes de lanzar el salto.','jump',()=>L().mode===2);
 add(1,'Slip y retorno','.left [data-action=slip]','Activa SLIP. Deja sonar un loop corto y sal después de dos compases.','El tema retoma el punto al que habría llegado sin el loop.','loop',()=>L().slip);
 add(1,'Master Tempo','.right [data-action=mt]','Activa MT y mueve un poco el tempo. Compara la voz con MT apagado.','Busca conservar la afinación. Los cambios extremos pueden introducir artefactos.','tempo',()=>R().mt);
 add(1,'Armonía y Camelot','.left .tempo button','Comprueba el tono de ambos temas. Prueba el mismo código Camelot o un número vecino con la misma letra.','Si dos melodías chocan, mezcla en una sección de batería aunque los códigos encajen.','tone');
 add(1,'Intercambio de graves','R.LOW','Quita LOW de B, introduce B y cambia los graves en el primer golpe de la frase. Baja LOW de A mientras centras el de B.','Evita dos subgraves dominantes. Compara el peso del bombo antes y después.','bass',()=>playing()&&L().values.LOW<=-12&&Math.abs(R().values.LOW)<2);
 add(1,'Salida con filtro','L.FILTER','Selecciona Filter en Color FX. Gira a la derecha al retirar A. Centra la perilla antes de reutilizarlo.','El paso alto reduce graves. Evita dejar la mezcla sin cuerpo.','color',()=>$('#color').value==='Filter'&&L().values.FILTER>15);
 add(1,'Salida con eco','#effect','Elige Echo en el canal saliente. Usa Beat 1/2 y Depth bajo. Activa FX al final de la frase y pausa el deck.','Deja caer las repeticiones y luego apaga FX. Evita enviarlo al master por error.','echo');

 add(2,'Double drop','.right .cue','En pausa, marca con CUE un punto cuatro compases antes del impacto en cada pista. Iguala el tempo y alinea los golpes.','Alinea los ataques con el jog y deja un único bajo dominante. Baja TRIM antes de sumar.','drop');
 add(2,'Triple drop y capas','.left .number','Prepara un tercer deck con percusión. Súmalo cuatro compases después de ensayar el doble y adelanta su entrada hasta el drop.','Retira las capas que tapen la caja. Verifica qué canales comparten lado.','three');
 add(2,'Cuatro decks','.right .number','Distribuye base, voz, percusión y relevo en cuatro canales. Abre uno por frase y retira uno antes de introducir otro.','Prueba con los faders de canal para controlar capas independientes.','three');
 add(2,'Drop swap y amago','#cross','Prepara el drop de B. Retira A justo antes del golpe y abre B en el uno. Para un amago deja un pulso de silencio.','Mantén la cuenta durante el hueco. Un corte fuera de frase rompe la tensión.','double');
 add(2,'Voz sobre instrumental','R.MID','Alinea una acapella con la base. Reduce un poco los medios de la base si tapa las palabras.','Si la voz suena fuera de tono, prueba otra tonalidad antes de subir el volumen.','mash');
 add(2,'Pads y sampler','.left [data-mode="4"]','Abre SAMPLE y arrastra un audio corto a un pad libre. Dispara en el primer golpe.','Ajusta el nivel del sampler antes de añadirlo al tema.','sampler');
 add(2,'Teclado de pads','.left [data-mode="5"]','Guarda una nota corta en el primer Hot Cue. Pulsa KEYS y compara dos pads.','Escucha cómo cambia la altura del fragmento. Deja huecos entre notas.','keys');
 add(2,'Scratch de entrada','.left .platter','En modo local activa VINYL. Pulsa Ins + G y alterna las teclas Atrás y Adelante del panel sobre el primer golpe. También puedes mover el centro. Suelta a tiempo.','Usa movimientos cortos. El jog virtual no reproduce el tacto del hardware.','scratch');
 add(2,'Cambio 87 ↔ 174','.right .tempo button','Cuenta dos pulsos rápidos por cada uno lento. Alinea el inicio de ambas frases sin duplicar la velocidad de reproducción.','Si Sync exige un salto extremo, desactívalo y mezcla manualmente.','phrase');
 add(3,'Margen y fase','#master','Compara el master con uno y con dos temas. Alterna los graves, escuchando si el bajo desaparece al sumar.','Si pierde fuerza revisa alineación y elige un solo sub. El medidor de nivel no mide fase.','gain');
 add(3,'Energía del set','#library','Ordena cinco pistas con una apertura, una subida, un descanso, un pico y un cierre. Ensaya las entradas.','Una pista más fuerte no siempre tiene más energía. Iguala niveles para comparar.','mix');
 add(3,'Recupera la mezcla','#cross','Si se desajusta, conserva el deck estable. Retira el otro, vuelve a CUE y reintenta en la frase siguiente.','Prioriza mantener el pulso. Evita parar las dos pistas.','exit');
 add(3,'MIDI y rekordbox','#midi','En F7 selecciona el puerto y confirma la asignación de Play en rekordbox con el volumen bajo.','En Solo MIDI la consola envía órdenes. Confirma la respuesta en rekordbox. Un LED no confirma audio.','midi');
 add(3,'Ensayo guiado con MCP','#aiDJ','Abre F10 y empieza con Solo lectura. Pide una propuesta de transición. Para practicar sin conexión usa DJ Coach.','Antes de autorizar control comprueba origen, destino, volumen y modo local o MIDI.');
 for(const [name,tip,v] of [
 ['DnB','Alinea dos frases de 16 compases. En el cambio retira el bajo de A y abre B.','drop'],
 ['Neurofunk','Alterna dos bajos complejos cada ocho compases. Mantén la caja de referencia.','bass'],
 ['Dancefloor','Cruza la subida con la intro y cambia al drop entrante en un solo golpe.','double'],
 ['Liquid DnB','Mezcla durante 32 compases con tonalidades vecinas. Deja una melodía al frente.','tone'],
 ['Halftime','Cuenta a 87 sobre 174 BPM. Entra con la caja lenta al inicio de la frase.','phrase'],
 ['Dubstep','Prepara un drop alternativo. Deja respirar el último pulso antes del corte.','double'],
 ['Riddim','Alterna el crossfader por pulsos en dos bucles alineados de cuatro pulsos. Evita cortar la cola de cada caja.','loop'],
 ['Colour Bass','Prueba primero el acorde de B sobre A. Cambia en el silencio de la melodía.','tone'],
 ['House','Introduce los platos de B durante 16 compases y cambia el bombo al comenzar la frase.','bass'],
 ['Techno','Añade un loop de percusión en el tercer canal y retíralo antes del breakdown.','three'],
 ['Reguetón','Entra con el dembow de B al terminar la voz de A. Deja un eco corto en la última palabra.','echo'],
 ['Cumbia','Busca el primer golpe de la güira y corrige con el jog si el tempo humano cambia.','ear'],
 ['Open format','Sal con eco sobre el último acento y presenta el nuevo tempo sin forzar Sync.','exit']
 ])add(4,name,'#cross',tip,'Ejercicio de estilo. El video ilustra la técnica general. Escucha el cambio de frase y ajusta de oído.',v);
 fxNames.forEach((name,i)=>add(5,name,'#effect','Asigna un canal, selecciona '+name+' y prueba FX a poca profundidad. '+[
 'Prueba el eco con una frase grave.','Repite una sílaba a medio pulso.','Compara 1/4 y 1/2 sobre una caja.','Deja crecer la cola en una subida.','Da espacio al último golpe.','Divide cada pulso en dos cortes iguales.','Barre una batería sostenida.','Añade movimiento metálico a los hats.','Prueba el barrido sobre un pad.','Cambia la altura de una voz.','Repite un pulso y escucha el retorno.','Congela un fragmento rítmico.','Escucha el reinicio brusco de la modulación.','Compara el movimiento de ida y vuelta con Saw.'
 ][i],'Compara con FX apagado. Reduce Depth si el efecto oculta el ataque.',i===1?'echo':'fx',()=>!!fx&&+$('#effect').value===i));
 for(const [i,tip] of ['Gira a la izquierda para quitar brillo y a la derecha para reducir graves.','Añade repeticiones cortas en una pausa vocal.','Cambia la altura con un giro pequeño.','Empieza casi en cero. El ruido puede sonar incluso sin pista.'].entries()){
  const name=$('#color').options[i].text;
  add(5,name+' · Color','L.FILTER','Selecciona '+name+' en Color FX. '+tip,'Devuelve el mando al centro antes de cambiar de efecto.','color',()=>$('#color').selectedIndex===i&&L().values.FILTER!==0)
 }
 add(5,'Pad FX','.left [data-mode="3"]','Selecciona PAD FX y pulsa el primer pad. Prueba el último para retirar el efecto.','Compara el efecto rítmico con la señal seca.','padfx',()=>L().mode===3);
 const coaching=new Map(`Conoce la mesa|Comprueba el número iluminado antes de elegir un reproductor.|Pensar que el lado izquierdo siempre controla el 1.|Señala el centro y alterna 1, 3, 1 y después 2, 4, 2.
Carga un tema|Comprueba qué reproductor recibe cada canción.|Cargar dos veces en el mismo reproductor por error.|Localiza los dos títulos sin iniciar la reproducción.
Pon en marcha el izquierdo|Observa el tiempo al pausar.|Pulsar Play repetidamente si el volumen está bajo.|Reanuda dos veces desde posiciones diferentes.
Marca el inicio|En pausa, sitúate justo antes del ataque del bombo.|Marcar después de que haya empezado el golpe.|Vuelve al mismo golpe tres veces sin cortar su ataque.
Cuenta una frase|Cuenta el número de compás en lugar del primer pulso.|Volver a empezar cada vez que oyes un plato.|Predice un cambio ocho compases antes sin mirar la onda.
Tempo y BPM|Compara la velocidad con la posición de 0 %.|Confundir 0 % de cambio con velocidad cero.|Distingue de oído cuál de dos velocidades es la original.
Sincroniza los decks|Comprueba el primer tiempo antes de activar Sync.|Dar por alineadas las frases solo porque coinciden los BPM.|Comprueba que los golpes coinciden durante cuatro compases.
Iguala el nivel|Compara partes de intensidad parecida.|Comparar una intro tranquila con un drop fuerte.|Reproduce cada pista por separado y ajusta la que entra más fuerte.
Fader del canal|Mueve despacio el deslizador vertical.|Compensar con TRIM cada movimiento del fader.|Pasa por la mitad antes de volver al nivel inicial.
Crossfader|Comprueba las asignaciones A y B antes del cruce.|Esperar que THRU se silencie al cruzar.|Llega al extremo contrario en cuatro compases exactos.
Ecualiza por bandas|Cambia una banda y escucha antes de tocar la siguiente.|Subir todas las bandas para ganar volumen.|Identifica bombo, voz y platos con tres recortes separados.
Preescucha|Baja el nivel de auriculares antes de activar CUE.|Abrir el canal al público para buscar el inicio.|Encuentra el uno en auriculares sin alterar el master.
Primera transición|Prepara el canal entrante antes del cruce.|Retirar el tema anterior antes de confirmar la entrada.|Haz tres cruces seguidos sin perder el pulso.
Graba y revisa|Conserva una toma corta de referencia.|Cambiar varios ajustes sin saber cuál mejoró la mezcla.|Compara dos tomas e identifica un único cambio útil.
Cuadrícula y Quantize|Revisa el pulso al inicio y al final del tema.|Cuantizar sobre una cuadrícula desplazada.|Crea tres loops en lugares distintos sin doble golpe.
Beatmatching manual|Corrige velocidad y después posición.|Empujar el jog continuamente para ocultar una deriva.|Mantén el pulso ocho compases. Al repetir, prueba sin mirar los BPM.
Hot Cue y Memory|Reserva los mismos pads para intro, subida y drop.|Pulsar un pad ocupado creyendo que está vacío.|Localiza tres secciones de oído y vuelve al inicio.
Loop automático|Empieza con cuatro golpes de percusión limpia.|Dejar una sílaba cortada repitiéndose.|Entra y sal dos veces sin perder el uno.
Loop manual|Cuenta el final como el primer tiempo siguiente.|Pulsar OUT al comienzo del cuarto golpe.|Encadena dos repeticiones y sal al cambio de frase.
Beat Jump|Calcula pulsos antes de saltar.|Confundir 16 pulsos con 16 compases.|Avanza cuatro compases y vuelve al mismo golpe.
Slip y retorno|Cuenta el pulso original durante el loop.|Esperar volver al inicio del bucle al salir.|Predice la palabra que sonará al volver.
Master Tempo|Compara una vocal sostenida con MT encendido y apagado.|Suponer que MT corrige la tonalidad de una canción distinta.|Reconoce cuándo una variación de tempo empieza a degradar la voz.
Armonía y Camelot|Prueba dos melodías a volumen parejo.|Confiar solo en la etiqueta de tonalidad.|Elige de oído entre dos candidatos del mismo BPM.
Intercambio de graves|Decide qué canción sostiene el subgrave en cada frase.|Dejar ambos LOW al máximo durante el drop.|Intercambia en el uno y repite en sentido inverso.
Salida con filtro|Deja espacio para el grave entrante.|Olvidar el filtro abierto al reutilizar el canal.|Recorta durante cuatro compases y vuelve al centro con el canal cerrado.
Salida con eco|Escucha la cola antes de subir Depth.|Enviar por accidente el efecto a ambos temas.|Haz una salida en la que se entienda la última palabra.
Double drop|Marca cada entrada contando hacia atrás desde el drop.|Sumar dos bajos y dos voces sin comprobar margen.|Haz coincidir el primer golpe tres veces seguidas.
Triple drop y capas|Ensaya cada pareja antes de sumar la tercera capa.|Añadir tres temas completos desde el principio.|Mantén un bajo, una caja clara y una textura distinguible.
Cuatro decks|Asigna una función a cada canal.|Olvidar qué dos canales comparten el mismo lado.|Retira cada capa por separado sin perder la base.
Drop swap y amago|Ensaya el corte primero con las pistas a nivel bajo.|Contar el silencio como un compás extra.|Alterna un corte directo y otro con un pulso de hueco.
Voz sobre instrumental|Prueba la voz sola y después con el acompañamiento.|Superponer dos letras a la vez.|Mantén inteligible una frase completa sin subir el master.
Pads y sampler|Ajusta el nivel del sample antes de abrir la mezcla.|Lanzar un sample largo sobre una voz principal.|Dispara tres acentos separados y deja libre el siguiente golpe.
Teclado de pads|Elige un ataque corto y bien afinado.|Usar una frase larga para tocar notas rápidas.|Repite un motivo de tres notas y termina en la inicial.
Scratch de entrada|Ensaya con un golpe aislado y el canal bajo.|Arrastrar el borde cuando quieres detener el disco.|Suelta el golpe en el uno cuatro veces.
Cambio 87 ↔ 174|Usa dos pulsos rápidos por uno lento.|Acelerar al doble una pista que ya encaja.|Cambia de lectura sin perder el primer tiempo.
Margen y fase|Compara cada bajo solo y los dos juntos.|Tomar una caída de nivel como prueba suficiente de cancelación.|Alterna las fuentes y conserva una base definida sin saturar.
Energía del set|Anota qué aporta cada pista.|Subir volumen para simular mayor intensidad.|Diseña dos recorridos de cinco canciones con picos distintos.
Recupera la mezcla|Mantén audible el canal estable.|Parar ambos decks ante un pequeño desfase.|Provoca un desajuste en las demos y recupérate en ocho compases.
MIDI y rekordbox|Verifica un control y su canal antes del mapeo completo.|Enviar Play repetidamente sin comprobar la respuesta.|Comprueba Play y CUE de cada lado con el master bajo.
Ensayo guiado con MCP|Consulta el estado antes de ejecutar un plan.|Autorizar control externo para una práctica local.|Propón una mezcla, revisa el destino y cancélala a mitad.
DnB|Marca las cajas de referencia antes del relevo.|Soltar B una frase antes del drop.|Cambia el bajo al terminar 16 compases.
Neurofunk|Alterna texturas en los huecos del bajo.|Superponer dos Reese de espectro ancho.|Consigue dos respuestas de ocho compases con caja clara.
Dancefloor|Elige qué subida anuncia el drop.|Dejar sonar dos redobles que acaban a destiempo.|Cambia en el primer golpe después de la subida.
Liquid DnB|Deja respirar las colas melódicas.|Cruzar dos voces principales durante toda la frase.|Haz un cruce largo sin tapar la melodía.
Halftime|Sigue la caja lenta como ancla.|Forzar Sync si el tempo se detectó a la mitad.|Alterna cuatro compases lentos con ocho rápidos.
Dubstep|Reserva el primer golpe del drop para B.|Dejar dos impactos graves al mismo nivel.|Cambia de drop manteniendo el silencio previo.
Riddim|Empieza con cortes de un compás.|Acelerar el patrón antes de dominarlo.|Reduce los cortes a dos pulsos sin perder la caja.
Colour Bass|Compara los acordes antes de cruzar.|Solapar dos finales armónicos incompatibles.|Haz un relevo en el hueco entre dos acordes.
House|Abre primero las frecuencias altas.|Duplicar los bombos durante toda la mezcla.|Intercambia el bombo sin alterar el baile.
Techno|Introduce una capa de percusión por vez.|Dejar loops activos al cambiar de sección.|Retira la tercera capa justo al llegar al descanso.
Reguetón|Usa la respuesta vocal como señal de entrada.|Cortar la palabra que cierra el verso.|Releva el dembow entre dos frases vocales.
Cumbia|Escucha la percusión real además de la rejilla.|Corregir a ciegas una grabación con tempo variable.|Acompaña ocho compases corrigiendo solo con el borde.
Open format|Usa un final claro para presentar otro pulso.|Estirar la voz para cubrir un salto extremo de BPM.|Cambia de género y establece el nuevo pulso en un compás.
Low Echo|Prueba una frase corta y escucha la cola en solitario.|Acumular repeticiones sobre otro bajo.|Retira el eco antes del siguiente bombo fuerte.
Echo|Ajusta la división siguiendo las sílabas.|Repetir una voz encima de la siguiente.|Deja una única respuesta clara al final.
Delay|Compara un cuarto y medio pulso.|Cambiar la división en mitad de una cola larga.|Alterna dos ritmos sin tapar la caja.
Spiral|Aplícalo al final de una subida.|Mantenerlo durante todo el drop.|Corta la cola justo antes del impacto.
Reverb|Elige un sonido seco para oír el espacio.|Llenar los graves de reverberación.|Conserva el ataque de la caja al añadir ambiente.
Trans|Prueba el corte sobre un acorde continuo.|Usarlo sobre una base ya muy entrecortada.|Marca cuatro acentos regulares.
Jet|Añade el barrido con poca profundidad.|Ocultar el ataque del bombo.|Haz un barrido corto y vuelve a la batería seca.
Flanger|Usa platos sostenidos como referencia.|Dejar el barrido sobre toda la voz.|Compara dos velocidades y elige la que encaja con el compás.
Phaser|Prueba un sonido armónico largo.|Tapar el movimiento propio del instrumento.|Introduce movimiento conservando la nota principal.
Pitch|Empieza con voz aislada y cambios pequeños.|Alterar la afinación del master sin querer.|Vuelve al tono original al entrar la melodía.
Slip Roll|Cuenta el pulso mientras se repite el golpe.|Olvidar dónde continúa la pista.|Suelta al inicio de la frase siguiente.
Roll|Captura un golpe con ataque claro.|Congelar un silencio entre dos golpes.|Repite una caja y retírala a tiempo.
Saw|Usa una textura continua para oír cada reinicio.|Sumar otro efecto rítmico al mismo tiempo.|Identifica de oído dónde vuelve a empezar el ciclo.
Triangle|Compara el ascenso y descenso con Saw.|Elegir demasiada profundidad desde el inicio.|Reconoce las dos formas sin mirar el nombre.
Filter · Color|Empieza con la perilla centrada.|Confundir la dirección del corte.|Recorta grave y brillo por separado y vuelve al centro.
Dub Echo · Color|Prueba al final de una palabra.|Alargar el eco sobre la siguiente frase.|Deja un hueco limpio entre repeticiones.
Pitch · Color|Vuelve al centro antes de cambiar de canal.|Aplicar un giro extremo a una melodía sostenida.|Haz un gesto breve y recupera la nota.
Noise · Color|Empieza al mínimo y usa un fader bajo.|Dejar el ruido activo con los decks pausados.|Haz una subida breve y comprueba que queda silencio.
Pad FX|Prueba un pad a la vez.|Cambiar de banco sin retirar el efecto.|Alterna efecto y señal limpia cada dos compases.`.split('\n').map(line=>{const [name,...notes]=line.split('|');return [name,notes]}));
 // Bass music drills share the deck bindings and never fire transport commands.
 function drill(level,title,video,controls,steps,listen,good,bad,goal,test){
  const prompts=steps.split('|');
  coaching.set(title,[good,bad,goal]);
  add(level,title,controls[0],prompts.join(' '),listen,video,test)
 }
 const wave='.left .screen canvas',beat='.right .tempo button',cueB='.right .cue',playB='.right .play',tempoB='.right .pitchpanel input',crossbar='#cross',jumpB='.right [data-mode="2"]';
 const lowB=()=>R().values.LOW<=-12;
 drill(6,'Localiza el uno','phrase',[wave,'.left .play','.left .cue'],
 'Busca una entrada de batería clara en el deck izquierdo.|Reproduce y cuenta ocho grupos de cuatro pulsos.|Pulsa CUE y repite buscando cuándo entra la caja.',
 'Un cambio de bajo o de plato suele marcar una frase. Compruébalo escuchando otra vuelta.',
 'Cuenta en voz alta el primer golpe de cada compás.','Tomar cualquier redoble como inicio de frase.','Predice dos cambios seguidos sin mirar la pantalla.');
 drill(6,'Prepara el doble','cue',[beat,jumpB,'.right .pads',cueB],
 'Comprueba que B está cerca del tempo de A. Pausa B en el drop.|Selecciona JUMP para retroceder desde el drop.|El primer pad resta 16 pulsos. Pulsa cuatro veces para volver 16 compases de 4/4.|Guarda esa entrada con CUE. Prepara A a la misma distancia.',
 'Ambas subidas deben terminar juntas. Necesitas al menos 64 pulsos antes del drop.',
 'Compara la longitud de ambas subidas.','Confundir un salto de 16 pulsos con 16 compases.','Arranca B y confirma que el drop llega al contar el compás 17.',()=>R().mode===2);
 drill(6,'Double drop a 174','drop',['R.LOW',playB,crossbar,'L.LOW','R.LOW'],
 'Usa dos temas a 174 BPM con entradas preparadas y A sonando. Recorta LOW de B.|Lanza B al empezar la frase equivalente.|Abre ambos lados poco a poco. Deja margen en el master.|En el drop retira los graves de A.|Recupera el bajo de B sin sumar dos subs.',
 'Si la caja suena doble, revisa el desfase antes de insistir con la ecualización.',
 'Ensaya primero a volumen bajo con las demos.','Suponer que dos canciones a 174 tienen la misma estructura.','Haz coincidir dos drops y deja una sola fuente grave.',()=>playing()&&aligned()&&L().values.LOW<=-12&&Math.abs(R().values.LOW)<2);
 drill(6,'Corrige una entrada tardía','ear',['R.VOL','.right .platter',tempoB,'R.VOL'],
 'Si B entra tarde, baja su canal.|Empuja el borde del jog para adelantarlo.|Si se vuelve a separar, ajusta el tempo en pasos pequeños.|Devuelve el canal al nivel de mezcla al empezar la frase.',
 'Escucha si las cajas permanecen juntas durante ocho compases.',
 'Cambia una cosa por intento.','Corregir la velocidad con empujes constantes.','Recupera el ritmo sin parar A.',()=>playing()&&aligned());
 drill(7,'Lee el pulso a 140 o 70','bpm',[beat,tempoB,'.right .play'],
 'Lee los BPM de B. Una pista puede sentirse a 70 aunque la rejilla marque 140.|Centra el tempo con doble clic.|Escucha la caja y cuenta cuatro pulsos rápidos por compás.',
 'Si la caja cae en el tercer pulso rápido, puedes sentir el ritmo a la mitad.',
 'Cuenta un pulso lento por dos rápidos.','Duplicar la velocidad para igualar una etiqueta.','Alterna entre ambas cuentas manteniendo el mismo audio.',()=>Math.abs(R().rate-1)<.001);
 drill(7,'Corte al primer impacto','double',[cueB,crossbar,playB,crossbar],
 'En pausa marca el primer impacto de B con CUE.|Deja A al frente y B preparado detrás del cruce.|Lanza B justo en el uno del drop.|Cambia inmediatamente hacia B. Con B asignado a la derecha usa Mayús + →.',
 'Debe oírse un único impacto. Si escuchas el final del anterior, adelanta el corte.',
 'Comprueba las asignaciones A y B antes de empezar.','Cruzar hacia un canal vacío.','Alterna el drop de cada tema tres veces.',()=>!!R().src&&R().assign==='B'&&+$('#cross').value>95);
 drill(7,'Amago de un pulso','phrase',['L.VOL',playB,'R.VOL'],
 'Con ambos canales en el cruce, retira A en el cuarto pulso. B sigue abajo.|Inicia B en el uno.|Abre el canal de B al mismo tiempo que el impacto.',
 'El hueco dura un pulso y la cuenta no se interrumpe.',
 'Ensaya primero sin música contando 1, 2, 3, silencio.','Añadir un quinto pulso al compás.','Haz un corte con hueco y otro directo sin cambiar el tempo.');
 drill(7,'Rescate con eco corto','echo',['#effect','#target','#division','#depth','#fxOn','.left .play'],
 'Selecciona Echo con FX apagado.|Asigna el canal izquierdo activo.|Prueba Beat 1/2.|Baja Depth a 15 % como punto de partida.|Enciende FX sobre el último acento.|Pausa A mientras B continúa. Apaga FX al acabar la cola.',
 'La cola no debe tapar el primer golpe de B.',
 'Prueba el eco antes del cambio.','Aplicarlo al master cuando solo quieres retirar A.','Consigue una salida sin acentos repetidos sobre la caja nueva.');
 drill(8,'Separa sub y textura','bass',['R.LOW','R.MID','R.VOL'],
 'Con el bajo de A como base, recorta LOW de B.|Recorta MID si los dos bajos rugosos se pisan.|Sube el canal de B hasta distinguir la textura.',
 'El grave debe conservar su peso al retirar B. LOW es una banda amplia, no separa stems.',
 'Elige una pista con huecos en los medios.','Sumar dos bajos densos durante toda la frase.','Conserva el sub de A y presenta la textura de B.',lowB);
 drill(8,'Pregunta y respuesta','double',['R.VOL','L.VOL','R.VOL'],
 'Con las pistas alineadas, baja B y cuenta dos compases de A.|Retira A al terminar el motivo.|Abre B para contestar durante dos compases. Repite a un compás por lado.',
 'Escucha la última nota antes de cada cambio para evitar cortar una sílaba del bajo.',
 'Elige motivos que dejen silencios.','Tapar cada hueco con otro sonido.','Alterna cuatro respuestas sin perder la caja.');
 drill(8,'Break de tercer deck','three',['.left .number','L.LOW','.left [data-action=loop]','L.VOL'],
 'Con 1 y 2 en marcha, cambia al 3 y carga percusión en ese deck libre. Baja su fader.|Recorta graves del 3 para no duplicar bombos.|Inicia el break cuadrado y crea un loop de cuatro pulsos.|Abre el tercer fader solo hasta distinguir los hats.',
 'Verifica el número de canal. El control iluminado sigue la capa seleccionada.',
 'Deja la melodía y el bajo en los decks principales.','Cambiar el fader del deck 1 por error.','Añade y retira el break sin alterar la base.',()=>L().i===2&&!!L().loop);
 drill(8,'Recupera definición','gain',['#master','R.LOW','R.MID','R.VOL'],
 'Observa los picos L/R mientras entran los dos bajos.|Retira el grave secundario.|Devuelve medios si la caja quedó apagada.|Baja B hasta que se entienda el bombo principal.',
 'Compara a igual nivel percibido. Una señal más fuerte puede parecer mejor solo por volumen.',
 'Reserva margen antes de sumar canales.','Subir Master para compensar una cancelación.','Mantén la caja definida al pasar del doble al solo.');
 drill(9,'Encuentra el pulso lento','phrase',[wave,'.left .play',beat],
 'Busca un patrón repetido en A.|Cuenta ocho pulsos rápidos y marca con el pie solo los impares.|Comprueba si B está analizado a 87 o a 174.',
 'Ambas cuentas pueden describir el mismo intervalo. Cuatro pulsos a 87 duran ocho a 174.',
 'Toma la caja como referencia estable.','Usar Sync sin verificar la lectura del tempo.','Sostén ambas cuentas durante 16 pulsos rápidos.');
 drill(9,'Puente de ocho compases','align',[tempoB,cueB,playB,crossbar],
 'Deja B a su velocidad original si A marca 174 y B marca 87.|Prepara B cuatro compases lentos antes de la entrada.|Lanza B cuando a A le falten ocho compases rápidos.|Cruza hacia B durante esos ocho compases.',
 'Con las dos rejillas en 4/4, 32 pulsos a 174 duran lo mismo que 16 a 87.',
 'Verifica la duración de la frase con auriculares.','Contar ocho compases en las dos rejillas.','Haz que ambas frases terminen juntas sin estirar las voces.');
 drill(9,'Loop de enlace','pads',['.left [data-mode="1"]','.left .pads',playB,'.left [data-action=loop]'],
 'Con A a 174, selecciona LOOP en los pads.|Pulsa el sexto pad para ocho pulsos rápidos.|Introduce B a 87 al comenzar la vuelta.|Sal del bucle al completar la frase lenta.',
 'Una vuelta de ocho pulsos rápidos equivale a cuatro lentos.',
 'Prueba el bucle solo antes de añadir B.','Crear el loop sobre una vocal incompleta.','Haz cuatro vueltas con una entrada limpia.',()=>!!L().loop);
 drill(9,'Regreso a velocidad DnB','exit',['R.LOW',playB,'L.LOW','R.LOW'],
 'Ahora usa A a 87 y B a 174. Retira el bajo de B.|Entra con la batería rápida en el uno lento.|Retira el grave lento al terminar la frase.|Recupera el bajo rápido de B.',
 'El cambio de energía lo marca la subdivisión de la batería, no un salto en el tono de la voz.',
 'Ensaya la ida y la vuelta por separado.','Acelerar la pista lenta hasta deformarla.','Completa un recorrido 174 → 87 → 174 manteniendo pulso y nivel.');
 // Append new storage IDs here. Only the teaching sequence below controls display order.
 const additions=[
  [0,'Lee la forma de onda',wave,'desk',
   'La onda dibuja el audio en el tiempo. Las zonas pequeñas suelen ser más suaves. La línea de posición indica dónde estás.',
   'Buscar una entrada en pausa y comprobarla al escuchar.',
   'Un tramo casi plano precede a una zona ancha. Toca justo antes del cambio y escucha el comienzo.',
   'Pausa el lado izquierdo, toca la onda y reproduce el fragmento. Pausa de nuevo.',
   'Posición · punto actual|Onda · dibujo del sonido|Tiempo · avanza hacia la derecha',
   'Verifica la entrada con el oído.','Suponer que la zona más grande siempre es el inicio.','Encuentra dos comienzos diferentes y compara.',
   'intro','Inicio recortado','Inicio completo','En A se pierde parte del primer sonido. Escucha el comienzo de B y busca la diferencia en la onda.'],
  [0,'Pulso y bombo','.left .play','phrase',
   'El pulso es el latido regular que puedes seguir con la mano. El bombo es un golpe grave y puede sonar solo en algunos pulsos.',
   'Mantener ocho pulsos seguidos aunque el bombo deje un hueco.',
   'Da ocho pasos iguales. Si el tercer golpe desaparece, tu pie mantiene el mismo paso.',
   'Escucha B y después marca ocho pulsos con el botón Marcar pulso. Repite hasta mantener la separación.',
   'Pulso · paso regular|Bombo · golpe grave|Hueco · espacio que sigues contando',
   'Mantén el paso aunque falte un golpe.','Seguir todos los adornos de la canción.','Marca ocho pulsos y después repite sin mirar.',
   'pulse','Bombo regular','Bombo con huecos','Sigue el clic agudo en ambas versiones. En B el bombo deja huecos y el clic permanece estable.'],
  [0,'Compás de cuatro pulsos','.left .play','phrase',
   'Un compás agrupa pulsos. En estos ejemplos de 4/4 contamos cuatro pulsos iguales y volvemos a uno.',
   'Reconocer dos grupos de cuatro sin cambiar de velocidad.',
   'Cuenta UNO dos tres cuatro, UNO dos tres cuatro. El segundo uno es el quinto pulso del ejemplo.',
   'Escucha B y después marca ocho pulsos. Di uno más fuerte al empezar cada grupo de cuatro.',
   'Compás · grupo que se repite|Acento · golpe destacado|Uno · inicio del grupo',
   'Mantén igual la distancia entre todos los pulsos.','Dejar una pausa extra al volver al uno.','Cuenta dos compases sin mirar la animación.',
   'accent','Ocho pulsos iguales','Dos grupos de cuatro','En B el primer y el quinto golpe destacan. Los ocho tienen la misma separación que en A.'],
  [0,'Intro, build, drop y outro',wave,'phrase',
   'Las secciones son partes con funciones diferentes. La intro presenta, el build crea expectativa, el drop concentra el impacto y la outro facilita la salida.',
   'Describir qué cambia cuando comienza otra sección.',
   'Entra percusión, se suman sonidos, aparece el bajo y al final quedan menos elementos. Algunas canciones siguen otro orden.',
   'Busca un cambio de sección en la onda. Reproduce desde un poco antes y di qué entra o sale.',
   'Build · subida de tensión|Drop · entrada de impacto|Outro · tramo de salida',
   'Escucha qué capa cambia.','Identificar el drop solo por el tamaño de la onda.','Localiza una entrada y una salida en la misma canción.',
   'sections','Capas constantes','Entrada y salida','Miniatura de ocho pulsos. En B se añade melodía, entra el bajo y luego queda la percusión. Las secciones reales suelen durar mucho más.'],
  [0,'Canales, master y medidores','#master','gain',
   'Cada reproductor tiene un canal. El master reúne la mezcla que sale al público. Los medidores muestran el nivel de las señales.',
   'Distinguir la señal de un canal de la salida general.',
   'Si suena solo el 1, busca actividad en el canal 1 y en el master. Al pausar, ambos niveles deberían caer si no hay otras fuentes.',
   'Reproduce el 1 a volumen cómodo. Mira su medidor y el del master. Pausa y compara.',
   'Canal · camino de una fuente|Master · salida conjunta|Margen · espacio antes del límite',
   'Observa los picos sin subir el volumen de escucha.','Buscar el rojo para que suene mejor.','Identifica qué cambia al sumar una segunda fuente.',
   'trim','Nivel alto','Con margen','Escucha la misma música a dos niveles. El laboratorio tiene salida independiente. Observa los medidores con la pista del deck.'],
  [0,'Origen de la cuadrícula',wave,'bpm',
   'La cuadrícula dibuja pulsos calculados. El origen indica dónde comienza la cuenta. El valor BPM determina la separación de las líneas.',
   'Ajustar GRID a un golpe conocido y comprobar varios pulsos después.',
   'Si todas las líneas caen tarde por igual, revisa el origen. Si se separan más en cada vuelta, revisa también la velocidad.',
   'En una demo pausada toca un primer golpe, pulsa GRID y reproduce. Comprueba la distancia entre líneas y golpes.',
   'GRID · fija el origen|BPM · pulsos por minuto|Desfase · distancia entre línea y golpe',
   'Verifica el inicio y otro tramo.','Mover el origen para ocultar una velocidad incorrecta.','Busca ocho golpes regulares y comprueba si siguen las líneas.',
   'origin','Origen desplazado','Origen alineado','En A el segundo golpe cae siempre tarde respecto al clic. En B coincide. La velocidad no cambia.'],
  [1,'Tonalidad, mayor y menor','.left .tempo button','tone',
   'La tonalidad organiza las notas alrededor de una nota de reposo. Mayor y menor describen relaciones distintas entre ellas.',
   'Escuchar el cambio de color y leer la tonalidad estimada de dos canciones.',
   'Do, Mi y Sol juntos forman Do mayor. Baja Mi un semitono, hasta Mi bemol, y aparece Do menor. El pulso no cambia.',
   'Compara A y B. Pulsa BPM en cada deck para consultar el tono, cierra la ventana y contrasta las melodías de oído.',
   'Tónica · nota de reposo|Semitono · paso entre teclas vecinas|Acorde · notas que suenan juntas',
   'Comprueba la estimación escuchando.','Deducir el tono por la velocidad.','Identifica qué nota cambia en el ejemplo.',
   'triads','Do mayor','Do menor','Sigue la nota intermedia. Mi baja a Mi bemol mientras Do y Sol permanecen en el mismo lugar.'],
  [1,'Cómo usar Sound Color FX','[data-color="Filter"]','color',
   'Sound Color FX comparte la selección de efecto entre canales. Cada perilla COLOR decide cuánto se aplica en su canal.',
   'Seleccionar un efecto con las perillas centradas y regresar al sonido inicial.',
   'Al elegir Filter, el giro a la izquierda atenúa agudos. En el centro recuperas la señal original.',
   'Practica con un canal sonando. Centra las perillas de los demás, elige Filter, gira suavemente y vuelve al centro.',
   'Filter · filtro de frecuencias|COLOR · control por canal|Centro · reposo',
   'Centra los mandos antes de cambiar de efecto.','Cambiar el proceso con un mando al extremo.','Alterna señal filtrada y original.',
   'fx14','Sin filtro','Con filtro','Compara el brillo de la percusión. Busca el punto de reposo antes de elegir otro proceso.'],
  [1,'Cómo usar Beat FX','#effect','fx',
   'Beat FX procesa la señal elegida. Assign indica el destino, Beat fija la duración relativa al pulso y Depth regula la intensidad.',
   'Aplicar un efecto suave a un canal y retirarlo sin afectar a toda la mezcla.',
   'A 120 BPM cada pulso dura medio segundo. Una repetición a medio pulso tarda un cuarto de segundo.',
   'Con FX apagado y el izquierdo sonando, elige Delay, asigna su canal, ajusta Beat a 1/2 y Depth bajo. Activa y apaga.',
   'CH · canal individual|MST · mezcla completa|Beat · duración|Depth · intensidad',
   'Comprueba el destino antes de activar.','Enviar el efecto al master por accidente.','Alterna un pulso y medio pulso a igual profundidad.',
   'fx2','Señal directa','Copia a medio pulso','Escucha la copia entre los golpes. El ejemplo usa Delay para distinguir la señal original de su repetición.'],
  [2,'Prepara el tercer canal','.left .number','three',
   'El tercer reproductor comparte el lado izquierdo con el 1. Puedes preparar el 3 mientras el 1 sigue funcionando.',
   'Añadir una capa corta y retirarla sin detener la base.',
   'El 1 lleva el tema principal. En el 3 preparas una percusión con su fader abajo y la introduces poco a poco.',
   'Usa pistas de práctica. Centra el cruce, reproduce el 1 y selecciona el 3. Carga una demo si está vacío y abre su fader poco a poco.',
   'Capa · parte añadida|Selector · cambia qué deck manejas|Fader · nivel de ese canal',
   'Verifica el número antes de cargar.','Reemplazar la canción principal.','Introduce y retira una capa sin perder el tema principal.',
   'layers','Entrada conjunta','Entrada escalonada','Identifica la base, la batería y la melodía a medida que se añaden. Mantén una función clara por canal.'],
  [3,'Señal MIDI y puertos','#midi','midi',
   'MIDI comunica acciones entre programas o dispositivos. El sonido se genera en el receptor. Un puerto transporta los mensajes y el canal identifica a quién corresponden.',
   'Distinguir una orden, su asignación y la respuesta del receptor.',
   'El botón Play envía un mensaje por OUT. El receptor lo recibe por IN. Su mapeo decide qué acción realiza. Las luces necesitan mensajes de retorno.',
   'Abre MIDI y localiza entrada, salida y canal. Cierra sin cambiar la conexión. Explica qué programa recibiría la orden.',
   'OUT · salida de órdenes|IN · entrada de mensajes|Mapeo · relación entre control y acción|Retorno · respuesta para indicadores',
   'Identifica la ruta antes de enviar.','Buscar audio dentro de un mensaje MIDI.','Dibuja la ruta del botón al receptor y el retorno.',
   'pause','Audio interrumpido','Audio continuo','Esta comparación ilustra posibles resultados audibles. El laboratorio no envía MIDI ni comprueba un puerto.'],
  [3,'Permisos y planes MCP','#aiDJ','mcp',
   'MCP permite a un asistente consultar o controlar funciones autorizadas. Leer, proponer y ejecutar son acciones distintas.',
   'Revisar el alcance de una propuesta antes de decidir si quieres aplicarla.',
   'Consultar los BPM solo lee datos. Un plan para cruzar de A a B describe acciones. Ejecutarlo podría cambiar lo que escucha el público.',
   'Abre Agent Studio. Localiza los permisos y distingue lectura de ejecución. Cierra sin autorizar ni ejecutar nada.',
   'Origen · tema que sale|Destino · tema que entra|Duración · compases del cambio|Permisos · alcance autorizado',
   'Revisa canales, duración y cambios antes de ejecutar.','Confundir una propuesta con una mezcla ya realizada.','Describe un plan ficticio de cuatro compases sin aplicarlo.',
   'blend','Cambio inmediato','Cruce gradual','Dos resultados ilustrativos de una transición. La escucha es local y no ejecuta planes ni conecta un asistente.']
 ];
 for(const [level,title,target,video,meaning,aim,example,tip,terms,good,bad,goal,kind,a,b,listen] of additions){
  add(level,title,target,tip,listen,video);
  Object.assign(rows.at(-1),{meaning,aim,example,terms,card:[kind,a,b,listen]});
  coaching.set(title,[good,bad,goal])
 }
 // Stable id | level | title | prerequisites | reference | BPM | listening card | teaching material.
 const workshops=`100|10|Prueba de línea por canal|7,8,92|gain|120|jumpGain|Salto de nivel|Nivel uniforme|Una prueba de línea comprueba por separado qué llega a cada canal y cuánto margen queda al abrirlo. Empieza con el master a volumen cómodo. Usa los medidores y después el oído.|Evitar un salto de volumen al cambiar de fuente.|Orbital Run entra suave y Neon Drift parece más fuerte. Escucha el mismo tipo de sección antes de tocar la ganancia.|Compara tramos densos a igual posición de fader.|Subir el master para corregir un canal débil.|Escucha si la segunda mitad salta de nivel o mantiene el mismo plano.|TRIM · entrada del canal|Fader · nivel que pasa a la mezcla|Canal 1,Canal 2,Compara
101|10|Distinguir desfase de deriva|15,93|align|174|drift|Se separan|Siguen juntos|Dos golpes pueden estar desplazados una distancia fija o ir separándose. La primera situación pide corregir la posición. En la segunda debes corregir también la velocidad.|Elegir entre tempo y jog según evoluciona la distancia.|Ajusta B a un 1 % más rápido. Después de varios compases oirás un doble ataque aunque al principio coincidiera.|Iguala velocidades y corrige después el desfase.|Empujar el jog repetidamente sin revisar los BPM.|En A el segundo clic pierde terreno poco a poco. En B acompaña al primero durante toda la vuelta.|Tempo · velocidad mantenida|Jog · corrección momentánea|BPM,JOG,8 pulsos
102|10|El uno frente al pulso|4,6,101|phrase|120|barOffset|Acentos cruzados|Primeros tiempos juntos|Dos temas pueden compartir BPM y golpes, pero empezar el compás en lugares distintos. El uno suele reconocerse por un acento o un cambio de bajo. Las rejillas necesitan un origen correcto.|Separar la coincidencia de pulsos de la coincidencia de compases.|A cuenta UNO dos tres cuatro mientras B acentúa el segundo golpe. El tempo ya está bien. Busca otro inicio en B.|Revisa el primer tiempo antes de lanzar la segunda frase.|Corregir un compás desplazado cambiando la velocidad.|En A los acentos grave y agudo se turnan. En B caen juntos cada cuatro pulsos.|Rejilla · referencia de pulsos|Uno · primer tiempo del compás|1,2,3,4,1
103|10|Preparar una entrada en auriculares|11,8|phones|120|preview|Mezcla completa|Señal aislada|La preescucha permite preparar una pista fuera de la salida principal. El botón CUE del canal la envía al bus de auriculares. El CUE del plato trabaja con la posición de la canción.|Comprobar la selección del canal con su fader cerrado.|Deja A en la sala. Cierra el fader de B y escucha su melodía en la salida de auriculares configurada. Si compartes una sola salida, no presupongas aislamiento.|Verifica físicamente qué llega a cada salida antes del set.|Confiar solo en la luz de CUE.|El laboratorio ilustra mezcla frente a melodía aislada. La separación real depende del dispositivo de salida.|CUE del canal · preescucha|CUE del deck · punto de retorno|B cerrado,CUE B,Escucha
104|10|Plan de energía en cinco temas|36,91|mix|128|energyArc|Densidad fija|Subida y descanso|Una curva de energía organiza la atención a lo largo de un set. Puedes crear contraste variando percusión, registro y densidad sin acelerar ni tocar el master.|Construir un recorrido con apertura, desarrollo, descanso, pico y cierre.|Imagina cinco temas. Uno instrumental abre, el segundo suma voz, el tercero deja aire, el cuarto recupera el bajo y el último reduce capas.|Anota una función diferente para cada posición.|Confundir energía percibida con subir el volumen.|En B cambia el número de capas con un pulso estable. Escucha el descanso antes del nuevo ataque.|Densidad · partes simultáneas|Descanso · reducción de actividad|Inicio,Sube,Aire,Pico,Sale
105|10|Un puente cuando falta outro|17,23|loop|124|loop|Frase cambiante|Motivo repetido|Un puente es un tramo temporal que te da espacio para mezclar. Repetir una vuelta limpia del tema saliente puede sustituir una salida demasiado corta.|Mantener una base mientras entra la siguiente pista y retirar el bucle sin exponer un salto.|Quedan pocos segundos de A. Repite un compás de batería, prepara el grave de B y sal del bucle cuando A ya esté abajo.|Busca un fragmento instrumental que cierre a tiempo.|Repetir la última sílaba de una voz sin intención.|En B vuelve el mismo motivo después de cuatro pulsos. Busca si el corte conserva el ritmo.|Loop · vuelta repetida|Salida · canal que retiras|4 pulsos,Entra B,Sale A
106|10|Mezclar con percusión libre|14,15|ear|100|grid|Ataques irregulares|Pulsos alineados|Una batería tocada a mano puede acelerar o frenar. Una cuadrícula fija solo aproxima ese movimiento. Prepara una superposición breve y escucha antes de corregir.|Reconocer cuándo acortar una mezcla manual.|En una cumbia los dos primeros golpes coinciden, pero los siguientes se abren y vuelven. Haz el relevo en una respuesta corta.|Usa el oído y limita el tiempo de solape.|Suponer que un único ajuste de BPM corrige cualquier interpretación.|Compara la separación cambiante entre la referencia y el ataque. El ejemplo reproduce desplazamientos alternos.|Solape · tiempo con ambos temas|Corrección · pequeño impulso de jog|Escucha,Ajusta,Sal
107|10|Relevo entre DJs|100,12|mix|124|cross|Cambio directo|Cruce gradual|Un relevo conserva la continuidad cuando cambia la persona que mezcla. Acordar el canal que queda sonando evita cerrar la fuente equivocada.|Entregar un canal estable y dejar libre el anterior.|Tu compañero usa el lado B. Comprueba su señal al centro antes de cerrar A. Comunica qué canal queda al aire.|Nombra en voz alta el canal que seguirá sonando.|Pausar el tema saliente antes de confirmar la entrada.|Compara el corte con la transición continua. Localiza cuándo deja de dominar la base inicial.|A y B · lados asignados|THRU · canal que ignora el cruce|A al aire,A + B,B al aire
108|10|Retirar una entrada fallida|37,101|exit|128|rescue|Choque continuo|Retirada a tiempo|Si el tema nuevo entra tarde, puedes retirarlo sin detener la base. Reinicia su preparación fuera de la mezcla y vuelve en una entrada reconocible.|Proteger el canal estable al corregir el otro.|Escuchas dos bombos. Baja el derecho, conserva el izquierdo y vuelve a buscar el ataque del derecho en pausa.|Mantén reproduciendo la referencia estable.|Pausar los dos decks para volver a empezar.|En B desaparece el ataque tardío a mitad de la muestra. El patrón principal continúa.|Base · pista que permanece|Rescate · retirar la entrada errónea|Choque,B abajo,Reintento
109|10|Auditar una transición grabada|13,107|rec|120|jumpGain|Salto al entrar|Relevo estable|Una escucha crítica consiste en revisar una transición fuera de la presión de tocar. Separa el momento de entrada, el equilibrio y el final. Usa una grabación propia si ya la tienes.|Documentar un problema concreto y una sola corrección.|Anota en qué pulso o segundo cambia el nivel, qué canal sospechas y qué harás distinto. Aquí puedes usar A y B sin grabar una sesión.|Repite el mismo tramo con una sola corrección.|Mover cuatro controles y atribuir la mejora al último.|Compara el nivel antes y después del quinto pulso. Describe el salto o la continuidad en tus apuntes.|Marca · instante del cambio|Revisión · una hipótesis por pasada|Tiempo,Problema,Ajuste
110|11|Cambio de bajo en dos tiempos|23,101|bass|174|swap|Dos graves|Un relevo|El intercambio escalonado reserva el grave para una canción a la vez. Primero deja entrar la percusión de B, después retira el bajo de A y devuelve el de B.|Conservar una referencia grave sin acumular dos líneas fuertes.|En un drop DnB, prueba los dos gestos justo alrededor del primer tiempo. Usa una separación corta para que el grave no desaparezca demasiado.|Escucha si el bajo nuevo tiene su propio espacio.|Realzar ambos LOW para ganar impacto.|A superpone dos bajos. En B cambia la línea que domina a partir del quinto pulso.|LOW · banda grave|Relevo · traslado del peso|B ↓,A ↓,B al centro
111|11|El hueco de medio pulso|9,29|double|150|halfGap|Sin hueco|Medio pulso libre|Un silencio breve antes de una entrada crea contraste. Puedes conseguirlo con el fader del canal saliente si el otro aún está cerrado. El tiempo sigue corriendo aunque no oigas señal.|Practicar un corte deliberado antes del golpe fuerte.|Cuenta cuatro y retira el sonido en la segunda mitad del cuarto pulso. Recupera el tema sobre el cinco. A 150 BPM el hueco dura 200 ms.|Cuenta en voz alta durante el hueco.|Pausar el reproductor y perder la posición.|Busca el instante sin señal justo antes del quinto golpe. El ejemplo B mantiene el tiempo durante el silencio.|Medio pulso · 30 dividido por BPM en segundos|Fader · corte temporal|3,4,½ vacío,5
112|11|Acortar un loop sin acelerar|17,18|loop|140|tighten|Vuelta fija|Vuelta más corta|Reducir la longitud de un bucle repite el gesto más a menudo sin cambiar el BPM del deck. Elige un comienzo claro para que cada vuelta tenga sentido.|Pasar de cuatro pulsos a dos y a uno y recuperar la duración.|Antes de un drop, haz una reducción por vuelta. Si el fragmento contiene una palabra, comprueba que el recorte resulte intencional.|Comprueba la longitud antes de volver a dividir.|Subir el tempo para imitar una repetición más corta.|En B la figura de cuatro sonidos se reduce primero a dos y después a uno. La referencia se mantiene.|IN · reduce a la mitad dentro del loop|OUT · duplica dentro del loop|4,2,1,2,4
113|11|Respuesta sin dos voces encima|30,23|mash|120|duck|Dos frases juntas|Una voz cede|El enmascaramiento ocurre cuando una parte dificulta reconocer otra. Dejar un hueco en medios puede ayudar, aunque el EQ también afecta a otros instrumentos.|Ensayar una respuesta vocal sin borrar toda la base.|Cuando aparece la segunda voz, retira MID de la primera. Vuelve a centrarlo al terminar la respuesta y escucha qué instrumentos recuperas.|Elige un hueco natural antes de usar EQ.|Asumir que MID separa una voz limpia.|Las melodías representan las voces. En B la primera cede espacio al entrar la segunda.|MID · medios del canal|Respuesta · segunda intervención|Voz A,Espacio,Voz B
114|11|Eco de salida sin repetir el grave|25,23|echo|128|echoExit|Corte seco|Cola de eco|La cola de un eco son las repeticiones que quedan después del último sonido. Reducir graves antes del envío puede evitar que un bombo repetido compita con el siguiente tema.|Dejar una cola breve y recuperar los controles al terminar.|En el último acento instrumental baja LOW y prueba Echo a medio pulso. Escucha la caída antes de apagar FX.|Empieza con poca profundidad y revisa Assign.|Aplicar eco al master por accidente.|En A la frase termina en seco. En B la repetición decae después del corte. El laboratorio ilustra la cola del efecto.|Assign · destino del efecto|Depth · presencia de la cola|LOW ↓,Echo,Cola,FX OFF
115|11|Falsa entrada con Slip|20,17|loop|174|slip|Se queda atrás|Recupera el recorrido|Slip mantiene una posición paralela durante el bucle. Al soltar, la canción vuelve al lugar que habría alcanzado. Puedes repetir una parte sin desplazar la entrada siguiente.|Comparar el retorno con la posición que esperabas oír.|Cuenta una vuelta adicional de cuatro pulsos y sal. Comprueba si reaparece la sección que venía después.|Anticipa el punto de salida antes de activar la repetición.|Olvidar apagar Slip al terminar el recurso.|Ambos ejemplos repiten una nota. En B la melodía recupera el recorrido que habría seguido.|Slip · tiempo de fondo|Loop · fragmento audible|Avanza,Repite,Vuelve
116|11|Contraste a medio tiempo|34,89|phrase|174|half|Pulso completo|Uno de cada dos|La sensación de mitad de tempo cambia el apoyo que sigues. A 174 BPM puedes marcar una referencia de 87 sin alterar la velocidad de la pista.|Cambiar la referencia corporal y volver al pulso rápido.|Sigue ocho golpes rápidos con la mano. Después marca solo uno de cada dos y conserva el punto de partida.|Cuenta los rápidos en voz baja durante el cambio.|Dividir el tempo del archivo por dos para cambiar el acento.|En B se omiten los golpes pares. Dos pulsos rápidos ocupan el espacio de uno lento.|174 · referencia rápida|87 · mitad de la frecuencia de pulso|1,·,3,·
117|11|Textura Neuro sobre sub estable|23,30|bass|174|answer|Capas simultáneas|Pregunta y respuesta|Una textura es la parte del sonido que aporta carácter y movimiento. En Neurofunk puedes alternar dos texturas mientras mantienes una sola línea grave.|Crear contraste en los medios conservando un grave dominante.|Asigna el sub a A, reduce LOW en B y prueba los medios de A antes de devolverlos al centro.|Haz que cada respuesta tenga un hueco propio.|Cambiar a la vez ambos graves y ambos medios.|En B el gesto áspero deja sitio al motivo agudo después del cuarto pulso. Escucha la continuidad del bajo.|Sub · cimiento grave|Textura · movimiento sobre la base|Sub A,MID A ↓,Respuesta B
118|11|Corte de respuesta Riddim|29,9|mix|140|chop|Capas continuas|Turnos de un pulso|Un corte alternado cambia qué motivo se oye en cada pulso. El cruce debe tener dos destinos claros. La curva determina cuánto se mezclan entre extremos.|Alternar dos entradas y regresar al centro sin perder el conteo.|Prueba dos cambios lentos y después A, B, A, B en cuatro pulsos. Con Mayús y las flechas puedes ir a los extremos.|Ensaya primero a menor velocidad y comprueba las asignaciones.|Cortar sin comprobar si un canal está en THRU.|En B los dos motivos se turnan sobre la misma base. Distingue el comienzo de cada respuesta.|Corte · cambio entre lados|Centro · posición de mezcla|A,B,A,B
119|11|Salida limpia de un tercer deck|97,27|three|174|duck|Capa persistente|Capa retirada|Una capa temporal añade contraste sin convertirse en parte permanente de la mezcla. Retirarla de forma controlada evita que el siguiente pasaje arranque saturado de información.|Abrir y retirar el tercer canal dejando vivo el primero.|Pon un acento del 3 sobre la base del 1. Baja su fader antes de pausar y vuelve a seleccionar el 1.|Confirma el número antes de tocar el fader.|Detener la base por confundir el selector de deck.|En B una voz cede al aparecer la otra. Usa ese contraste para decidir cuándo retirar el tercer canal.|Selector · deck controlado|Fader 3 · nivel de la capa|1,1 + 3,1
120|12|Examen básico · entrada y regreso|3,4,9|cue|120|cue|Ataque desplazado|Ataque centrado|Preparar una entrada significa poder repetir el inicio sin comerse el primer golpe. Usa una pista de práctica y marca un punto de retorno con el deck en pausa.|Encontrar un ataque, volver a él y sostener ocho pulsos regulares.|Marca el comienzo de un golpe aislado, reprodúcelo y regresa con CUE. Comprueba de oído que el golpe entra entero.|Escucha el ataque al volver al punto.|Tomar cualquier pico grande como inicio musical.|En A el bombo llega después del clic. Identifica cuándo cae junto a la referencia en B.|CUE · retorno al punto|Pulso · referencia regular|Marca,Play,CUE,8 toques
121|12|Examen intermedio · mezcla manual|101,23|align|174|offset|Golpe doble|Golpes juntos|Una mezcla manual exige corregir velocidad y posición y conservarlas durante la superposición. Las rejillas son una referencia y dependen del origen que hayas elegido.|Mantener ocho pulsos alineados sin SYNC y entregar el bajo a B.|Usa las dos demos de 174 BPM. Ajusta el derecho con el jog. Conserva el cruce al centro y evita solapar dos graves.|Ajusta velocidad antes de la posición fina.|Activar SYNC para superar una prueba manual.|En A el segundo bombo llega tarde. Busca en B el ataque unido y escucha si permanece estable.|Deriva · error que crece|Desfase · distancia entre ataques|Manual,8 pulsos,LOW B
122|12|Examen avanzado · puente de loop|105,112,110|loop|174|seam|Cierre irregular|Cierre a tiempo|Este puente combina la duración correcta de un bucle con la sustitución de la base. Una reducción útil mantiene una vuelta predecible y termina a tiempo.|Construir un loop de cuatro pulsos, reducirlo, recuperarlo y salir sobre B.|Ensaya primero con las demos. Cuenta cuatro, dos y cuatro mientras ajustas el bucle y deja la salida para el cambio de bajo.|Desactiva el bucle cuando el canal haya salido.|Dejar el bucle activo y olvidar dónde está el siguiente inicio.|En A la vuelta se desplaza frente al clic. En B vuelve al mismo punto rítmico.|Longitud · pulsos por vuelta|Relevo · cambio de canal|4,2,4,B
123|12|Examen senior · relevo y rescate|107,108,121,122|exit|174|rescue|Doble ataque|Referencia recuperada|Una prueba de cabina combina escucha, continuidad y una salida deliberada. Protege el tema de referencia al retirar una entrada y reconstruye la transición con margen.|Retirar el derecho, prepararlo de nuevo, alinear y cerrar el izquierdo con B al aire.|Trabaja con los canales 1 y 2 asignados a A y B. Recupera el derecho fuera de sala, súbelo sin graves y estabiliza ambos antes del relevo.|Comprueba qué canal quedará al aire antes de pausar.|Silenciar la base mientras todavía corriges B.|Sigue el golpe estable durante el choque. En B el golpe tardío desaparece y la base permanece.|Referencia · canal estable|Relevo · canal que toma el control|Base,Rescate,8 pulsos,B al aire`.split('\n').map(line=>{
  const [id,level,title,bases,video,bpm,kind,a,b,meaning,aim,example,good,bad,listen,first,second,map]=line.split('|');
  if(+id!==rows.length||!map)throw Error('Ficha de DJ Academy incompleta · '+id);
  add(+level,title,'#cross',good,listen,video);
  const row=rows.at(-1);
  Object.assign(row,{meaning,aim,example,terms:first+'|'+second,card:[kind,a,b,listen],bpm:+bpm,bases:bases.split(',').map(Number),map:map.split(',')});
  coaching.set(title,[good,bad,aim+' '+good]);return row
 });
 const byId=rows.slice();
 const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
 const sequence=[
  0,1,2,88,89,5,90,4,91,3,92,7,8,9,11,93,6,10,12,13,
  17,14,15,16,18,19,20,94,21,22,23,95,24,96,25,
  26,97,27,...range(28,34),
  35,36,37,98,38,99,39,...range(40,87),...workshops.map(r=>r.id)
 ];
 rows.splice(0,rows.length,...sequence.map(i=>byId[i]));
 box.innerHTML=`
 <div class="acHead"><strong title="Arrastra para mover">⠿ DJ Academy</strong><button id="acPrefs" aria-label="Ajustes de ventana" title="Opacidad y posición">◐</button><button id="acMini" aria-label="Minimizar o expandir">−</button><button id="acClose" aria-label="Cerrar tutorial">×</button></div>
 <div id="acOptions" hidden><label>Opacidad <input type="range" min="35" max="100" id="acAlpha"><output id="acPct"></output></label>
 <label><input type="checkbox" id="acAuto"> Atenuar al mezclar</label><label><input type="checkbox" id="acPin"> Fijar posición</label><label><input type="checkbox" id="acPass"> Tocar a través del panel</label><div class="acLine"><button id="acShrink" aria-label="Reducir tamaño">−</button><button id="acReset">Restaurar</button><button id="acGrow" aria-label="Aumentar tamaño">+</button></div><button id="acCorner">Mover de esquina</button></div>
 <div class="acMain">
 <div class="acLine"><select id="acLevel" aria-label="Nivel"></select><select id="acMode" aria-label="Modo"><option>Aprender</option><option>Practicar</option><option>Desafío</option><option>Explorar</option></select></div>
 <div id="acCourse">
 <select id="acTopic" aria-label="Lección"></select>
 <div class="acLine"><progress id="acProgress" aria-label="Progreso"></progress><small id="acCount"></small></div>
 <section id="acIntro" aria-labelledby="acHeading"><h3 id="acHeading"></h3>
 <b>¿De qué trata?</b><p id="acMeaning"></p>
 <div class="acCase"><b>Ejemplo</b><p id="acExample"></p></div>
 <b>Qué aprenderás</b><p id="acAim"></p>
 <div id="acVisual" hidden></div>
 <details id="acBases"><summary>Antes de empezar</summary><div id="acLinks"></div></details>
 <button type="button" id="acReturn" hidden></button>
 <button type="button" id="acStart">Ir a la práctica ↓</button>
 <details id="acGuide"><summary>Controles y guía paso a paso</summary>
 <dl id="acTerms"></dl><h4>En la mesa</h4><ol id="acHow"></ol>
 <div class="memory"><b>Recuerda</b> <span id="acRemember"></span></div></details></section>
 <div id="acExam" hidden><b>Prueba de nivel</b><p id="acExamInfo"></p><button id="acExamEar"></button><button id="acExamQuiz"></button><button id="acExamPlay"></button></div>
 <div id="acTrail" aria-hidden="true"></div><div id="acWhere"></div><p id="acStep" tabindex="-1" aria-live="polite"></p>
 <div id="acSteady" hidden><b id="acDelta"></b><div id="acScale" aria-hidden="true"><i id="acNeedle"></i></div><progress id="acHeld" aria-label="Pulsos estables"></progress><p id="acLiveHint"></p><small>Rejilla del derecho respecto al izquierdo. El centro indica coincidencia de pulsos. Comprueba frases y ataques de oído.</small></div>
 <div id="acValue"></div><div id="acWalk" hidden><button id="acBack" aria-label="Paso anterior">‹</button><span id="acPart"></span><button id="acRestart" aria-label="Reiniciar pasos de la práctica" title="Reiniciar pasos">↻</button><button id="acForward">Continuar ›</button></div>
 <div class="acLine"><button id="acFind">◎ Mostrar dónde</button><button id="acDemo">Preparar plan</button></div>
 <div id="acCheck" role="status"></div>
 <details id="acLab">
  <summary>Laboratorio · escucha A / B <span id="acScore"></span></summary>
  <div id="acStudio">
   <div class="acMeta"><b id="acSubject"></b><span id="acSpeed"></span></div>
   <p id="acExplain"></p>
   <svg id="acChart" viewBox="0 0 288 110" role="img" aria-label="Amplitud de A y B durante ocho pulsos"></svg>
   <div class="acClips"><button id="acListenA"></button><button id="acListenB"></button></div>
   <div class="acMixPad"><button id="acMixPlay" title="Reproducir la mezcla del deslizador">▶ Probar</button><input type="range" id="acBlend" aria-label="Mezcla lineal entre los ejemplos A y B" min="0" max="100" value="50"><output id="acRatio" for="acBlend"></output></div>
   <small id="acBlindHint">Misterio X repite A o B al azar. Escucha las dos referencias y reconoce cuál se repite sin mirar la onda.</small>
   <div class="acLine"><button id="acX">▶ Misterio X</button><button id="acSilence">■ Parar</button></div>
   <p id="acResult" role="status"></p>
   <div id="acGuesses" class="acLine" hidden><button id="acGuessA">X es A</button><button id="acGuessB">X es B</button></div>
   <div class="acLine"><button id="acAgain">Otra ronda</button><button id="acToDeck">Ir a la mesa ›</button></div>
   <small>Ejemplo a volumen reducido. Se escucha por separado y no modifica las canciones.<span id="acMixHint"> El deslizador combina A y B. Empieza con el volumen bajo.</span></small>
  </div>
 </details>
 <details id="acWhy"><summary>Qué escuchar</summary><p></p></details>
 <details id="acQuiz"><summary>Decide · ¿qué harías en la mezcla?</summary><div id="acChoices"></div><p id="acReason" role="status"></p></details>
 <details id="acRhythm"><summary>Practica el pulso · 8 toques</summary>
 <div class="acLine"><label for="acTempo">Objetivo</label><select id="acTempo"><option value="70">70 BPM</option><option value="87">87 BPM</option><option value="90">90 BPM</option><option value="100">100 BPM</option><option value="120">120 BPM</option><option value="124">124 BPM</option><option value="128">128 BPM</option><option value="140">140 BPM</option><option value="150">150 BPM</option><option value="172">172 BPM</option><option value="174">174 BPM</option><option value="180">180 BPM</option></select></div>
 <small id="acBeatTip"></small><div id="acBeats" aria-hidden="true"></div>
 <div class="acLine"><button id="acTap">Marcar pulso</button><button id="acTapReset">Reiniciar</button></div>
 <p id="acTiming" role="status"></p><small>Usa clic, toque o Intro con el botón enfocado. ← Te adelantas · → Te atrasas. Se mide la separación entre golpes, no la sincronía con el deck.</small></details>
 <details id="acPractice"><summary>Buenas y malas prácticas</summary><p id="acGood"></p><p id="acBad"></p></details>
 <details id="acChallenge"><summary>Cómo dominarlo</summary><p id="acDrill"></p><button id="acRep">Repetición · 0/3</button></details>
 <details id="acRecap"><summary>Para recordar · mi progreso</summary>
  <p id="acMemory"></p><p id="acNextTry"></p>
  <div id="acRecord"></div><label for="acMemo">Mi nota de escucha</label>
  <textarea id="acMemo" maxlength="240" rows="2" placeholder="Escribe qué descubriste en esta clase…"></textarea><button id="acNoteConfirm" hidden></button>
  <div class="acLine"><button id="acStar"></button><button id="acReview">Repasar ›</button></div>
  <small id="acDue" role="status"></small>
 </details>
 <details id="acVideo"><summary>▶ Video de YouTube</summary><div id="acPlayer"></div><div id="acMedia"></div></details>
 <div class="acLine"><button id="acPrev" aria-label="Anterior">←</button><button id="acDone"></button><button id="acNext" aria-label="Siguiente">→</button></div>
 </div>
 <div id="acExplore" hidden><b></b><p></p><div></div><p></p></div>
 </div><div id="acFoot"><button id="acGrip" aria-label="Redimensionar con arrastre o flechas" title="Arrastra o usa las flechas">◢</button></div>`;
 const ui=id=>box.querySelector('#ac'+id), mode=ui('Mode'),level=ui('Level'),topic=ui('Topic'),head=box.querySelector('strong');
 const bassGroup=document.createElement('optgroup');bassGroup.label='DJing · Bass Music';
 const extrasGroup=document.createElement('optgroup');extrasGroup.label='Práctica y evaluación';
 levels.forEach((n,i)=>(i<6?level:i<10?bassGroup:extrasGroup).append(new Option(n,i)));
 level.append(bassGroup,extrasGroup);
 let idx=Math.max(0,rows.findIndex(r=>r.id===Number(prefs.idx))),timer,marked,drag,highlight=false;
 const done=new Set(Array.isArray(prefs.done)?prefs.done:[]);
 // Practice evaluates new actions only. Nothing here operates the mixer.
 const missions=new Map();
 const task=(selector,text,accept)=>({selector,text,accept});
 const hear=text=>task('',text,null);
 const sideName=['.left ','.right '],sideDeck=i=>i?R():L();
 function action(i,key,text,test=()=>true){
  return task(sideName[i]+'[data-action="'+key+'"]',text,e=>e.deck===sideDeck(i)&&e.key===key&&test(e.deck))
 }
 const start=i=>action(i,'play','Pon en marcha el deck '+(i?'derecho':'izquierdo')+'. Si ya suena, pausa y vuelve a iniciar.',d=>!!d.src);
 const stop=i=>action(i,'play','Pausa el deck '+(i?'derecho':'izquierdo')+' con Play.',d=>!d.src);
 const setCue=i=>task(sideName[i]+'.cue','En pausa, marca el punto con CUE y suelta. Si estaba sonando, vuelve a pulsar en pausa.',e=>e.key==='cueSet'&&e.deck===sideDeck(i));
 const locate=i=>task(sideName[i]+'.screen canvas','En pausa, toca la onda del deck '+(i?'derecho':'izquierdo')+' en el primer golpe que quieras usar.',e=>e.key==='wave'&&e.deck===sideDeck(i)&&!e.deck.src);
 const modePad=(i,n)=>task(sideName[i]+'[data-mode="'+n+'"]','Selecciona '+modes[n]+' en el lado '+(i?'derecho.':'izquierdo.'),e=>e.deck===sideDeck(i)&&e.key==='bank'&&e.deck.mode===n);
 const padStep=(i,n,text,k=null,test=()=>true)=>task(sideName[i]+(k==null?'.pads':'[data-action="pad'+k+'"]'),text,e=>e.deck===sideDeck(i)&&e.deck.mode===n&&/^pad[0-7]$/.test(e.key)&&(k==null||e.key==='pad'+k)&&test(e.deck));
 const mixer=(i,k,text,accept)=>task((i?'R.':'L.')+k,text,e=>e.deck===sideDeck(i)&&e.key===k&&accept(e.deck.values[k]));
 const cut=(i,k='LOW')=>mixer(i,k,'Baja '+k+' del canal '+(i?'derecho':'izquierdo')+' a −12 dB o menos.',v=>v<=-12);
 const center=(i,k='LOW')=>mixer(i,k,'Devuelve '+k+' al centro. Usa doble clic o ajusta hasta 0.',v=>v===0);
 const vol=(i,up)=>mixer(i,'VOL',(up?'Abre':'Baja')+' el fader '+(i?'derecho':'izquierdo')+(up?' hasta 65 % o más.':' hasta 20 % o menos.'),v=>up?v>=65:v<=20);
 const fade=(n,text)=>task('#cross',text,e=>e.key==='cross'&&(n===0?Math.abs(e.value)<=2:e.value*n>=95));
 const left=fade(-1,'Lleva el crossfader a A. Atajo · Mayús + ←');
 const right=fade(1,'Cruza hasta B. Atajo · Mayús + →');
 const middle=fade(0,'Centra el crossfader con Espacio o llévalo al centro.');
 const choose=(i,text)=>task(sideName[i%2]+'.number:nth-of-type('+(i<2?2:3)+')',text,e=>e.key==='layer'&&e.deck===decks[i]);
 const openTool=(id,text)=>task(id,text,e=>e.el?.matches(id)&&panel.open);
 const jog=i=>task(sideName[i]+'.platter','Gira el jog '+(i?'derecho':'izquierdo')+' para ajustar el ataque. Mueve el centro o usa las direcciones de Vinilo (Ins + G) y suelta.',e=>e.deck===sideDeck(i)&&e.key==='jog');
 const pitch=task('.right .pitchpanel input','Mueve el tempo derecho al menos un 1 %. Desactiva Sync si está activo.',e=>e.key==='tempo'&&e.deck===R()&&Math.abs(R().rate-1)>=.0099);
 const resetPitch=action(1,'reset','Pulsa 0 % para recuperar la velocidad original.',d=>d.rate===1);
 const loopOn=action(0,'loop','Activa el bucle izquierdo con ↻. Si ya estaba activo, sal y vuelve a entrar.',d=>!!d.loop);
 const loopOff=action(0,'loop','Pulsa ↻ para salir del bucle.',d=>!d.loop);
 const waveL=locate(0),waveR=locate(1),onL=start(0),onR=start(1),waitL=stop(0),waitR=stop(1);
 const hot=padStep(0,0,'Pulsa un pad vacío para crear una marca o salta a una marca existente.');
 const bankHot=modePad(0,0);
 const eq=k=>[cut(0,k),center(0,k)];
 const swap=[cut(1),middle,cut(0),center(1)];
 const choice=(id,value,text)=>task(id,text,e=>e.key==='field'&&e.el?.matches(id)&&$(id).value===String(value));
 const assignFX=task('#target','En Assign elige el CH del deck izquierdo. Confirma si ya está seleccionado.',e=>e.key==='field'&&e.el?.id==='target'&&+e.el.value===L().i);
 const depth=task('#depth','Ajusta Depth entre 5 y 25 % para empezar suave.',e=>e.key==='field'&&e.el?.id==='depth'&&+e.el.value>=5&&+e.el.value<=25);
 const fxOn=task('#fxOn','Activa FX y escucha el cambio.',e=>e.key==='fx'&&!!fx);
 const fxOff=task('#fxOn','Apaga FX para comparar la señal original.',e=>e.key==='fx'&&!fx);
 const fxSelect=name=>choice('#effect',fxNames.indexOf(name),'Elige '+name+' en Beat FX.');
 const divisions=[.5,.5,.25,1,2,.5,4,2,4,1,.5,.5,2,4];
 const fxSteps=name=>{
  const beat=divisions[fxNames.indexOf(name)];
  const beats=name==='Pitch'||name==='Reverb'?[]:[choice('#division',beat,'En Beat selecciona '+(beat<1?'1/'+1/beat:beat)+'.')];
  return [onL,fxSelect(name),assignFX,...beats,depth,requireState(fxOn,()=>routed(L())&&+$('#target').value===L().i?'':'Reproduce el izquierdo y comprueba Assign antes de activar.'),fxOff]
 };
 const colorSelect=name=>task('[data-color="'+name+'"]','Selecciona '+name+' en Sound Color FX.',e=>e.key==='field'&&e.el?.dataset.color===name&&$('#color').value===name);
 const colorSteps=name=>[center(0,'FILTER'),colorSelect(name),mixer(0,'FILTER','Gira Color del canal izquierdo con suavidad hasta +10 o más.',v=>v>=10),center(0,'FILTER')];
 const timing=hear('Cuenta cuatro grupos de cuatro pulsos. ¿Puedes anticipar el siguiente uno sin mirar la onda?');
 const libraryStep=openTool('#library','Abre Biblioteca y elige un tema para un deck libre.');
 const jumpR=padStep(1,2,'Retrocede 16 pulsos con el primer pad derecho. Si falta espacio, elige un punto posterior en la onda.',0);
 const lesson=(name,...list)=>missions.set(name,list);
 // A control event proves a gesture. Only the learner can judge the musical result.
 const requireState=(move,check)=>({...move,check});
 const active=d=>!!d.src&&d.values.VOL>0;
 const routed=d=>active(d)&&crossGain(d,+$('#cross').value,$('#curve').value)>.01;
 const both=()=>!active(L())||!active(R())?'Reproduce ambos decks y abre sus faders antes de continuar.':'';
 const assigned=()=>both()||(L().assign!=='A'||R().assign!=='B'?'Asigna el izquierdo a A y el derecho a B. THRU ignora el cruce.':'');
 const pulseAt=d=>(position(d)-d.grid)*d.bpm/60;
 const inTime=()=>{
  const delta=pulseAt(L())-pulseAt(R());
  return overlap()||(!aligned()?'Iguala los tempos. Busca menos de 0,2 BPM de diferencia.':
   Math.abs(delta-Math.round(delta))>.12?'Acerca los golpes con el jog. Se comprueba la rejilla, no la frase.':'')
 };
 const overlap=()=>both()||(!routed(L())||!routed(R())?'Centra el cruce para oír los dos canales.':'');
 const bassCheck=()=>overlap()||(L().values.LOW<=-12&&R().values.LOW===0?'':'Retira LOW del izquierdo a −12 dB o menos y devuelve LOW del derecho a 0.');
 const loaded=i=>task(sideName[i]+'.load','Pulsa + Cargar en el '+(i?'derecho':'izquierdo')+' y elige Demo DnB o un archivo de práctica.',e=>e.key==='loaded'&&e.deck===sideDeck(i)&&!!e.deck.buffer);
 const pulseExercise=task('#acTap','Abre Practica el pulso. Marca ocho veces sobre la luz, con una separación estable.',e=>e.key==='pulse'&&e.value);
 const setGrid=action(0,'grid','En pausa pulsa GRID para fijar el origen.',d=>!d.src);
 const tonalCheck=[openTool('.left .tempo button','Pulsa BPM en el izquierdo, revisa la tonalidad y cierra.'),openTool('.right .tempo button','Haz lo mismo en el derecho y cierra la ventana.')];
 const musicalCheck=hear('Escucha las dos melodías. ¿Se complementan o prefieres mezclarlas en otro tramo?');
 const trimDown=i=>mixer(i,'TRIM','Ajusta TRIM del '+(i?'derecho':'izquierdo')+' entre −6 y −2 dB para comparar.',v=>v>=-6&&v<=-2&&!!sideDeck(i).src);
 const firstTwo=[choose(0,'Selecciona el 1. Si ya está marcado, pulsa su número.'),choose(1,'Selecciona el 2 a la derecha.')];
 const third=choose(2,'Pasa al deck 3 y usa + Cargar si aún no tiene pista.');
 const multichannel=n=>()=>{
  const heard=decks.slice(0,n).filter(routed).length;
  return heard===n?'':'Mantén '+n+' canales reproduciendo con sus faders abiertos y el cruce al centro. Hay '+heard+' en ruta.'
 };
 const loopLength=(d,n)=>d.loop&&Math.abs((d.loop.end-d.loop.start)*d.bpm/60-n)<.05;
 const loopPractice=i=>task(sideName[i]+'[data-action="loop"]','Con el '+(i?'derecho':'izquierdo')+' sonando activa el bucle de 4 pulsos (↻). Si dura menos, OUT 2× duplica su duración. Si dura más, IN ½× la reduce a la mitad.',
  e=>e.deck===sideDeck(i)&&['loop','half','double'].includes(e.key)&&!!e.deck.src&&loopLength(e.deck,4));
 const fourBeat=loopPractice(0),fourBeatRight=loopPractice(1);
 const fourManual=action(0,'loopOut','Marca OUT tras cuatro pulsos. Activa Quantize para ajustar a la rejilla. Si fallas, sal con ↻, marca IN y repite OUT.',d=>!!d.src&&!!d.loop);
 fourManual.check=()=>L().loop&&!loopLength(L(),4)?'El bucle mide '+L().beats.toFixed(2)+' pulsos. Sal con ↻ y repite IN y OUT a cuatro pulsos.':'';
 lesson('Lee la forma de onda',waveL,onL,waitL,hear('¿Oíste el principio completo? Si faltó un trozo, prueba un poco antes.'));
 lesson('Pulso y bombo',pulseExercise,hear('¿Pudiste seguir el pulso cuando faltó el bombo en B?'));
 lesson('Compás de cuatro pulsos',pulseExercise,hear('¿Marcaste el UNO en el primer toque y otra vez en el quinto?'));
 lesson('Intro, build, drop y outro',waveL,onL,hear('Identifica una capa que cambie. Si la demo se repite sin secciones, compara A y B en el laboratorio.'),waitL);
 lesson('Canales, master y medidores',onL,hear('Compara el indicador de canal y la salida master a volumen cómodo.'),waitL);
 lesson('Origen de la cuadrícula',waveL,setGrid,onL,hear('Observa ocho pulsos. ¿Se mantiene la distancia entre las líneas y los golpes?'),waitL);
 lesson('Tonalidad, mayor y menor',...tonalCheck,hear('Compara A y B. ¿Oyes cambiar la nota intermedia?'));
 lesson('Cómo usar Sound Color FX',onL,...colorSteps('Filter'),hear('¿Qué recuperaste al centrar COLOR?'));
 lesson('Cómo usar Beat FX',onL,fxSelect('Delay'),assignFX,choice('#division',.5,'Ajusta Beat a 1/2.'),depth,fxOn,fxOff,hear('¿Dónde cae la copia respecto al golpe?'));
 lesson('Prepara el tercer canal',middle,firstTwo[0],onL,third,vol(0,false),onL,requireState(vol(0,true),()=>L().i!==2||!routed(decks[0])?'Conserva la base del 1 y abre el canal 3.':''),vol(0,false),waitL,firstTwo[0]);
 lesson('Señal MIDI y puertos',openTool('#midi','Localiza la entrada y la salida en MIDI. No cambies el puerto.'),hear('¿Qué recibe la orden y qué programa produce el audio?'));
 lesson('Permisos y planes MCP',openTool('#aiDJ','Abre Agent Studio y localiza los permisos. No concedas accesos.'),hear('Explica qué se puede consultar y qué cambiaría al ejecutar un plan.'));

 lesson('Conoce la mesa',choose(2,'Selecciona el deck 3 a la izquierda.'),choose(0,'Vuelve al deck 1.'),choose(3,'Cambia al deck 4 a la derecha.'),choose(1,'Vuelve al deck 2.'));
 lesson('Carga un tema',loaded(0),loaded(1),hear('Comprueba los dos títulos en pantalla. ¿Qué reproductor contiene cada canción?'));
 lesson('Pon en marcha el izquierdo',onL,waitL,onL);
 lesson('Marca el inicio',waveL,setCue(0),onL,action(0,'cue','Mientras suena, pulsa CUE para regresar al punto marcado.',d=>!d.src&&Math.abs(d.pos-d.cue)<.03));
 lesson('Cuenta una frase',onL,requireState(task('#acTap','Sigue el tempo del izquierdo en Practica el pulso. Marca 32 pulsos en ocho grupos de cuatro.',e=>e.key==='pulse'&&e.value),()=>L().src?'':'Reproduce el izquierdo para contar la frase.'),waitL,hear('¿Qué cambia al volver al primer compás?'));
 lesson('Tempo y BPM',onR,task('.right .pitchpanel input','Sube el tempo derecho al menos un 5 % mientras suena.',e=>e.key==='tempo'&&e.deck===R()&&R().src&&R().rate>=1.0499),resetPitch,waitR,hear('¿Se separan más los golpes al volver a 0 %?'));
 lesson('Sincroniza los decks',onL,action(1,'sync','Activa SYNC del derecho con dos pistas cargadas.',d=>d.leader===L()),onR,requireState(hear('¿Coinciden los golpes durante cuatro compases?'),()=>R().leader===L()?inTime():'Activa SYNC del derecho con el izquierdo sonando.'));
 lesson('Iguala el nivel',onL,trimDown(0),center(0,'TRIM'),waitL,onR,trimDown(1),center(1,'TRIM'),waitR,hear('Reproduce por separado y ajusta la entrada más fuerte si hace falta. ¿Queda margen?'));
 lesson('Fader del canal',onR,mixer(1,'VOL','Baja el fader derecho hasta 45–55 % mientras suena.',v=>!!R().src&&Math.abs(v-50)<=5),mixer(1,'VOL','Devuélvelo a 75–85 % manteniendo la reproducción.',v=>!!R().src&&Math.abs(v-80)<=5));
 lesson('Crossfader',...[left,middle,right,middle].map(move=>requireState(move,assigned)));
 lesson('Ecualiza por bandas',onL,...[...eq('LOW'),...eq('MID'),...eq('HI')].map(move=>requireState(move,()=>routed(L())?'':'Abre el fader izquierdo y reproduce el canal con el cruce centrado.')));
 const actionPflOff=task('R.PFL','Desactiva el CUE del canal para terminar.',e=>e.deck===R()&&e.key==='pfl'&&!R().pflOn);
 lesson('Preescucha',openTool('#audio','Abre Audio y configura una salida para auriculares.'),mixer(1,'VOL','Cierra del todo el fader derecho (0 %).',v=>v===0),
  task('R.PFL','Con salida independiente, activa CUE del canal derecho. Sin ella, usa Aprender y el laboratorio.',e=>e.deck===R()&&e.key==='pfl'&&R().pflOn&&cueEnabled&&R().values.VOL===0),
  onR,requireState(hear('¿Oyes el derecho en auriculares sin introducirlo en el master?'),()=>R().src&&R().pflOn&&cueEnabled&&R().values.VOL===0?'':'Mantén el derecho sonando con CUE activo, auriculares y fader a 0 %.'),waitR,
  actionPflOff);
 lesson('Primera transición',left,onL,onR,requireState(middle,assigned),requireState(right,assigned),waitL,requireState(hear('¿El relevo duró ocho compases y mantuvo el pulso? Repite si fue demasiado rápido.'),()=>!L().src&&routed(R())&&+$('#cross').value>=95?'':'Pausa A y deja B sonando con el crossfader a la derecha.'));
 lesson('Graba y revisa',task('#record','Pulsa REC para grabar una prueba local.',e=>e.key==='record'&&rec?.state==='recording'),onL,task('#record','Al terminar pulsa Guardar para detener la grabación.',e=>e.key==='record'&&rec?.state!=='recording'),hear('Revisa la toma. ¿Puedes identificar un punto de mejora?'));
 lesson('Cuadrícula y Quantize',waveL,setGrid,action(0,'quant','Activa QNT. Si está encendido, desactívalo y vuelve a activarlo.',d=>d.quant),onL,fourBeat,loopOff);
 lesson('Beatmatching manual',onL,onR,jog(1),requireState(hear('Comprueba ocho compases. ¿Se mantienen juntos los bombos?'),()=>L().leader||R().leader?'Desactiva SYNC en ambos decks.':inTime()));
 lesson('Hot Cue y Memory',bankHot,hot,action(0,'memory','Guarda la posición con MEM.',d=>d.memory!=null),action(0,'recall','Vuelve a la memoria con CALL.',d=>d.memory!=null));
 lesson('Loop automático',onL,fourBeat,loopOff,hear('¿Se repitieron los cuatro pulsos sin un golpe extra?'));
 lesson('Loop manual',onL,action(0,'loopIn','Fuera de cualquier bucle, pulsa IN en el uno.',d=>d.inPoint!=null&&!d.loop),fourManual,loopOff,hear('¿El bucle repetía cuatro pulsos completos?'));
 lesson('Beat Jump',modePad(0,2),padStep(0,2,'Avanza 16 pulsos con el último pad.',7),padStep(0,2,'Vuelve 16 pulsos con el primero.',0));
 lesson('Slip y retorno',action(0,'slip','Activa SLIP a la izquierda.',d=>d.slip),onL,loopOn,loopOff,hear('¿La canción siguió avanzando durante el bucle?'));
 lesson('Master Tempo',onR,action(1,'mt','Activa MT a la derecha. Si está activo, apágalo y vuelve a encenderlo.',d=>d.mt),pitch,
  action(1,'mt','Desactiva MT sin mover el tempo. Escucha la voz o melodía.',d=>!d.mt),resetPitch,hear('¿Qué pasó con la altura al cambiar MT?'));
 lesson('Armonía y Camelot',...tonalCheck,middle,onL,onR,requireState(musicalCheck,overlap));
 lesson('Intercambio de graves',onL,onR,...swap,requireState(hear('¿Quedó un solo bajo dominante?'),bassCheck));
 lesson('Salida con filtro',onL,...colorSteps('Filter'),hear('¿El grave vuelve al centrar el mando?'));
 lesson('Salida con eco',onL,fxSelect('Echo'),assignFX,choice('#division',.5,'Elige Beat 1/2.'),depth,fxOn,waitL,fxOff);
 const beforeDrop=i=>({...locate(i),text:'En pausa, toca la onda '+(i?'derecha':'izquierda')+' cuatro compases antes del impacto. Usa un tema con un drop claro.'});
 lesson('Double drop',beforeDrop(0),setCue(0),beforeDrop(1),setCue(1),cut(1),onL,onR,middle,requireState(hear('¿Coinciden los dos impactos? La rejilla solo comprueba pulsos, identifica los drops de oído.'),()=>inTime()||(L().values.LOW<=-12||R().values.LOW<=-12?'':'Retira LOW de uno de los dos canales a −12 dB o menos.')));
 lesson('Triple drop y capas',...firstTwo,middle,onL,onR,third,vol(0,false),cut(0),onL,vol(0,true),requireState(hear('¿Distingues una sola caja clara y un bajo principal?'),multichannel(3)));
 lesson('Cuatro decks',...firstTwo,middle,onL,onR,third,vol(0,false),onL,vol(0,true),choose(3,'Selecciona 4. Carga una pista si está vacío.'),vol(1,false),onR,vol(1,true),requireState(hear('Nombra la función de cada canal. Retira después una capa por vez.'),multichannel(4)),...firstTwo);
 lesson('Drop swap y amago',waveR,setCue(1),left,onL,onR,requireState(right,assigned),hear('¿Entró B en el uno tras el silencio?'));
 lesson('Voz sobre instrumental',onL,onR,cut(1,'MID'),center(1,'MID'),hear('¿Se entiende cada palabra de la voz?'));
 lesson('Pads y sampler',modePad(0,4),padStep(0,4,'Toca un pad con muestra. Uno vacío captura audio del deck.'),hear('¿El acento cae en el primer golpe?'));
 lesson('Teclado de pads',bankHot,padStep(0,0,'Selecciona A–H con el botón de página y pulsa el primer Hot Cue.',0,d=>d.hot[0]!=null),modePad(0,5),padStep(0,5,'Toca el cuarto pad.',3),padStep(0,5,'Prueba el sexto pad.',5));
 lesson('Scratch de entrada',action(0,'vinyl','Activa VINYL a la izquierda.',d=>d.vinyl),jog(0),hear('¿Soltaste el sonido en el uno?'));
 lesson('Cambio 87 ↔ 174',onL,timing,onR,hear('¿Coinciden dos pulsos rápidos con uno lento?'));
 lesson('Margen y fase',onL,onR,middle,cut(1),hear('¿Se define mejor el grave al quitar el segundo bajo?'));
 lesson('Energía del set',libraryStep,hear('Ordena cinco temas con introducción, subida, descanso, pico y cierre. ¿Identificas la función de cada uno?'));
 lesson('Recupera la mezcla',left,onL,waitR,waveR,setCue(1),onR,middle,hear('¿Pudiste recuperar el ritmo sin detener A?'));
 lesson('MIDI y rekordbox',openTool('#midi','Abre la configuración MIDI. No envíes notas hasta verificar el puerto.'),hear('Comprueba el destino y canal en rekordbox. ¿Corresponden a tu mapeo?'));
 lesson('Ensayo guiado con MCP',openTool('#aiDJ','Abre Agent Studio y localiza los permisos de lectura.'),hear('Revisa el plan sin ejecutarlo. ¿Puedes identificar origen y destino?'));

 const jumpBank=modePad(1,2);
 const genreRuns={
  DnB:[waveR,setCue(1),onL,onR,...swap],
  Neurofunk:[onL,onR,...swap,cut(1),center(0)],
  Dancefloor:[waveR,setCue(1),left,onL,onR,requireState(right,assigned)],
  'Liquid DnB':[left,onL,onR,middle,right],
  Halftime:[onL,timing,onR,middle],
  Dubstep:[waveR,setCue(1),left,onL,onR,requireState(right,assigned)],
  Riddim:[left,onL,fourBeat,onR,fourBeatRight,requireState(right,assigned),left,right],
  'Colour Bass':[onL,onR,middle,cut(1,'MID'),center(1,'MID')],
  House:[cut(1),onL,onR,middle,cut(0),center(1)],
  Techno:[middle,firstTwo[0],onL,third,vol(0,false),onL,fourBeat,requireState(vol(0,true),()=>L().i===2&&routed(decks[0])?'':'Mantén el 1 y abre la percusión del 3.'),vol(0,false),loopOff,waitL,firstTwo[0]],
  Reguetón:[middle,onL,fxSelect('Echo'),assignFX,choice('#division',.5,'Prueba Beat 1/2 para un eco corto.'),depth,fxOn,onR,waitL,fxOff],
  Cumbia:[onL,onR,jog(1),middle],
  'Open format':[middle,onL,fxSelect('Echo'),assignFX,depth,fxOn,waitL,onR,fxOff]
 };
 const bassRuns={
  'Localiza el uno':[waveL,setCue(0),onL,hear('Cuenta ocho grupos de cuatro pulsos. ¿Puedes anticipar el siguiente uno sin mirar la onda?')],
  'Prepara el doble':[task(waveR.selector,'En pausa, toca el drop derecho con al menos 64 pulsos antes de él. Usa una pista larga.',e=>waveR.accept(e)&&position(R())>=64*60/R().bpm-.001),jumpBank,jumpR,jumpR,jumpR,jumpR,setCue(1)],
  'Double drop a 174':[cut(1),onL,onR,middle,cut(0),center(1)],
  'Corrige una entrada tardía':[middle,onL,vol(1,false),onR,jog(1),vol(1,true)],
  'Lee el pulso a 140 o 70':[pitch,resetPitch,onR],
  'Corte al primer impacto':[waveR,setCue(1),left,onL,onR,requireState(right,assigned)],
  'Amago de un pulso':[middle,vol(1,false),onL,vol(0,false),onR,vol(1,true)],
  'Rescate con eco corto':[middle,onL,onR,fxSelect('Echo'),assignFX,choice('#division',.5,'Ajusta Beat a 1/2.'),depth,fxOn,waitL,fxOff],
  'Separa sub y textura':[middle,onL,vol(1,false),onR,cut(1),cut(1,'MID'),vol(1,true)],
  'Pregunta y respuesta':[middle,onL,vol(1,false),onR,vol(0,false),vol(1,true),vol(1,false),vol(0,true)],
  'Break de tercer deck':[...firstTwo,middle,onL,onR,third,vol(0,false),cut(0),onL,fourBeat,vol(0,true)],
  'Recupera definición':[onL,onR,cut(1),center(1,'MID'),vol(1,false)],
  'Encuentra el pulso lento':[waveL,onL,timing],
  'Puente de ocho compases':[resetPitch,waveR,setCue(1),onL,onR,middle,right],
  'Loop de enlace':[onL,modePad(0,1),padStep(0,1,'Pulsa el sexto pad para crear un loop de ocho pulsos.',5,d=>loopLength(d,8)),onR,loopOff],
  'Regreso a velocidad DnB':[cut(1),onL,onR,cut(0),center(1)]
 };
 const styleChecks=new Map([
  ['DnB',bassCheck],['House',bassCheck],['Colour Bass',overlap],['Neurofunk',overlap],
  ['Cumbia',overlap],['Separa sub y textura',overlap],['Corrige una entrada tardía',inTime],
  ['Double drop a 174',()=>inTime()||bassCheck()||(Math.abs(L().rate*L().bpm-174)<.2?'':'Para este reto iguala ambos temas a 174 BPM.')],
  ['Break de tercer deck',multichannel(3)]
 ]);
 const assess=(r,text)=>requireState(hear(text),styleChecks.get(r.title));
 for(const r of rows){
  if(r.level===4)lesson(r.title,...genreRuns[r.title],assess(r,r.tip+' ¿Te salió a tiempo?'));
  if(r.level===5){
   const pattern=fxNames.includes(r.title)?fxSteps(r.title):r.title==='Pad FX'?[modePad(0,3),padStep(0,3,'Activa el primer pad de efecto.',0),padStep(0,3,'Pulsa el último pad para retirarlo.',7)]:colorSteps(r.title.split(' · ')[0]);
   lesson(r.title,...(fxNames.includes(r.title)?pattern:[onL,...pattern]),hear(r.listen+' ¿Reconoces la diferencia?'))
  }
  if(r.level>=6&&r.level<10)lesson(r.title,...bassRuns[r.title],assess(r,coaching.get(r.title)[2]+' ¿Lo conseguiste?'))
 }
 // State checks supplement the event stream. A control position alone never proves a performance.
 const manualReady=()=>L().leader||R().leader?'Desactiva SYNC en ambos lados.':inTime();
 const stable=(beats,check=inTime)=>({...task('.right .platter','Mantén los dos canales en ruta y los pulsos juntos durante '+beats+' pulsos. Sigue el medidor. Ajusta el tempo y luego el jog. El avance es automático.',()=>false),beats,check});
 missions.get('Beatmatching manual').splice(-1,0,stable(32,manualReady));
 missions.get('Sincroniza los decks').splice(-1,0,stable(16,()=>R().leader===L()?inTime():'Activa SYNC del derecho con el izquierdo como referencia.'));
 const lengthStep=(n,shorten)=>task('.left [data-action="'+(shorten?'loopIn':'loopOut')+'"]',
  'Con el bucle activo ajusta a '+n+(n===1?' pulso':' pulsos')+' con IN ½× u OUT 2×.',
  e=>e.deck===L()&&['half','double'].includes(e.key)&&!!L().src&&loopLength(L(),n));
 const halfLoop=lengthStep(2,true),quarterLoop=lengthStep(1,true),restoreLoop=lengthStep(4,false);
 const onAir=(move,i)=>requireState(move,()=>routed(sideDeck(i))?'':'Mantén el '+(i?'derecho':'izquierdo')+' sonando y en ruta.');
 const silent=i=>mixer(i,'VOL','Cierra por completo el fader '+(i?'derecho':'izquierdo')+' (0 %).',v=>v===0);
 const stopMuted=i=>requireState(stop(i),()=>sideDeck(i).values.VOL===0?'':'Baja su fader a 0 % y repite la pausa.');
 const exchange=[...swap,requireState(hear('Comprueba el relevo. ¿Se entiende el bajo de B sin un segundo grave fuerte?'),bassCheck)];
 const beatTap=bpm=>({...pulseExercise,bpm,text:'En Practica el pulso marca ocho golpes a '+bpm+' BPM con la luz.'});
 const memoTask=(text,min)=>({...task('#acMemo',text,()=>false),min});
 const returned=action(0,'cue','Con el izquierdo sonando pulsa CUE para volver al inicio marcado.',d=>!d.src&&Math.abs(d.pos-d.cue)<.03);
 const stepsFor={
  100:[middle,onL,trimDown(0),center(0,'TRIM'),waitL,onR,trimDown(1),center(1,'TRIM'),waitR,hear('¿Qué canal necesitaba más margen? Decide al comparar secciones parecidas.')],
  101:[middle,onL,onR,pitch,resetPitch,jog(1),stable(8,manualReady)],
  102:[waveL,setCue(0),waveR,setCue(1),middle,onL,onR,stable(8),hear('¿Coinciden los primeros tiempos? El medidor solo compara pulsos de la rejilla.')],
  103:[openTool('#audio','Revisa en Audio la salida de auriculares y cierra la ventana.'),silent(1),onR,
   task('R.PFL','Activa CUE de canal derecho con el fader cerrado.',e=>e.key==='pfl'&&e.deck===R()&&R().pflOn&&R().values.VOL===0),
   hear('Comprueba la salida física. Si no dispones de otra salida, contrasta A y B en el laboratorio.'),actionPflOff,waitR,vol(1,true)],
  104:[libraryStep,memoTask('Escribe en Mi nota cinco temas de práctica, uno por línea. Añade a cada uno su función en el set.',5),hear('Comprueba que cada posición tenga un propósito musical diferente.')],
  105:[onL,fourBeat,cut(1),onR,middle,cut(0),center(1),onAir(silent(0),1),loopOff],
  106:[middle,onL,onR,jog(1),onAir(silent(0),1),hear('¿Retiraste el primero antes de que los golpes se separaran de nuevo?')],
  107:[onL,onR,...[left,middle,right].map(move=>requireState(move,assigned)),onAir(silent(0),1),stopMuted(0),hear('Confirma de oído que B sigue presente. Nombra el canal libre.')],
  108:[middle,onL,onR,onAir(silent(1),0),stopMuted(1),waveR,setCue(1),onR,onAir(vol(1,true),0),stable(8)],
  109:[memoTask('Escucha A y B. En Mi nota escribe tres líneas distintas con el instante, el problema y el ajuste propuesto.',3),hear('Relee tu diagnóstico. ¿Puedes probar el ajuste sin modificar los demás controles?')],
  110:[onL,onR,...exchange],
  111:[left,onL,vol(0,true),silent(0),onAir(vol(0,true),0),hear('¿La pausa duró medio pulso? Aquí se comprueba el gesto. Compara la duración con B de oído.')],
  112:[onL,fourBeat,halfLoop,quarterLoop,lengthStep(2,false),restoreLoop,loopOff],
  113:[middle,onL,onR,requireState(cut(0,'MID'),overlap),requireState(center(0,'MID'),overlap),hear('¿Qué otros instrumentos cambiaron junto con la voz?')],
  114:[onL,cut(0),fxSelect('Echo'),assignFX,choice('#division',.5,'Elige Beat 1/2.'),depth,fxOn,waitL,fxOff,center(0)],
  115:[action(0,'slip','Activa Slip a la izquierda.',d=>d.slip),onL,fourBeat,loopOff,action(0,'slip','Devuelve Slip a apagado.',d=>!d.slip),hear('¿Dónde reapareció la frase al salir?')],
  116:[beatTap(174),beatTap(87),beatTap(174)],
  117:[onL,onR,middle,cut(1),requireState(cut(0,'MID'),overlap),center(0,'MID'),center(1)],
  118:[onL,onR,...[left,right,left,right,middle].map(move=>requireState(move,assigned)),hear('¿Cada respuesta entró sobre el pulso? Se comprueba el orden, escucha el tiempo.')],
  119:[middle,firstTwo[0],onL,third,silent(0),onL,requireState(vol(0,true),()=>L().i===2&&routed(decks[0])?'':'Mantén el 1 en ruta y selecciona el 3.'),silent(0),stopMuted(0),firstTwo[0]],
  120:[waveL,setCue(0),onL,returned,beatTap(120)],
  121:[onL,onR,middle,jog(1),stable(8,manualReady),...exchange],
  122:[onL,fourBeat,halfLoop,restoreLoop,cut(1),onR,middle,stable(8),cut(0),center(1),requireState(right,()=>assigned()||bassCheckAfterCut()),loopOff],
  123:[...firstTwo,onL,onR,middle,onAir(silent(1),0),stopMuted(1),waveR,setCue(1),cut(1),onR,vol(1,true),stable(8),cut(0),center(1),requireState(right,()=>assigned()||bassCheckAfterCut()),onAir(silent(0),1),stopMuted(0)]
 };
 function bassCheckAfterCut(){
  return L().values.LOW<=-12&&R().values.LOW===0?'':'Retira LOW izquierdo y centra LOW derecho antes de cruzar a B.'
 }
 for(const r of workshops){
  const list=stepsFor[r.id];
  r.target=list[0].selector;
  lesson(r.title,...list)
 }
 mode.selectedIndex=1;
 let step=0,run=[],complete=false,feedback='';
 const practicing=()=>mode.selectedIndex===1;
 const selector=()=>practicing()&&!complete?run[step].selector:rows[idx].target;
 let held=null;
 const exam=()=>rows[idx].level===12;
 const manualStep=()=>practicing()&&!complete?run[step]:null;
 function updateExam(){
  const card=ui('Exam');card.hidden=!exam();
  if(card.hidden)return;
  const log=recordFor();
  for(const [id,label,earned] of [['Ear','1 · Reconocer X',log.right],['Quiz','2 · Decidir',log.quiz],['Play','3 · Mesa',log.guided]]){
   const button=ui('Exam'+id);
   button.textContent=(earned?'✓ ':'')+label;
   button.classList.toggle('earned',!!earned)
  }
  ui('ExamInfo').textContent=done.has(rows[idx].title)?'✓ Examen superado. Puedes practicar otra vez.':'Completa los tres retos en cualquier orden. Se conserva cada logro.';
 }
 for(const [id,destination] of [['ExamEar','Lab'],['ExamQuiz','Quiz']]){
  ui(id).onclick=()=>{ui(destination).open=true;ui(destination).scrollIntoView({block:'nearest'})}
 }
 ui('ExamPlay').onclick=()=>{if(!practicing()){mode.selectedIndex=1;draw()}reachSteps()};
 function credit(){
  const r=rows[idx],log=recordFor();
  if(log.guided&&(!exam()||log.quiz&&log.right>0)){
   done.add(r.title);prefs.done=[...done];progressCount()
  }
  updateExam();save()
 }
 function resetHold(){held=null;ui('Steady').hidden=true}
 function measure(move){
  const panel=ui('Steady');
  if(!move?.beats||box.classList.contains('mini')||document.hidden||external||agentLocal||agentPaint){
   if(held||!panel.hidden)resetHold();return
  }
  panel.hidden=false;
  const a=L(),b=R(),now=ctx.currentTime,bpm=a.bpm*a.rate;
  const drift=b.bpm*b.rate-bpm,offset=pulseAt(b)-pulseAt(a),phase=offset-Math.round(offset);
  const elapsedMs=Math.round(phase*60000/bpm);
  const needsLoop=rows[idx].id===122,loopOK=!b.loop&&(needsLoop?loopLength(a,4):!a.loop);
  const problem=move.check();
  const ready=ctx.state==='running'&&!problem&&!a.rev&&!b.rev&&loopOK&&!a.bend&&!b.bend;
  const label=n=>(n>0?'+':'')+n;
  ui('Delta').textContent=playing()?'B − A · '+label(+drift.toFixed(2))+' BPM · '+label(elapsedMs)+' ms':'Inicia los dos reproductores';
  ui('Needle').style.left=(50+phase*100)+'%';
  if(!ready)held=null;
  else{
   if(!held||held.move!==move||held.a!==a.src||held.b!==b.src||now-held.last>.65||held.bpm!==bpm)
    held={move,a:a.src,b:b.src,from:now,last:now,bpm};
   held.last=now
  }
  const beats=held?(now-held.from)*bpm/60:0;
  ui('Held').max=move.beats;ui('Held').value=beats;
  ui('LiveHint').textContent=ready?Math.min(move.beats,Math.floor(beats))+' / '+move.beats+' pulsos estables':
   !loopOK?(needsLoop?'Usa un loop de cuatro pulsos solo a la izquierda.':'Sal del loop antes de medir.'):a.rev||b.rev?'Sal del modo inverso.':problem&&(!playing()||!routed(a)||!routed(b)||a.leader||b.leader)?problem:Math.abs(drift)>=.2?'Corrige el tempo derecho.':Math.abs(phase)>.12?(phase>0?'B va adelantado. Frena un poco.':'B va detrás. Adelántalo un poco.'):'Suelta los jogs y deja correr los dos temas.';
  if(beats>=move.beats){resetHold();advance()}
 }
 function checkNote(){
  const move=manualStep();if(!move?.min)return;
  const lines=new Set(ui('Memo').value.split(/\n/).map(s=>s.trim().toLowerCase()).filter(s=>s.length>=3));
  ui('NoteConfirm').disabled=lines.size<move.min;
  ui('NoteConfirm').textContent='Revisé mis apuntes · '+lines.size+' / '+move.min+' líneas'
 }
 ui('NoteConfirm').onclick=()=>{if(!manualStep()?.min)return;checkNote();if(!ui('NoteConfirm').disabled){ui('Recap').open=false;advance();reachSteps()}};
 function canConfirm(){
  if(!practicing()||complete)return false;
  const move=run[step];
  if(move.check?.())return false;
  if(!move.accept)return true;
  if(['#target','#effect','#division','#depth'].includes(move.selector))
   return move.accept({key:'field',el:$(move.selector)});
  return false
 }
 function showStep(){
  const r=rows[idx],walk=practicing(),move=run[step];
  ui('Walk').hidden=!walk;
  ui('Trail').hidden=!walk;
  resetHold();updateExam();ui('Tempo').disabled=!!manualStep()?.bpm;
  ui('NoteConfirm').hidden=!walk||complete||!move.min;
  if(!ui('NoteConfirm').hidden){ui('Recap').open=true;checkNote()}
  ui('Done').hidden=!walk&&exam();
  ui('Done').disabled=walk&&!complete;
  ui('Done').textContent=walk?(complete?'↻ Practicar otra vez':'En práctica'):done.has(r.title)?'↻ Repetir':'✓ Marcar lista';
  ui('Step').textContent=walk?(complete?'Práctica terminada. '+run.length+' pasos completados.':move.text):r.tip;
  ui('Part').textContent=complete?'✓ '+run.length+'/'+run.length:'Paso '+(step+1)+' de '+run.length;
  ui('Back').disabled=!step&&!complete;
  ui('Restart').hidden=complete||!step;
  ui('Forward').hidden=!complete&&!canConfirm();
  ui('Forward').textContent=complete&&exam()&&!done.has(r.title)?'Falta un reto ›':complete?(idx===rows.length-1?'Inicio':'Siguiente ›'):move.accept?'Confirmar valor':'Lo comprobé ✓';
  ui('Trail').replaceChildren(...run.map((m,i)=>{
   const span=document.createElement('span');
   span.textContent=complete||i<step?'✓':String(i+1);
   span.className=complete||i<step?'passed':i===step?'now':'';
   span.title=m.text;return span
  }));
  ui('Find').hidden=walk&&(complete||!move.selector);

  if(walk)highlight=!complete&&!!move.selector;
  if(walk&&!complete&&move.selector==='#acTap'){
   if(move.bpm){ui('Tempo').value=String(move.bpm);pulseReset()}
   if(r.id===4&&L().src){
    const menu=ui('Tempo'),bpm=(L().bpm*L().rate).toFixed(2);
    menu.querySelector('[data-deck]')?.remove();
    const option=new Option('Izquierdo · '+bpm+' BPM',bpm);option.dataset.deck='1';menu.add(option);menu.value=bpm;
    pulseReset()
   }
   ui('Rhythm').open=true
  }
 }
 function advance(){
  const previous=step+1;
  if(previous===run.length){
   complete=true;recordFor().guided=true;credit()
  }else step++;
  checkpoint();feedback='✓ Paso '+previous+' completado';showStep();tick();
  if(!complete&&!ui('Pin').checked&&innerWidth>2*box.offsetWidth+50&&!box.classList.contains('mini')){
   const rect=target()?.getBoundingClientRect(),p=box.getBoundingClientRect();
   if(!box.contains(target())&&rect?.width&&rect.left<p.right&&rect.right>p.left&&rect.top<p.bottom&&rect.bottom>p.top){
    box.style.left=(rect.left+rect.width/2>innerWidth/2?6:innerWidth-box.offsetWidth-6)+'px';point(target())
   }
  }
 }
 function progressCount(){
  const group=rows.filter(r=>r.level===rows[idx].level);
  const n=group.filter(r=>done.has(r.title)).length;
  ui('Progress').max=group.length;ui('Progress').value=n;ui('Count').textContent=n+' / '+group.length+' listas'
 }
 function listen(e){
  if(box.hidden||!practicing()||complete||agentLocal||agentPaint)return;
  const move=run[step];
  if(move.bpm&&Number(ui('Tempo').value)!==move.bpm)return;
  if(!move.accept||external&&move.selector!=='#midi')return;
  if(move.accept(e)&&!move.check?.()){
   advance()
  }
 }
 function watch(){
  practiceEvent=practicing()&&!box.hidden?listen:null
 }
 for(const name of ['click','change','input'])document.addEventListener(name,e=>{
  if(!practiceEvent||!e.target.closest||e.target.closest('#academy'))return;
  const el=e.target.closest('button,select,input');
  if(!el)return;
  if(name==='click'&&el.tagName==='BUTTON')listen({key:'button',el});
  if(name!=='click'||el.dataset.color)listen({key:'field',el})
 });
 ui('Forward').onclick=()=>{
  if(complete&&exam()&&!done.has(rows[idx].title)){ui(recordFor().right?'ExamQuiz':'ExamEar').click();return}
  if(complete){detours.length=0;idx=(idx+1)%rows.length;draw()}
  else if(canConfirm())advance()
 };
 ui('Back').onclick=()=>{
  if(!complete&&step)step--;
  complete=false;feedback='';checkpoint();showStep();tick()
 };
 function target(){
  const s=selector();if(!s)return null;
  if(manualStep()?.beats&&playing()&&!aligned())return $('.right .pitchpanel input');
  if(s==='#acTap')return ui('Tap');
  if(s==='#acMemo')return ui('Memo');
  if(s==='#color'&&!$('#color').getClientRects().length)return $('.colorKeys [data-color="Filter"]');
  if(/^[LR]\./.test(s)){
   const d=s[0]==='L'?L():R(),k=s.slice(2);
   return k==='PFL'?d.cueBtn:d.strip.querySelector(k==='VOL'?'input':'.'+k)
  }
  return $(s)
 }
 function mark(el){
  point(el);if(marked===el)return;
  marked?.classList.remove('acMark');marked=el;el?.classList.add('acMark')
 }
 const arrow=document.createElement('div');
 arrow.id='acArrow';arrow.hidden=true;arrow.setAttribute('aria-hidden','true');document.body.append(arrow);
 const places={
  '#audio':'Barra superior · Audio (F6)', '#color':'Mixer · izquierda · Sound Color FX',
  '#division':'Mixer · derecha · Beat', '#depth':'Mixer · derecha · Depth', '#target':'Mixer · derecha · Assign', '#fxOn':'Mixer · derecha · botón circular FX',
  '.pads':'ocho pads bajo el jog', loopOut:'OUT, después de IN', HI:'HI',play:'Play bajo CUE',cue:'CUE sobre Play',memory:'MEM junto al jog',recall:'CALL bajo MEM',reset:'0 % junto al tempo',vinyl:'VINYL junto al jog',
  '#library':'Barra superior · Biblioteca (F9)', '#record':'Barra superior · REC (F4)',
  '#midi':'Barra superior · MIDI (F7)', '#aiDJ':'Barra superior · robot de Agent Studio (F10)',
  '#master':'Mixer central · Master, arriba', '#cross':'Mixer central · Crossfader A/B, abajo',
  '#effect':'Mixer · columna derecha · selector bajo Beat FX',
  '.number':'selector de deck junto al jog', '.play':'Play, aro verde bajo CUE',
  '.cue':'CUE, aro naranja sobre Play', '.screen canvas':'onda en la pantalla superior',
  '.pitchpanel input':'deslizador vertical Tempo, a la derecha de los pads',
  '.platter':'jog, disco central', '.tempo button':'BPM bajo la onda',
  sync:'SYNC, a la derecha del jog',quant:'QNT, en la fila superior',
  loop:'4 ↻, junto a OUT',loopIn:'IN, antes de OUT',slip:'SLIP, junto a QNT',mt:'MT, junto al tempo'
 };
 function locationText(){
  const s=selector();if(!s)return 'Comprobación de oído · tú decides';
  if(s==='#acMemo')return 'Tutorial · Para recordar · Mi nota';
  if(manualStep()?.beats)return 'Rejillas · mira el indicador y ajusta el derecho';
  if(s==='#acTap')return 'Tutorial · Practica el pulso · Marcar pulso';
  if(s.endsWith(' .load'))return (s.startsWith('.left')?'Izquierda':'Derecha')+' · + Cargar';
  if(s.startsWith('[data-color'))return places['#color'];
  if(s.includes('.number:'))return 'Selector de deck junto al jog · '+target()?.textContent;
  if(places[s])return places[s];
  if(/^[LR]\./.test(s)){
   const d=s[0]==='L'?L():R(),k=s.slice(2);
   return 'Mixer · canal '+(d.i+1)+' · '+({HI:'HI, bajo TRIM',VOL:'fader vertical',PFL:'CUE sobre el fader',TRIM:'TRIM, primera perilla',LOW:'LOW, debajo de MID',MID:'MID, debajo de HI',FILTER:'Color, bajo LOW'})[k]
  }
  const left=s.startsWith('.left'),prefix=(left?'Izquierda':'Derecha')+' · deck '+((left?L():R()).i+1)+' · ';
  const el=target();
  if(el?.dataset.mode!=null)return prefix+el.textContent+' '+(+el.dataset.mode===5?'debajo':'encima')+' de los pads';
  return prefix+(places[el?.dataset.action]||places[s.slice(left?6:7)]||el?.textContent||'')
 }
 function point(el){
  if(!el||panel.open||box.contains(el)||!el.getClientRects().length){arrow.hidden=true;return}
  const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  const boundary=el.closest('#deskPort')?.getBoundingClientRect();
  if(boundary?.width&&(x<boundary.left||x>boundary.right||y<boundary.top||y>boundary.bottom)){arrow.hidden=true;return}
  const panelRect=box.getBoundingClientRect();
  for(const [cx,cy,turn] of [[x,r.top-20,90],[x,r.bottom+20,-90],[r.left-20,y,0],[r.right+20,y,180]]){
   if(cx<16||cy<16||cx>innerWidth-16||cy>innerHeight-16)continue;
   if(cx>panelRect.left-14&&cx<panelRect.right+14&&cy>panelRect.top-14&&cy<panelRect.bottom+14)continue;
   arrow.style.transform='translate('+(cx-14)+'px,'+(cy-14)+'px) rotate('+turn+'deg)';
   arrow.hidden=false;return
  }
  arrow.hidden=true
 }
 const articles=Array.from(box.querySelectorAll('#acCourse details'));
 function stopVideo(){ui('Player').replaceChildren()}
 function foldAll(){stopLesson(true);stopVideo();for(const d of articles)d.open=false}
 function video(){
  stopVideo();
  const v=embedded(rows[idx]);
  if(!v||!ui('Video').open||box.hidden||box.classList.contains('mini'))return;
  const [id,start,end,title]=v;
  const player=ui('Player');
  if(!navigator.onLine){player.textContent='Sin conexión. El ejercicio escrito sigue disponible.';return}
  if(location.protocol==='file:'){player.textContent='Para ver el video integrado abre la versión web o usa el enlace inferior.';return}
  const frame=document.createElement('iframe');
  frame.title='YouTube · '+title;frame.lang=(v[4]||'ES').toLowerCase();
  frame.allowFullscreen=true;frame.allow='encrypted-media; picture-in-picture';
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.src='https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1&hl=es&cc_lang_pref=es&start='+time(start)+(end?'&end='+time(end):'');
  if(v[4]==='EN')frame.src+='&cc_load_policy=1';
  player.append(frame)
 }
 for(const d of articles)d.ontoggle=()=>{
  if(d.open){
   for(const other of articles)if(other!==d)other.open=false;
   if(d===ui('Video'))video();
   if(d===ui('Lab')&&!clips&&!playingClip&&!round.closed)report(ui('X').hidden?'Escucha A y después B.':'Escucha A y B. Luego reconoce X sin mirar las ondas.');
   requestAnimationFrame(()=>{
    if(!d.open||d===ui('Guide')||step===0&&box.scrollTop===0&&(d===ui('Rhythm')&&selector()==='#acTap'||d===ui('Recap')&&selector()==='#acMemo'))return;
    const b=box.getBoundingClientRect(),r=d.getBoundingClientRect();
    if(r.bottom>b.bottom-28||r.top<b.top+46)box.scrollTop+=r.top-b.top-50
   })
  }else if(d===ui('Video'))stopVideo();else if(d===ui('Lab'))stopLesson(true)
 };
 window.addEventListener('online',video);
 function setSize(w,h){
  prefs.w=clamp(w,Math.min(276,innerWidth-10),Math.max(1,innerWidth-10));
  prefs.h=clamp(h,Math.min(210,innerHeight-10),Math.max(1,innerHeight-10));
  box.style.width=prefs.w+'px';box.style.height=prefs.h+'px';fit()
 }
 if(prefs.w&&prefs.h){box.style.width=prefs.w+'px';box.style.height=prefs.h+'px'}
 const grip=ui('Grip');let resize;
 grip.onpointerdown=e=>{
  if(e.button!==0)return;
  e.preventDefault();grip.setPointerCapture(e.pointerId);
  resize={x:e.clientX,y:e.clientY,w:box.offsetWidth,h:box.offsetHeight,edge:box.offsetLeft+box.offsetWidth,right:box.classList.contains('flip')};
  prefs.x=box.offsetLeft;prefs.y=box.offsetTop;
  box.classList.add('sizing')
 };
 grip.onpointermove=e=>{
  if(!resize||!grip.hasPointerCapture(e.pointerId))return;
  const dx=e.clientX-resize.x,dy=e.clientY-resize.y;
  setSize(resize.w+(resize.right?-dx:dx),resize.h+dy);
  if(resize.right){prefs.x=resize.edge-box.offsetWidth;fit()}
 };
 grip.onlostpointercapture=()=>{resize=null;box.classList.remove('sizing');save()};
 function adjust(n){setSize(box.offsetWidth+n,box.offsetHeight+n);save()}
 ui('Grow').onclick=()=>adjust(48);ui('Shrink').onclick=()=>adjust(-48);
 ui('Reset').onclick=()=>{
  for(const k of ['w','h','x','y'])delete prefs[k];
  box.style.width=box.style.height='';fit();save()
 };
 grip.onkeydown=e=>{
  const delta={ArrowRight:[16,0],ArrowLeft:[-16,0],ArrowDown:[0,16],ArrowUp:[0,-16]}[e.key];
  if(delta){e.stopPropagation();e.preventDefault();setSize(box.offsetWidth+delta[0],box.offsetHeight+delta[1]);save()}
 };
 // Independent practice tools. Never send notes or modify the decks.
 const progress=prefs.practice??={};
 // Older step numbers can mean different gestures. Keep completed classes, notes and scores.
 const updated=new Set([1,4,5,7,8,9,10,11,12,14,15,17,21,22,23,24,25,26,27,28,29,37,41,42,45,46,49,50,52,...range(53,71),75,77,79,80,81,82]);
 const revision=id=>[6,15,18].includes(id)?3:2;
 for(const id of new Set([...updated,6,18])){
  const log=progress[id];
  if(log&&log.revision!==revision(id)){
   if(log.step)log.previousStep=log.step;
   log.step=0;log.revision=revision(id)
  }
 }
 // The listening lab is a separate, deterministic illustration. The guided steps still use real controls.
 const listeningCards=new Map(`Conoce la mesa|solo|Base grave|Motivo agudo|Identifica los dos lados de la mesa y el número de reproductor seleccionado en cada lado.
Carga un tema|intro|Entrada cortada|Primer golpe entero|Comprueba el nombre de la canción en cada lado. Cargar deja el tema preparado para reproducirlo.
Pon en marcha el izquierdo|pause|Con pausa|Sin pausa|En A la música se interrumpe y en B continúa. En la mesa, pausa y comprueba desde dónde vuelve a sonar.
Marca el inicio|cue|Entrada tarde|En el uno|Escucha cómo cae el primer golpe respecto a los clics. CUE del deck guarda el inicio.
Cuenta una frase|phrase32|Cambio tras cuatro|Ocho sin cambio|Sigue la cuenta de cuatro pulsos por compás. En A la melodía sube en el quinto compás y en B conserva el registro durante los ocho. El ejemplo dura ocho compases en ambos casos.
Tempo y BPM|speed|Tempo de base|Un 8 % más rápido|El segundo patrón termina antes. Marca el pulso con la mano y nota cómo se acorta el intervalo entre golpes.
Sincroniza los decks|drift|Se separan|Pulsos juntos|Los primeros ataques coinciden. En A se separan poco a poco. Revisa los BPM y después la posición de la rejilla.
Iguala el nivel|trim|Entrada fuerte|Con margen|La melodía es idéntica. Compara el nivel, baja TRIM y vigila los picos en la parte más intensa del tema.
Fader del canal|fade|Canal abierto|Entrada gradual|El ritmo sigue y solo crece el motivo. Prueba una entrada de ocho pulsos con el fader del canal.
Crossfader|cross|Corte al centro|Cruce continuo|A es un cambio brusco en el quinto pulso. B recorre la curva Blend de izquierda a derecha. Comprueba qué canales están en THRU.
Ecualiza por bandas|bass|Con bajo|Bajo atenuado|Sigue el bombo mientras baja la línea grave. Aquí aislamos una capa para entrenar el oído. LOW también puede afectar el bombo.
Preescucha|preview|Mezcla principal|Capa aislada|Identifica la melodía aislada y búscala en la mezcla. Aquí todo sale por el mismo dispositivo. Prueba el CUE real en auriculares.
Primera transición|blend|Cambio de golpe|Relevo de capas|Sigue el ritmo mientras una melodía deja paso a la otra. Introduce B antes de retirar A y conserva una sola base grave.
Graba y revisa|jumpGain|Salto de nivel|Nivel constante|Compara el quinto pulso a volumen cómodo. En tu grabación local anota dónde cambia el nivel y revisa el TRIM. Esta práctica no activa REC.
Cuadrícula y Quantize|grid|Golpes desplazados|Sobre la rejilla|Las notas de A caen a ambos lados del clic. Verifica primero dónde cae el uno. Una rejilla incorrecta también puede desplazar un salto cuantizado.
Beatmatching manual|offset|Segundo golpe tarde|Alineado|En A el desfase se mantiene. Corrige primero la posición con el borde del jog. Si vuelve a crecer, ajusta el tempo.
Hot Cue y Memory|cue|Marca tardía|Ataque completo|Compara dos posiciones de entrada. Elige el ataque que quieras recuperar. Distingue lanzar un Hot Cue de llamar un punto guardado.
Loop automático|loop|Frase de ocho|Bucle de cuatro|Sigue las notas y detecta cuál vuelve al inicio. Compara los cuatro primeros pulsos con los cuatro siguientes.
Loop manual|seam|Vuelta anticipada|Vuelta a tiempo|En A el final llega antes y cada vuelta se desplaza respecto al clic. Ajusta OUT escuchando la unión durante varias vueltas.
Beat Jump|jump|Orden original|Salto de dos pulsos|En el quinto pulso cambia la nota, pero la batería sigue a tiempo. El salto cambia la posición dentro del tema.
Slip y retorno|slip|Reanuda el motivo|Recupera el tiempo|Se repite una nota en los pulsos 3 y 4. En B la frase vuelve al lugar al que habría llegado sin la repetición.
Master Tempo|pitch|Tono más alto|Tono original|Compara la altura con el mismo pulso. Es una ilustración de afinación. En la mesa cambia el tempo y escucha posibles artefactos.
Armonía y Camelot|key|Notas vecinas|Notas separadas|Compara dos notas a un semitono de distancia con dos a siete semitonos. Usa la tonalidad como punto de partida y valida el acorde real de cada entrada.
Intercambio de graves|swap|Dos bajos|Un bajo a la vez|Escucha el centro grave. Retira LOW de la pista que sale mientras devuelves el de la entrante. Ajusta también los niveles.
Salida con filtro|filter|Brillo completo|Cierre progresivo|Sigue los platos al cerrar el paso bajo. Vuelve al centro al terminar para preparar la siguiente entrada.
Salida con eco|echoExit|Final seco|Cola rítmica|Escucha lo que queda después del cuarto pulso. El eco debe dejar sitio al siguiente ataque. Ensaya con el canal saliente.
Double drop|offset|Impactos separados|Impactos juntos|El golpe doble delata el desfase. Alinea los ataques y después decide qué bajo conservar.
Triple drop y capas|layers|Todo a la vez|Entradas escalonadas|Sigue bajo, percusión y melodía. Cuenta cuándo aparece cada capa y elige una función concreta para el tercer deck.
Cuatro decks|four|Cuatro capas juntas|Una cada dos pulsos|Distingue bombo, bajo, platos y melodía. Recuerda qué suena antes de cambiar de banco físico.
Drop swap y amago|gap|Cruce continuo|Un pulso de hueco|Cuenta el cuarto pulso aunque falte el golpe. Haz entrar el nuevo impacto en el quinto.
Voz sobre instrumental|duck|Motivos solapados|Hueco para la frase|La línea aguda representa una voz. Sigue su contorno cuando se retira la capa media. En la mesa evita tapar la letra.
Pads y sampler|pad|Golpe fuera de pulso|Golpe a tiempo|Escucha el acento adicional en los pulsos 1 y 5. Ensaya primero con un único disparo y poco nivel.
Teclado de pads|keys|Nota repetida|Motivo afinado|Imagina el mismo ataque en distintos pads. Canta la segunda nota antes de repetir el motivo.
Scratch de entrada|scratch|Ataque normal|Arrastre de altura|El barrido representa el cambio de velocidad. Practica el movimiento real con un ataque corto y deja caer el siguiente uno a tiempo.
Cambio 87 ↔ 174|half|Ocho rápidos|Cuatro lentos|Cada dos pulsos de 174 caben en uno de 87. El intervalo total es idéntico. Comprueba entradas y finales antes de cruzar.
Margen y fase|phase|Graves en fase|Oposición parcial|Dos copias de un bajo pueden restarse. Si desaparece al sumar, prueba una sola base antes de aumentar la ganancia.
Energía del set|layers|Densidad constante|Entrada por capas|Escucha cómo aumenta la actividad al añadir capas. En tu set separa los momentos de mayor densidad con espacio para respirar.
Recupera la mezcla|rescue|Desfase continuo|Retira la intrusa|Aísla la capa tarde y escucha el pulso que queda. Baja el canal que entra y vuelve a prepararlo en CUE.
MIDI y rekordbox|double|Disparo duplicado|Disparo único|Es un ejemplo de dos ataques cercanos. Si sucede al mapear, revisa puertos y rutas duplicadas. Este audio no prueba la conexión MIDI.
Ensayo guiado con MCP|cross|Cambio brusco|Cruce planeado|Anticipa el resultado antes de autorizar el plan. Aquí se oye un ejemplo local. Revisa destinos, duración y cancelación en el plan real.
DnB|swap|Dos líneas graves|Relevo en el uno|Cuenta dos compases a 174. Cambia la base en el quinto golpe. Amplía después el gesto a frases completas.
Neurofunk|answer|Dos motivos juntos|Pregunta y respuesta|Distingue el bajo rugoso del motivo corto. Reserva el segundo compás para la respuesta sin duplicar el sub.
Dancefloor|layers|Impacto constante|Entrada del motivo|Sigue el gancho cuando entra la batería. Reserva una entrada clara para el primer compás del drop.
Liquid DnB|blend|Corte directo|Cruce de melodías|Sigue la cola del motivo suave al cruzar. En la sesión extiende el gesto a varias frases y revisa la armonía.
Halftime|half|Pulso doble|Pulso lento|Sigue el clic rápido y marca uno de cada dos golpes. Conserva la duración de la frase.
Dubstep|gap|Sin pausa|Hueco antes del golpe|Cuenta a 140. Retira el cuarto golpe y conserva mentalmente el pulso hasta el impacto.
Riddim|chop|Capas simultáneas|Alternancia por pulso|Escucha el espacio de cada motivo. Cambia los faders en pulsos alternos con un único grave estable.
Colour Bass|key|Notas cercanas|Notas a quinta|Prueba la relación de los tonos antes de superponer los drops. Valida cada acorde y su movimiento.
House|fade|Melodía directa|Entrada gradual|Sigue las cuatro negras de cada compás mientras introduces la capa nueva sin tapar el bombo.
Techno|loop|Variación melódica|Ostinato de dos pulsos|Reconoce qué se repite. En la mesa superpón una vuelta de percusión y controla la densidad.
Reguetón|duck|Frases a la vez|Frases separadas|Deja espacio entre finales y entradas. Ensaya sobre el patrón de batería y revisa el fraseo de las voces.
Cumbia|pad|Acento tardío|Acento alineado|Toma la percusión aguda como referencia para el relevo. En una grabación real sigue también las variaciones del tempo.
Open format|echoExit|Cierre en seco|Eco de salida|Identifica el final de frase. Deja un hueco para que el tema entrante establezca su pulso.
Localiza el uno|accent|Sin acentos|Primer tiempo marcado|Cuenta cuatro golpes hasta el siguiente acento. Busca indicios de cambio de frase en la batería real.
Prepara el doble|drift|Se abren los golpes|Ataques juntos|Comprueba si la distancia se acumula. Prepara la misma cantidad de compases antes de cada impacto.
Double drop a 174|swap|Dos subgraves|Grave alternado|Con los ataques juntos, evita que dos líneas graves oculten el bombo. Cambia el LOW al empezar el segundo compás.
Corrige una entrada tardía|offset|Desfase fijo|Ataques juntos|La separación de los golpes se mantiene. Prueba un empuje breve del jog y vuelve a comprobar.
Lee el pulso a 140 o 70|half|Ocho pulsos rápidos|Cuatro lentos|Cuenta dos golpes rápidos por cada uno lento. La pista no cambia de velocidad.
Corte al primer impacto|double|Dos impactos|Uno solo|Cuenta hasta el primer tiempo y evita dejar abierto el canal saliente un golpe de más.
Amago de un pulso|gap|Cuarto pulso lleno|Cuarto pulso vacío|Marca el tiempo aunque falte el sonido. Vuelve en el siguiente uno.
Rescate con eco corto|echoExit|Corte|Cola breve|Cuenta las repeticiones. Reduce la profundidad hasta que oigas el inicio del siguiente tema.
Separa sub y textura|bass|Línea completa|Graves reducidos|Sigue la parte áspera cuando el grave baja. Practica retirar una capa sin perder el movimiento.
Pregunta y respuesta|answer|Motivos encima|Relevo cada compás|Identifica quién pregunta y quién responde. Amplía a dos compases por motivo en los decks.
Break de tercer deck|layers|Capas juntas|Capa nueva en el break|Añade percusión al hueco y retírala antes del siguiente impacto. Vuelve a comprobar el número de deck.
Recupera definición|swap|Bajos superpuestos|Bajos alternados|Si la suma pierde definición, compara cada grave por separado antes de subir Master.
Encuentra el pulso lento|half|Ocho a 174|Cuatro a 87|Marca el pulso lento sobre cada pareja rápida. Observa cómo los dos grupos acaban juntos.
Puente de ocho compases|half|Dos compases rápidos|Un compás lento|Este fragmento ocupa ocho pulsos rápidos. Repite cuatro veces para llegar a 32 rápidos o 16 lentos en 4/4.
Loop de enlace|loop|Ocho notas|Cuatro notas en bucle|En B se repiten cuatro notas. En los decks amplía el bucle a ocho pulsos rápidos para enlazar cuatro lentos.
Regreso a velocidad DnB|full|Pulso lento|Pulso doble|El número de ataques cambia dentro del mismo tiempo. Introduce la subdivisión rápida sin acelerar el archivo.`.split('\n').map(line=>{const [title,...values]=line.split('|');return [title,values]}));

 const fxCards=[
  'Sin graves en el eco|La entrada conserva su cuerpo. La repetición pierde parte del grave con un paso alto.',
  'Eco con retorno|Escucha varias repeticiones cada vez más suaves después del último ataque.',
  'Retardo simple|Hay una copia a medio pulso. Compara con Echo, que realimenta las repeticiones.',
  'Cola acelerada|El intervalo entre ecos se acorta. Baja la profundidad antes de tapar la entrada siguiente.',
  'Espacio|Escucha una cola difusa al terminar la nota. Deja espacio para la nueva frase.',
  'Puerta rítmica|Cuenta los cortes regulares dentro de cada nota. Prueba otra división en Beat FX.',
  'Barrido con retorno|Escucha el barrido metálico y su reinicio. El retardo modulado tiene más realimentación que en Flanger.',
  'Retardo modulado|La copia muy próxima a la original cambia los huecos en el espectro. Escucha el movimiento en los agudos.',
  'Barrido de fase|Al sumar la señal original y la filtrada aparecen huecos móviles. Sigue el cambio de color de la nota.',
  'Cuatro semitonos arriba|La melodía cambia de altura. El pulso de referencia se conserva.',
  'Repetición renovada|Repite media división y escucha cómo se renueva el material en cada ciclo.',
  'Bucle retenido|Se repite el primer fragmento. Escucha cuándo deja de avanzar la melodía.',
  'Barrido de sierra|El retardo sube y vuelve al inicio. Escucha el salto al comenzar cada vuelta.',
  'Barrido triangular|El retardo crece y decrece. Sigue el cambio de dirección en cada ciclo.',
  'Filtro cerrado|Se atenúa el brillo al girar a la izquierda. Centra COLOR para retirar el filtro.',
  'Eco dub|La última nota deja repeticiones suaves. Vuelve al centro para retirar el envío.',
  'Cambio de altura|Escucha el salto tonal de un giro positivo. Vuelve al centro para recuperar la afinación.',
  'Ruido añadido|Escucha la textura de fondo en la pausa. En la mesa devuelve COLOR al centro incluso si no hay pista.',
  'Eco de pad|El ejemplo ilustra una repetición breve. Prueba el pad real y escucha el retorno al soltar o retirar el efecto.'
 ];
 const colorTitles=['Filter','Dub Echo','Pitch','Noise'].map(n=>n+' · Color');
 [...fxNames,...colorTitles,'Pad FX'].forEach((name,i)=>{
  const [b,why]=fxCards[i].split('|');
  listeningCards.set(name,['fx'+i,'Señal seca',b,why])
 });

 // Generated only after a click, off the UI thread. No track audio enters this worker.
 function renderListening({kind,bpm,style,rate},crossGain){
  const beat=60/bpm,size=Math.round((kind==='phrase32'?32:8)*beat*rate);
  const tau=2*Math.PI,frac=x=>x-Math.floor(x),sin=x=>Math.sin(tau*x);
  const env=(t,d)=>t<0||t>=d?0:Math.min(1,t*250,(d-t)*90);
  const notes=[0,7,3,10,5,12,7,3],bassNotes=[0,0,3,0,5,3,7,0];
  const kick=t=>env(t,.25)*Math.exp(-15*t)*sin(54*t+2.7*(1-Math.exp(-38*t)));
  const ping=(t,f)=>env(t,.12)*Math.exp(-29*t)*sin(f*t);
  const pitch=n=>220*2**(n/12),aSide={assign:'A'},bSide={assign:'B'};
  const fx=kind==='echoExit'?1:kind.startsWith('fx')?Number(kind.slice(2)):-1;
  const densityByBeat=[0,1,1,0,2,2,1,0];
  const pair=[new Float32Array(size),new Float32Array(size)];
  const noise=new Float32Array(size);
  let seed=872;
  for(let j=0;j<size;j++){seed=(Math.imul(1664525,seed)+1013904223)>>>0;noise[j]=seed/2147483648-1}
  function voice(t,f){
   return env(t,beat*.8)*Math.exp(-2.7*t)*(sin(f*t)+.36*sin(2*f*t)+.22*sin(3*f*t)+.13*sin(5*f*t)+.1*sin(9*f*t))
  }
  const brokenStyle=['DnB','Dancefloor','Liquid DnB','Neurofunk'].includes(style);
  const halfStyle=['Halftime','Dubstep','Riddim','Colour Bass'].includes(style);
  const lag=Math.round(rate*beat*.5);
  const freqs=notes.map(pitch),bases=bassNotes.map(n=>pitch(n)/4);
  function drums(p,j){
   const i=Math.floor(p),t=frac(p)*beat,h=frac(2*p)*beat;
   const broken=brokenStyle;
   const half=halfStyle;
   const k=broken?i%4===0:half?i%4===0:true;
   const syncopated=broken&&i%4===2&&t>=beat/2?.52*kick(t-beat/2):0;
   const snare=half?i%4===2:i%2===1;
   const hat=.16*noise[j]*Math.exp(-77*h)*env(h,.065);
   return [k?.52*kick(t):syncopated,hat+(snare?.35*noise[j]*Math.exp(-21*t)*env(t,.13)+.17*ping(t,194):0)]
  }
  for(let v=0;v<2;v++){
   const data=pair[v],wet=new Float32Array(fx<0?0:size),stages=new Float64Array(5);
   let low=0;
   for(let j=0;j<size;j++){
    const p=j/rate/beat,i=Math.floor(p),t=frac(p)*beat;
    const [bd,hh]=drums(p,j),dr=bd+hh,click=.36*ping(t,i%4?1050:1500);
    const f=freqs[i%8],mel=.29*voice(t,f),alt=.25*voice(t,freqs[(i+3)%8]*2**(7/12));
    const b=bases[i%8],amp=.36*env(t,.9*beat)*Math.exp(-1.7*t);
    const bass=amp*(sin(b*t)+.27*sin(2*b*t)),second=amp*sin(1.5*b*t);
    const rough=.2*env(t,.7*beat)*sin(b*2*t+2*sin(b*3*t));
    const late=frac(p-(v?0:.16))*beat;
    let x=0;
    switch(kind){
     case 'barOffset':x=click+.42*kick(t)+(i%4===(v?0:1)?.5*ping(t,540):0);break;
     case 'energyArc':{
      const density=v?densityByBeat[i]:2;
      x=bd+.5*hh+(density?mel:0)+(density===2?bass:0);break
     }
     case 'halfGap':x=(dr+mel+bass)*(v?Math.min(1,Math.max(0,(3.5-p)*100,(p-4)*100)):1);break;
     case 'tighten':x=dr+.3*voice(t,pitch(notes[v&&i>=6?0:v&&i>=4?i%2:i%4]));break;
     case 'pulse':x=click+(v&&[2,5].includes(i)?0:.6*kick(t));break;
     case 'origin':x=click+.5*ping(late,470);break;
     case 'sections':x=dr+(!v||i>=2&&i<6?mel:0)+(!v||i>=4&&i<6?bass:0);break;
     case 'phrase32':{
      const section=v?32:16;
      x=click+.38*kick(t)+.26*voice(t,pitch(notes[i%8]+(i>=section?5:0)))+(i%section===0?.25*ping(t,600):0);
      break
     }
     case 'triads':x=.18*(voice(t,261.63)+voice(t,261.63*2**((v?3:4)/12))+voice(t,392));break;
     case 'solo':x=v?mel:bass;break;
     case 'intro':x=(dr+mel)*(v?1:Math.min(1,Math.max(0,j-rate*.09)/90));break;
     case 'pause':x=!v&&(i===3||i===4)?0:dr+mel;break;
     case 'cue':x=click+.65*kick(late);break;
     case 'accent':x=ping(t,v&&i%4===0?1440:880)*(v&&i%4!==0?.24:.58);break;
     case 'speed':x=v&&p*1.08>=8?0:.52*ping(frac(p*(v?1.08:1))*beat,840);break;
     case 'drift':x=click+.53*ping(frac(p*(v?1:.955))*beat,410);break;
     case 'trim':x=(mel+dr)*(v?.48:1);break;
     case 'fade':x=dr+mel*(v?p/8:1);break;
     case 'cross':{
      const pos=v?p*25-100:p<4?-100:100;
      x=(bass+bd)*crossGain(aSide,pos,'Blend')+(mel+hh)*crossGain(bSide,pos,'Blend');break
     }
     case 'bass':x=dr+rough+bass*(v?.1:1);break;
     case 'preview':x=mel+(v?0:dr+bass);break;
     case 'blend':{const u=v?p/8:+(p>=4);x=dr+bass+mel*(1-u)+alt*u;break}
     case 'jumpGain':x=(mel+dr)*(v||p<4?.5:1);break;
     case 'grid':x=click+.5*ping(frac(p-(v?0:i%2?.14:-.12))*beat,470);break;
     case 'offset':x=.45*kick(t)+.42*kick(late)+hh;break;
     case 'loop':x=dr+.3*voice(t,pitch(notes[v?i%4:i]));break;
     case 'seam':{
      const phase=p%(v?2:1.86);
      x=click+.38*voice(frac(phase)*beat,phase<1?220:330);break
     }
     case 'jump':x=dr+.29*voice(t,pitch(notes[(i+(v&&i>=4?2:0))%8]));break;
     case 'slip':x=dr+.29*voice(t,pitch(notes[i===3?2:i>=4&&!v?i-2:i]));break;
     case 'pitch':x=click+.35*voice(t,f*(v?1:1.12));break;
     case 'key':x=mel+.29*voice(t,f*2**((v?7:1)/12));break;
     case 'swap':x=dr+(!v||i<4?bass:0)+(!v||i>=4?second:0);break;
     case 'layers':x=bass+(!v||i>=2?dr:0)+(!v||i>=4?mel:0);break;
     case 'four':x=bd+(!v||i>=2?bass:0)+(!v||i>=4?hh:0)+(!v||i>=6?mel:0);break;
     case 'gap':x=v&&i===3?0:dr+(i<4?mel:alt);break;
     case 'duck':x=dr+mel*(v&&i>=4?.05:1)+(i>=4?alt:0);break;
     case 'pad':x=dr+(i%4?0:.53*ping(late,720));break;
     case 'keys':x=dr+.32*voice(t,v?f:220);break;
     case 'scratch':x=dr+.39*env(t,.25)*sin(210*t+(v?4*sin(3*t):0));break;
     case 'half':case 'full':x=.49*ping(t,820)*((kind==='half'?v:!v)&&i%2?0:1);break;
     case 'phase':x=hh+bd+bass*(v?.21:1.79);break;
     case 'rescue':x=dr+(!v||i<4?.5*kick(frac(p-.16)*beat):0);break;
     case 'double':x=dr+(!v?.36*ping(frac(p-.13)*beat,420):0)+.36*ping(t,420);break;
     case 'chop':case 'answer':{
      const a=kind==='chop'?i%2===0:i<4;
      x=dr+bass+(!v||a?rough:0)+(!v||!a?mel:0);break
     }
     case 'filter':low+=(mel+hh-low)*(1-Math.exp(-tau*9000*.009**(p/8)/rate));x=bd+(v?low:mel+hh);break;
     default:{
      const dry=i<5?dr+mel+bass:0;
      const m=fx;
      const input=kind==='echoExit'?(i<4?mel+dr:0):dry;
      if(!v){x=input;break}
      const at=d=>j>=d?pair[0][j-d]:0;
      const echo=(d,g)=>at(d)+(j>=d?g*wet[j-d]:0);
      const phase=frac(2*p);
      switch(m){
       case 0:low+=.06*(input-low);wet[j]=j>=lag?wet[j-lag]*.46:0; if(j+lag<size)data[j+lag]=input-low;wet[j]+=data[j];break;
       case 1:case 15:case 18:wet[j]=echo(lag,m===15?.58:.46);break;
       case 2:wet[j]=echo(lag,0);break;
       case 3:wet[j]=echo(Math.round(lag*(1-.32*Math.min(1,p/3))),.67);break;
       case 4:{
        let y=0;
        for(const d of [0.037,0.053,0.079,0.101])y+=echo(Math.round(rate*d),.78);
        wet[j]=y*.25;break
       }
       case 5:wet[j]=phase<.5?input:0;break;
       case 6:case 7:wet[j]=echo(Math.round(rate*(.004+.0036*(m===6?phase*2-1:sin(phase)))),m===6?.7:.32);break;
       case 8:{
        let y=input;
        for(let k=0;k<5;k++){
         const a=Math.tan(Math.PI*(1000+200*k+800*sin(phase))/rate),c=(a-1)/(a+1);
         const next=c*y+stages[k];stages[k]=y-c*next;y=next
        }
        wet[j]=y;break
       }
       case 9:case 16:wet[j]=i<5?dr+bass+.29*voice(t,f*2**(4/12)):0;break;
       case 10:wet[j]=pair[0][Math.floor(j/lag)*lag+(j%lag)%Math.floor(lag/2)];break;
       case 11:wet[j]=pair[0][j%lag];break;
       case 12:case 13:wet[j]=at(Math.round(rate*(.001+.01*(m===12?phase:1-Math.abs(2*phase-1)))));break;
       case 14:low+=.024*(input-low);wet[j]=low;break;
       case 17:wet[j]=input+noise[j]*.09;break;
       default:throw Error('Falta el ejercicio de escucha')
      }
      x=[9,10,11,14,16,17].includes(m)?wet[j]:m===5?.15*input+.85*wet[j]:input+.59*wet[j];
     }
    }
    data[j]=x
   }
  }
  let peak=0;
  for(const data of pair)for(let j=0;j<size;j++){
   data[j]*=Math.min(1,j/96,(size-1-j)/192);
   peak=Math.max(peak,Math.abs(data[j]))
  }
  if(!(peak>0&&Number.isFinite(peak)))throw Error('Ejemplo sin señal válida · '+kind+' · '+bpm);
  const gain=Math.min(.32,.32/peak);
  for(const data of pair)for(let j=0;j<size;j++)data[j]*=gain;
  return pair
 }

 const recordFor=()=>progress[rows[idx].id]??={};
 const card=()=>rows[idx].card||listeningCards.get(rows[idx].title);
 const listeningStyle=r=>r.bpm===174?'DnB':r.level>=6&&r.level<=9?levels[r.level]:r.title;
 const reviewList=()=>rows.flatMap(({id},i)=>progress[id]?.star||progress[id]?.retry?[i]:[]);
 function summary(){
  const r=rows[idx],log=recordFor(),review=reviewList();
  ui('Memory').textContent=ui('Lab').hidden?r.listen:card()[3];
  ui('NextTry').textContent='En la mesa · '+coaching.get(r.title)[0];
  ui('Record').textContent=(ui('X').hidden?'':'Oído · '+(log.right||0)+' de '+(log.trials||0)+' aciertos · ')+'Decisión '+(log.quiz?'✓':'pendiente')+' · '+(log.guided?'Práctica guiada ✓':(log.step||0)+' de '+run.length+' pasos');
  ui('Star').textContent=log.star?'★ Quitar marca':'☆ Guardar';
  ui('Review').disabled=!review.length;
  ui('Due').textContent=review.length?review.length+' para repasar · marcadas o con el último reto de oído fallado.':'Aquí volverás a las clases marcadas o con un error de oído.';
  ui('Score').textContent=log.trials?(log.right||0)+'/'+log.trials:''
 }
 ui('Star').onclick=()=>{const log=recordFor();log.star=!log.star;summary();save()};
 ui('Memo').oninput=()=>{recordFor().memo=ui('Memo').value.slice(0,240);checkNote();save()};
 ui('Memo').onchange=save;
 ui('Review').onclick=()=>{
  const review=reviewList();if(!review.length)return;
  detours.length=0;idx=review.find(n=>n>idx)??review[0];mode.selectedIndex=0;draw();ui('Guide').open=ui('Lab').hidden;ui('Lab').open=!ui('Lab').hidden
 };
 ui('ToDeck').onclick=()=>{mode.selectedIndex=1;draw();reachSteps();if(!ui('Find').hidden)ui('Find').click()};
 let worker,clips,source,gains,monitorGain,anim,token=0,playingClip='',round;
 const report=message=>ui('Result').textContent=message;
 function waveform(blind=false){
  const svg=ui('Chart');
  let html='';
  for(let n=0;n<8;n++){
   const x=n*36;
   html+='<rect x="'+x+'" y="0" width="35" height="110" fill="'+(n%4===0?'#23384a':'#121e2c')+'"/><text x="'+(x+5)+'" y="13">'+(rows[idx].id===4?n+1:idx<6?'':1+n%4)+'</text>'
  }
  if(blind)html+='<text x="144" y="60" text-anchor="middle">X · Escucha sin pistas visuales</text>';
  else if(clips)clips.forEach((data,j)=>{
   let path='';
   for(let x=0;x<288;x++){
    let peak=0;
    for(let i=Math.floor(x*data.length/288);i<Math.floor((x+1)*data.length/288);i++)peak=Math.max(peak,Math.abs(data[i]));
    const y=39+46*j,h=Math.max(.35,Math.min(21,peak*65));
    path+='M'+x+' '+(y-h).toFixed(1)+'v'+(2*h).toFixed(1)
   }
   html+='<path stroke="'+(j?'#65dfb3':'#83bdff')+'" d="'+path+'"/>'
  });
  svg.innerHTML=html+'<path class="acCursor" d="M0 0V110" visibility="hidden"/>'
 }
 function clearPlayback(release=false){
  token++;cancelAnimationFrame(anim);worker?.terminate();worker=null;
  if(source){
   const out=monitorGain,t=ctx.currentTime;
   out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(0,t,.004);
   source.stop(t+.025);source=null;gains=null;monitorGain=null
  }
  playingClip='';
  for(const key of ['ListenA','ListenB','MixPlay','X'])ui(key).setAttribute('aria-pressed','false');
  ui('Chart').querySelector('.acCursor')?.setAttribute('visibility','hidden');
  if(release){clips=null;ui('Chart').replaceChildren()}
 }
 function stopLesson(release=false){
  const active=playingClip;
  clearPlayback(release);
  if(active)report('Escucha interrumpida. Repite el ejemplo completo.')
 }
 const updateBlend=()=>{
  const x=+ui('Blend').value/100;
  ui('Ratio').textContent=Math.round(x*100)+'% B';
  if(playingClip==='MixPlay'&&gains)gains.forEach((g,i)=>g.gain.setTargetAtTime(i?x:1-x,ctx.currentTime,.012))
 };
 ui('Blend').oninput=updateBlend;
 ui('Blend').ondblclick=()=>{ui('Blend').value=50;updateBlend()};
 function newTrial(){
  stopLesson();round={x:Math.random()<.5?0:1,heard:new Set(),closed:false};
  ui('Guesses').hidden=true;ui('X').disabled=true;
  ui('Again').hidden=true;report('Escucha A y B hasta el final.');
  if(clips)waveform()
 }
 function setupLab(bpm){
  const r=rows[idx],[kind,a,b,explain]=card();
  const rate=['half','full'].includes(kind)&&bpm===87?174:bpm;
  ui('Lab').hidden=idx<2||[38,39,98,99].includes(r.id);
  ui('Speed').hidden=idx<5;
  ui('Rhythm').hidden=idx<4||[38,39,98,99].includes(r.id);
  ui('X').hidden=ui('BlindHint').hidden=idx<10||ui('Lab').hidden;
  ui('MixHint').hidden=ui('MixPlay').parentElement.hidden=idx<13;
  ui('Chart').setAttribute('aria-label',r.id===4?'Ocho compases de cuatro pulsos · A y B':idx<6?'Forma de onda de A y B':'Amplitud de A y B durante ocho pulsos');
  ui('Speed').textContent=rate+' BPM';
  ui('Subject').textContent=r.title;
  ui('Explain').textContent=explain;
  ui('ListenA').textContent='▶ A · '+a;ui('ListenB').textContent='▶ B · '+b;
  ui('MixPlay').dataset.bpm=rate;ui('Blend').value=50;updateBlend();
  ui('Memo').value=recordFor().memo||'';
  newTrial();summary()
 }
 function prepareClips(ticket,start){
  if(clips){start();return}
  const sourceText='const render='+renderListening.toString()+';self.onmessage=e=>{const a=render(e.data,'+crossGain.toString()+');postMessage(a,a.map(x=>x.buffer))}';
  const url=URL.createObjectURL(new Blob([sourceText],{type:'text/javascript'}));
  try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
  worker.onmessage=e=>{
   if(ticket!==token)return;
   worker.terminate();worker=null;clips=e.data;
   try{start()}catch(err){clearPlayback();report('Audio no disponible · '+err.message)}
  };
  worker.onerror=e=>{if(ticket===token){clearPlayback();report('No se pudo preparar el audio. Reintenta en un navegador con Web Workers.')}};
  const r=rows[idx];
  worker.postMessage({kind:card()[0],bpm:+ui('MixPlay').dataset.bpm,style:listeningStyle(r),rate:44100})
 }

 function allowed(){return !box.hidden&&!document.hidden&&!box.classList.contains('mini')&&ui('Lab').open&&!ui('Lab').hidden&&!external&&rec?.state!=='recording'}
 async function previewLesson(key){
  if(key==='X'&&(round.closed||round.heard.size<2))return;
  if(key==='X')ui('Guesses').hidden=true;
  if(playingClip===key){stopLesson();return}
  clearPlayback();const ticket=token;
  if(!allowed()){report('Prueba el audio en modo local y con REC detenido.');return}
  playingClip=key;report('Preparando el ejemplo…');
  try{
   await ctx.resume();if(ticket!==token)return;
   prepareClips(ticket,()=>{
    if(!allowed()||ticket!==token){stopLesson();return}
    const blind=key==='X',mix=key==='MixPlay';
    const v=mix?+ui('Blend').value/100:blind?round.x:+(key==='ListenB');
    const buf=ctx.createBuffer(2,clips[0].length,44100);
    const src=ctx.createBufferSource(),split=ctx.createChannelSplitter(2),out=ctx.createGain();
    // Direct local monitor only. Never touch the decks, MIDI, headphones bus or recorder.
    source=src;monitorGain=out;src.buffer=buf;src.connect(split);
    const levels=clips.map((data,i)=>{
     buf.copyToChannel(data,i);
     const g=ctx.createGain();g.gain.value=i?v:1-v;split.connect(g,i);g.connect(out);return g
    });
    gains=levels;out.gain.value=.65;out.connect(ctx.destination);
    const start=ctx.currentTime+.02;
    src.onended=()=>{
     src.disconnect();split.disconnect();levels.forEach(g=>g.disconnect());out.disconnect();
     if(token!==ticket||ctx.currentTime+.02<start+buf.duration)return;
     source=null;monitorGain=null;gains=null;clearPlayback();
     if(!allowed())return;
     if(mix){report('Prueba otra posición del deslizador o vuelve a A / B.');return}
     if(blind){
      report('3 · ¿Qué ejemplo escuchaste?');ui('Guesses').hidden=false;return
     }
     round.heard.add(key);
     if(ui('X').hidden){
      report(round.heard.size===2?'✓ Compara lo que cambió entre las dos escuchas.':'Escucha ahora '+(v?'A':'B')+'.');
      return
     }
     ui('X').disabled=round.closed||round.heard.size!==2;
     report(round.closed?'Ronda cerrada. Pulsa Otra ronda para repetir.':round.heard.size===2?'2 · Escucha Misterio X. Coincide con A o con B.':'✓ Ahora escucha '+(v?'A':'B')+' hasta el final.')
    };
    waveform(blind);
    ui(key).setAttribute('aria-pressed','true');
    report(blind?'X · Escucha hasta el final.':mix?'A ↔ B · Mueve el deslizador.':'Onda superior A · inferior B. '+(rows[idx].id===4?'Cada columna es un compás.':idx<6?'':'Cada columna es un pulso.'));
    src.start(start);
    const line=ui('Chart').querySelector('.acCursor');
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
     line.setAttribute('visibility','visible');
     const paint=()=>{
      if(ticket!==token)return;
      const x=clamp((ctx.currentTime-start)/buf.duration,0,1);
      line.setAttribute('transform','translate('+x*288+' 0)');
      if(x<1)anim=requestAnimationFrame(paint)
     };
     paint()
    }
   })
  }catch(err){if(ticket===token){clearPlayback();report('No se pudo reproducir · '+err.message)}}
 }
 for(const k of ['ListenA','ListenB','MixPlay','X'])ui(k).onclick=()=>previewLesson(k);
 ui('Silence').onclick=()=>stopLesson();
 ui('Again').onclick=newTrial;
 for(const [i,id] of ['GuessA','GuessB'].entries())ui(id).onclick=()=>{
  if(round.closed||ui('Guesses').hidden)return;
  clearPlayback();round.closed=true;const passed=round.x===i;
  ui('Guesses').hidden=true;ui('Again').hidden=false;ui('X').disabled=true;
  const log=recordFor();
  log.trials=(log.trials||0)+1;log.right=(log.right||0)+Number(passed);log.retry=!passed;if(exam())credit();
  waveform();summary();save();
  report((passed?'✓ Correcto. ':'Vuelve a probar. ')+'X era '+(round.x?'B':'A')+' · '+card()[round.x+1]+'. '+card()[3])
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopLesson(true)});
 window.addEventListener('pagehide',()=>stopLesson(true));
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&e.shiftKey)stopLesson()},true);
 document.addEventListener('click',e=>{if(e.target.closest?.('#record,#midi'))stopLesson()},true);

 function checkpoint(){
  const record=recordFor();
  record.revision=revision(rows[idx].id);record.step=complete?0:step;record.reps=reps;summary();save()
 }
 function liveValue(){
  if(!practicing()||complete||external)return '';
  const sel=run[step].selector;
  if(sel==='#cross'){
   const v=+$('#cross').value;
   return 'Crossfader · '+(v===0?'Centro':(v<0?'A ':'B ')+Math.abs(v)+' %')
  }
  if(sel==='#depth')return 'Depth · '+$('#depth').value+' %';
  if(sel==='.right .pitchpanel input')return 'Tempo · '+((R().rate-1)*100).toFixed(1)+' %';
  if(!/^[LR]\.(VOL|LOW|MID|HI|FILTER|TRIM)$/.test(sel))return '';
  const k=sel.slice(2),d=sel[0]==='L'?L():R();
  return k+' · '+Number(d.values[k]).toFixed(1)+(k==='VOL'?' %':k==='FILTER'?'':' dB')
 }
 function question(){
  const r=rows[idx],choices=ui('Choices');
  const [good,bad]=coaching.get(r.title);
  choices.replaceChildren();ui('Reason').textContent='';
  const options=[good,bad];
  if(Math.random()<.5)options.reverse();
  for(const answer of options){
   const b=document.createElement('button');b.textContent=answer;
   b.onclick=()=>{
    const pass=answer===good;
    b.className=pass?'rightPick':'wrongPick';
    ui('Reason').textContent=pass?'✓ Bien. '+r.listen:'Inténtalo otra vez. '+r.tip;
    if(pass){recordFor().quiz=true;if(exam())credit();summary();save();for(const choice of choices.children)choice.disabled=true}
    else b.disabled=true
   };choices.append(b)
  }
 }
 const taps=[];
 const tapCount=()=>rows[idx].id===4?32:8;
 function pulseReset(){
  taps.length=0;
  const count=tapCount();
  ui('Rhythm').querySelector('summary').textContent='Practica el pulso · '+count+' toques';
  ui('Tempo').parentElement.hidden=idx===4;ui('Tempo').disabled=!!manualStep()?.bpm;
  ui('Beats').classList.toggle('long',count===32);
  ui('Beats').replaceChildren(...Array.from({length:count},(_,i)=>{
   const tile=document.createElement('span');tile.textContent=idx<6?'·':i%4+1;return tile
  }));
  const goal=+ui('Tempo').value;
  ui('Beats').style.setProperty('--period',60000/goal+'ms');
  ui('Timing').textContent=(matchMedia('(prefers-reduced-motion: reduce)').matches?'Marca el pulso regularmente.':'Sigue la luz. ')+(count===32?'Cuatro filas de dos compases. ':'')+'El primer toque fija tu inicio.';
  ui('Tap').textContent='Marcar pulso · 0/'+count
 }
 function tap(at){
  const bpm=+ui('Tempo').value,period=60000/bpm;
  const count=tapCount();
  if(taps.length===count||at-taps.at(-1)>period*2.2)pulseReset();
  if(taps.length&&at-taps.at(-1)<100)return;
  taps.push(at);
  const n=taps.length;
  const tile=ui('Beats').children[n-1];tile.classList.add('hit');
  if(n>1){
   const diff=at-taps[n-2]-period;
   if(Math.abs(diff)>period*.08){tile.textContent=diff<0?'←':'→';tile.classList.add('miss')}
  }
  ui('Tap').textContent=n===count?'Otra ronda':'Marcar pulso · '+n+'/'+count;
  if(n<count)return;
  const mean=(at-taps[0])/(count-1);
  const error=taps.slice(1).reduce((sum,t,i)=>sum+Math.abs(t-taps[i]-period),0)/(count-1);
  const delta=mean-period;
  const tip=error<=period*.08?'✓ Pulso estable. Prueba a repetir sin mirar.':
   Math.abs(delta)<period*.04?'El tempo medio encaja. Busca intervalos más regulares.':
   delta<0?'Te adelantas. Deja más espacio entre golpes.':'Vas tarde. Acorta el espacio entre golpes.';
  ui('Timing').textContent=(idx===4?'':(60000/mean).toFixed(1)+' BPM · Desvío medio '+Math.round(error)+' ms. ')+tip;
  if(practicing()&&selector()==='#acTap'){
   const stable=error<=period*.08;
   if(!stable){feedback='Intenta de nuevo. Busca una separación regular entre toques.';tick()}
   else{listen({key:'pulse',value:true});if(selector()!=='#acTap')reachSteps()}
  }
 }
 ui('Tap').onclick=e=>tap(e.timeStamp);
 ui('Tempo').onchange=pulseReset;
 ui('TapReset').onclick=pulseReset;
 function setupExtras(r){
  question();
  const styles={'Drum & Bass':174,DnB:174,Neurofunk:174,Dancefloor:174,'Liquid DnB':174,Halftime:87,Dubstep:140,Riddim:140,'Colour Bass':150,House:124,Techno:128,Reguetón:90,Cumbia:100};
  const suggested=r.bpm??(r.id===89?90:r.id===4||r.id===34?174:styles[r.title]||[120,124,128,128,120,128,174,140,174,87][r.level]);
  ui('Tempo').querySelector('[data-deck]')?.remove();ui('Tempo').value=String(suggested);pulseReset();setupLab(suggested);
  ui('BeatTip').textContent=r.id===116?'Sigue el cambio de luz. Marca ocho a 174, ocho a 87 y otros ocho a 174 BPM.':r.id===120?'Marca ocho a 120 BPM. Deja medio segundo entre toques.':idx===4?'Escucha B en el laboratorio y después marca un toque por cada destello.':r.id===4?'Dos filas forman cuatro compases. Las cuatro filas completan ocho.':suggested===87?'87 BPM equivale a marcar un pulso de cada dos a 174.':suggested===140?'Prueba 140 y luego 70 para sentir el medio tiempo.':'Prueba primero a 90 BPM si te cuesta mantener el pulso.';
 }
 ui('Restart').onclick=()=>{stopLesson();step=0;complete=false;feedback='';checkpoint();showStep();tick()};
 let reps=0;
 ui('Rep').onclick=()=>{
  reps=(reps+1)%4;checkpoint();
  ui('Rep').textContent=reps===3?'✓ 3 de 3 · Reiniciar':'Repetición · '+reps+'/3'
 };
 function inspect(){
  const el=aidControl;
  if(!el||el.closest('#academy,#tutorial')||!lessons[current])return;
  const [name,desc,tip,hot]=lessons[current],reset=restoreInfo(el);
  const parts=ui('Explore').children;const signature=[name,desc,tip,hot,shortcut,reset?.[0]].join('|');if(parts[0].dataset.key===signature)return;parts[0].dataset.key=signature;
  parts[0].textContent=name;parts[1].textContent=desc;parts[2].textContent=tip||'';
  parts[3].textContent=[shortcut||hot?'Teclado · '+(shortcut||hot):'',reset?'Restablecer · Inicio → '+reset[0]:''].filter(Boolean).join('   ');
 }
 function tick(){
  if(box.hidden)return;
  if(playingClip&&!allowed())stopLesson();
  measure(manualStep());
  if(mode.selectedIndex===3){mark(null);inspect();return}
  const r=rows[idx],el=target(),ok=!external&&r.test&&!!r.test();
  const where=complete?'Puedes repetir o seguir con otra clase':(el?.closest('header')&&!el.getClientRects().length?'Abre ☰ · ':'')+locationText();
  if(ui('Where').textContent!==where)ui('Where').textContent=where;
  mark(highlight?(el?.getClientRects().length?el:el?.closest('header')?$('#showTools'):null):null);
  if(practicing()){
   ui('Forward').hidden=!complete&&!canConfirm();
  }
  const reason=practicing()&&!complete&&!external&&run[step].check?.();
  const note=reason|| (practicing()&&complete?(exam()&&!done.has(r.title)?'✓ Mesa lista · revisa los otros dos retos':'✓ Práctica completada'):practicing()&&!run[step].accept?'Escucha y confirma cuando lo logres':practicing()&&!external?feedback||'Sigue la flecha · avance automático':external?'Solo MIDI · verifica el resultado en rekordbox':ok?'✓ El control ya está en posición':r.test?'Pendiente · comprueba la mesa':'Valora el resultado de oído');
  const value=liveValue();if(ui('Value').textContent!==value)ui('Value').textContent=value;
  const status=ui('Check');
  if(status.textContent!==note)status.textContent=note;
  status.classList.toggle('met',practicing()?note.startsWith('✓'):!!ok);
  const demo=ui('Demo'),active=!$('#aiCancel').hidden;
  demo.hidden=!(active||idx>=rows.indexOf(byId[39])&&r.level<6&&['bass','mix','color','double'].includes(r.video));
  demo.disabled=external&&!active;
  ui('Find').parentElement.hidden=ui('Find').hidden&&demo.hidden;
  const label=active?'Cancelar plan':'Preparar plan';
  if(demo.textContent!==label)demo.textContent=label
 }
 const time=s=>s.split(':').reduce((a,b)=>a*60+Number(b),0);
 const explanations=new Map(`Conoce la mesa|Un deck es un reproductor de música. El mezclador central combina las señales de los reproductores.|Identificar qué reproductor controlas en cada lado, sin necesidad de usar audio.|Al pasar de 1 a 3, los controles izquierdos pasan al reproductor 3. En la derecha puedes elegir entre 2 y 4.
Carga un tema|Cargar es preparar una canción dentro de un reproductor. La biblioteca reúne los archivos disponibles.|Colocar una canción en cada lado y verificar sus títulos.|Carga una canción en el 1 y otra en el 2. Si cambian dos títulos distintos, has preparado dos reproductores.
Pon en marcha el izquierdo|El transporte controla dónde empieza y se detiene la pista. Pausa conserva el punto actual.|Distinguir reproducir, pausar y continuar desde la misma posición.|Si pausas después de dos golpes y vuelves a pulsar Play, la pista continúa desde esa posición.
Marca el inicio|El CUE del deck guarda una posición a la que puedes regresar. Piensa en un marcador justo antes del primer golpe.|Repetir una entrada sin cortar el primer ataque.|Un CUE un poco tarde deja fuera el ataque del bombo. Colocarlo justo antes conserva el golpe entero al volver.
Cuenta una frase|Una frase agrupa compases que forman una idea. El primer pulso de cada compás vuelve muchas veces antes de que cambie la sección.|Reconocer el inicio de una idea nueva contando sobre el pulso.|En un comienzo de ocho compases en 4/4 hay 32 pulsos. El «uno» siguiente puede coincidir con la entrada del bajo.
Tempo y BPM|El tempo es la velocidad del pulso y BPM cuenta pulsos por minuto.|Vincular un cambio de velocidad con el tiempo que pasa entre los golpes.|A 100 BPM cuentas cien pulsos en un minuto. Si subes el tempo un 5 %, contarás 105 en el mismo tiempo.
Sincroniza los decks|Sync toma una referencia para acercar el tempo y, cuando hay una rejilla válida, alinear pulsos. La elección de frase sigue en tus manos.|Comprobar de oído si coinciden los golpes después de sincronizar.|Dos bombos pueden coincidir tras activar Sync y, aun así, el estribillo entrar cuatro compases antes de lo esperado.
Iguala el nivel|TRIM ajusta el nivel con el que una canción entra en un canal. Dos archivos pueden tener volúmenes diferentes.|Comparar por separado y reducir la entrada más fuerte sin perder claridad.|La parte intensa de la segunda canción llega al rojo. Baja su TRIM y vuelve a comparar con la primera.
Fader del canal|El deslizador vertical dosifica cuánto aporta ese canal a la mezcla principal.|Introducir una pista poco a poco manteniendo la otra estable.|Con A al frente, B puede aparecer poco a poco debajo de la melodía. Al bajar B, A conserva su nivel.
Crossfader|El deslizador horizontal reparte la mezcla entre los lados A y B según la asignación de canales y la curva elegida.|Pasar de una canción a otra y reconocer qué canales quedan fuera del cruce.|Si el 1 está asignado a A, el 2 a B y el 3 a THRU, cruzar del todo hacia B retira el 1 y deja pasar el 3.
Ecualiza por bandas|La EQ permite cambiar por separado el peso de graves, medios y agudos de cada canción.|Dejar sitio a una segunda pista sin bajar todo el canal.|Con menos LOW en el tema entrante puedes presentar sus platos y mantener el bombo del tema saliente.
Preescucha|El CUE del mezclador permite escuchar una pista en privado antes de subir su fader. Para oírla por separado necesitas una salida de monitoreo independiente configurada.|Preparar una entrada y distinguir lo que oyes tú de la salida principal.|Con el fader de B cerrado, el CUE de su canal permite buscar el primer golpe en auriculares si hay una salida de escucha configurada.
Primera transición|Una transición es el relevo de una canción por otra. Una entra mientras la anterior se retira.|Introducir la segunda pista, cruzar en ocho compases y detener la primera.|La introducción de B coincide con el cierre de A. A mitad del recorrido ya oyes las dos. Al final queda B.
Graba y revisa|Grabar la mezcla permite escuchar desde fuera las decisiones que tomaste mientras operabas la mesa.|Encontrar el instante de un fallo y repetir solo ese tramo.|Una grabación de dos temas revela un salto de volumen justo en el cruce que pasó inadvertido al manejar la mesa.
Cuadrícula y Quantize|La cuadrícula estima dónde caen los pulsos. Quantize acerca ciertas acciones a esas líneas y hereda sus errores.|Comprobar el primer golpe antes de confiar en el ajuste a rejilla.|Si la rejilla cae después del bombo, una entrada cuantizada puede quedar tarde aunque pulses a tiempo.
Beatmatching manual|Cuadrar de oído consiste en igualar velocidad y posición. Un desfase constante pide una corrección distinta de uno que aumenta.|Elegir entre empujar el jog un instante y corregir el tempo.|Dos cajas coinciden al inicio pero se separan cada cuatro compases. Corregir solo con el plato obliga a repetir el mismo empujón.
Hot Cue y Memory|Un Hot Cue permite saltar directamente a una marca desde un pad. Memory guarda puntos que puedes recorrer y recuperar.|Preparar una entrada y una salida y volver a encontrarlas.|Un Hot Cue en el drop permite saltar a él. Una memoria ocho compases antes sirve para preparar la llegada.
Loop automático|Un loop repite un fragmento. El automático calcula su longitud en pulsos a partir del tempo.|Ganar tiempo sin perder la cuenta de la frase.|Un bucle de cuatro pulsos en 4/4 repite un compás. Al salir vuelve a avanzar la canción.
Loop manual|En un loop manual eliges tanto el instante de entrada como el de vuelta al inicio.|Cerrar el ciclo sin duplicar ni comerte un golpe.|Un OUT colocado antes del cuarto golpe acorta cada vuelta. Tras varias vueltas la diferencia resulta evidente.
Beat Jump|Beat Jump mueve la posición una cantidad de pulsos hacia delante o atrás. La duración musical del salto depende del tempo.|Corregir la posición de una frase conservando el pulso.|Un salto de 16 pulsos en 4/4 avanza cuatro compases. Puedes quitar una repetición manteniendo el mismo lugar del compás.
Slip y retorno|Slip mantiene una posición virtual que avanza mientras haces una intervención temporal compatible.|Predecir en qué punto volverá el tema al terminar el gesto.|Durante un gesto de cuatro pulsos con Slip activo, el tema avanza por debajo. Al soltarlo reaparece donde habría llegado.
Master Tempo|Master Tempo intenta conservar la altura musical al variar la velocidad. Los cambios grandes pueden producir artefactos.|Distinguir aceleración de cambio de afinación.|Al acelerar una voz sin conservar el tono, también se vuelve más aguda. Master Tempo intenta mantener la nota original.
Armonía y Camelot|Camelot representa tonalidades con números y letras. Las posiciones cercanas sugieren combinaciones para probar de oído.|Comprobar si una voz y un acorde sostenido encajan durante el cruce.|8A y 9A son vecinas en Camelot. Una voz sostenida sobre el nuevo acorde permite comprobar si la combinación funciona.
Intercambio de graves|Es entregar el peso del bombo y del bajo de un canal al otro en un momento escogido.|Evitar tanto dos graves compitiendo como un hueco demasiado largo.|La pista A lleva el bajo y B entra con el grave reducido. Al cambiar la frase, A cede esa zona a B.
Salida con filtro|Un filtro retira progresivamente una zona del espectro. Puede hacer que un tema se aleje sin bajar todo de golpe.|Despejar espacio para la entrada y devolver el mando al centro.|La canción saliente pierde cuerpo al filtrar los graves y deja sitio al nuevo bombo. Al preparar el siguiente tema, el control vuelve al centro.
Salida con eco|El eco repite una parte de la señal y puede prolongar la despedida de una frase.|Escoger qué golpe dejar repetir y comprobar cuándo termina la cola.|La última palabra de A se repite sobre la pausa de B. Una cola demasiado larga invade el inicio del verso nuevo.
Double drop|Un doble drop hace coincidir las llegadas fuertes de dos canciones. Mezclar sus partes requiere elegir quién domina cada zona.|Alinear las dos llegadas sin perder definición de los graves.|Si a A le faltan ocho compases y a B cuatro para el drop, lanzar B cuatro compases después puede alinear ambos impactos.
Triple drop y capas|Una mezcla de tres capas reparte funciones entre tres reproductores, por ejemplo grave, percusión y respuesta.|Incorporar una tercera parte y comprobar si realmente se distingue.|A aporta el bajo, B la percusión y C una respuesta vocal. Si entra también el bajo de C, el centro puede volverse confuso.
Cuatro decks|La mesa permite tener cuatro reproductores y cambiar qué pareja manejas desde los laterales.|Cambiar de capa sin ajustar el canal equivocado.|Con los decks 1 y 2 mezclando, el 3 puede guardar una voz y el 4 un loop de percusión. El selector decide cuál responde al plato.
Drop swap y amago|En un drop swap preparas la llegada con un tema y la resuelves con otro. El amago deja entrever una llegada distinta.|Sustituir el golpe esperado sin perder la referencia rítmica.|La subida de A promete su propio bajo. En el primer golpe aparece el de B mientras A deja de ocupar el centro.
Voz sobre instrumental|Una voz y una base pueden compartir tiempo si sus frases y alturas se apoyan y dejan espacio en medios.|Colocar el inicio de la voz y comprobar el encaje en las notas largas.|Una frase vocal de cuatro compases empieza en el descanso instrumental y termina antes de que regrese la voz principal.
Pads y sampler|Cada pad puede disparar un sonido corto del sampler. Su volumen puede competir con la canción aunque dure poco.|Añadir una respuesta corta y controlar su nivel.|Un pad lanza una respuesta de percusión sobre el cuarto tiempo. La canción del deck sigue avanzando debajo.
Teclado de pads|El modo teclado permite interpretar un fragmento con distintas alturas desde los pads.|Reconocer la nota de partida y volver a ella después de una variación.|Una sola sílaba guardada en un cue puede repetirse a distintas alturas para formar una respuesta de tres notas.
Scratch de entrada|El scratch cambia la posición y dirección del audio con el plato. Al liberar el gesto decides dónde retomar el pulso.|Preparar un ataque y soltarlo sobre el golpe elegido.|El primer golpe va hacia delante y hacia atrás sobre el plato. Liberarlo al llegar el «uno» permite arrancar la frase.
Cambio 87 ↔ 174|A 174 BPM caben dos pulsos en el tiempo de uno a 87. Esa relación permite cambiar la sensación de velocidad.|Encontrar qué golpes coinciden sin duplicar la velocidad del audio.|Ocho pulsos a 174 ocupan lo mismo que cuatro a 87. Las dos cuentas pueden aterrizar en el mismo inicio de compás.
Margen y fase|Al sumar señales similares sus ondas pueden reforzarse o cancelarse. El margen es el espacio que queda antes del límite de salida.|Distinguir entre exceso de nivel y un grave que desaparece al sumar.|Si dos bajos suenan fuertes por separado y juntos pierden cuerpo, puede haber cancelación. Si el medidor llega al límite, falta margen.
Energía del set|La energía percibida depende de la densidad, los acentos y el contraste entre temas además del nivel de salida.|Planear una subida y un descanso manteniendo un volumen coherente.|Después de dos drops densos, ocho compases con menos percusión pueden hacer que el siguiente golpe parezca mayor al mismo nivel.
Recupera la mezcla|Recuperar una mezcla es proteger la pista estable mientras corriges la que se ha separado del pulso.|Sacar de primer plano el canal problemático, cuadrarlo y recuperarlo.|Si B se escapa, A puede sostener la pista mientras B vuelve a auriculares para corregir la entrada.
MIDI y rekordbox|MIDI envía mensajes de control. El programa receptor necesita un puerto y una asignación para interpretar cada mensaje.|Distinguir enviar una orden de comprobar su efecto en el programa externo.|El indicador de envío puede mostrar actividad sin que Play responda. El puerto y el control asignado en el receptor son comprobaciones distintas.
Ensayo guiado con MCP|MCP conecta un asistente con las funciones autorizadas de la mesa. Una propuesta de transición aún necesita revisión.|Diferenciar la consulta de estado de una acción que cambia la mezcla.|Consultar qué deck está activo deja la mezcla intacta. Un plan para mover el crossfader requiere revisar destino y duración antes de aplicarlo.
DnB|Una transición de Drum & Bass puede apoyarse en frases compartidas mientras cambia el bajo que sostiene la batería rápida.|Contar la frase y entregar el grave al entrar el nuevo bloque.|A 174 BPM una frase de 16 compases en 4/4 dura unos 22 segundos. Una intro de esa longitud puede llegar al drop con la otra pista.
Neurofunk|En Neurofunk, los cambios de textura del bajo pueden funcionar como frases. Dos respuestas simultáneas pueden esconderse entre sí.|Alternar los gestos de bajo sobre una referencia de caja estable.|Dos respuestas de bajo muy densas se tapan. Alternarlas cada dos compases permite distinguir cómo cambia cada timbre.
Dancefloor|En esta mezcla la subida conduce al gancho del tema entrante. Su efecto depende de cuándo revelas la melodía.|Preparar una llegada clara sin superponer dos protagonistas.|Una subida melódica se reconoce mejor si la melodía anterior se retira antes de la nota más alta.
Liquid DnB|Un cruce largo deja expuestas las armonías y las colas. Una nota que choca puede distraer durante toda la transición.|Elegir una melodía principal y sostener la mezcla por varias frases.|Una voz larga de A puede flotar sobre los acordes de B si las notas encajan y la segunda voz todavía no ha entrado.
Halftime|Halftime coloca acentos que sugieren la mitad de velocidad sobre una base que puede seguir rápida.|Contar un pulso por cada dos y alinear las cajas.|La batería rápida puede conservar sus hats mientras una caja más espaciada cambia la sensación del pulso.
Dubstep|Aquí aprovechas la pausa previa al bajo para sustituir la llegada original por otra.|Cortar en el momento que deja entrar completo el nuevo ataque.|Un tema a 140 puede sentirse a 70. Una caja espaciada ofrece una referencia para introducir el siguiente bajo.
Riddim|La repetición de motivos cortos permite alternar dos loops como una conversación rítmica.|Elegir qué golpes de cada tema pasan a la mezcla.|Una figura de bajo de un compás puede alternar con otra sin añadir golpes encima de la caja.
Colour Bass|Un bajo con altura y acordes definidos puede chocar con la armonía del otro tema aunque los golpes coincidan.|Comprobar primero el acorde y después decidir el punto de relevo.|Un acorde brillante de B sobre el bajo de A puede sonar áspero. Dejar una sola capa armónica aclara el cambio.
House|Un bombo regular en cada pulso permite presentar la percusión de otro tema antes de cambiar la base.|Incorporar agudos y reservar un solo bombo dominante.|Un bombo a negras mantiene la referencia mientras los hats de B reemplazan gradualmente a los de A.
Techno|Las capas repetitivas permiten construir una variación larga introduciendo o retirando pequeños elementos.|Sumar una tercera percusión sin perder el rumbo de la frase.|Un loop de percusión puede permanecer varios compases sobre otra base si cambia poco a poco su presencia.
Reguetón|El dembow es un patrón rítmico reconocible de bombo y caja. La voz suele ofrecer huecos útiles para el relevo.|Usar el final de una frase vocal para presentar el nuevo ritmo.|Los acentos del dembow pueden quedar desplazados aunque coincidan los tempos. La caja ayuda a comprobar el inicio del ciclo.
Cumbia|La güira puede revelar subdivisiones que ayudan a seguir un tempo tocado por músicos y con pequeñas variaciones.|Corregir desajustes locales de oído sin perseguir cada adorno.|Un punteo de guitarra puede responder a la voz saliente mientras la percusión conserva el balanceo.
Open format|Una sesión abierta combina estilos con pulsos diferentes. Una pausa o cola puede separar dos referencias de tempo.|Presentar claramente el nuevo pulso cuando un cruce largo no conviene.|Una última palabra y su eco pueden enlazar una canción rápida con otra más lenta sin superponer las dos baterías.
Low Echo|Un eco filtrado repite sonido con menos graves para que el bajo original conserve su sitio.|Escuchar qué parte del cuerpo se retira de la repetición.|En una pausa de bombo, la repetición filtrada de la voz deja espacio para que el sub de la pista nueva se distinga.
Echo|Un eco devuelve copias progresivamente más suaves mediante realimentación.|Dejar una respuesta a una sílaba sin tapar la siguiente.|A 120 BPM, un eco de un pulso devuelve la sílaba medio segundo después. Cada repetición pierde presencia.
Delay|Un retardo devuelve una copia del ataque más tarde. La división elegida decide dónde vuelve a caer.|Comparar la separación de las repeticiones sobre una caja.|Una copia a medio pulso cae entre dos bombos a negras y puede sonar como una respuesta de percusión.
Spiral|Spiral crea una cola cuyo movimiento da sensación de giro. El laboratorio lo ilustra acercando las repeticiones.|Escuchar cuándo el efecto empieza a competir con el ritmo.|Una palabra sostenida se prolonga con una cola que cambia de altura. El efecto se distingue mejor en el hueco posterior.
Reverb|La reverberación reúne muchas reflexiones breves en una cola que sugiere un espacio.|Crear sensación de distancia y recuperar un ataque nítido.|Una caja seca termina de golpe. Con una cola larga parece sonar dentro de una sala y puede cubrir la caja siguiente.
Trans|Trans abre y cierra el paso del audio siguiendo un patrón rítmico.|Contar los cortes que aparecen dentro de una nota larga.|Una nota continua se convierte en golpes separados al abrir y cerrar rítmicamente el paso del sonido.
Jet|Jet mezcla una copia muy próxima con retorno para producir un barrido metálico marcado.|Reconocer el recorrido y retirar el efecto antes de la llegada.|Un plato largo adquiere un barrido parecido al paso de un avión. Sobre una mezcla llena puede ocultar la voz.
Flanger|Un flanger suma una copia con un retraso corto y cambiante. Algunas frecuencias se refuerzan y otras se debilitan.|Identificar el barrido en los platos sin perder la caja.|En un hi-hat sostenido se oye un brillo metálico que va y vuelve aunque el ritmo permanezca igual.
Phaser|Un phaser cambia relaciones de fase y al mezclar genera huecos móviles en el espectro.|Seguir la variación de color en una nota larga.|En una nota de teclado sostenida aparecen zonas del timbre que se vacían y regresan sin interrumpir la nota.
Pitch|Pitch modifica la altura del sonido. Un semitono equivale al paso entre dos teclas contiguas.|Reconocer una subida o bajada tonal comparándola con la señal directa.|Una voz desplazada un semitono hacia arriba puede dejar de encajar con el acorde que la acompaña.
Slip Roll|Un roll renovado cambia el fragmento que se repite mientras avanza el material.|Escuchar cuándo una sílaba nueva sustituye a la anterior.|Sobre «uno, dos, tres», la repetición puede ir tomando sílabas nuevas a medida que la pista avanza.
Roll|Roll captura un fragmento y lo repite como una figura rítmica temporal.|Escoger la longitud de repetición y salir en un pulso claro.|Una fracción del primer golpe queda atrapada y se repite mientras el efecto sigue activo.
Saw|El barrido de sierra se mueve en una sola dirección y vuelve bruscamente al inicio.|Distinguir el reinicio de cada ciclo.|Un barrido ascendente se reinicia abajo de golpe en cada vuelta y marca el comienzo del ciclo.
Triangle|El barrido triangular va y vuelve en lugar de saltar directamente al punto de partida.|Reconocer el instante en que el movimiento cambia de dirección.|El tono del barrido llega a un extremo y vuelve por el mismo camino, sin el salto de la sierra.
Filter · Color|El filtro de canal recorta agudos hacia un lado y graves hacia el otro.|Usar COLOR para retirar una zona y recuperar el sonido al centrarlo.|En un sentido desaparece el cuerpo del bombo y en el otro se apagan los platos. El centro recupera el equilibrio.
Dub Echo · Color|Un eco dub genera una respuesta que se va apagando detrás de la señal principal.|Aplicar eco a una frase desde el canal y devolver el mando al centro.|La última caja deja ecos suaves al girar COLOR. Al volver al centro dejas de alimentar el efecto.
Pitch · Color|El desplazamiento tonal de canal cambia la altura de la música mediante el mando COLOR.|Escuchar la dirección del cambio y recuperar la afinación inicial.|Una sílaba se vuelve más grave o más aguda según el giro del mando. El centro recupera la altura inicial.
Noise · Color|Noise añade ruido a la mezcla. Esa textura puede seguir presente durante las pausas del tema.|Controlar su entrada y comprobar que no queda ruido al centrar el mando.|Un soplido crece durante la subida. Al regresar el control al centro queda libre la entrada del drop.
Pad FX|Un pad de efecto permite aplicar un proceso como gesto rítmico mientras tocas la mesa.|Activar y liberar un efecto en un punto de frase.|Un golpe de efecto en el último tiempo puede acentuar la transición. Al soltar el pad se retira el gesto momentáneo.
Localiza el uno|El uno es el primer pulso del compás. El que abre una frase suele coincidir con un cambio de instrumento o patrón.|Marcar la entrada de frase y regresar a ella con precisión.|Un plato anuncia la nueva sección justo después de un redoble. Ese golpe es el «uno» desde el que cuentas la frase siguiente.
Prepara el doble|Preparar un doble consiste en medir el recorrido desde cada punto de lanzamiento hasta su drop.|Determinar cuántos pulsos necesita el segundo tema para llegar junto al primero.|A necesita ocho compases para llegar al drop. Una marca ocho compases antes del drop de B deja preparadas dos entradas equivalentes.
Double drop a 174|En un doble a 174 BPM cada negra dura cerca de 345 ms. Un pequeño desfase puede convertir una caja en dos golpes.|Hacer coincidir los ataques y alternar el peso de los bajos.|Con ambas bases a 174, dos drops pueden caer juntos. Si solo uno aporta el sub, sus ataques se distinguen mejor.
Corrige una entrada tardía|Entrar tarde deja los golpes detrás de la referencia. Si la distancia crece, también hay diferencia de tempo.|Corregir primero la posición y después comprobar la velocidad.|Si B entra un poco tarde y el retraso permanece igual, basta ajustar la posición. Si el desfase crece hay que revisar el tempo.
Lee el pulso a 140 o 70|Un mismo fragmento puede contarse a dos velocidades relacionadas. Dos pulsos a 140 ocupan el tiempo de uno a 70.|Mantener la referencia de caja al cambiar de forma de contar.|En el tiempo que cuentas «uno, dos, tres, cuatro» a 140 puedes sentir dos golpes amplios a 70.
Corte al primer impacto|Un corte entrega el primer plano de golpe en vez de superponer dos frases largas.|Dejar pasar el primer ataque del tema entrante completo.|El último golpe de A termina justo antes de la entrada de B. Si el fader de B abre tarde, se pierde el ataque que da peso al cambio.
Amago de un pulso|Un amago enseña por un instante la llegada y regresa al tema de partida.|Contar un solo pulso de sorpresa y volver sin perder el compás.|Un pulso vacío antes del bajo hace que el público espere el golpe. La entrada siguiente debe conservar la cuenta.
Rescate con eco corto|Un eco corto conserva una pista del ritmo mientras retiras la fuente que está fallando.|Salir de un cruce incómodo dejando libre la próxima entrada.|Una última sílaba repetida a medio pulso da tiempo para retirar el canal que se desajustó sin dejar un corte seco.
Separa sub y textura|El sub sostiene el peso más grave. La textura del bajo se identifica también en los medios.|Combinar un solo apoyo grave con el movimiento del otro bajo.|A conserva la nota subgrave y B aporta el movimiento áspero de la capa media. El bombo queda más claro con un solo fundamento.
Pregunta y respuesta|Una frase de bajo deja una pregunta y otra pista contesta en el hueco.|Alternar protagonismo sin encimar los dos finales.|Una llamada de dos pulsos deja los otros dos libres para que responda el segundo bajo.
Break de tercer deck|Un tercer reproductor puede prestar una breve frase de percusión mientras los dos primeros mantienen la mezcla.|Introducir un detalle y retirarlo sin cambiar la base.|El deck 3 lanza un break breve al final de la frase. Sale antes de que vuelva el bombo principal.
Recupera definición|La claridad se pierde cuando varias capas ocupan a la vez la misma zona y esconden sus ataques.|Retirar la capa que estorba y recuperar la caja de referencia.|Si la caja desaparece al sumar otro break, retirar esa capa un compás permite comprobar si estaba cubriendo su ataque.
Encuentra el pulso lento|En una base rápida puedes agrupar los golpes de dos en dos para sentir un pulso más amplio.|Contar a 87 con una referencia a 174 y encontrar el primer tiempo común.|Contar solo uno de cada dos pulsos de 174 da 87. El primer golpe compartido sirve de ancla para la transición.
Puente de ocho compases|Un puente mantiene un elemento reconocible mientras cambia la sensación de velocidad. Ocho compases de 4/4 contienen 32 negras.|Contar el enlace y entregar el protagonismo al pulso lento.|Ocho compases en 4/4 a 174 duran lo mismo que cuatro a 87. Puedes mantener la misma textura durante todo el enlace.
Loop de enlace|Un bucle de enlace sostiene un patrón común mientras preparas la nueva velocidad de lectura.|Salir del bucle al iniciar la siguiente frase.|Un loop de ocho pulsos rápidos sostiene cuatro pulsos lentos. Salir al empezar la frase evita repetir el primer golpe.
Regreso a velocidad DnB|Volver de 87 a 174 recupera subdivisiones rápidas mientras se mantiene una referencia común cada dos pulsos.|Reintroducir la batería rápida y transferir el grave sin un salto de nivel.|Los hats rápidos pueden volver antes de cambiar el bajo. El primer golpe compartido permite entregar el grave al tema de DnB.`.split('\n').map(line=>{
  const [title,meaning,aim,example]=line.split('|');return [title,{meaning,aim,example}];
 }));
 // Direct dependencies use stable IDs, including the genre and effect branches.
 // Indexed by persistent lesson ID. The regression test validates links against the displayed order.
 const prerequisites=[
  [],[0],[1],[88,4],[90],[89],[5,93],[92],[7],[8],[8,92],[8,3],[9,6,10],[12],
  [93,17],[5,6,93],[3,4],[4,93],[17,14],[4,17],[17,14],[5,94],[94,21],[10,12],[95],[96],
  [19,23,15],[97,26],[97,27],[26],[22,10],[16],[16,94],[15,3],[5,4],
  [23,7],[12,13],[15,3],[98],[99],
  [23,4],[23,35],[29],[22,12],[34],[29],[17,9],[22,10],[23],[97,17],[25],[15],[25],
  ...fxNames.map((_,i)=>i===13?[96,65]:[96]),[95],[95,25],[95,21],[95],[16,96],
  [3,4],[72,19],[73,26,23],[15,74],[34],[76,29],[77],[78,25],
  [23,10],[80],[81,97,17],[82,35],[34],[84,12],[85,17],[86,23],
  [2],[88],[5],[4],[3],[5,3],[5],[10,23],[95],[26],[0],[12]
 ];
 prerequisites.push(...workshops.map(r=>r.bases));
 const detours=[];
 const numberOf=r=>rows.filter(t=>t.level===r.level).indexOf(r)+1;
 const caption=r=>levels[r.level]+' '+String(numberOf(r)).padStart(2,'0')+' · '+r.title;
 function showBases(r){
  const prior=prerequisites[r.id],links=ui('Links');
  ui('Bases').hidden=!prior.length;links.replaceChildren();
  for(const id of prior){
   const base=byId[id],b=document.createElement('button');
   b.textContent=(done.has(base.title)?'✓ ':'Repasar · ')+caption(base);
   b.onclick=()=>{detours.push({idx,mode:mode.selectedIndex});idx=rows.indexOf(base);mode.selectedIndex=0;draw()};
   links.append(b)
  }
  const back=ui('Return'),prev=detours.at(-1);
  back.hidden=!prev;back.textContent='';back.onclick=null;
  if(prev){
   back.textContent='↩ Volver a '+caption(rows[prev.idx]);
   back.onclick=()=>{detours.pop();idx=prev.idx;mode.selectedIndex=prev.mode;draw()}
  }
 }
 const visualMap={
  0:['1 / 3','Mezclador','2 / 4'],1:['Biblioteca','→','Deck elegido'],2:['▶ Inicio','Ⅱ Pausa','▶ Sigue'],
  89:['●','●','●','●','●','●','●','●'],5:['Lento  ●    ●','Rápido  ● ● ●'],90:['1','2','3','4','1','2','3','4'],
  4:['1','2','3','4','5','6','7','8'],91:['Intro','Build','Drop','Outro'],92:['Canal 1','+ Canal 2','→ Master'],
  7:['Entrada','TRIM','Medidor'],8:['0 %','50 %','80 %'],9:['A','A + B','B'],10:['LOW','MID','HI'],
  11:['Canal','CUE','Auriculares'],93:['Golpe 1','GRID','2 · 3 · 4'],17:['1','2','3','4','↻ 1'],
  94:['Do Mi Sol','Do Mi♭ Sol'],96:['Assign','Beat','Depth','FX'],98:['OUT','Puerto','IN'],99:['Leer','Proponer','Autorizar']
 };
 function diagram(r){
  const el=ui('Visual'),bars=r.id===88,items=bars?[6,4,9,35,50,33,23,14,6,40,26,10,5]:r.map||visualMap[r.id];
  el.replaceChildren();el.hidden=!items;el.classList.toggle('track',bars);
  if(!items){
   const labels=run.filter(m=>m.selector).map(m=>{
    const s=m.selector;
    if(/^[LR]\./.test(s))return s.replace('L.','Izq · ').replace('R.','Der · ');
    if(s.includes('.number:'))return 'Deck';
    if(s.includes('.screen'))return 'Onda';
    if(s.includes('data-mode'))return 'Pads';
    if(s.includes('data-color'))return 'Color';
    if(s.includes('.tempo'))return 'BPM';
    if(s.includes('.pitchpanel'))return 'Tempo';
    if(s.includes('.platter'))return 'Jog';
    const id=s.match(/data-action="(\w+)"/)?.[1]||s.replace(/^#|^\.(left|right) \./,'');
    return ({cross:'Cruce',effect:'FX',target:'Canal',depth:'Profundidad',division:'Tiempo',fxOn:'FX',record:'REC',library:'Biblioteca',loop:'Bucle',loopIn:'IN',loopOut:'OUT',aiDJ:'Agente',play:'Play',cue:'CUE',midi:'MIDI',acTap:'Pulso',sync:'SYNC',mt:'MT',slip:'Slip',vinyl:'Vinyl',memory:'MEM',recall:'CALL',quant:'Quantize',reset:'0 %'})[id]||id.toUpperCase()
   }).filter((s,i,a)=>!i||s!==a[i-1]);
   const route=labels.length>4?[...labels.slice(0,2),'…',labels.at(-1)]:labels;
   if(!route.length)return;
   el.hidden=false;el.setAttribute('role','img');el.setAttribute('aria-label','Recorrido · '+labels.join(' → '));
   for(const label of route){const tile=document.createElement('span');tile.textContent=label;el.append(tile)}
   return
  }
  el.setAttribute('role','img');el.setAttribute('aria-label',bars?'Onda ilustrativa con dos entradas de sonido':r.id===4?'Ocho compases de cuatro pulsos':items.join(' · '));
  items.forEach((item,i)=>{
   const span=document.createElement('span');
   if(bars)span.style.height=item+'px';else span.textContent=item;
   if((r.id===90||r.id===4)&&i%4===0||bars&&[3,9].includes(i))span.className='hot';
   el.append(span)
  })
 }
 Object.assign(byId[0],{terms:'Deck · reproductor de música|Selector · cambia el número que controlas|Mezclador · combina las señales'});
 byId[1].terms='Biblioteca · canciones disponibles|Cargar · preparar el archivo en un deck';
 byId[2].terms='Play · inicia o reanuda|Pausa · conserva la posición';
 byId[3].terms='CUE · punto al que regresas|Ataque · comienzo de un sonido';
 byId[4].terms='Frase · grupo de compases|Compás de 4/4 · cuatro pulsos|Ocho compases · 32 pulsos';
 byId[5].terms='BPM · pulsos por minuto|Tempo · velocidad del pulso|0 % · velocidad original';
 byId[6].terms='Sync · sigue la referencia|Rejilla · posición de los pulsos|Frase · agrupación musical';
 byId[7].terms='TRIM · nivel de entrada|Margen · espacio antes de alcanzar el límite';
 byId[8].terms='Fader · deslizador vertical de canal|TRIM · nivel de entrada';
 byId[9].terms='A · lado izquierdo del cruce|B · lado derecho del cruce|THRU · canal independiente del cruce';
 byId[10].terms='LOW · graves, como el peso del bombo|MID · medios, como la voz|HI · agudos, como el brillo de los platos';
 byId[11].terms='CUE del canal · escucha privada|CUE del deck · marca de regreso|CUE/MST · equilibrio entre escucha y mezcla';
 byId[21].terms='Altura · qué tan grave o aguda suena una nota|MT · intenta mantener las notas al variar la velocidad';
 byId[20].terms='SLIP · el tiempo continúa en segundo plano|Salida · regreso a la posición que habría alcanzado la canción';
 byId[22].terms='Camelot · código de tonalidad|A · menor|B · mayor|Vecinos · números consecutivos con la misma letra, incluido el paso de 12 a 1';
 byId[19].terms='JUMP · salto hacia delante o atrás|Pad · botón que elige la distancia|16 pulsos · cuatro compases de 4/4';
 byId[17].terms='Bucle · fragmento que se repite|4 ↻ · repetir cuatro pulsos o salir';
 byId[14].terms='GRID · fija el origen|QNT · aproxima marcas al pulso|Loop · repetición de un tramo';
 byId[18].terms='IN · inicio de la repetición|OUT · punto donde vuelve al inicio';
 const roles=[
  [/Hot Cue/i,'Hot Cue · acceso directo a una posición|Memory · punto guardado para preparar la entrada|Pad · botón que lanza el punto'],
  [/^Slip y/i,'Slip · deja avanzar el tiempo de fondo|Retorno · posición al terminar el gesto'],
  [/Master Tempo/i,'Tempo · velocidad de los pulsos|Master Tempo · intenta conservar la altura al variar la velocidad'],
  [/^Scratch/i,'Plato · mueve la posición del audio|Vinyl · modo para arrastrar el sonido|Suelta · momento en que vuelve a avanzar'],
  [/^Margen y fase/i,'Margen · distancia al límite de salida|Fase · posición relativa de dos oscilaciones|LOW · control de graves por canal'],
  [/Drop|prepara el doble|Corte al primer|amago/i,'Drop · entrada de la sección de impacto|Frase · bloque que conduce al cambio|LOW · control del grave que vas a entregar'],
  [/^Energía|^Open format/i,'Contraste · salto entre dos secciones|Densidad · cantidad de elementos simultáneos|Enlace · gesto que une dos temas'],
  [/^Voz sobre|^Pregunta y respuesta|^Cumbia/i,'Primer plano · voz o frase que debe destacar|Hueco · tiempo disponible para la respuesta'],
  [/^Break de tercer/i,'Deck 3 · reproductor de apoyo|Break · fragmento rítmico|Fader · entrada y retirada de la capa'],
  [/^DnB$|^Neurofunk|^Dancefloor|^Riddim|^Dubstep|^Halftime/i,'Pulso · referencia para cuadrar golpes|Frase · bloque de compases que vas a alinear|Sub · parte más grave del bajo'],
  [/^Reguetón|^Techno|^House/i,'Bombo · golpe grave de referencia|Acento · golpe que sobresale|Ciclo · figura que vuelve a empezar'],

  [/\bcue\b|marca el inicio|preescucha|localiza el uno/i,'CUE del deck · punto de regreso|CUE del canal · señal para auriculares|Play · salida desde la posición actual'],
  [/crossfader|transición|fader|capas|cuatro decks|mesa/i,'Deck · reproductor que controlas|Fader · nivel de un canal|A / THRU / B · lado del cruce o paso independiente'],
  [/nivel|margen|definición|banda|grave|sub y textura/i,'Trim · nivel que entra al canal|Low · peso del grave|Medidor · nivel de la señal'],
  [/loop|jump|quantize|cuadrícula/i,'Grid · líneas que marcan el pulso|In / Out · límites del bucle|Beat Jump · salto medido en pulsos'],
  [/tempo|bpm|sincroniza|beatmatching|tardía|87|140|pulso lento|velocidad|recupera la mezcla/i,'BPM · velocidad del pulso|Tempo · cambio sostenido de velocidad|Jog en modo de ajuste · corrección breve de posición'],
  [/midi|rekordbox/i,'Puerto · camino de los mensajes|MIDI OUT · órdenes que salen|MIDI IN · mensajes recibidos'],
  [/mcp/i,'Lectura · consulta de la mesa|Plan · cambios propuestos|Ejecución · aplicación de acciones autorizadas'],
  [/sampler|pads|pad fx/i,'Modo · función de la cuadrícula|Pad · superficie que activa la acción'],
  [/· color|salida con filtro/i,'Color FX · elige el proceso|COLOR · cantidad y sentido por canal|Centro · posición de reposo'],
  [/eco|low echo|echo|delay|spiral|reverb|trans$|jet|flanger|phaser|pitch|roll|saw|triangle/i,'Assign · destino del proceso|Beat · intervalo para efectos rítmicos|Depth · intensidad del efecto'],
  [/graba/i,'REC · inicio o fin de la captura|Master · mezcla que conviene revisar'],
  [/armonía|liquid|colour bass/i,'Tonalidad · centro musical de referencia|Frase · tramo donde juzgas si encajan las voces']
 ];
 function explainTopic(r,challenge){
  const info=r.meaning?r:explanations.get(r.title),panel=ui('Intro');
  panel.hidden=challenge;
  if(challenge)return;
  ui('Heading').textContent=r.title;diagram(r);showBases(r);
  ui('Meaning').textContent=info?.meaning||r.listen;
  ui('Example').textContent=info?.example||r.tip;
  ui('Aim').textContent=info?.aim||r.tip;
  const points=(r.terms||roles.find(([re])=>re.test(r.title))?.[1]||
   (r.level===5?'FX · elige el efecto|Depth · cuánto interviene':'Pulso · latido que cuentas|Compás · grupo de pulsos|Frase · idea formada por varios compases')).split('|');
  const part=(tag,value)=>{const el=document.createElement(tag);el.textContent=value;return el};
  ui('Terms').replaceChildren(...points.flatMap(x=>{
   const [term,role]=x.split(' · ');return [part('dt',term),part('dd',role)];
  }));
  ui('How').replaceChildren(...run.map(move=>part('li',move.text)));
  ui('Remember').textContent=coaching.get(r.title)[0];
  ui('Guide').open=mode.selectedIndex===0;
 }
 function draw(){
  const r=rows[idx],group=rows.filter(x=>x.level===r.level);
  const explore=mode.selectedIndex===3,challenge=mode.selectedIndex===2;
  ui('Explore').hidden=!explore;ui('Course').hidden=explore;level.disabled=explore;
  level.value=r.level;topic.replaceChildren();
  group.forEach((x,i)=>topic.add(new Option((i+1)+' · '+x.title,rows.indexOf(x))));
  topic.value=idx;
  progressCount();
  run=missions.get(r.title);
  const record=progress[rows[idx].id];
  step=Number.isInteger(record?.step)&&run[record.step]?record.step:0;
  complete=false;feedback=step?'Retomaste el paso '+(step+1)+' · revisa la mesa antes de seguir.':'';
  foldAll();setupExtras(r);watch();showStep();explainTopic(r,challenge);
  box.scrollTop=0;
  const [good,bad,drill]=coaching.get(r.title);
  ui('Good').textContent='✓ '+good;ui('Bad').textContent='Evita · '+bad;
  ui('Drill').textContent=drill;ui('Why').querySelector('p').textContent=r.listen;
  reps=record?.reps||0;ui('Rep').textContent=reps===3?'✓ 3 de 3 · Reiniciar':'Repetición · '+reps+'/3';
  if(challenge)ui('Step').textContent=drill;
  ui('Find').textContent=challenge?'Ver pasos':'◎ Mostrar dónde';
  ui('Prev').disabled=!idx;ui('Next').disabled=idx===rows.length-1;

  const media=ui('Media'),v=embedded(r);media.replaceChildren();
  ui('Video').hidden=!v;
  if(v){
   const [id,start,end,title]=v,a=document.createElement('a');
   a.href='https://www.youtube.com/watch?v='+id+'&t='+time(start)+'s';a.target='_blank';a.rel='noopener noreferrer';
   ui('Video').querySelector('summary').textContent='▶ YouTube · '+(v[4]||'ES')+' · '+start+(end?' – '+end:'');
   a.textContent='Abrir en YouTube ↗';
   const focus={
    0:'Fíjate solo en los dos lados y el centro.',1:'Busca cómo se elige un tema.',2:'Sigue únicamente las pausas y reanudaciones.',
    88:'Fíjate en la posición del audio.',89:'Sigue solo el pulso.',90:'Cuenta de uno a cuatro.',3:'Observa dónde se marca el inicio.',
    17:'Busca la repetición del fragmento.',93:'Observa las líneas de la cuadrícula.'
   }[r.id];
   if(focus)media.append(focus+' Los demás controles pueden aparecer más adelante.',document.createElement('br'));
   media.append('Referencia · '+title+' · '+(end?'tramo sugerido':'duración sin confirmar'),document.createElement('br'),a);

  }
  highlight=mode.selectedIndex===1;
  prefs.idx=rows[detours[0]?.idx??idx].id;save();tick();fit()
 }
 function fit(){
  if(box.hidden)return;
  const w=Math.max(0,innerWidth-box.offsetWidth),h=Math.max(0,innerHeight-box.offsetHeight);
  box.style.left=clamp(prefs.x??w-10,0,w)+'px';box.style.top=clamp(prefs.y??62,0,h)+'px';
  if(!box.classList.contains('sizing'))box.classList.toggle('flip',box.offsetLeft+box.offsetWidth/2>innerWidth/2);
  const caption=box.classList.contains('mini')?'⠿ '+(mode.selectedIndex===3?'Explorar':rows[idx].title):'⠿ DJ Academy';if(head.textContent!==caption)head.textContent=caption
 }
 function toggle(){
  clearInterval(timer);practiceEvent=null;foldAll();mark(null);box.hidden=!box.hidden;launch.setAttribute('aria-expanded',!box.hidden);
  if(!box.hidden){draw();timer=setInterval(tick,240)}
 }
 launch.onclick=toggle;ui('Close').onclick=toggle;
 level.onchange=()=>{
  detours.length=0;idx=rows.findIndex(r=>r.level===+level.value);
  draw()
 };
 function reachSteps(){
  const stepText=ui('Step');
  stepText.focus({preventScroll:true});
  const target=ui('Trail').hidden?stepText:ui('Trail');
  box.scrollTop+=target.getBoundingClientRect().top-box.querySelector('.acHead').getBoundingClientRect().bottom-10
 }
 ui('Start').onclick=()=>{
  mode.selectedIndex=1;draw();reachSteps()
 };
 mode.onchange=draw;topic.onchange=()=>{detours.length=0;idx=+topic.value;draw()};
 ui('Next').title='Siguiente · Alt + Av Pág';ui('Prev').title='Anterior · Alt + Re Pág';
 ui('Explore').firstElementChild.textContent='Pasa el cursor, enfoca o toca un control de la mesa. Al tocar también lo accionas.';
 ui('Prev').onclick=()=>{if(idx>0){detours.length=0;idx--;draw()}};
 ui('Next').onclick=()=>{if(idx<rows.length-1){detours.length=0;idx++;draw()}};
 ui('Done').onclick=()=>{if(practicing()){if(complete)draw();return}if(exam())return;const name=rows[idx].title;if(done.has(name))done.delete(name);else done.add(name);prefs.done=[...done];draw()};
 ui('Find').onclick=()=>{
  stopLesson();
  if(mode.selectedIndex===2){mode.selectedIndex=1;draw();reachSteps();if(!run[step].selector)return}
  if(selector()==='#acMemo'){ui('Recap').open=true;ui('Memo').focus();ui('Memo').scrollIntoView({block:'nearest'});return}
  if(selector()==='#acTap'){ui('Rhythm').open=true;ui('Tap').focus();ui('Tap').scrollIntoView({block:'nearest'});return}
  highlight=true;if(!manualStep()?.beats)showStep();tick();
  const el=target();if(!el)return;
  if(!el.getClientRects().length&&el.closest('header'))$('#showTools').click();
  if(!el.getClientRects().length)return;
  if(el.closest('#deskPort'))el.scrollIntoView({block:'nearest',inline:'nearest'});
  const a=el.getBoundingClientRect(),b=box.getBoundingClientRect();
  if(a.right>b.left&&a.left<b.right&&a.bottom>b.top&&a.top<b.bottom){
   if(ui('Pin').checked){mini(true);tick();return}
   if(innerWidth<box.offsetWidth*2)mini(true);
   prefs.x=a.left+a.width/2>innerWidth/2?6:innerWidth-box.offsetWidth-6;
   prefs.y=a.top+a.height/2>innerHeight/2?6:innerHeight-box.offsetHeight-6;fit()
  }
  tick()
 };
 ui('Demo').onclick=()=>{
  stopLesson();
  if(!$('#aiCancel').hidden){$('#aiCancel').click();return}
  if(external)return;
  $('#aiDJ').click();$('#aiFrom').value=L().i+1;$('#aiTo').value=R().i+1;
  $('#aiStyle').value=({bass:'bass_swap',mix:'blend',color:'filter_fade',double:'double_drop'})[rows[idx].video];
  $('#aiStyle').onchange();$('#aiBars').value=4
 };
 function mini(v){foldAll();box.scrollTop=0;box.classList.toggle('mini',v);ui('Mini').textContent=v?'+':'−';ui('Options').hidden=true;fit()}
 ui('Mini').onclick=()=>mini(!box.classList.contains('mini'));
 ui('Prefs').onclick=()=>{box.scrollTop=0;foldAll();ui('Options').hidden=!ui('Options').hidden;fit()};
 ui('Alpha').value=prefs.alpha||97;
 function opacity(){prefs.alpha=+ui('Alpha').value;box.style.setProperty('--alpha',prefs.alpha/100);ui('Pct').textContent=prefs.alpha+'%'}
 opacity();ui('Alpha').oninput=opacity;ui('Alpha').onchange=save;
 for(const name of ['Auto','Pin','Pass']){
  const field=ui(name);
  field.checked=name!=='Pass'&&!!prefs[name];
  const apply=()=>box.classList.toggle('ac'+name,field.checked);
  field.onchange=()=>{apply();if(name!=='Pass')prefs[name]=field.checked;save()};apply()
 }
 ui('Corner').onclick=()=>{prefs.corner=((prefs.corner||0)+1)%4;prefs.x=prefs.corner<2?6:innerWidth;prefs.y=prefs.corner%2?innerHeight:6;save();fit()};
 head.onpointerdown=e=>{
  if(ui('Pin').checked||e.button!==0)return;
  head.setPointerCapture(e.pointerId);drag=[e.clientX-box.offsetLeft,e.clientY-box.offsetTop]
 };
 head.onpointermove=e=>{if(drag&&head.hasPointerCapture(e.pointerId)){prefs.x=e.clientX-drag[0];prefs.y=e.clientY-drag[1];fit()}};
 head.onlostpointercapture=()=>{drag=null;save()};
 window.addEventListener('resize',fit);new ResizeObserver(fit).observe(box);
 window.addEventListener('keydown',e=>{
  if(panel.open||e.isComposing||e.ctrlKey||e.metaKey||e.shiftKey)return;
  if(!box.hidden&&e.altKey&&['PageUp','PageDown'].includes(e.code)&&mode.selectedIndex!==3){
   e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)ui(e.code==='PageUp'?'Prev':'Next').click();return
  }
  if(e.altKey&&e.code==='KeyU'||!box.hidden&&e.key==='Escape'&&!e.target.matches('select')){
   e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)toggle()
  }
 },true);
 box.addEventListener('keydown',e=>{if(e.target.matches('select,input,textarea')||['Enter',' '].includes(e.key))e.stopPropagation()});
})();
