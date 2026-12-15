/* Calibra — fragmentos de interfaz y paginas especiales.
   Separado para que el generador estatico (build-static.js) vea TODAS las rutas. */
(function(){
'use strict';
var P = window.PAGES = window.PAGES || {};

/* ---------- fragmentos reutilizables ---------- */
var W3F = '<input type="hidden" name="access_key" value="45efbbbc-6a64-4c8d-9a2a-cfa96accb69e">' +
'<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">';
var FORM = '<form class="form" id="form" novalidate>' + W3F +
'<div><label for="f-name">Nombre</label><input id="f-name" required></div>' +
'<div><label for="f-mail">Email corporativo</label><input id="f-mail" type="email" required></div>' +
'<div><label for="f-size">Tamaño de la empresa</label><select id="f-size">' +
'<option>Menos de 10 personas</option><option selected>10 a 50 personas</option><option>50 a 250 personas</option><option>Más de 250 personas</option></select></div>' +
'<div><label for="f-what">Qué quieres automatizar</label><select id="f-what">' +
'<option>Documentos y facturación</option><option>Atención al cliente</option><option>Ventas y captación</option>' +
'<option>Back-office y administración</option><option>Informes y datos</option><option>Todavía no lo sé</option></select></div>' +
'<div class="full"><label for="f-msg">El proceso, en dos frases</label><textarea id="f-msg" placeholder="Ej.: recibimos unas 300 facturas de proveedor al mes por correo y una persona las mete a mano en Sage."></textarea></div>' +
'<div class="full"><button class="btn btn-pri" type="submit" id="f-submit">Enviar solicitud</button></div></form>' +
'<div class="result" id="result" hidden><div class="bar"><p id="result-msg">Listo. Copia este mensaje o ábrelo en tu correo.</p>' +
'<button class="btn btn-sec" id="copy" type="button">Copiar</button>' +
'<a class="btn btn-pri" id="mailto" href="#">Abrir en el correo</a></div><pre id="out"></pre></div>';

var ROI = '<div class="glass roi"><div class="roi-in">' +
'<div class="field"><label for="r-people"><span class="fl">Personas afectadas por el proceso</span><span class="fv" id="v-people">6</span></label><input type="range" id="r-people" min="1" max="60" value="6"></div>' +
'<div class="field"><label for="r-hours"><span class="fl">Horas a la semana, por persona, en tareas repetitivas</span><span class="fv" id="v-hours">8</span></label><input type="range" id="r-hours" min="1" max="30" value="8"></div>' +
'<div class="field"><label for="r-cost"><span class="fl">Coste por hora para la empresa</span><span class="fv" id="v-cost">24 €</span></label><input type="range" id="r-cost" min="10" max="90" value="24"></div>' +
'<div class="field"><label for="r-auto"><span class="fl">Porcentaje realmente automatizable</span><span class="fv" id="v-auto">60 %</span></label><input type="range" id="r-auto" min="20" max="90" value="60"></div>' +
'<div class="field" style="margin-bottom:0"><label for="r-inv"><span class="fl">Inversión estimada el primer año</span><span class="fv" id="v-inv">24.000 €</span></label><input type="range" id="r-inv" min="900" max="80000" step="100" value="24000"></div>' +
'</div><div class="roi-out"><div><span class="lab">Ahorro anual estimado</span><div class="big" id="o-save">—</div></div><div>' +
'<div class="outrow"><span>Horas recuperadas al año</span><b id="o-hours">—</b></div>' +
'<div class="outrow"><span>Equivalente en jornadas completas</span><b id="o-days">—</b></div>' +
'<div class="outrow"><span>Retorno neto el primer año</span><b id="o-net">—</b></div>' +
'<div class="outrow"><span>Meses hasta amortizar</span><b id="o-pay">—</b></div></div>' +
'<p class="disc">Cálculo: personas × horas/semana × 46 semanas laborables × % automatizable × coste/hora. No incluye el coste de los modelos ni de las licencias, que suele ir de 40 a 300 € al mes.</p></div></div>';

/* ---------- páginas especiales ---------- */
P['faq'] = {
  t:'Preguntas frecuentes sobre automatización con IA',
  d:'Las objeciones reales que aparecen en la primera llamada, respondidas sin marketing.',
  h1:'Preguntas frecuentes', sub:'Lo que se pregunta de verdad en la primera llamada.', crumb:[],
  rel:['metodo','servicios/auditoria-ia','confianza/seguridad-y-datos'],
  html:'<div class="faq">' +
  '<details open><summary>¿Por qué cobráis la auditoría si todo el mundo la regala?</summary><p>Porque una auditoría gratuita de 45 minutos no es una auditoría: es una llamada de ventas, y su conclusión siempre es la misma. La nuestra son ocho días laborables de entrevistas y análisis, y el entregable vale por sí solo aunque no sigas. Si contratas la implantación en 60 días, el importe se descuenta íntegro.</p></details>' +
  '<details><summary>¿Esto es un agente de IA de verdad o software de siempre con otro nombre?</summary><p>Depende del proceso, y te lo diremos sin adornos. Muchas veces la mejor solución es una automatización determinista sin nada de IA: más barata, más rápida y no alucina. Gartner estima que de los miles de proveedores que dicen vender IA agéntica solo unos 130 lo hacen de verdad; no tenemos interés en engordar esa lista. <a href="#/comparativas/rpa-vs-ia">Más sobre esto</a>.</p></details>' +
  '<details><summary>¿Y si os contrato y luego desaparecéis?</summary><p>Todo queda en tus cuentas y a tu nombre, documentado para que otra persona lo retome. La operación se cancela con 30 días de aviso. Es deliberado: si nos quedamos es porque aportamos.</p></details>' +
  '<details><summary>Me sale más barato contratar a alguien interno</summary><p>A partir de cierto volumen, sí. <a href="#/comparativas/agencia-vs-equipo-interno">Aquí están los números</a>, incluido el punto de corte a partir del cual te conviene contratar dentro.</p></details>' +
  '<details><summary>¿Usáis n8n, Make o desarrollo a medida?</summary><p>Los tres, según el caso, y se decide en la auditoría con criterios escritos. <a href="#/comparativas/n8n-vs-make">Comparativa</a>.</p></details>' +
  '<details><summary>¿Cuánto tarda en verse algo funcionando?</summary><p>Diez días laborables desde que tenemos accesos: ese es el compromiso del piloto y está en el contrato. Para la implantación completa no damos un número único, porque depende de cuántos sistemas haya y del estado de tus datos — y eso lo sabemos al cerrar la auditoría, en el día ocho.</p></details>' +
  '<details><summary>Somos una empresa pequeña, ¿nos vale?</summary><p>Sí. Empieza por el <a href="#/servicios/auditoria-ia">diagnóstico exprés</a> de un solo proceso. Si el proceso no merece automatizarse todavía, el informe lo dirá.</p></details>' +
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
   y objeciones. Sin precios (regla de la web) y sin garantia de resultado: la de 30 dias devuelve
   el alta si el campus no les sirve, no promete matriculas. El formulario no lleva JS propio:
   initLead arma el correo con las etiquetas de este mismo formulario. */
var VSL_ACADEMIAS = '';   // URL del video de la pagina (4:5). Vacio: la pagina sale sin video.
P['campus-academias'] = {
  t:'Campus online llave en mano para academias y centros de formación',
  d:'Montamos tu campus y subimos tu temario, tus vídeos y tus test. Entregado en dos semanas y sin que tu equipo suba un archivo.',
  h1:'Tu campus online, montado en dos semanas',
  sub:'Con tu temario, tus vídeos y tus test ya dentro. Lo montamos nosotros: tu equipo no sube ni un archivo.',
  crumb:[], landing:true,
  html:

  '<div class="strip" style="margin:0 0 30px">' +
  '<span><i></i><span>Entregado en 2 semanas</span></span>' +
  '<span><i></i><span>Tus profesores no aprenden nada</span></span>' +
  '<span><i></i><span>Servidor y datos en la UE</span></span>' +
  '<span><i></i><span>Garantía de 30 días</span></span></div>' +

  (VSL_ACADEMIAS ? '<video controls playsinline preload="metadata" src="' + VSL_ACADEMIAS + '" style="display:block;width:100%;max-width:420px;aspect-ratio:4/5;border-radius:14px;margin:0 0 26px;background:#000"></video>' : '') +

  '<p class="lead"><b>Tus alumnos pagan cada mes por unas clases que luego no encuentran.</b> Las clases grabadas están repartidas entre discos duros, el ordenador de cada profesor y alguna nube. Las altas y las bajas las hace una persona a mano. Y el alumno que dejó de pagar hace dos meses sigue entrando. No te falta una plataforma: te falta quien la mantenga viva.</p>' +

  '<div class="hero-cta" style="margin:26px 0 10px"><a class="btn btn-pri" href="#plan">Quiero el campus de mi academia</a></div>' +
  '<p class="disc" style="margin:0 0 8px">Montamos tres campus al mes. En la llamada te decimos si llegas a los grupos de febrero.</p>' +

  '<h2>El campus no es el problema. Mantenerlo vivo, sí</h2>' +
  '<p>Casi todas las academias que nos llaman ya han intentado esto una vez. La plataforma se montó, y a los tres meses nadie subía nada.</p>' +
  '<div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">' +
  '<div class="card"><span class="k">Síntoma 01</span><h3>Las clases están en cualquier sitio menos donde el alumno las busca</h3><p>Un disco duro en secretaría, la nube de un profesor, el portátil de otro. Cuando un alumno pide la clase de hace tres semanas, alguien se pone a buscarla.</p></div>' +
  '<div class="card"><span class="k">Síntoma 02</span><h3>Quien dejó de pagar sigue entrando</h3><p>Las altas y las bajas las cruza una persona contra la hoja de cobros, cuando tiene un rato. Y el rato no siempre llega.</p></div>' +
  '<div class="card"><span class="k">Síntoma 03</span><h3>A los profesores les cuesta y nadie les persigue</h3><p>Si subir una clase son seis pasos, la clase no se sube. Así es como se muere un campus, y no por la plataforma.</p></div></div>' +

  '<h2>Qué montamos</h2>' +
  '<p>Alcance cerrado, precio cerrado, dos semanas:</p>' +
  '<ul class="tick">' +
  '<li>Servidor propio para tu academia y almacenamiento para el vídeo, en la Unión Europea</li>' +
  '<li>El campus en tu dominio, con tu logo y tus colores</li>' +
  '<li>Tus grupos y tus profesores creados, y una importación de tu listado de alumnos</li>' +
  '<li><b>Tu material ya dentro</b>: el temario, los vídeos y los test que ya tienes, subidos y ordenados por grupo</li>' +
  '<li>Los permisos como los quieres: cada profesor ve solo sus grupos, los alumnos no se ven entre sí, los vídeos no se descargan y los PDF sí</li>' +
  '<li>Test y simulacros con corrección automática y tus reglas de puntuación</li>' +
  '<li>Tres guías rápidas con tu nombre: alumnos, profesores y secretaría</li>' +
  '<li>Dos formaciones en directo: una a secretaría y otra a los profesores</li></ul>' +

  '<h2>Y esto pasa solo, cada mes</h2>' +
  '<p>Aquí está la diferencia con contratar un alojamiento y apañarse:</p>' +
  '<div class="cards">' +
  '<div class="card"><span class="k">01</span><h3>Las clases se colocan solas</h3><p>El profesor deja la grabación en su carpeta y aparece en su grupo, con su fecha y su título. No entra a configurar nada.</p></div>' +
  '<div class="card"><span class="k">02</span><h3>Altas y bajas automáticas</h3><p>Manda tu hoja de cobros: quien deja de pagar pierde el acceso ese día, y el alumno nuevo lo tiene sin que nadie lo dé de alta.</p></div>' +
  '<div class="card"><span class="k">03</span><h3>Aviso del alumno que se enfría</h3><p>Lleva tres semanas sin entrar y secretaría lo sabe. Antes de que se vaya, no después.</p></div>' +
  '<div class="card"><span class="k">04</span><h3>Pregrabados y recordatorios</h3><p>Los vídeos se desbloquean semana a semana solos, y al profesor que no ha subido la clase del día le llega un aviso.</p></div></div>' +

  '<div class="hero-cta" style="margin:26px 0 34px"><a class="btn btn-pri" href="#plan">Quiero el campus de mi academia</a></div>' +

  '<h2>Las dos semanas</h2>' +
  '<div class="tablewrap"><table class="tbl">' +
  '<thead><tr><th>Sem.</th><th>Qué hacemos</th><th>De ti</th></tr></thead><tbody>' +
  '<tr><td>1</td><td>Servidor, campus en tu dominio con tu logo, grupos y profesores creados, y tu listado de alumnos importado. Empezamos a subir tu material.</td><td>El dominio, el logo, el listado de alumnos y el material, en carpetas por grupo con la plantilla que te damos.</td></tr>' +
  '<tr><td>2</td><td>Terminamos de subir el material, configuramos test y permisos, formamos a secretaría y a los profesores, y abrimos a los alumnos por tandas.</td><td>45 minutos de secretaría y una sesión con los profesores.</td></tr>' +
  '</tbody></table></div>' +
  '<p class="disc">Las dos semanas cuentan desde que tenemos tu material y el acceso al dominio.</p>' +

  '<h2>Lo que puedes comprobar antes de decidir</h2>' +
  '<ul class="tick">' +
  '<li><b>Especialistas en campus para academias.</b> Un método cerrado de dos semanas, sobre Moodle, la plataforma que usan universidades de medio mundo, y con garantía de 30 días. En producción hoy, con grupos reales.</li>' +
  '<li><b>Lo ves antes de que lo vea un alumno.</b> El campus arranca cerrado y se abre por tandas, cuando tú dices.</li>' +
  '<li><b>El material y los datos son tuyos.</b> Moodle es software libre: si lo dejas, te llevas una copia completa del campus y otro proveedor puede continuar.</li>' +
  '<li><b>Garantía de 30 días.</b> Si a los 30 días de entregártelo el campus no os sirve, te devolvemos el alta.</li>' +
  '<li><b>Se cancela con 30 días de aviso</b>, sin penalización y sin permanencia.</li></ul>' +

  '<h2>Para quién es esto</h2>' +
  '<p>Funciona si tu academia graba clases o reparte material, tiene al menos unos 50 alumnos y una persona en secretaría. Si das solo clases presenciales sin material que entregar, o si lo que quieres es una app a medida con tu marca, esto no es para ti y te lo diremos en la llamada en vez de venderte.</p>' +

  '<h2 id="plan">El campus de tu academia</h2>' +
  '<p>Rellena esto y te llamamos el mismo día laborable. En la llamada te damos el número cerrado y el calendario, y te decimos si llegas a los grupos de febrero.</p>' +
  '<div style="max-width:760px"><form class="form" id="lead" novalidate data-asunto="Academia" data-origen="la landing de academias" data-gracias="/gracias-academias/">' + W3F +
  '<div><label for="l-name">Nombre</label><input id="l-name" autocomplete="name" required></div>' +
  '<div><label for="l-org">Academia o centro</label><input id="l-org" autocomplete="organization" required></div>' +
  '<div><label for="l-tel">Teléfono</label><input id="l-tel" type="tel" inputmode="tel" autocomplete="tel" required></div>' +
  '<div><label for="l-mail">Correo</label><input id="l-mail" type="email" inputmode="email" autocomplete="email" required></div>' +
  '<div><label for="l-alumnos">Alumnos activos, aproximadamente</label><input id="l-alumnos" type="number" inputmode="numeric" min="0" step="1" placeholder="Ej.: 300" required></div>' +
  '<div><label for="l-profes">Profesores</label><input id="l-profes" type="number" inputmode="numeric" min="0" step="1" placeholder="Ej.: 30"></div>' +
  '<div><label for="l-altas">Quién da de alta a los alumnos hoy</label><select id="l-altas" required>' +
  '<option value="">Elige una opción</option>' +
  '<option>Secretaría, a mano</option>' +
  '<option>Un profesor o el director</option>' +
  '<option>Nadie: no tenemos plataforma</option>' +
  '<option>Ya va automático</option></select></div>' +
  '<div><label for="l-when">Cuándo lo quieres funcionando</label><select id="l-when" required>' +
  '<option value="">Elige una opción</option>' +
  '<option>Para los grupos de febrero</option>' +
  '<option>Antes de verano</option>' +
  '<option>Para septiembre</option>' +
  '<option>Todavía estoy comparando</option></select></div>' +
  '<div><label for="l-presu">Inversión inicial prevista para el campus</label><select id="l-presu" required>' +
  '<option value="">Elige una opción</option>' +
  '<option>Menos de 1.000 €</option>' +
  '<option>Entre 1.000 y 3.000 €</option>' +
  '<option>Más de 3.000 €</option>' +
  '<option>Todavía no lo sé</option></select></div>' +
  '<div class="full"><label for="l-soft">¿Tenéis ya plataforma? ¿Cuál?</label><input id="l-soft" placeholder="Ej.: Moodle, Classroom, un aula virtual del programa de gestión, ninguna…"></div>' +
  '<div class="full"><button class="btn btn-pri" type="submit" id="l-submit">Quiero el campus de mi academia</button></div>' +
  '<p class="full disc" style="margin:0">Te llamamos el mismo día laborable. Al enviar aceptas la <a href="#/privacidad">política de privacidad</a>.</p></form>' +
  '<div class="result" id="l-result" hidden><div class="bar"><p id="l-msg"></p>' +
  '<a class="btn btn-pri" id="l-mailto" href="#" hidden>Abrir en el correo</a></div></div></div>' +

  '<h2>Lo que nos preguntan en la primera llamada</h2>' +
  '<div class="faq">' +
  '<details open><summary>Moodle es gratis, ¿entonces qué pago?</summary><p>Es verdad, y el servidor cuesta unos pocos euros al mes. Lo que se paga es que funcione sin que nadie de tu equipo lo toque: que la clase del martes aparezca sola en su grupo, que el alumno nuevo entre sin que nadie lo dé de alta y que quien deja de pagar deje de entrar ese mismo día. Montarlo lo hace cualquiera; mantenerlo vivo es lo que no hace nadie.</p></details>' +
  '<details><summary>Ya tenemos plataforma</summary><p>Mejor, y no hace falta cambiarla. Lo que montamos encima es la parte que hoy hace una persona a mano: subir y colocar el material, dar altas y bajas, avisar. Si tu plataforma permite que entremos a hacerlo, nos vale; te lo confirmamos en la llamada antes de que pagues nada.</p></details>' +
  '<details><summary>Mis profesores no se van a manejar</summary><p>Es la razón número uno por la que mueren los campus de academia, y por eso el profesor no entra a configurar nada: deja la grabación en su carpeta, con el nombre acordado, y el resto pasa solo. La formación son 45 minutos y la guía rápida cabe en una cara.</p></details>' +
  '<details><summary>¿Quién sube las clases?</summary><p>Nosotros, y de forma automática. Las grabaciones de cada semana no las coloca una persona a mano: las coloca un proceso.</p></details>' +
  '<details><summary>¿Cuánto cuesta?</summary><p>Depende de cuántos grupos y profesores tengas y de cuánto material acumulado haya que subir. Te damos el número cerrado en la llamada, antes de empezar, y no se mueve después.</p></details>' +
  '<details><summary>¿Cuánto material cabe?</summary><p>En el alta entran hasta 8 grupos, 300 archivos entre vídeos y PDF, y 10 test ya montados. Si tienes más, te damos el número cerrado en la llamada, antes de empezar. La cuota incluye 1 TB de vídeo y se amplía por tramos. Lo decimos claro desde el principio porque el vídeo se acumula para siempre y preferimos que lo sepas antes que sorprenderte en el mes catorce.</p></details>' +
  '<details><summary>¿De quién son los vídeos y los datos de los alumnos?</summary><p>Tuyos. Los datos se quedan en la Unión Europea, en un servidor solo para tu academia, y si lo dejas te llevas una copia completa. Firmamos el contrato de encargado de tratamiento antes de tocar un dato de un alumno.</p></details>' +
  '<details><summary>¿Y si queremos dejarlo?</summary><p>Treinta días de aviso, sin penalización. Como Moodle es software libre, te entregamos una copia completa del campus y otro proveedor puede continuar.</p></details></div>' +

  '<div class="hero-cta" style="margin:30px 0 10px"><a class="btn btn-pri" href="#plan">Quiero el campus de mi academia</a></div>' +
  '<p class="disc" style="margin:0">Tres campus al mes. No prometemos matrículas: prometemos el campus montado en dos semanas y, si a los 30 días de entregártelo no os sirve, te devolvemos el alta.</p>' +
  '<p class="note" style="margin-top:28px">Calibra Automation Studio · info@calibraautomation.com</p>'
};

/* Pagina de gracias de la landing de academias: a ella salta el formulario (data-gracias). Su
   trabajo es que la academia llegue a la llamada sabiendo que va a pasar y con el caso visto. */
var VSL_GRACIAS = '';   // URL del video corto de gracias (4:5). Vacio: la pagina sale sin video.
var VSL_RECORRIDO = ''; // URL del recorrido del campus por dentro (4:5). Vacio: no sale ni su titulo.
P['gracias-academias'] = {
  t:'Solicitud recibida',
  d:'Hemos recibido la solicitud de tu academia. Te llamamos hoy.',
  h1:'Solicitud recibida. Te llamamos hoy.',
  sub:'Si nos escribes fuera de horario, te llamamos mañana a primera hora. Esto es lo que va a pasar.',
  crumb:[], landing:true, noindex:true,
  html:
  (VSL_GRACIAS ? '<video controls playsinline preload="metadata" src="' + VSL_GRACIAS + '" style="display:block;width:100%;max-width:420px;aspect-ratio:4/5;border-radius:14px;margin:0 0 26px;background:#000"></video>' : '') +

  '<div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">' +
  '<div class="card"><span class="k">Hoy · 3 minutos</span><h3>Una llamada corta</h3><p>Confirmamos que el campus encaja con tu academia y fijamos la llamada larga para el día que te venga bien.</p></div>' +
  '<div class="card"><span class="k">Antes de la llamada</span><h3>Lo ves por dentro</h3><p>Te enviamos un recorrido del campus en vídeo y un caso real, para que llegues con todo visto.</p></div>' +
  '<div class="card"><span class="k">La llamada · 20 minutos</span><h3>Precio, fecha y hueco</h3><p>Sales con el precio cerrado, la fecha de entrega y tu hueco reservado. Montamos tres campus al mes.</p></div></div>' +

  (VSL_RECORRIDO ? '<h2>El campus por dentro</h2><video controls playsinline preload="metadata" src="' + VSL_RECORRIDO + '" style="display:block;width:100%;max-width:420px;aspect-ratio:4/5;border-radius:14px;margin:0 0 26px;background:#000"></video>' : '') +

  '<h2>Así funciona ya, con grupos reales</h2>' +
  '<ul class="tick">' +
  '<li><b>Especialistas en campus para academias</b>, con un método cerrado de dos semanas.</li>' +
  '<li>Grupos con sus vídeos, su temario y sus test ya dentro.</li>' +
  '<li>Pregrabados que abren un vídeo nuevo cada lunes sin que nadie lo toque.</li></ul>' +

  '<h2>Ve adelantando</h2>' +
  '<p>Las dos semanas empiezan a contar el día que recibimos tu material. Esta plantilla te dice cómo dejarlo: una carpeta por grupo, otra por tema, y dentro el temario, las clases y los test.</p>' +
  '<div class="hero-cta" style="margin:22px 0 10px"><a class="btn btn-pri" href="/marca/plantilla-carpetas-campus.zip" download>Descargar la plantilla de carpetas</a></div>' +
  '<p class="disc" style="margin:0">Garantía de 30 días: si a los 30 días de entregártelo el campus no os sirve, te devolvemos el alta.</p>' +
  '<p class="note" style="margin-top:28px">Calibra Automation Studio · info@calibraautomation.com</p>'
};

/* ---------- HOME ---------- */
var HOME =
'<section class="hero"><canvas id="field" aria-hidden="true"></canvas><div class="wrap"><div class="hero-grid"><div>' +
'<span class="pill"><i class="led"></i><span>Agencia de inteligencia artificial</span></span>' +
'<h1>Automatizamos el trabajo que tu equipo <span class="grad">repite cada día</span>.</h1>' +
'<p class="hero-lead">Somos una agencia de IA: construimos <b>chatbots</b>, agentes de inteligencia artificial y automatizaciones de procesos. Con trazabilidad, con SLA por escrito y con los datos en Europa. Empezamos por un diagnóstico de precio cerrado: sales con el mapa de tus procesos y una cifra, contrates o no el desarrollo.</p>' +
'<div class="hero-cta"><a class="btn btn-pri" href="#/contacto">Reservar diagnóstico</a><a class="btn btn-sec" href="#/servicios">Ver servicios</a></div>' +
'<p class="hero-note">Tres días para un proceso suelto. El importe se descuenta íntegro si contratas la implantación en los 60 días siguientes.</p>' +
'<div class="strip"><span><i></i><span>Datos en la UE</span></span><span><i></i><span>Sin lock-in</span></span>' +
'<span><i></i><span>SLA por escrito</span></span><span><i></i><span>Art. 50 AI Act</span></span><span><i></i><span>Piloto en 10 días</span></span></div>' +
'</div><div class="glass"><div class="console-head"><span class="tl"><i></i><i></i><i></i></span><span class="lab">Flujo en producción · facturas de proveedor</span></div>' +
'<div class="console-body"><div class="pipe-row" id="pipe">' +
'<div class="node"><div class="n-ic">01</div><div class="n-t">Correo entrante</div></div><div class="link"><i></i></div>' +
'<div class="node"><div class="n-ic">02</div><div class="n-t">Extracción</div></div><div class="link"><i></i></div>' +
'<div class="node"><div class="n-ic">03</div><div class="n-t">Validación</div></div><div class="link"><i></i></div>' +
'<div class="node"><div class="n-ic">04</div><div class="n-t">ERP</div></div><div class="link"><i></i></div>' +
'<div class="node"><div class="n-ic">05</div><div class="n-t">Registro</div></div></div>' +
'<div class="trace" id="trace"></div></div></div></div>' +
'<div class="mq"><div class="mq-track" id="mqt"></div></div></div></section>' +

'<section><div class="wrap"><div class="sec-head"><span class="lab">El problema</span>' +
'<h2>El cuello de botella no es el modelo. Es <span class="grad">todo lo que hay alrededor</span>.</h2>' +
'<p>Ninguna empresa tiene un problema de inteligencia artificial. Tiene personas caras haciendo tareas que una máquina hace mejor, y sistemas que no se hablan entre sí.</p></div>' +
'<div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">' +
'<a class="card" href="#/servicios/automatizacion-procesos"><span class="k">Síntoma 01</span><h3>Alguien copia datos de un sistema a otro</h3><p>Del correo al ERP, del formulario a la hoja, del PDF al CRM. Cada salto manual es una hora perdida y un error esperando.</p></a>' +
'<a class="card" href="#/servicios/documentos-facturas"><span class="k">Síntoma 02</span><h3>Los documentos se abren uno a uno</h3><p>A 60 documentos al día, leer y teclear cuatro campos es media jornada de una persona.</p></a>' +
'<a class="card" href="#/metodo"><span class="k">Síntoma 03</span><h3>Compraste IA y nadie la usa</h3><p>El piloto funcionó en la demo y murió en producción: los datos reales estaban sucios y nadie se quedó a mantenerlo.</p></a></div>' +
'<div class="callout" style="max-width:76ch"><b>El 76 % de las soluciones de IA en empresa se compran en vez de construirse internamente</b>, frente al 53 % en 2024. Y los copilotos mueven 7.200 M$ frente a 750 M$ de los agentes autónomos. El dinero no está en construir un agente: está en conectar lo que ya existe a los procesos que ya tienes. <span style="display:block;margin-top:8px;font-family:var(--mono);font-size:11px;color:var(--muted)">Menlo Ventures · State of Generative AI in the Enterprise, diciembre 2025</span></div>' +
'</div></section>' +

'<section><div class="wrap"><div class="sec-head"><span class="lab">Qué hacemos</span>' +
'<h2>Lo que hace una <span class="grad">agencia de IA</span> cuando trabaja en serio</h2></div>' +
'<div class="cards">' +
'<a class="card" href="#/servicios/auditoria-ia"><span class="k">Empieza aquí</span><h3>Diagnóstico y auditoría</h3><p>Tres días para un proceso suelto. Medimos antes de construir.</p></a>' +
'<a class="card" href="#/servicios/automatizacion-procesos"><span class="k">Servicio</span><h3>Automatización de procesos</h3><p>Los saltos manuales entre tus sistemas, con gestión de errores.</p></a>' +
'<a class="card" href="#/servicios/documentos-facturas"><span class="k">Servicio</span><h3>Documentos y facturación</h3><p>Facturas leídas, validadas y registradas sin tecleo.</p></a>' +
'<a class="card" href="#/servicios/agentes-ia"><span class="k">Servicio</span><h3>Chatbots y agentes de IA</h3><p>Chatbot en tu web, en WhatsApp o por teléfono, conectado a tus datos y con escalado a persona.</p></a>' +
'<a class="card" href="#/servicios/integracion-erp-crm"><span class="k">Servicio</span><h3>Integración ERP y CRM</h3><p>Sage, A3, Holded, Odoo, Dynamics. Donde se va el esfuerzo real.</p></a>' +
'<a class="card" href="#/sectores"><span class="k">Por sector</span><h3>Tu sector</h3><p>Asesorías, seguros, industria y laboratorios, con procesos concretos.</p></a>' +
'</div></div></section>' +

'<section><div class="wrap"><div class="sec-head"><span class="lab">Calculadora</span>' +
'<h2>Cuánto te cuesta hoy el <span class="grad">trabajo repetitivo</span></h2>' +
'<p>Una estimación para ordenar la conversación, no una promesa de resultado.</p></div>' + ROI + '</div></section>' +

'<section><div class="wrap"><div class="sec-head"><span class="lab">Confianza</span>' +
'<h2>Las cuatro preguntas que de verdad <span class="grad">frenan estos proyectos</span></h2>' +
'<p>El 48 % de las pymes españolas exige soluciones que cumplan los requisitos legales y el 27 % considera imprescindible que el proveedor sea europeo.</p></div>' +
'<div class="cards">' +
'<a class="card" href="#/confianza/seguridad-y-datos"><span class="k">Dónde van mis datos</span><h3>En la Unión Europea</h3><p>Alojamiento en la UE u opción autoalojada. Tus datos no entrenan modelos de terceros.</p></a>' +
'<a class="card" href="#/confianza/seguridad-y-datos"><span class="k">Y si os vais</span><h3>Sin lock-in</h3><p>Cuentas, código y documentación a tu nombre desde el día uno.</p></a>' +
'<a class="card" href="#/metodo"><span class="k">Y si se rompe</span><h3>SLA por escrito</h3><p>Tiempos comprometidos en contrato, no «soporte incluido».</p></a>' +
'<a class="card" href="#/confianza/ai-act"><span class="k">Y la ley</span><h3>AI Act, artículo 50</h3><p>En vigor desde el 2 de agosto de 2026. Cada entrega sale conforme.</p></a></div>' +
'</div></section>' +

'<section><div class="wrap"><div class="sec-head"><span class="lab">Blog</span><h2>Lo último que hemos escrito</h2></div>' +
'<div class="posts">' +
'<a class="post" href="#/blog/cuanto-cuesta-automatizar-proceso-ia"><span class="k">Precios · 19 sep 2026</span><h3>Cuánto cuesta automatizar un proceso con IA en España</h3><p>Precios públicos reales de siete agencias españolas y tarifas de freelance en Malt.</p></a>' +
'<a class="post" href="#/blog/ai-act-articulo-50-pymes"><span class="k">Normativa · 12 sep 2026</span><h3>AI Act: qué te obliga el artículo 50 desde agosto de 2026</h3><p>En vigor, aplazado y sancionable. Las tres obligaciones que ya aplican.</p></a>' +
'<a class="post" href="#/blog/flujo-facturas-proveedor"><span class="k">Caso técnico · 5 sep 2026</span><h3>Automatizar la recepción de facturas: el flujo completo</h3><p>Los nueve pasos y los cuatro puntos donde falla.</p></a>' +
'</div><div style="margin-top:18px"><a class="btn btn-sec" href="#/blog">Ver todos los artículos</a></div></div></section>' +

'<section><div class="wrap"><div class="band"><span class="lab">Siguiente paso</span>' +
'<h2 style="margin-top:14px">Cuéntanos qué proceso te está costando más</h2>' +
'<p>Cinco campos. Respondemos el mismo día laborable con una primera lectura del caso.</p>' +
'<div style="max-width:760px;margin:0 auto">' + FORM + '</div></div></div></section>';


window.FRAG = {FORM:FORM, ROI:ROI};
window.HOME = HOME;
})();
