/* Calibra — fragmentos de interfaz y paginas especiales.
   Separado para que el generador estatico (build-static.js) vea TODAS las rutas. */
(function(){
'use strict';
var P = window.PAGES = window.PAGES || {};

/* ---------- fragmentos reutilizables ---------- */
var W3F = '<input type="hidden" name="access_key" value="8dd11e46-4c59-48ad-90d3-1bebab60dea6">' +
'<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">';
var FORM = '<form class="form" id="form" novalidate>' + W3F +
'<div><label for="f-name">Nombre</label><input id="f-name" autocomplete="name" required></div>' +
'<div><label for="f-mail">Email corporativo</label><input id="f-mail" type="email" autocomplete="email" required></div>' +
'<div><label for="f-size">Tamaño de la empresa</label><select id="f-size">' +
'<option>Menos de 10 personas</option><option selected>10 a 50 personas</option><option>50 a 250 personas</option><option>Más de 250 personas</option></select></div>' +
'<div><label for="f-what">Qué necesitas</label><select id="f-what">' +
'<option>Asistente o agente de IA</option><option>Automatización de procesos o documentos</option><option>Software a medida</option>' +
'<option>Campus online</option><option>Formación para el equipo</option><option>Todavía no lo sé</option></select></div>' +
'<div class="full"><label for="f-msg">Tu proyecto, en dos frases</label><textarea id="f-msg" placeholder="Ej.: recibimos unas 300 facturas de proveedor al mes por correo y una persona las mete a mano en Sage."></textarea></div>' +
'<div class="full"><button class="btn btn-pri" type="submit" id="f-submit">Enviar solicitud</button></div></form>' +
'<div class="result" id="result" hidden><div class="bar"><p id="result-msg">Listo. Copia este mensaje o ábrelo en tu correo.</p>' +
'<button class="btn btn-sec" id="copy" type="button">Copiar</button>' +
'<a class="btn btn-pri" id="mailto" href="#">Abrir en el correo</a></div><pre id="out"></pre></div>';

var ROI = '<div class="glass roi"><div class="roi-in">' +
'<div class="field"><label for="r-people"><span class="fl">Personas afectadas por el proceso</span><span class="fv" id="v-people">6</span></label><input type="range" id="r-people" min="1" max="60" value="6"></div>' +
'<div class="field"><label for="r-hours"><span class="fl">Horas a la semana, por persona, en tareas repetitivas</span><span class="fv" id="v-hours">8</span></label><input type="range" id="r-hours" min="1" max="30" value="8"></div>' +
'<div class="field" style="margin-bottom:0"><label for="r-auto"><span class="fl">Porcentaje realmente automatizable</span><span class="fv" id="v-auto">60 %</span></label><input type="range" id="r-auto" min="20" max="90" value="60"></div>' +
'</div><div class="roi-out"><div><span class="lab">Horas recuperadas al año</span><div class="big" id="o-hours">—</div></div><div>' +
'<div class="outrow"><span>Equivalente en jornadas completas</span><b id="o-days">—</b></div>' +
'<div class="outrow"><span>Horas recuperadas cada semana</span><b id="o-week">—</b></div>' +
'<div class="outrow"><span>Equivalente en personas a jornada completa</span><b id="o-fte">—</b></div></div>' +
'<p class="disc">Cálculo: personas × horas/semana × 46 semanas laborables × % automatizable. Una jornada son 8 horas y una persona a jornada completa, 40 horas a la semana.</p></div></div>';

/* ---------- páginas especiales ---------- */
P['faq'] = {
  t:'Preguntas frecuentes sobre automatización con IA',
  d:'Las preguntas que aparecen en la primera conversación sobre un proyecto de IA, con respuestas directas.',
  h1:'Preguntas frecuentes', sub:'Lo que se pregunta en la primera conversación.', crumb:[],
  rel:['metodo','servicios/auditoria-ia','confianza/seguridad-y-datos'],
  html:'<div class="faq">' +
  '<details open><summary>¿Esto es un agente de IA de verdad o software de siempre con otro nombre?</summary><p>Depende del proceso, y te lo diremos sin adornos. Muchas veces la mejor solución es una automatización determinista sin nada de IA: más barata, más rápida y no alucina. Gartner estima que de los miles de proveedores que dicen vender IA agéntica solo unos 130 lo hacen de verdad; no tenemos interés en engordar esa lista. <a href="#/comparativas/rpa-vs-ia">Más sobre esto</a>.</p></details>' +
  '<details><summary>¿Y si os contrato y luego desaparecéis?</summary><p>Todo queda en tus cuentas y a tu nombre, documentado para que otra persona lo retome. La operación se cancela con 30 días de aviso. Es deliberado: si nos quedamos es porque aportamos.</p></details>' +
  '<details><summary>Me sale más barato contratar a alguien interno</summary><p>A partir de cierto volumen, sí. <a href="#/comparativas/agencia-vs-equipo-interno">Aquí está la comparación</a>, incluido el punto de corte a partir del cual te conviene contratar dentro.</p></details>' +
  '<details><summary>¿Usáis n8n, Make o desarrollo a medida?</summary><p>Los tres, según el caso, y se decide en el análisis inicial con criterios escritos. <a href="#/comparativas/n8n-vs-make">Comparativa</a>.</p></details>' +
  '<details><summary>¿Cuánto tarda en verse algo funcionando?</summary><p>El plazo depende de cuántos sistemas haya y del estado de tus datos, y queda fijado por escrito en la propuesta que sale del análisis inicial.</p></details>' +
  '<details><summary>Somos una empresa pequeña, ¿nos vale?</summary><p>Sí. Empezamos por el <a href="#/servicios/auditoria-ia">análisis inicial</a> de un solo proceso y, si conviene esperar, te lo decimos.</p></details>' +
  '<details><summary>¿Dónde van nuestros datos?</summary><p>A la UE, o a tu propia infraestructura. <a href="#/confianza/seguridad-y-datos">Detalle completo</a>.</p></details></div>'
};

/* Landing de los anuncios de Meta para clinicas. `landing:true` quita menu, migas y banda de
   contacto: la pagina tiene una sola accion, repetida tres veces, y no enlaza a ninguna otra
   seccion del sitio. Estructura de embudo (promesa, reencuadre, coste de no actuar, mecanismo,
   plazo, cualificacion, objeciones) copiada de los embudos de ticket alto del sector.
   Las tres entradas de la calculadora son las mismas que pregunta el formulario del anuncio,
   para que la cifra de la llamada y la de la web coincidan. Sin precios, sin porcentajes del
   sector, sin garantia de resultado y sin nombrar tratamientos ni medicamentos (su publicidad
   al publico esta sancionada). */
P['calculadora-clinicas'] = {
  t:'Recupera los presupuestos sin cerrar de tu clínica',
  d:'Seguimos cada presupuesto sin cerrar y contestamos los mensajes que entran fuera de horario, hasta que vuelven a tu agenda. Funcionando en tres semanas, sin cambiar tu programa de gestión.',
  h1:'Tu próximo paciente ya está en tu base de datos',
  sub:'Seguimos uno por uno los presupuestos que se quedaron sin cerrar y contestamos los mensajes que entran con la recepción cerrada, hasta que vuelven a tu agenda. Funcionando en tres semanas, sin cambiar tu programa de gestión.',
  crumb:[], landing:true,
  html:

  /* ---- 1. promesa, pruebas rápidas y primer CTA ---- */
  '<div class="strip" style="margin:0 0 30px">' +
  '<span><i></i><span>Funcionando en 3 semanas</span></span>' +
  '<span><i></i><span>No cambias de programa</span></span>' +
  '<span><i></i><span>Datos en la UE</span></span>' +
  '<span><i></i><span>Solo a quien dio su consentimiento</span></span></div>' +

  '<p class="lead">Tu clínica ya pagó por conseguir a esas personas: entraron, pidieron información, recibieron un presupuesto y no volvieron. Nadie les escribió otra vez porque recepción tiene la agenda del día encima. Eso es lo único que hacemos: que no se queden ahí.</p>' +

  '<div class="hero-cta" style="margin:26px 0 10px"><a class="btn btn-pri" href="#plan">Quiero el plan para mi clínica</a></div>' +
  '<p class="disc" style="margin:0 0 8px">Abrimos tres clínicas al mes. Te decimos en la llamada si entras este mes o en el siguiente.</p>' +

  /* ---- 2. reencuadre del problema ---- */
  '<h2>No te faltan pacientes nuevos</h2>' +
  '<p>Te sobran los que ya pasaron por tu clínica. Cuando una clínica no llena la agenda, el reflejo es gastar más en captar. Casi siempre el dinero ya está dentro, en tres sitios:</p>' +
  '<div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">' +
  '<div class="card"><span class="k">Síntoma 01</span><h3>El presupuesto se entregó y ahí se quedó</h3><p>Se lo llevó, dijo que lo pensaba y no hubo una segunda conversación. No dijo no: nadie volvió a preguntar.</p></div>' +
  '<div class="card"><span class="k">Síntoma 02</span><h3>Los mensajes de la tarde se contestan al día siguiente</h3><p>Escriben a las nueve de la noche y a las diez de la mañana ya han pedido cita en otro sitio.</p></div>' +
  '<div class="card"><span class="k">Síntoma 03</span><h3>Tu base de datos no se usa</h3><p>Cientos de personas que ya confiaron en tu clínica y a las que no se ha escrito nada en dos años.</p></div></div>' +

  /* ---- 3. coste de no actuar: la calculadora ---- */
  '<h2>Pon tus números</h2>' +
  '<p>Tarda un minuto y sale una cifra incómoda. Es la misma que vamos a usar en la llamada.</p>' +
  '<div class="glass roi"><div class="roi-in form" style="grid-template-columns:1fr">' +
  '<div><label for="c-sin">Presupuestos al mes que se quedan sin respuesta</label><input id="c-sin" type="number" inputmode="numeric" min="0" step="1" placeholder="Ej.: 24"></div>' +
  '<div><label for="c-msj">Mensajes o llamadas fuera de horario a la semana</label><input id="c-msj" type="number" inputmode="numeric" min="0" step="1" placeholder="Ej.: 20"></div>' +
  '<div><label for="c-imp">Factura media de un presupuesto aceptado, en euros</label><input id="c-imp" type="number" inputmode="decimal" min="0" step="any" placeholder="Ej.: 1200"></div>' +
  '</div><div class="roi-out" aria-live="polite"><div><span class="lab">Lo que se escapa al año</span><div class="big" id="c-eur">—</div></div><div>' +
  '<div class="outrow"><span>Presupuestos sin seguimiento al año</span><b id="c-pres">—</b></div>' +
  '<div class="outrow"><span>Mensajes fuera de horario al año</span><b id="c-mens">—</b></div>' +
  '<div class="outrow"><span>Si recuperas 1 de cada 10</span><b id="c-dec">—</b></div></div>' +
  '<p class="disc">Cálculo: presupuestos sin respuesta × 12 meses, más 1 de cada 4 mensajes fuera de horario (× 46 semanas laborables) que acabaría en cita, por la factura media. No todo se recupera: en la llamada te decimos qué parte es realista en tu clínica.</p>' +
  '</div></div>' +

  /* ---- 4. mecanismo ---- */
  '<h2>No te damos una herramienta. Te lo dejamos funcionando</h2>' +
  '<p>No hay un panel que aprender ni un programa nuevo que instalar. Son cuatro piezas trabajando sobre lo que ya tienes:</p>' +
  '<div class="cards">' +
  '<div class="card"><span class="k">01</span><h3>Seguimiento de presupuestos</h3><p>Cada presupuesto pendiente se sigue uno por uno, con un ritmo propio, hasta que la persona responde o pide que no se le escriba más.</p></div>' +
  '<div class="card"><span class="k">02</span><h3>Respuesta fuera de horario</h3><p>Los mensajes que entran con la clínica cerrada se contestan y pueden dar cita a cualquier hora, incluido el fin de semana.</p></div>' +
  '<div class="card"><span class="k">03</span><h3>Recuperación de tu base</h3><p>A quien dio su consentimiento, se le escribe. Con el resto preparamos una lista de llamadas ordenada por probabilidad, para recepción.</p></div>' +
  '<div class="card"><span class="k">04</span><h3>Aviso a tu equipo</h3><p>Cuando alguien contesta, tu equipo lo ve al momento y entra una persona. La máquina nunca cierra la venta sola.</p></div></div>' +

  '<div class="hero-cta" style="margin:26px 0 34px"><a class="btn btn-pri" href="#plan">Quiero el plan para mi clínica</a></div>' +

  /* ---- 5. plazo ---- */
  '<h2>Las tres semanas</h2>' +
  '<div class="tablewrap"><table class="tbl">' +
  '<thead><tr><th>Semana</th><th>Qué pasa</th><th>Qué necesitamos de ti</th></tr></thead><tbody>' +
  '<tr><td>1</td><td>Sacamos tus presupuestos pendientes y tu histórico, y escribimos los mensajes con tu forma de hablar.</td><td>Un acceso de lectura y 45 minutos de alguien de recepción.</td></tr>' +
  '<tr><td>2</td><td>Montamos el seguimiento y la respuesta fuera de horario, y los probamos contigo antes de que los vea un paciente.</td><td>Que nos digas qué suena a tu clínica y qué no.</td></tr>' +
  '<tr><td>3</td><td>Arranca con pacientes reales, por tandas, mirando los números cada día.</td><td>Nada. A partir de aquí lo ves en tu agenda.</td></tr>' +
  '</tbody></table></div>' +

  /* ---- 6. lo que se puede comprobar ---- */
  '<h2>Lo que puedes comprobar antes de decidir</h2>' +
  '<p>No vamos a ponerte capturas de facturación de otras clínicas. Esto es lo que sí puedes verificar tú:</p>' +
  '<ul class="tick">' +
  '<li><b>Lo ves antes de que lo vea un paciente.</b> Los mensajes se aprueban contigo en la semana dos.</li>' +
  '<li><b>Se mide desde el primer día.</b> Presupuestos seguidos, respuestas, citas. Si en 30 días no hay movimiento, lo sabrás por los números, no por nosotros.</li>' +
  '<li><b>Todo queda a tu nombre.</b> Cuentas, accesos y documentación. Si lo paras, lo que está montado sigue siendo tuyo.</li>' +
  '<li><b>Se cancela con 30 días de aviso.</b> Sin penalización y sin permanencia.</li></ul>' +

  '<div class="callout"><b>Con los datos de tus pacientes, sin atajos.</b> Los mensajes no mencionan tratamientos ni medicamentos y todos incluyen la baja. Escribimos solo a quien dio su consentimiento. Antes de empezar firmamos contigo el contrato de encargado de tratamiento y los datos se quedan en la Unión Europea.</div>' +

  /* ---- 7. para quién sí y para quién no ---- */
  '<h2>Para quién es esto</h2>' +
  '<p>Funciona si tu clínica entrega presupuestos que no siempre se cierran en el momento, recibe mensajes fuera de horario y tiene una base de pacientes de al menos un par de años. Si acabas de abrir, si todo se cierra en la primera visita o si quieres algo que decida por ti qué tratamiento recomendar, esto no es para ti y te lo diremos en la llamada en lugar de venderte.</p>' +

  /* ---- 8. formulario cualificado ---- */
  '<h2 id="plan">El plan para tu clínica</h2>' +
  '<p>Rellena esto y te llamamos el mismo día laborable. En la llamada te damos tu cifra con tus números y te decimos qué parte es realista recuperar. Si no encaja, te lo decimos ahí.</p>' +
  '<div style="max-width:760px"><form class="form" id="lead" novalidate data-asunto="Cl\u00ednica" data-origen="la landing de cl\u00ednicas">' + W3F +
  '<div><label for="l-name">Nombre</label><input id="l-name" autocomplete="name" required></div>' +
  '<div><label for="l-org">Clínica</label><input id="l-org" autocomplete="organization" required></div>' +
  '<div><label for="l-tel">Teléfono</label><input id="l-tel" type="tel" inputmode="tel" autocomplete="tel" required></div>' +
  '<div><label for="l-mail">Correo</label><input id="l-mail" type="email" inputmode="email" autocomplete="email" required></div>' +
  '<div><label for="l-role">Tu papel en la clínica</label><select id="l-role" required>' +
  '<option value="">Elige una opción</option>' +
  '<option>Soy el dueño o la dueña</option>' +
  '<option>Dirijo la clínica</option>' +
  '<option>Recepción o administración</option>' +
  '<option>Otro</option></select></div>' +
  '<div><label for="l-when">Cuándo lo quieres funcionando</label><select id="l-when" required>' +
  '<option value="">Elige una opción</option>' +
  '<option>Este mes</option>' +
  '<option>El mes que viene</option>' +
  '<option>Más adelante, estoy comparando</option></select></div>' +
  '<div class="full"><label for="l-soft">Programa de gestión que usáis (si lo sabes)</label><input id="l-soft" placeholder="Ej.: Flowww, Nubimed, una hoja de cálculo…"></div>' +
  '<div class="full"><button class="btn btn-pri" type="submit" id="l-submit">Quiero el plan para mi clínica</button></div>' +
  '<p class="full disc" style="margin:0">Te llamamos el mismo día laborable. Al enviar aceptas la <a href="#/privacidad">política de privacidad</a>.</p></form>' +
  '<div class="result" id="l-result" hidden><div class="bar"><p id="l-msg"></p>' +
  '<a class="btn btn-pri" id="l-mailto" href="#" hidden>Abrir en el correo</a></div></div></div>' +

  /* ---- 9. objeciones ---- */
  '<h2>Lo que nos preguntan en la primera llamada</h2>' +
  '<div class="faq">' +
  '<details open><summary>Ya tengo recepción, ¿para qué quiero esto?</summary><p>Precisamente por eso. Recepción está atendiendo a quien tiene delante: el teléfono, la sala, los cobros. El seguimiento de un presupuesto de hace tres semanas siempre pierde contra el paciente que está esperando en el mostrador. Esto no sustituye a nadie, hace lo que no llega a hacerse.</p></details>' +
  '<details><summary>¿Vais a escribir a mis pacientes en nombre de la clínica?</summary><p>Sí, y por eso lo apruebas tú antes. En la semana dos ves cada mensaje y lo cambias hasta que suena como tu clínica. Nada sale a un paciente real sin tu visto bueno.</p></details>' +
  '<details><summary>¿Tengo que cambiar de programa de gestión?</summary><p>No. Trabajamos con el que tengas. Si tu programa no deja sacar los datos de forma automática, te lo decimos en la llamada antes de que pagues nada.</p></details>' +
  '<details><summary>¿Cuánto cuesta?</summary><p>Depende de cuántos presupuestos pendientes tengas y de cómo salgan los datos de tu programa. Te damos el número cerrado en la llamada, antes de empezar, y no se mueve después.</p></details>' +
  '<details><summary>¿Y la protección de datos?</summary><p>Firmamos el contrato de encargado de tratamiento antes de tocar un dato. Escribimos solo a quien dio su consentimiento, los mensajes no mencionan tratamientos ni medicamentos y todos llevan la forma de darse de baja. Los datos se quedan en la Unión Europea.</p></details>' +
  '<details><summary>¿Esto le va a parecer agresivo a mis pacientes?</summary><p>Si parece agresivo, está mal hecho. El ritmo lo decides tú, se para en cuanto alguien responde y cualquiera puede pedir que no se le escriba más con una palabra. Tu reputación es el activo: no hay nada que ganar quemándola.</p></details>' +
  '<details><summary>¿Cuánto tardo en ver algo?</summary><p>Tres semanas hasta que está funcionando con pacientes reales. Los primeros números, en la semana cuatro.</p></details>' +
  '<details><summary>¿Y si quiero pararlo?</summary><p>Treinta días de aviso, sin penalización. Lo que está montado se queda a tu nombre.</p></details></div>' +

  '<div class="hero-cta" style="margin:30px 0 10px"><a class="btn btn-pri" href="#plan">Quiero el plan para mi clínica</a></div>' +
  '<p class="disc" style="margin:0">Tres clínicas al mes. No prometemos ingresos: prometemos que el seguimiento se hace y que lo vas a ver medido.</p>' +
  '<p class="note" style="margin-top:28px">Calibra Automation Studio · info@calibraautomation.com</p>'
};

/* Landing de los anuncios de Meta para academias y centros de formacion. Misma estructura de
   embudo que la de clinicas: una promesa, un solo CTA repetido, cualificacion en el formulario
   y objeciones. Sin precios (regla de la web) y sin garantia (retirada el 17-dic-2026):
   no promete matriculas ni devoluciones. El formulario no lleva JS propio:
   initLead arma el correo con las etiquetas de este mismo formulario. */
var VSL_ACADEMIAS = '/media/campus-academias.mp4#t=0.1';   // URL del video de la pagina (4:5). Vacio: la pagina sale sin video.
P['campus-academias'] = {
  t:'Campus online llave en mano para academias y centros de formación',
  d:'Montamos tu campus y subimos tu temario, tus vídeos y tus test. Entregado en dos semanas, con todo ya dentro.',
  h1:'Tu campus online, montado en dos semanas',
  sub:'Con tu temario, tus vídeos y tus test ya dentro. Lo montamos nosotros y subimos todo tu material.',
  crumb:[], landing:true,
  html:

  '<div class="strip" style="margin:0 0 30px">' +
  '<span><i></i><span>Entregado en 2 semanas</span></span>' +
  '<span><i></i><span>Fácil para tus profesores</span></span>' +
  '<span><i></i><span>Servidor y datos en la UE</span></span>' +
  '</div>' +

  (VSL_ACADEMIAS ? '<video controls playsinline preload="metadata" src="' + VSL_ACADEMIAS + '" style="display:block;width:100%;max-width:420px;aspect-ratio:4/5;border-radius:14px;margin:0 0 26px;background:#000"></video>' : '') +

  '<p class="lead"><b>Tus alumnos pagan cada mes por unas clases que luego les cuesta encontrar.</b> Las clases grabadas están repartidas entre discos duros, el ordenador de cada profesor y alguna nube. Las altas y las bajas las hace una persona a mano. Y el alumno que dejó de pagar hace dos meses sigue entrando. Te falta quien mantenga viva la plataforma.</p>' +

  '<div class="hero-cta" style="margin:26px 0 10px"><a class="btn btn-pri" href="#plan">Quiero mi campus</a></div>' +
  '<p class="disc" style="margin:0 0 8px">En la llamada te decimos para qué fecha lo tendrías funcionando.</p>' +

  '<h2>El reto es mantener vivo el campus</h2>' +
  '<p>Casi todas las academias y centros de formación que nos llaman ya han intentado esto una vez. La plataforma se montó, y a los tres meses estaba vacía.</p>' +
  '<div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">' +
  '<div class="card"><span class="k">Síntoma 01</span><h3>Las clases están en cualquier sitio menos donde el alumno las busca</h3><p>Un disco duro en secretaría, la nube de un profesor, el portátil de otro. Cuando un alumno pide la clase de hace tres semanas, alguien se pone a buscarla.</p></div>' +
  '<div class="card"><span class="k">Síntoma 02</span><h3>Quien dejó de pagar sigue entrando</h3><p>Las altas y las bajas las cruza una persona contra la hoja de cobros, cuando tiene un rato. Y ese rato suele llegar tarde.</p></div>' +
  '<div class="card"><span class="k">Síntoma 03</span><h3>A los profesores les cuesta subir las clases</h3><p>Si subir una clase son seis pasos, la clase se queda en el portátil. Así es como se muere un campus.</p></div></div>' +

  '<h2>Qué montamos</h2>' +
  '<p>Alcance cerrado, precio cerrado, dos semanas:</p>' +
  '<ul class="tick">' +
  '<li>Servidor propio para tu academia o centro y almacenamiento para el vídeo, en la Unión Europea</li>' +
  '<li>El campus en tu dominio, con tu logo y tus colores</li>' +
  '<li>Tus grupos y tus profesores creados, y una importación de tu listado de alumnos</li>' +
  '<li><b>Tu material ya dentro</b>: el temario, los vídeos y los test que ya tienes, subidos y ordenados por grupo</li>' +
  '<li>Los permisos como los quieres: cada profesor ve solo sus grupos, cada alumno ve solo lo suyo, los vídeos se ven dentro del campus y los PDF se descargan</li>' +
  '<li>Test y simulacros con corrección automática y tus reglas de puntuación</li>' +
  '<li>Tres guías rápidas con tu nombre: alumnos, profesores y secretaría</li>' +
  '<li>Dos formaciones en directo: una a secretaría y otra a los profesores</li></ul>' +

  '<h2>Y esto pasa solo, cada mes</h2>' +
  '<p>Aquí está la diferencia con contratar un alojamiento y apañarse:</p>' +
  '<div class="cards">' +
  '<div class="card"><span class="k">01</span><h3>Las clases se colocan solas</h3><p>El profesor deja la grabación en su carpeta y aparece en su grupo, con su fecha y su título. Eso es todo lo que hace.</p></div>' +
  '<div class="card"><span class="k">02</span><h3>Altas y bajas automáticas</h3><p>Manda tu hoja de cobros: quien deja de pagar pierde el acceso ese día, y el alumno nuevo entra solo, ese mismo día.</p></div>' +
  '<div class="card"><span class="k">03</span><h3>Aviso del alumno que se enfría</h3><p>Lleva tres semanas ausente y secretaría lo sabe a tiempo, antes de que se vaya.</p></div>' +
  '<div class="card"><span class="k">04</span><h3>Pregrabados y recordatorios</h3><p>Los vídeos se desbloquean semana a semana solos, y al profesor con la clase del día pendiente le llega un aviso.</p></div></div>' +

  '<div class="hero-cta" style="margin:26px 0 34px"><a class="btn btn-pri" href="#plan">Quiero mi campus</a></div>' +

  '<h2>Las dos semanas</h2>' +
  '<div class="tablewrap"><table class="tbl">' +
  '<thead><tr><th>Sem.</th><th>Qué hacemos</th><th>De ti</th></tr></thead><tbody>' +
  '<tr><td>1</td><td>Servidor, campus en tu dominio con tu logo, grupos y profesores creados, y tu listado de alumnos importado. Empezamos a subir tu material.</td><td>El dominio, el logo, el listado de alumnos y el material, en carpetas por grupo con la plantilla que te damos.</td></tr>' +
  '<tr><td>2</td><td>Terminamos de subir el material, configuramos test y permisos, formamos a secretaría y a los profesores, y abrimos a los alumnos por tandas.</td><td>45 minutos de secretaría y una sesión con los profesores.</td></tr>' +
  '</tbody></table></div>' +
  '<p class="disc">Las dos semanas cuentan desde que tenemos tu material y el acceso al dominio.</p>' +

  '<h2>Lo que puedes comprobar antes de decidir</h2>' +
  '<ul class="tick">' +
  '<li><b>Especialistas en campus para academias y centros de formación.</b> Un método cerrado de dos semanas, sobre Moodle, la plataforma que usan universidades de medio mundo. En producción hoy, con grupos reales.</li>' +
  '<li><b>Lo ves antes de que lo vea un alumno.</b> El campus arranca cerrado y se abre por tandas, cuando tú dices.</li>' +
  '<li><b>El material y los datos son tuyos.</b> Moodle es software libre: si lo dejas, te llevas una copia completa del campus y otro proveedor puede continuar.</li>' +
  '<li><b>Se cancela con 30 días de aviso</b>, cuando tú decidas.</li></ul>' +

  '<h2>Para quién es esto</h2>' +
  '<p>Funciona si tu academia o centro graba clases o reparte material, tiene al menos unos 50 alumnos y una persona en secretaría. Si das solo clases presenciales o buscas una app a medida con tu marca, te conviene otra solución y te lo diremos en la llamada.</p>' +

  '<h2 id="plan">El campus de tu academia o centro</h2>' +
  '<p>Rellena esto y te llamamos el mismo día laborable. En la llamada te damos el número cerrado y el calendario.</p>' +
  '<div style="max-width:760px"><form class="form" id="lead" novalidate data-asunto="Academia" data-origen="la landing de academias" data-gracias="/gracias-academias/" data-flujo="https://app.calibraautomation.com/api/v1/webhooks/zTVwYrNuyjkBFrlIZ1hio">' + W3F +
  '<div><label for="l-name">Nombre</label><input id="l-name" autocomplete="name" required></div>' +
  '<div><label for="l-org">Academia o centro</label><input id="l-org" autocomplete="organization" required></div>' +
  '<div><label for="l-tel">Teléfono móvil</label><input id="l-tel" type="tel" inputmode="tel" autocomplete="tel" required></div>' +
  '<div><label for="l-mail">Correo</label><input id="l-mail" type="email" inputmode="email" autocomplete="email" required></div>' +
  '<div><label for="l-alumnos">Alumnos activos, aproximadamente</label><input id="l-alumnos" type="number" inputmode="numeric" min="0" step="1" placeholder="Ej.: 300" required></div>' +
  '<div><label for="l-profes">Profesores</label><input id="l-profes" type="number" inputmode="numeric" min="0" step="1" placeholder="Ej.: 30"></div>' +
  '<div><label for="l-altas">Quién da de alta a los alumnos hoy</label><select id="l-altas" required>' +
  '<option value="">Elige una opción</option>' +
  '<option>Secretaría, a mano</option>' +
  '<option>Un profesor o el director</option>' +
  '<option>Está por montar: buscamos plataforma</option>' +
  '<option>Ya va automático</option></select></div>' +
  '<div><label for="l-when">Cuándo lo quieres funcionando</label><select id="l-when" required>' +
  '<option value="">Elige una opción</option>' +
  '<option>Cuanto antes</option>' +
  '<option>Antes de verano</option>' +
  '<option>Para septiembre</option>' +
  '<option>Todavía estoy comparando</option></select></div>' +
  '<div><label for="l-presu">Inversión inicial prevista para el campus</label><select id="l-presu" required>' +
  '<option value="">Elige una opción</option>' +
  '<option>Menos de 1.000 €</option>' +
  '<option>Entre 1.000 y 3.000 €</option>' +
  '<option>Más de 3.000 €</option>' +
  '<option>Lo estoy valorando</option></select></div>' +
  '<div class="full"><label for="l-soft">¿Tenéis ya plataforma? ¿Cuál?</label><input id="l-soft" placeholder="Ej.: Moodle, Classroom, un aula virtual del programa de gestión, ninguna…"></div>' +
  '<div class="full"><button class="btn btn-pri" type="submit" id="l-submit">Quiero mi campus</button></div>' +
  '<p class="full disc" style="margin:0">Te llamamos el mismo día laborable y te escribimos por WhatsApp a ese móvil para confirmar la solicitud y la llamada. Al enviar aceptas la <a href="#/privacidad">política de privacidad</a>.</p></form>' +
  '<div class="result" id="l-result" hidden><div class="bar"><p id="l-msg"></p>' +
  '<a class="btn btn-pri" id="l-mailto" href="#" hidden>Abrir en el correo</a></div></div></div>' +

  '<h2>Lo que nos preguntan en la primera llamada</h2>' +
  '<div class="faq">' +
  '<details open><summary>Moodle es gratis, ¿entonces qué pago?</summary><p>Es verdad, y el servidor cuesta unos pocos euros al mes. Lo que se paga es que funcione solo: que la clase del martes aparezca en su grupo, que el alumno nuevo entre el mismo día y que quien deja de pagar deje de entrar ese mismo día. Montarlo es fácil; mantenerlo vivo es el trabajo de verdad.</p></details>' +
  '<details><summary>Ya tenemos plataforma</summary><p>Mejor: la conservas. Lo que montamos encima es la parte que hoy hace una persona a mano: subir y colocar el material, dar altas y bajas, avisar. Si tu plataforma permite que entremos a hacerlo, nos vale; te lo confirmamos en la llamada, antes de cualquier pago.</p></details>' +
  '<details><summary>¿Se manejarán mis profesores?</summary><p>Sí. Es la razón número uno por la que mueren los campus, y por eso al profesor le pedimos una sola cosa: dejar la grabación en su carpeta, con el nombre acordado. El resto pasa solo. La formación son 45 minutos y la guía rápida cabe en una cara.</p></details>' +
  '<details><summary>¿Quién sube las clases?</summary><p>Nosotros, y de forma automática. Las grabaciones de cada semana las coloca un proceso.</p></details>' +
  '<details><summary>¿Cuánto cuesta?</summary><p>Depende de cuántos grupos y profesores tengas y de cuánto material acumulado haya que subir. Te damos el número cerrado en la llamada, antes de empezar, y se mantiene hasta el final.</p></details>' +
  '<details><summary>¿Cuánto material cabe?</summary><p>En el alta entran hasta 8 grupos, 300 archivos entre vídeos y PDF, y 10 test ya montados. Si tienes más, te damos el número cerrado en la llamada, antes de empezar. La cuota incluye 1 TB de vídeo y se amplía por tramos. Lo decimos claro desde el principio porque el vídeo se acumula para siempre y preferimos que lo sepas antes que sorprenderte en el mes catorce.</p></details>' +
  '<details><summary>¿De quién son los vídeos y los datos de los alumnos?</summary><p>Tuyos. Los datos se quedan en la Unión Europea, en un servidor solo para tu academia o centro, y si lo dejas te llevas una copia completa. Firmamos el contrato de encargado de tratamiento antes de tocar un dato de un alumno.</p></details>' +
  '<details><summary>¿Y si queremos dejarlo?</summary><p>Treinta días de aviso y listo. Como Moodle es software libre, te entregamos una copia completa del campus y otro proveedor puede continuar.</p></details></div>' +

  '<div class="hero-cta" style="margin:30px 0 10px"><a class="btn btn-pri" href="#plan">Quiero mi campus</a></div>' +
  '<p class="disc" style="margin:0">Prometemos el campus montado en dos semanas.</p>' +
  '<p class="note" style="margin-top:28px">Calibra Automation Studio · info@calibraautomation.com</p>'
};

/* Pagina de gracias de la landing de academias: a ella salta el formulario (data-gracias). Su
   trabajo es que la academia llegue a la llamada sabiendo que va a pasar y con el caso visto. */
var VSL_GRACIAS = '/media/gracias-academias.mp4#t=0.1';   // URL del video corto de gracias (4:5). Vacio: la pagina sale sin video.
var VSL_RECORRIDO = '/media/recorrido-campus.mp4#t=0.1'; // URL del recorrido del campus por dentro (4:5). Vacio: no sale ni su titulo.
var VSL_DUDAS = '/media/campus-dudas.mp4#t=0.1';           // las tres dudas, en quince segundos (4:5)
P['gracias-academias'] = {
  t:'Solicitud recibida',
  d:'Hemos recibido tu solicitud. Te llamamos hoy.',
  h1:'Solicitud recibida. Te llamamos hoy.',
  sub:'Si nos escribes fuera de horario, te llamamos el siguiente día laborable a primera hora. Mientras tanto, aquí tienes todo lo que vas a ver en la llamada.',
  crumb:[], landing:true, noindex:true,
  html:
  sellos(['Entregado en 2 semanas', 'Tu material ya dentro', 'Servidor y datos en la UE']) +
  video(VSL_GRACIAS) +
  fichas([
    ['Hoy · 3 minutos', 'Una llamada corta', 'Confirmamos que el campus encaja con tu academia o centro y fijamos la llamada larga para el día que te venga bien.'],
    ['Antes de la llamada', 'Lo ves por dentro', 'En esta página tienes el campus en vídeo, lo que incluye y las dudas más habituales.'],
    ['La llamada · 30 a 45 minutos', 'Precio, fecha y hueco', 'Sales con el precio cerrado, la fecha de entrega y tu hueco reservado.'],
    ['Después · 2 semanas', 'Tu campus, abierto', 'Lo montamos, subimos tu material, formamos a tu equipo y abrimos a tus alumnos por tandas.']]) +

  '<h2>El campus por dentro</h2>' +
  '<p>Un minuto para ver lo que tendrán tus alumnos, tus profesores y tu secretaría: los grupos, los temas, las clases y los test.</p>' +
  video(VSL_RECORRIDO) +

  '<h2>Lo que te encuentras el primer día</h2>' +
  lista(['Servidor propio para tu academia o centro, con el vídeo guardado en la Unión Europea',
    'El campus en tu dominio, con tu logo y tus colores',
    'Tus grupos, tus profesores y tus alumnos ya creados',
    '<b>Tu temario, tus vídeos y tus test ya dentro</b>, ordenados por grupo y por tema',
    'Cada profesor ve sus grupos y cada alumno ve lo suyo',
    'Test y simulacros que se corrigen solos, con tus reglas de puntuación',
    'Tres guías rápidas con tu nombre: alumnos, profesores y secretaría',
    'Dos formaciones en directo, una a secretaría y otra a los profesores']) +

  '<h2>Lo que pasa solo, cada mes</h2>' +
  '<p>Un campus se mantiene vivo cuando el trabajo de cada semana se hace solo.</p>' +
  fichas([
    ['01', 'Las clases se colocan en su sitio', 'El profesor deja la grabación en su carpeta y aparece en su grupo, con su fecha y su título.'],
    ['02', 'Altas y bajas al día', 'Manda tu hoja de cobros: el alumno nuevo entra ese mismo día y quien deja de pagar pierde el acceso.'],
    ['03', 'Aviso del alumno que se enfría', 'Secretaría sabe a tiempo quién lleva semanas sin entrar y puede llamarle.'],
    ['04', 'Un vídeo nuevo cada semana', 'Los grupos pregrabados se abren solos, semana a semana, al ritmo que tú marques.']]) +

  '<h2>Las dos semanas, paso a paso</h2>' +
  '<div class="tablewrap"><table class="tbl"><thead><tr><th>Sem.</th><th>Qué hacemos</th><th>De ti</th></tr></thead><tbody>' +
  '<tr><td>1</td><td>Servidor, campus en tu dominio con tu logo, grupos y profesores creados, y tu listado de alumnos importado. Empezamos a subir tu material.</td><td>El dominio, el logo, el listado de alumnos y el material, en carpetas por grupo con la plantilla que te damos.</td></tr>' +
  '<tr><td>2</td><td>Terminamos de subir el material, configuramos test y permisos, formamos a secretaría y a los profesores, y abrimos a los alumnos por tandas.</td><td>45 minutos de secretaría y una sesión con los profesores.</td></tr>' +
  '</tbody></table></div><p class="disc">Las dos semanas cuentan desde que tenemos tu material y el acceso al dominio.</p>' +

  '<h2>Lo que puedes comprobar antes de decidir</h2>' +
  lista(['<b>Especialistas en campus para academias y centros de formación.</b> Un método cerrado de dos semanas, sobre Moodle, la plataforma que usan universidades de medio mundo.',
    '<b>En producción hoy, con grupos reales</b>: con sus vídeos, su temario y sus test ya dentro.',
    '<b>Lo ves tú antes que tus alumnos.</b> El campus arranca cerrado y se abre por tandas, cuando tú dices.',
    '<b>El material y los datos son tuyos.</b> Moodle es software libre: te llevas una copia completa del campus cuando la pidas.']) +

  '<h2>Por qué se vacían los campus, y cómo lo resolvemos</h2>' +
  '<p>Muchas academias ya lo han intentado una vez. Esto es lo que cambia.</p>' +
  compara('Lo habitual', 'Con Calibra', [
    ['El material', 'Repartido entre discos duros, nubes y correos', 'Subido y ordenado por nosotros antes de abrir'],
    ['Los profesores', 'Seis pasos para subir una clase', 'Dejan la grabación en su carpeta'],
    ['Las altas y las bajas', 'Una persona las cruza a mano cuando puede', 'Salen de tu hoja de cobros'],
    ['El alumno que se va', 'Se sabe cuando ya se ha dado de baja', 'Secretaría recibe el aviso a tiempo'],
    ['El soporte', 'Cada uno se apaña', 'Secretaría nos escribe y lo resolvemos']]) +

  '<h2>Las tres dudas de siempre, resueltas</h2>' +
  '<p>«Ya tengo plataforma», «a mis profesores les va a costar» y «me falta tiempo para ordenar el material». La respuesta, en quince segundos.</p>' +
  video(VSL_DUDAS) +

  '<h2>Ve adelantando</h2>' +
  '<p>Las dos semanas empiezan a contar el día que recibimos tu material. Esta plantilla te dice cómo dejarlo: una carpeta por grupo, otra por tema, y dentro el temario, las clases y los test. Lo que tengas ahora nos vale, y te decimos qué falta.</p>' +
  descarga('plantilla-carpetas-campus.zip', 'Descargar la plantilla de carpetas') +

  '<h2>Qué vemos en la llamada larga</h2>' +
  '<p>Si alguien más decide contigo, que se conecte también.</p>' +
  fichas([
    ['Primero', 'Cómo trabajáis hoy', 'Grupos, profesores, quién da las altas y dónde está guardado el material.'],
    ['Después', 'Tu campus, en pantalla', 'Te lo enseñamos funcionando y vemos cómo quedarían tus grupos.'],
    ['Al final', 'El precio y el calendario', 'El número cerrado, la fecha de entrega y lo que necesitamos de ti.']]) +

  '<h2>Preguntas que nos hacen antes de la llamada</h2>' +
  preguntas([
    ['¿Se manejarán mis profesores?', 'Sí. Al profesor le pedimos una sola cosa: dejar la grabación en su carpeta. La formación son 45 minutos y la guía rápida cabe en una cara.'],
    ['Ya tenemos plataforma, ¿la perdemos?', 'La conservas si te sirve. Lo que montamos encima es la parte que hoy hace una persona a mano: subir y colocar el material, dar altas y bajas, y avisar. Lo vemos en la llamada.'],
    ['¿Quién sube las clases?', 'Nosotros subimos todo lo que ya tienes. Las grabaciones de cada semana las coloca un proceso automático.'],
    ['¿Cuánto material entra?', 'Hasta 8 grupos, 300 archivos entre vídeos y PDF, y 10 test ya montados. La cuota incluye 1 TB de vídeo y se amplía por tramos. Si tienes más, te damos el número cerrado en la llamada.'],
    ['¿Dónde se guardan los datos de los alumnos?', 'En la Unión Europea, en un servidor solo para tu academia o centro. Firmamos el contrato de encargado de tratamiento antes de tocar un dato.'],
    ['¿Y si algún día queremos dejarlo?', 'Treinta días de aviso y te entregamos una copia completa del campus, para que otro proveedor pueda continuar.']]) +
  otraHora('del campus') + PIE
};

/* ---------- Landings de los productos 2 y 4: asistente de web y correo, y desarrollo a medida ----------
   Mismo embudo que la de academias. Los tres campos comunes, los desplegables y las preguntas se arman
   con estas funciones; el vídeo sale cuando se rellena su URL. */
var FLUJO_PRODUCTOS = 'https://app.calibraautomation.com/api/v1/webhooks/MsY2wFkInpgUQPqAVcg63';   // flujo «Productos · Solicitud» de Calibra
function video(src){ return src ? '<video controls playsinline preload="metadata" src="' + src + '" style="display:block;width:100%;max-width:420px;aspect-ratio:4/5;border-radius:14px;margin:0 0 26px;background:#000"></video>' : ''; }
function sellos(a){ return '<div class="strip" style="margin:0 0 30px">' + a.map(function(t){ return '<span><i></i><span>' + t + '</span></span>'; }).join('') + '</div>'; }
function fichas(a){ return '<div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">' + a.map(function(c){ return '<div class="card"><span class="k">' + c[0] + '</span><h3>' + c[1] + '</h3><p>' + c[2] + '</p></div>'; }).join('') + '</div>'; }
function lista(a){ return '<ul class="tick"><li>' + a.join('</li><li>') + '</li></ul>'; }
function preguntas(a){ return '<div class="faq">' + a.map(function(q, i){ return '<details' + (i ? '' : ' open') + '><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div>'; }
function boton(t){ return '<div class="hero-cta" style="margin:26px 0 34px"><a class="btn btn-pri" href="#plan">' + t + '</a></div>'; }
function compara(a, b, filas){ return '<div class="tablewrap"><table class="tbl"><thead><tr><th></th><th>' + a + '</th><th>' + b + '</th></tr></thead><tbody>' + filas.map(function(f){ return '<tr><td><b>' + f[0] + '</b></td><td>' + f[1] + '</td><td>' + f[2] + '</td></tr>'; }).join('') + '</tbody></table></div>'; }
function descarga(archivo, texto){ return '<div class="hero-cta" style="margin:22px 0 10px"><a class="btn btn-pri" href="/marca/' + archivo + '" download>' + texto + '</a></div>'; }
function otraHora(que){ return '<h2>¿Te viene mejor otra hora?</h2><p>Escríbenos por WhatsApp al 605&nbsp;039&nbsp;300 y dinos cuándo te llamamos. También puedes escribir a info@calibraautomation.com.</p><div class="hero-cta"><a class="btn btn-pri" href="https://wa.me/34605039300?text=' + encodeURIComponent('Hola, he enviado la solicitud ' + que + '. ¿Podemos hablar en otro momento?') + '" target="_blank" rel="noopener">Escribir por WhatsApp</a></div>'; }
function elige(id, label, ops){ return '<div><label for="' + id + '">' + label + '</label><select id="' + id + '" required><option value="">Elige una opción</option><option>' + ops.join('</option><option>') + '</option></select></div>'; }
function solicitud(o){
  return '<div style="max-width:760px"><form class="form" id="lead" novalidate data-asunto="' + o.asunto + '" data-origen="' + o.origen + '" data-gracias="' + o.gracias + '" data-flujo="' + FLUJO_PRODUCTOS + '">' + W3F +
    '<div><label for="l-name">Nombre</label><input id="l-name" autocomplete="name" required></div>' +
    '<div><label for="l-org">' + o.empresa + '</label><input id="l-org" autocomplete="organization" required></div>' +
    '<div><label for="l-tel">Teléfono móvil</label><input id="l-tel" type="tel" inputmode="tel" autocomplete="tel" required></div>' +
    '<div><label for="l-mail">Correo</label><input id="l-mail" type="email" inputmode="email" autocomplete="email" required></div>' +
    o.campos +
    '<div class="full"><button class="btn btn-pri" type="submit" id="l-submit">' + o.boton + '</button></div>' +
    '<p class="full disc" style="margin:0">Te llamamos el mismo día laborable y te escribimos por WhatsApp a ese móvil para confirmar la solicitud y la llamada. Al enviar aceptas la <a href="#/privacidad">política de privacidad</a>.</p></form>' +
    '<div class="result" id="l-result" hidden><div class="bar"><p id="l-msg"></p><a class="btn btn-pri" id="l-mailto" href="#" hidden>Abrir en el correo</a></div></div></div>';
}
var PIE = '<p class="note" style="margin-top:28px">Calibra Automation Studio · info@calibraautomation.com</p>';

var VSL_ASISTENTE = '/media/asistente-pagina.mp4#t=0.1', VSL_GRACIAS_ASISTENTE = '/media/gracias-asistente.mp4#t=0.1', VSL_COMO_ASISTENTE = '/media/como-asistente.mp4#t=0.1';
P['asistente-despachos'] = {
  t:'Asistente de web y correo para despachos y asesorías',
  d:'Un asistente contesta en tu web y deja los correos respondidos con tus cartas y tus documentos. Lo repetido sale solo y lo delicado lo apruebas tú.',
  h1:'Cada consulta que entra en tu despacho, con la respuesta ya escrita',
  sub:'Un asistente contesta en tu web y deja los correos respondidos con tus cartas y tus documentos. Lo repetido sale solo y lo delicado lo apruebas tú con un clic.',
  crumb:[], landing:true,
  html:
  sellos(['Con tus cartas y tus documentos', 'Tú apruebas lo delicado', 'Datos en la Unión Europea']) +
  video(VSL_ASISTENTE) +
  '<p class="lead"><b>A tu despacho llegan cada día las mismas preguntas:</b> qué documentación hace falta, cuánto tarda, cómo se pide cita. Las contesta un abogado entre un cliente y otro, o esperan a mañana. Quien pregunta suele escribir a varios despachos a la vez.</p>' +
  '<div class="hero-cta" style="margin:26px 0 10px"><a class="btn btn-pri" href="#plan">Quiero mi asistente</a></div>' +
  '<p class="disc" style="margin:0 0 8px">Funcionando en 7 días laborables desde que tenemos tus cartas y los accesos.</p>' +

  '<h2>El reto es contestar a todos y seguir con los expedientes</h2>' +
  '<p>El trabajo que se cobra es el del expediente. El correo de consultas se lleva las horas de en medio.</p>' +
  fichas([
    ['Síntoma 01', 'Las mismas preguntas, contestadas a mano cada día', 'La documentación para una nacionalidad, los pasos de una segunda oportunidad, cómo darse de alta de autónomo. La respuesta ya está escrita en algún correo antiguo: alguien la busca, la copia y la adapta.'],
    ['Síntoma 02', 'La consulta de las ocho de la tarde espera a mañana', 'El formulario de la web entra fuera de horario. Cuando se contesta, esa persona puede haber hablado ya con otro despacho.'],
    ['Síntoma 03', 'En el buzón general se mezcla todo', 'Consultas, clientes, proveedores y publicidad entran por el mismo sitio. Cuesta saber qué está contestado y quién lo contestó.']]) +

  '<h2>Qué montamos</h2><p>Alcance cerrado y precio cerrado:</p>' +
  lista(['Un asistente en tu web que contesta a cualquier hora con la información de tu despacho y recoge los datos de quien pregunta',
    'La respuesta preparada para cada consulta que entra por correo, con tus cartas tipo y tus documentos adjuntos',
    'Un panel para aprobar, corregir y enviar con un clic, desde tu propia dirección de correo',
    '<b>Tus cartas tipo, una por servicio</b>, y tus documentos ya cargados',
    'El hilo de cada conversación a la vista y el registro de quién contestó cada correo',
    'Una formación en directo para tu equipo']) +

  '<h2>Y esto pasa solo, cada día</h2>' +
  fichas([
    ['01', 'La carta de información sale sola', 'Alguien pide información de un servicio y recibe tu carta de ese servicio, con sus documentos, en el momento.'],
    ['02', 'Las preguntas de siempre se contestan solas en tu web', 'Horario, dirección, documentación y cómo pedir cita, a cualquier hora.'],
    ['03', 'Lo delicado te espera con la respuesta escrita', 'El caso concreto de una persona, los honorarios a medida y las quejas llegan al panel ya redactados. Tú revisas y envías.'],
    ['04', 'El asistente de la web te pasa la conversación', 'Informa de tus servicios y, cuando la persona quiere hablar de su caso, recoge sus datos y te avisa.']]) +
  boton('Quiero mi asistente') +

  '<h2>Lo que puedes comprobar antes de decidir</h2>' +
  lista(['<b>Funciona hoy en ENSAL</b>, academia de oposiciones y escuela de negocios: el asistente contesta en su web y el panel prepara las respuestas a las consultas de información.',
    '<b>El asistente se presenta como inteligencia artificial e informa.</b> La valoración de cada caso es siempre de tu despacho.',
    '<b>Solo sale solo lo que tú has aprobado antes:</b> la carta que has escrito tú.',
    '<b>Los datos se quedan en la Unión Europea</b> y firmamos el contrato de encargado de tratamiento antes de conectar el buzón.',
    '<b>Se cancela con 30 días de aviso</b>, cuando tú decidas.']) +

  '<h2>Para quién es esto</h2>' +
  '<p>Funciona si tu despacho o asesoría recibe cada día consultas de posibles clientes por la web y por correo, y hoy las contesta alguien del equipo a mano. Si casi todo tu trabajo llega por recomendación y por teléfono, te conviene otra solución y te lo decimos en la llamada.</p>' +

  '<h2 id="plan">El asistente de tu despacho</h2>' +
  '<p>Rellena esto y te llamamos el mismo día laborable. En la llamada te damos el número cerrado y la fecha.</p>' +
  solicitud({ asunto:'Asistente', origen:'la landing del asistente', gracias:'/gracias-asistente/', empresa:'Despacho o asesoría', boton:'Quiero mi asistente', campos:
    elige('l-tipo', 'Qué sois', ['Despacho de abogados', 'Asesoría o gestoría', 'Las dos cosas', 'Otro negocio']) +
    elige('l-consultas', 'Consultas nuevas a la semana, aproximadamente', ['Menos de 10', 'Entre 10 y 30', 'Entre 30 y 100', 'Más de 100']) +
    elige('l-quien', 'Quién las contesta hoy', ['Un abogado o asesor', 'Una persona de administración', 'Quien puede, según el día', 'Ya va automático']) +
    elige('l-when', 'Cuándo lo quieres funcionando', ['Cuanto antes', 'En uno o dos meses', 'Más adelante', 'Todavía estoy comparando']) +
    elige('l-presu', 'Inversión inicial prevista', ['Menos de 1.000 €', 'Entre 1.000 y 3.000 €', 'Más de 3.000 €', 'Lo estoy valorando']) +
    '<div><label for="l-web">Dirección de vuestra web</label><input id="l-web" inputmode="url" placeholder="Ej.: tudespacho.es"></div>' }) +

  '<h2>Lo que nos preguntan en la primera llamada</h2>' +
  preguntas([
    ['¿Contesta solo o lo reviso yo?', 'Las dos cosas. Tu carta de información sale sola, porque la has escrito tú antes. Todo lo demás te espera en el panel con la respuesta escrita y sale cuando tú la apruebas.'],
    ['¿Puede dar asesoramiento jurídico?', 'El asistente informa de tus servicios, de la documentación y de los pasos. La valoración de cada caso es siempre de tu despacho: cuando alguien la pide, el asistente te pasa la conversación.'],
    ['¿Cuánto tardáis?', '7 días laborables, desde que tenemos tus cartas, tus documentos y los accesos a tu web y a tu buzón. En la llamada te damos la fecha.'],
    ['¿Suena a mi despacho?', 'Sí. Escribe con tus cartas, tu saludo y tu firma, y adjunta tus documentos. Las respuestas salen desde tu dirección de correo.'],
    ['¿Qué pasa con los datos y el secreto profesional?', 'Los datos se quedan en la Unión Europea y firmamos el contrato de encargado de tratamiento antes de conectar el buzón.'],
    ['¿Hay que cambiar de correo o de web?', 'Sigues con tu correo y con tu web. El asistente se instala en tu web y tu buzón nos reenvía una copia de lo que entra.'],
    ['¿También atiende WhatsApp?', 'Sí, como ampliación. Empezamos por la web y el correo, y lo añadimos cuando lo necesites.'],
    ['¿Cuánto cuesta?', 'Un alta y una cuota mensual, las dos cerradas. Te damos el número en la llamada, antes de empezar, y se mantiene hasta el final.'],
    ['¿Y si queremos dejarlo?', 'Treinta días de aviso y listo. Tus cartas, tus documentos y tu historial de correos son tuyos y te los llevas.']]) +
  boton('Quiero mi asistente') + PIE
};
P['gracias-asistente'] = {
  t:'Solicitud del asistente recibida',
  d:'Hemos recibido tu solicitud del asistente. Te llamamos hoy.',
  h1:'Solicitud recibida. Te llamamos hoy.',
  sub:'Si nos escribes fuera de horario, te llamamos el siguiente día laborable a primera hora. Mientras tanto, aquí tienes todo lo que vas a ver en la llamada.',
  crumb:[], landing:true, noindex:true,
  html:
  sellos(['Funcionando en 7 días laborables', 'Tú apruebas lo delicado', 'Datos en la Unión Europea']) +
  video(VSL_GRACIAS_ASISTENTE) +
  fichas([
    ['Hoy · 3 minutos', 'Una llamada corta', 'Confirmamos que el asistente encaja con tu despacho y fijamos la llamada larga para el día que te venga bien.'],
    ['Antes de la llamada', 'Lo ves trabajar', 'En esta página tienes el asistente en vídeo, un caso real y las dudas más habituales.'],
    ['La llamada · 30 a 45 minutos', 'Precio, fecha y hueco', 'Sales con el precio cerrado, la fecha de entrega y tu hueco reservado.'],
    ['Después · 7 días laborables', 'Tu asistente, en marcha', 'Cargamos tus cartas, lo conectamos a tu web y a tu correo, y formamos a tu equipo.']]) +

  '<h2>Así trabaja el asistente</h2>' +
  '<p>Cuarenta y ocho segundos: qué pasa hoy con una consulta que entra a las ocho de la tarde y qué pasa cuando el asistente se encarga.</p>' +
  video(VSL_COMO_ASISTENTE) +

  '<h2>Lo que tendrás funcionando</h2>' +
  lista(['Un asistente en tu web que contesta a cualquier hora con la información de tu despacho y recoge los datos de quien pregunta',
    'La respuesta preparada para cada consulta que entra por correo, con tus cartas y tus documentos adjuntos',
    'Un panel para aprobar, corregir y enviar con un clic, desde tu propia dirección de correo',
    '<b>Tus cartas tipo, una por servicio</b>, ya cargadas',
    'El hilo de cada conversación a la vista y el registro de quién contestó cada correo',
    'Una formación en directo para tu equipo']) +

  '<h2>Un día con el asistente</h2>' +
  '<p>Un ejemplo de cómo se reparte el trabajo en un despacho.</p>' +
  fichas([
    ['09:00', 'Abres el panel', 'Las consultas de la noche ya tienen su respuesta escrita. Las lees, corriges lo que quieras y salen con un clic.'],
    ['12:30', 'Piden información de un servicio', 'Tu carta de ese servicio sale sola, con sus documentos, en el momento.'],
    ['17:00', 'Llega un caso delicado', 'Te espera en el panel, ya redactado. La valoración la haces tú.'],
    ['20:14', 'Alguien escribe en tu web', 'El asistente le contesta, recoge sus datos y te avisa.']]) +

  '<h2>Lo que cambia en tu despacho</h2>' +
  compara('Hoy', 'Con el asistente', [
    ['Fuera de horario', 'La consulta espera a mañana', 'Tiene respuesta en el momento'],
    ['Las preguntas repetidas', 'Se busca un correo antiguo, se copia y se adapta', 'Sale tu carta, con sus documentos'],
    ['El caso concreto', 'Se redacta desde cero', 'Te espera escrito y tú decides'],
    ['El buzón general', 'Cuesta saber qué está contestado', 'Cada consulta con su estado y quién la contestó'],
    ['Quien escribe a varios despachos', 'Habla con el primero que contesta', 'El primero puedes ser tú']]) +

  '<h2>Un caso real: ENSAL</h2>' +
  '<p>Academia de oposiciones y escuela de negocios. Recibe consultas de información cada día y las atiende con este mismo asistente.</p>' +
  lista(['<b>En su web</b>, el asistente contesta sobre sus programas y recoge los datos de quien pregunta.',
    '<b>En su correo</b>, cada consulta aparece en el panel con la respuesta escrita y su carta adjunta.',
    '<b>En su equipo</b>, una persona revisa, corrige si hace falta y envía.']) +

  '<h2>De tus cartas a funcionando, en 7 días laborables</h2>' +
  fichas([
    ['01', 'Nos das tus cartas y los accesos', 'Las cartas que más envías, los documentos que adjuntas, tu web y tu buzón de consultas.'],
    ['02', 'Lo cargamos y lo probamos contigo', 'Ves cómo contesta con preguntas de verdad y ajustamos el tono hasta que suene a tu despacho.'],
    ['03', 'Formamos a tu equipo y se enciende', 'Una sesión en directo con quien vaya a usar el panel, y empieza a trabajar.']]) +

  '<h2>Tus datos y el secreto profesional</h2>' +
  lista(['<b>Los datos se quedan en la Unión Europea</b> y firmamos el contrato de encargado de tratamiento antes de conectar el buzón.',
    '<b>El asistente se presenta como inteligencia artificial e informa.</b> La valoración de cada caso es siempre de tu despacho.',
    '<b>Sale solo lo que tú has aprobado antes:</b> la carta que has escrito tú.',
    '<b>Se cancela con 30 días de aviso</b> y te llevas tus cartas, tus documentos y tu historial.']) +

  '<h2>Ve adelantando</h2>' +
  '<p>Los 7 días empiezan a contar cuando tenemos tus cartas y los accesos. Esta lista te dice qué reunir. Lo que tengas ahora nos vale: con las cartas que más envías ya podemos empezar.</p>' +
  descarga('preparar-asistente.pdf', 'Descargar la lista para prepararlo') +

  '<h2>Qué vemos en la llamada larga</h2>' +
  '<p>Si alguien más decide contigo, que se conecte también.</p>' +
  fichas([
    ['Primero', 'Las consultas que recibís', 'Cuántas entran, por dónde, quién las contesta y cuáles se repiten.'],
    ['Después', 'El asistente, en pantalla', 'Te enseñamos el panel y cómo quedaría con vuestras cartas.'],
    ['Al final', 'El precio y la fecha', 'El número cerrado, el día de entrega y lo que necesitamos de ti.']]) +

  '<h2>Preguntas que nos hacen antes de la llamada</h2>' +
  preguntas([
    ['¿Contesta solo o lo reviso yo?', 'Las dos cosas. Tu carta de información sale sola, porque la has escrito tú antes. Todo lo demás te espera en el panel con la respuesta escrita y sale cuando tú la apruebas.'],
    ['¿Suena a mi despacho?', 'Sí. Escribe con tus cartas, tu saludo y tu firma, y las respuestas salen desde tu dirección de correo.'],
    ['¿Hay que cambiar de correo o de web?', 'Sigues con tu correo y con tu web. El asistente se instala en tu web y tu buzón nos reenvía una copia de lo que entra.'],
    ['¿Puede dar asesoramiento jurídico?', 'Informa de tus servicios, de la documentación y de los pasos. Cuando alguien pide que valores su caso, te pasa la conversación.'],
    ['¿También atiende WhatsApp?', 'Sí, como ampliación. Empezamos por la web y el correo, y lo añadimos cuando lo necesites.'],
    ['¿Y si cambian nuestros servicios?', 'Nos pasas la carta nueva y el asistente empieza a usarla.']]) +
  otraHora('del asistente') + PIE
};

/* Sin un solo precio en toda la página, tampoco en el formulario: todo va bajo presupuesto (decisión del 22-dic-2026). */
var VSL_DESARROLLO = '/media/desarrollo-pagina.mp4#t=0.1', VSL_GRACIAS_DESARROLLO = '/media/gracias-desarrollo.mp4#t=0.1', VSL_COMO_DESARROLLO = '/media/como-desarrollo.mp4#t=0.1';
P['desarrollo-a-medida'] = {
  t:'Desarrollo de software e IA a medida para empresas y autónomos',
  d:'Un equipo externo que diseña, construye y mantiene tu software. Mucho más barato que un programador en plantilla, por entregas y con plazos muy cortos.',
  h1:'Tu equipo de desarrollo e inteligencia artificial, sin ampliar plantilla',
  sub:'Un equipo externo que diseña, construye y mantiene tu software. Mucho más barato que un programador en plantilla, por entregas y con plazos muy cortos.',
  crumb:[], landing:true,
  html:
  sellos(['Entregas de 7 a 10 días laborables', 'Presupuesto cerrado antes de empezar', 'El código es tuyo']) +
  video(VSL_DESARROLLO) +
  '<p class="lead"><b>Tener programadores en plantilla es caro.</b> Al sueldo se suman las cotizaciones, la selección, el equipo y los meses de menos trabajo. Con un equipo externo de desarrollo pagas solo lo que encargas, y te sale mucho más barato. Tú nos dices qué necesitas y nosotros lo entregamos funcionando.</p>' +
  '<div class="hero-cta" style="margin:26px 0 10px"><a class="btn btn-pri" href="#plan">Pedir presupuesto</a></div>' +
  '<p class="disc" style="margin:0 0 8px">Te llamamos el mismo día laborable.</p>' +

  '<h2>Tu negocio avanza a la velocidad de sus herramientas</h2>' +
  fichas([
    ['01', 'El trabajo vive en hojas de cálculo, correos y WhatsApp', 'Cada dato se copia tres veces y solo una persona sabe dónde está todo.'],
    ['02', 'Pagas programas que hacen la mitad de lo que necesitas', 'La otra mitad la hace tu equipo a mano.'],
    ['03', 'La IA ya está cambiando tu sector', 'Quien la pone a trabajar primero responde antes y dedica las horas a vender.']]) +

  '<h2>Qué desarrollamos</h2>' +
  lista(['<b>Programas de gestión a tu medida</b>: clientes, pedidos, partes de trabajo, facturación y paneles',
    '<b>Aplicaciones web y portales</b> para tus clientes o tu equipo',
    '<b>Inteligencia artificial conectada a tus datos</b>: asistentes, lectura de documentos y respuestas preparadas',
    '<b>Automatizaciones</b> que quitan trabajo manual',
    '<b>Conexión entre los programas</b> que ya usas',
    '<b>Mantenimiento y mejoras</b>, también de lo que ya tienes']) +

  '<h2>Un equipo externo sale mucho más barato que una plantilla</h2>' +
  '<p>Tienes a un equipo completo trabajando en lo tuyo y pagas por cada entrega.</p>' +
  '<div class="tablewrap"><table class="tbl"><thead><tr><th></th><th>Programador en plantilla</th><th>Equipo externo de Calibra</th></tr></thead><tbody>' +
  [['Qué pagas', 'Sueldo, cotizaciones y equipo, todos los meses', 'Las entregas que encargas'],
   ['Para empezar', 'Selección, contrato y adaptación', 'Una llamada y un presupuesto'],
   ['Conocimientos', 'Los de una persona', 'Desarrollo, diseño, IA y automatización'],
   ['Cuando hay menos trabajo', 'El sueldo sigue', 'Paras y retomas con la siguiente entrega'],
   ['Mantenimiento', 'Dentro de su jornada', 'Una cuota mensual ajustada']].map(function(f){ return '<tr><td><b>' + f[0] + '</b></td><td>' + f[1] + '</td><td>' + f[2] + '</td></tr>'; }).join('') +
  '</tbody></table></div>' +

  '<h2>Trabajamos por entregas, con plazos muy cortos</h2>' +
  fichas([
    ['01', 'Nos cuentas qué necesitas', 'Una llamada para entender tu negocio y lo que quieres resolver.'],
    ['02', 'Recibes tu presupuesto por entregas', 'Qué incluye cada una, en qué orden, en qué fecha y con el precio cerrado.'],
    ['03', 'Entregamos', 'En 7 a 10 días laborables tienes la primera entrega y ya la puedes usar. Después viene la siguiente.'],
    ['04', 'Lo mantenemos', 'Vigilancia, copias, arreglos y mejoras, con una cuota mensual a tu medida.']]) +
  boton('Pedir presupuesto') +

  '<h2>Por qué salen mal tantos desarrollos a medida</h2>' +
  '<p>Son siempre los mismos fallos. Hemos montado nuestra forma de trabajar para resolverlos uno a uno.</p>' +
  '<div class="tablewrap"><table class="tbl"><thead><tr><th></th><th>Lo habitual</th><th>Con Calibra</th></tr></thead><tbody>' +
  [['El precio', 'Se presupuesta por horas y la factura final es una sorpresa', 'Precio cerrado por entrega, antes de empezar'],
   ['El plazo', 'Meses esperando y fechas que se mueven', 'Una entrega cada 7 a 10 días laborables'],
   ['El encargo', 'Se empieza a programar sin entender el negocio y hay que rehacerlo', 'Primero el análisis y el diseño, dentro de la primera entrega'],
   ['El resultado', 'Lo ves al final, cuando ya está todo pagado', 'Pruebas cada entrega con tus datos y decides la siguiente'],
   ['Los cambios', 'Cada idea nueva desordena el proyecto', 'Entran en la siguiente entrega, con su precio y su fecha'],
   ['El equipo', 'El programa llega y la gente sigue con su hoja de cálculo', 'Guía de uso y acompañamiento al empezar'],
   ['La propiedad', 'El código y las claves se los queda el proveedor', 'El código, los datos y los accesos son tuyos'],
   ['Después', 'Algo se rompe y el proveedor ha desaparecido', 'Mantenimiento con vigilancia, copias, arreglos y mejoras']].map(function(f){ return '<tr><td><b>' + f[0] + '</b></td><td>' + f[1] + '</td><td>' + f[2] + '</td></tr>'; }).join('') +
  '</tbody></table></div>' +

  '<h2>El trabajo, bien hecho desde el principio</h2>' +
  '<p>Lo barato sale caro: un desarrollo mal hecho se paga dos veces, cuando se hace y cuando se rehace. Cada entrega nuestra lleva esto:</p>' +
  lista(['<b>Alcance por escrito</b> antes de construir cada entrega.', '<b>Pruebas con tus datos</b>, incluidos los casos raros del día a día.', '<b>Tus datos en la Unión Europea</b>, siempre a tu nombre.', '<b>Preparado para crecer</b>: cada entrega se apoya en la anterior.']) +

  '<h2>Para quién es</h2>' +
  '<p>Para autónomos y empresas de cualquier sector que quieren desarrollo profesional y prefieren subcontratarlo: porque el trabajo va por temporadas, porque quieren a alguien que lo mantenga o porque quieren poner la IA a trabajar en su negocio.</p>' +

  '<h2 id="plan">Cuéntanos qué necesitas</h2>' +
  '<p>Te llamamos el mismo día laborable y preparamos tu presupuesto.</p>' +
  solicitud({ asunto:'Desarrollo a medida', origen:'la landing de desarrollo a medida', gracias:'/gracias-desarrollo/', empresa:'Empresa o actividad', boton:'Pedir presupuesto', campos:
    elige('l-tamano', 'Cuántos sois', ['Solo yo', 'De 2 a 10', 'De 11 a 50', 'Más de 50']) +
    elige('l-que', 'Qué necesitas', ['Un programa a medida', 'Una aplicación o portal', 'Inteligencia artificial', 'Automatizar tareas', 'Mantener o mejorar lo que ya tengo', 'Todavía lo estoy pensando']) +
    elige('l-when', 'Cuándo lo quieres', ['Cuanto antes', 'En uno o dos meses', 'Más adelante']) +
    '<div class="full"><label for="l-detalle">Cuéntanoslo en dos líneas</label><textarea id="l-detalle" rows="3" required></textarea></div>' }) +

  '<h2>Preguntas frecuentes</h2>' +
  preguntas([
    ['¿Cuánto cuesta?', 'Depende de lo que necesites, y lo sabes antes de empezar: te damos un presupuesto cerrado, entrega por entrega.'],
    ['¿Por qué sale más barato que un programador en plantilla?', 'Porque pagas el trabajo hecho. En plantilla pagas doce meses de sueldo y cotizaciones, haya proyecto o no, y una sola persona rara vez cubre diseño, desarrollo e IA.'],
    ['¿El presupuesto tiene compromiso?', 'Es gratuito y decides tú. Puedes encargar la primera entrega y seguir cuando la veas funcionando.'],
    ['¿Cuánto tardáis?', 'Cada entrega llega en 7 a 10 días laborables desde que tenemos lo necesario para empezarla. Cuántas hacen falta lo ves en tu presupuesto.'],
    ['¿De quién es el código?', 'Tuyo. El código, los datos y los accesos son de tu empresa.'],
    ['¿Qué pasa cuando termináis?', 'Tú eliges: lo mantenemos con una cuota mensual o te lo entregamos con su guía para que lo lleve quien quieras.'],
    ['¿Podéis seguir con algo que ya tenemos?', 'Sí. Lo revisamos primero y te decimos qué se aprovecha.'],
    ['¿Necesito saber de tecnología?', 'Con que nos cuentes cómo trabajas es suficiente. Del resto nos encargamos nosotros.']]) +
  boton('Pedir presupuesto') + PIE
};
P['gracias-desarrollo'] = {
  t:'Solicitud de presupuesto recibida',
  d:'Hemos recibido tu solicitud de presupuesto. Te llamamos hoy.',
  h1:'Solicitud recibida. Te llamamos hoy.',
  sub:'Si nos escribes fuera de horario, te llamamos el siguiente día laborable a primera hora. Mientras tanto, aquí tienes cómo trabajamos, de principio a fin.',
  crumb:[], landing:true, noindex:true,
  html:
  sellos(['Entregas de 7 a 10 días laborables', 'Presupuesto cerrado antes de empezar', 'El código es tuyo']) +
  video(VSL_GRACIAS_DESARROLLO) +
  fichas([
    ['Hoy', 'Una llamada corta', 'Para entender bien qué necesitas y fijar la llamada larga para el día que te venga bien.'],
    ['Antes de la llamada', 'Ves cómo trabajamos', 'En esta página tienes el proceso en vídeo, lo que construimos y las dudas más habituales.'],
    ['La llamada · 30 a 45 minutos', 'Tu presupuesto', 'Ves tu presupuesto por entregas, con el precio cerrado de cada una y la fecha de inicio.'],
    ['Después · 7 a 10 días laborables', 'Tu primera entrega', 'Algo que ya puedes usar, con tus datos. Y a partir de ahí decides la siguiente.']]) +

  '<h2>Cómo trabajamos</h2>' +
  '<p>Cuarenta y tres segundos: las dos maneras habituales de encargar software, y la nuestra.</p>' +
  video(VSL_COMO_DESARROLLO) +

  '<h2>Lo que podemos construir para ti</h2>' +
  lista(['<b>Programas de gestión a tu medida</b>: clientes, pedidos, partes de trabajo, facturación y paneles',
    '<b>Aplicaciones web y portales</b> para tus clientes o tu equipo',
    '<b>Inteligencia artificial conectada a tus datos</b>: asistentes, lectura de documentos y respuestas preparadas',
    '<b>Automatizaciones</b> que quitan trabajo manual',
    '<b>Conexión entre los programas</b> que ya usas',
    '<b>Mantenimiento y mejoras</b>, también de lo que ya tienes']) +

  '<h2>Así va cada entrega</h2>' +
  fichas([
    ['01', 'Lo dejamos por escrito', 'Qué incluye, cómo tiene que funcionar, en qué fecha llega y con qué precio cerrado.'],
    ['02', 'Lo diseñamos y lo construimos', 'Primero ves cómo va a quedar. Después lo programamos y lo conectamos con lo que ya usas.'],
    ['03', 'Lo probamos con tus datos', 'Con tus casos de verdad, incluidos los raros, para que el primer día funcione.'],
    ['04', 'Lo entregamos con su guía', 'Tu equipo aprende a usarlo y el código, los datos y los accesos quedan a tu nombre.']]) +

  '<h2>Un equipo completo, cuando lo necesitas</h2>' +
  '<p>Tener programadores en plantilla es caro. Con un equipo externo pagas por cada entrega.</p>' +
  compara('Programador en plantilla', 'Equipo externo de Calibra', [
    ['Qué pagas', 'Sueldo, cotizaciones y equipo, todos los meses', 'Las entregas que encargas'],
    ['Para empezar', 'Selección, contrato y adaptación', 'Una llamada y un presupuesto'],
    ['Conocimientos', 'Los de una persona', 'Desarrollo, diseño, IA y automatización'],
    ['Cuando hay menos trabajo', 'El sueldo sigue', 'Paras y retomas con la siguiente entrega'],
    ['Mantenimiento', 'Dentro de su jornada', 'Una cuota mensual ajustada']]) +

  '<h2>El trabajo, bien hecho desde el principio</h2>' +
  lista(['<b>Alcance por escrito</b> antes de construir cada entrega.', '<b>Pruebas con tus datos</b>, incluidos los casos raros del día a día.', '<b>Tus datos en la Unión Europea</b>, siempre a tu nombre.', '<b>Preparado para crecer</b>: cada entrega se apoya en la anterior.']) +

  '<h2>Por qué salen mal tantos desarrollos, y cómo lo resolvemos</h2>' +
  compara('Lo habitual', 'Con Calibra', [
    ['El precio', 'Se presupuesta por horas y la factura final es una sorpresa', 'Precio cerrado por entrega, antes de empezar'],
    ['El plazo', 'Meses esperando y fechas que se mueven', 'Una entrega cada 7 a 10 días laborables'],
    ['El encargo', 'Se empieza a programar sin entender el negocio', 'Primero el análisis y el diseño, dentro de la primera entrega'],
    ['El resultado', 'Lo ves al final, cuando ya está todo pagado', 'Pruebas cada entrega con tus datos y decides la siguiente'],
    ['Los cambios', 'Cada idea nueva desordena el proyecto', 'Entran en la siguiente entrega, con su precio y su fecha'],
    ['La propiedad', 'El código y las claves se los queda el proveedor', 'El código, los datos y los accesos son tuyos'],
    ['Después', 'Algo se rompe y el proveedor ha desaparecido', 'Mantenimiento con vigilancia, copias, arreglos y mejoras']]) +

  '<h2>Ve adelantando</h2>' +
  '<p>Reúne un par de ejemplos de cómo lo haces hoy: una hoja, un correo, un documento. Esta ficha de una página te ayuda a contarlo, y con ella el presupuesto sale mucho más ajustado.</p>' +
  descarga('preparar-desarrollo.pdf', 'Descargar la ficha del proyecto') +

  '<h2>Qué vemos en la llamada larga</h2>' +
  '<p>Si alguien más decide contigo, que se conecte también.</p>' +
  fichas([
    ['Primero', 'Lo que hemos entendido', 'Te contamos tu proyecto con nuestras palabras y lo ajustamos contigo.'],
    ['Después', 'Tus entregas, en orden', 'Qué llega primero, qué resuelve cada una y qué puede esperar.'],
    ['Al final', 'El presupuesto y el inicio', 'El precio cerrado de cada entrega y el día en que empezamos.']]) +

  '<h2>Preguntas que nos hacen antes de la llamada</h2>' +
  preguntas([
    ['¿El presupuesto tiene compromiso?', 'Es gratuito y decides tú. Puedes encargar la primera entrega y seguir cuando la veas funcionando.'],
    ['¿Cuánto tardáis?', 'Cada entrega llega en 7 a 10 días laborables desde que tenemos lo necesario para empezarla. Cuántas hacen falta lo ves en tu presupuesto.'],
    ['¿Necesito saber de tecnología?', 'Con que nos cuentes cómo trabajas es suficiente. Del resto nos encargamos nosotros.'],
    ['¿Podéis seguir con algo que ya tenemos?', 'Sí. Lo revisamos primero y te decimos qué se aprovecha.'],
    ['¿De quién es el código?', 'Tuyo. El código, los datos y los accesos son de tu empresa.'],
    ['¿Qué pasa cuando termináis?', 'Tú eliges: lo mantenemos con una cuota mensual o te lo entregamos con su guía para que lo lleve quien quieras.']]) +
  otraHora('de presupuesto') + PIE
};

/* Webs a precio cerrado: la única página de la web con precios propios (decisión del 21-dic-2026). Embudo corto, de una llamada.
   Los ejemplos viven en /ejemplos/, con marcas inventadas y su franja de «Ejemplo de diseño». */
var VSL_WEBS = '/media/webs-pagina.mp4#t=0.1', VSL_GRACIAS_WEBS = '/media/webs-pagina.mp4#t=0.1';
function ejemplo(slug, pack, nombre, que){ return '<a class="card" href="/ejemplos/' + slug + '/" target="_blank" rel="noopener"><img src="/ejemplos/' + slug + '/portada.jpg" width="800" height="538" loading="lazy" alt="Portada de la web de ejemplo ' + nombre + '" style="display:block;width:100%;height:auto;border-radius:10px;margin:0 0 14px"><h3>' + nombre + '</h3><p><b>Pack ' + pack + '.</b> ' + que + '</p></a>'; }
var EJEMPLOS_WEB = '<div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">' +
  ejemplo('talo', 'Esencial', 'Talo, fisioterapia', 'Una página con una columna en 3D, tarifas, horario y petición de cita.') +
  ejemplo('nacar', 'Profesional', 'Nácar, medicina estética', 'Cinco páginas, tratamientos con filtro, equipo y tarifas.') +
  ejemplo('calibra', 'Completa', 'Calibra, nuestra propia web', 'Animación, un robot en 3D que sigue al ratón, servicios, blog y formularios conectados.').replace('/ejemplos/calibra/portada.jpg', '/marca/portada-web.jpg').replace('/ejemplos/calibra/', '/') + '</div>';
var PACKS_WEB = fichas([
    ['Esencial', 'Esencial · 350 €', '<b>29 € al mes.</b> Una página con hasta 6 secciones, formulario y botón de WhatsApp. 1 ronda de cambios. Lista en 5 días laborables.'],
    ['Profesional', 'Profesional · 650 €', '<b>39 € al mes.</b> Hasta 5 páginas, una ficha por servicio, galería o blog y preparada para que te encuentren en tu zona. 2 rondas de cambios. Lista en 7 días laborables.'],
    ['Completa', 'Completa · 1.000 €', '<b>59 € al mes.</b> Hasta 10 páginas, reservas o catálogo, textos trabajados y medición de visitas. 3 rondas de cambios. Lista en 10 días laborables.']]) +
  '<p class="disc">Precios sin IVA. La cuota tiene una permanencia de 12 meses. Los días cuentan desde que tenemos tus textos, tus fotos y tu cuestionario.</p>';
P['webs-a-precio-cerrado'] = {
  t:'Webs de diseño a precio cerrado, desde 350 €',
  d:'Tu web de diseño, a precio cerrado y lista en días. Tres packs desde 350 € más IVA, con mantenimiento incluido en la cuota.',
  h1:'Tu web de diseño, a precio cerrado y lista en días',
  sub:'Desde 350 € + IVA. Diseño propio para tu negocio, adaptada al móvil y con alguien que la mantiene.',
  crumb:[], landing:true,
  html:
  sellos(['Precio cerrado y a la vista', 'Lista en 5 a 10 días laborables', 'La web y el dominio son tuyos']) +
  video(VSL_WEBS) +
  '<p class="lead"><b>Antes de llamarte, te buscan.</b> Lo que encuentran decide si te escriben a ti o al siguiente. Te hacemos una web que se ve tan bien como trabajas, con el precio cerrado desde el primer día.</p>' +
  boton('Quiero mi web') +

  '<h2>Míralas por dentro</h2>' +
  '<p>Una web por pack: dos ejemplos con marcas inventadas y la nuestra. Ábrelas y pruébalas también en tu móvil.</p>' +
  EJEMPLOS_WEB +

  '<h2>Tres packs, tres precios</h2>' +
  PACKS_WEB +

  '<h2>Qué cubre la cuota</h2>' +
  lista(['Alojamiento, dominio y certificado de seguridad', 'Copias de seguridad y vigilancia', 'Cambios pequeños de texto e imágenes, hasta 30 minutos al mes', 'Soporte por correo y WhatsApp']) +

  '<h2>Cómo va</h2>' +
  fichas([
    ['01', 'Hablamos 15 minutos', 'Te llamamos el mismo día laborable y confirmamos el pack que te conviene.'],
    ['02', 'Nos pasas lo tuyo', 'Un cuestionario corto con tus textos, fotos, colores y webs que te gustan. Pagas la mitad del alta.'],
    ['03', 'Ves tu web', 'Te enseñamos el diseño funcionando y haces tus cambios.'],
    ['04', 'Se publica', 'Pagas la otra mitad y nos quedamos cuidándola.']]) +
  boton('Quiero mi web') +

  '<h2 id="plan">Cuéntanos cómo es tu negocio</h2>' +
  '<p>Te llamamos el mismo día laborable.</p>' +
  solicitud({ asunto:'Web', origen:'la landing de webs', gracias:'/gracias-webs/', empresa:'Negocio', boton:'Quiero mi web', campos:
    '<div><label for="l-sector">A qué os dedicáis</label><input id="l-sector" placeholder="Ej.: peluquería, reformas, clínica…" required></div>' +
    elige('l-pack', 'Qué pack te interesa', ['Esencial, 350 €', 'Profesional, 650 €', 'Completa, 1.000 €', 'Ayudadme a elegir']) +
    elige('l-when', 'Cuándo la quieres', ['Cuanto antes', 'En uno o dos meses', 'Más adelante']) +
    '<div><label for="l-web">¿Tenéis ya web o dominio?</label><input id="l-web" placeholder="Ej.: tunegocio.es, o ninguno"></div>' }) +

  '<h2>Preguntas frecuentes</h2>' +
  preguntas([
    ['¿Hay algún coste más?', 'El alta de tu pack y su cuota mensual, más IVA. Si pides algo fuera del pack, como una tienda online, un logotipo o páginas de más, te damos el precio antes de hacerlo.'],
    ['¿Usáis plantillas?', 'Cada web se diseña con tus colores, tus fotos y tus textos. Los ejemplos enseñan el nivel de acabado que vas a tener.'],
    ['¿Qué pasa a los 12 meses?', 'La cuota sigue mes a mes y la cancelas con 30 días de aviso. Si te vas, te llevas una copia de tu web y tu dominio.'],
    ['¿Quién escribe los textos?', 'Nosotros, a partir de un cuestionario corto. Tú los revisas antes de publicar.'],
    ['Ya tengo web, ¿la aprovecháis?', 'Aprovechamos lo que sirva: el dominio, las fotos y los textos. El diseño es nuevo.'],
    ['¿Puedo empezar por el pack pequeño y ampliar?', 'Sí. Te damos el precio de la ampliación antes de empezarla.']]) +
  boton('Quiero mi web') + PIE
};
P['gracias-webs'] = {
  t:'Solicitud de tu web recibida',
  d:'Hemos recibido tu solicitud. Te llamamos hoy.',
  h1:'Solicitud recibida. Te llamamos hoy.',
  sub:'Si nos escribes fuera de horario, te llamamos el siguiente día laborable a primera hora. Mientras tanto, mira cómo puede quedar la tuya.',
  crumb:[], landing:true, noindex:true,
  html:
  sellos(['Precio cerrado y a la vista', 'Lista en 5 a 10 días laborables', 'La web y el dominio son tuyos']) +
  video(VSL_GRACIAS_WEBS) +
  fichas([
    ['Hoy · 15 minutos', 'Una llamada', 'Vemos a qué te dedicas, qué necesitas y confirmamos el pack que te conviene.'],
    ['Después', 'Tu cuestionario', 'Nos pasas tus textos, tus fotos y las webs que te gustan, y pagas la mitad del alta para empezar.'],
    ['En unos días', 'Tu web, para verla', 'Te enseñamos el diseño funcionando, también en el móvil, y haces tus cambios.'],
    ['Al publicar', 'Nos quedamos cuidándola', 'Pagas la otra mitad, sale con tu dominio y nos encargamos de tenerla al día.']]) +

  '<h2>Míralas por dentro</h2>' +
  '<p>Ábrelas y pruébalas también en tu móvil. Dos son ejemplos con marcas inventadas y la tercera es la nuestra.</p>' +
  EJEMPLOS_WEB +

  '<h2>Tres packs, tres precios</h2>' +
  '<p>Para que llegues a la llamada con una idea. Si dudas entre dos, lo vemos juntos.</p>' +
  PACKS_WEB +

  '<h2>Lo que se nota cuando está bien hecha</h2>' +
  compara('Una web para salir del paso', 'Tu web con Calibra', [
    ['El diseño', 'El mismo que tienen otros mil negocios', 'Con tus colores, tus fotos y tus textos'],
    ['En el móvil', 'Se ve pequeña y cuesta tocar los botones', 'Pensada para el móvil desde el principio'],
    ['Los textos', 'Los escribes tú, cuando encuentras un rato', 'Los escribimos nosotros a partir de tu cuestionario'],
    ['Para contactar', 'Hay que buscar el teléfono', 'Formulario y botón de WhatsApp siempre a mano'],
    ['Al cabo de un año', 'Nadie la ha tocado', 'Copias, vigilancia y cambios incluidos en la cuota']]) +

  '<h2>Lo que cubre la cuota</h2>' +
  lista(['Alojamiento, dominio y certificado de seguridad', 'Copias de seguridad y vigilancia', 'Cambios pequeños de texto e imágenes, hasta 30 minutos al mes', 'Soporte por correo y WhatsApp']) +

  '<h2>Ve adelantando</h2>' +
  '<p>Elige tres webs que te gusten y reúne tu logotipo y tus mejores fotos. Este es el cuestionario con el que empezamos: si lo traes relleno a la llamada, ganamos días.</p>' +
  descarga('cuestionario-web.pdf', 'Descargar el cuestionario') +

  '<h2>Preguntas que nos hacen antes de la llamada</h2>' +
  preguntas([
    ['¿Quién escribe los textos?', 'Nosotros, a partir de tu cuestionario. Tú los revisas antes de publicar.'],
    ['¿Y si mis fotos son del móvil?', 'Nos valen para empezar. Te decimos cuáles sirven y qué fotos conviene hacer.'],
    ['Ya tengo web, ¿la aprovecháis?', 'Aprovechamos lo que sirva: el dominio, las fotos y los textos. El diseño es nuevo.'],
    ['¿Hay algún coste más?', 'El alta de tu pack y su cuota mensual, más IVA. Si pides algo fuera del pack, te damos el precio antes de hacerlo.'],
    ['¿Qué pasa a los 12 meses?', 'La cuota sigue mes a mes y la cancelas con 30 días de aviso. Si te vas, te llevas una copia de tu web y tu dominio.'],
    ['¿Puedo empezar por el pack pequeño y ampliar?', 'Sí. Te damos el precio de la ampliación antes de empezarla.']]) +
  otraHora('de una web') + PIE
};

window.FRAG = {FORM:FORM, ROI:ROI};

/* ---------- Plantilla de las páginas interiores ----------
   La usan el navegador (index.html) y build-static.js, para que el HTML generado y el que se pinta en el cliente sean el mismo.
   Cabecera oscura con titular, botones y una pantalla de ejemplo (p.viz), y el cuerpo partido en un bloque por cada <h2>. */
var VIZ_DE = {
  'servicios/agentes-ia': 'agentes', 'servicios/automatizacion-procesos': 'auto', 'servicios/documentos-facturas': 'docs', 'servicios/integracion-erp-crm': 'logos',
  'servicios/software-a-medida': 'panel', 'servicios/auditoria-ia': 'analisis', 'servicios/diseno-web': 'web', 'servicios/campus-online': 'campus',
  'sectores/asesorias-gestorias': 'docs', 'sectores/seguros': 'asistente', 'sectores/industria': 'panel', 'sectores/clinicas': 'chat', 'sectores/academias': 'campus',
  'casos': 'campus', 'metodo': 'piloto', 'comparativas/n8n-vs-make': 'auto', 'comparativas/n8n-vs-zapier': 'auto', 'comparativas/rpa-vs-ia': 'agentes', 'comparativas/agencia-vs-equipo-interno': 'informe',
  'blog/flujo-facturas-proveedor': 'docs', 'blog/agentes-ia-vs-automatizacion-determinista': 'agentes', 'blog/automatizar-asesoria-fiscal': 'docs', 'blog/cuanto-cuesta-automatizar-proceso-ia': 'analisis'
};
window.LAYOUT = function (p, o) {
  var V = window.VIZ || {};
  p = Object.assign({ viz: VIZ_DE[o.route] }, p);
  function viz(k, cls) { return V[k] ? '<div class="vz' + (cls || '') + '" aria-hidden="true">' + V[k].replace(/src="media\//g, 'src="' + o.base + 'media/') + '</div>' : ''; }
  var body = o.body.replace(/\{\{VIZ:([a-z0-9-]+)\}\}/g, function (_, k) { return viz(k); });
  var parts = [], depth = 0, last = 0, m, re = /<(\/?)(?:div|section|table|ul|ol|details|form|article|aside|a)\b[^>]*>|<h2\b/g;
  while ((m = re.exec(body))) {
    if (m[0] === '<h2') { if (depth === 0) { parts.push(body.slice(last, m.index)); last = m.index; } }
    else depth += m[1] ? -1 : 1;
  }
  parts.push(body.slice(last));
  var intro = parts.shift(), prose = !!p.date || /^(aviso-legal|privacidad|cookies)$/.test(o.route);   // artículos y textos legales: una sola columna de lectura
  var secs = parts.map(function (s, i) {
    var c = s.indexOf('</h2>') + 5;
    return '<section class="sec' + (prose ? ' sec-p' : i % 4 === 2 ? ' dk' : '') + '" data-rv><div class="sec-h">' + s.slice(0, c) + '</div><div class="sec-b body">' + s.slice(c) + '</div></section>';
  }).join('');
  var acts = prose || o.route === 'contacto' ? '' : '<div class="acts"><a class="btn btn-pri" href="#/contacto">Cuéntanos tu proyecto</a>' +
    (o.route.indexOf('servicios') === 0 ? '<a class="btn btn-sec" href="#/metodo">Cómo trabajamos</a>' : '<a class="btn btn-sec" href="#/servicios">Ver soluciones</a>') + '</div>';
  return '<div class="ph' + (V[p.viz] ? '' : ' solo') + '"><div class="ph-t">' + o.crumb + '<h1>' + p.h1 + '</h1>' + (p.sub ? '<p class="sub">' + p.sub + '</p>' : '') + (o.date || '') + acts + '</div>' +
    viz(p.viz, ' ph-v') + '</div>' + (intro.trim() ? '<div class="intro body' + (prose ? ' intro-p' : '') + '" data-rv>' + intro + '</div>' : '') + secs;
};
})();
