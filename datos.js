const PRODUCTOS=[{"id": 1, "cat": "Entrantes", "nombre": "Croquetas de jamón ibérico", "desc": "Cremosas, con alioli suave", "precio": 7.9}, {"id": 2, "cat": "Entrantes", "nombre": "Croquetas de boletus", "desc": "Con parmesano rallado", "precio": 7.5}, {"id": 3, "cat": "Entrantes", "nombre": "Patatas bravas Alfredo", "desc": "Salsa brava casera y alioli", "precio": 6.5}, {"id": 4, "cat": "Entrantes", "nombre": "Pimientos de Padrón", "desc": "Sal en escamas", "precio": 6.9}, {"id": 5, "cat": "Entrantes", "nombre": "Chorizo criollo a la brasa", "desc": "Con chimichurri", "precio": 7.9}, {"id": 6, "cat": "Entrantes", "nombre": "Morcilla a la brasa", "desc": "Con pimientos asados", "precio": 7.5}, {"id": 7, "cat": "Entrantes", "nombre": "Queso provolone a la brasa", "desc": "Orégano y pan tostado", "precio": 8.9}, {"id": 8, "cat": "Entrantes", "nombre": "Gambas al ajillo", "desc": "Aceite de oliva, ajo y guindilla", "precio": 11.9}, {"id": 9, "cat": "Entrantes", "nombre": "Calamares a la andaluza", "desc": "Con alioli de limón", "precio": 10.9}, {"id": 10, "cat": "Entrantes", "nombre": "Mejillones al vapor", "desc": "Con laurel y limón", "precio": 9.9}, {"id": 11, "cat": "Entrantes", "nombre": "Ensalada mixta", "desc": "Tomate, cebolla, huevo y atún", "precio": 7.5}, {"id": 12, "cat": "Entrantes", "nombre": "Ensalada César con pollo", "desc": "Pollo a la parrilla, parmesano y picatostes", "precio": 9.5}, {"id": 13, "cat": "Entrantes", "nombre": "Tomate con ventresca", "desc": "Cebolla morada y aceite de oliva virgen", "precio": 10.5}, {"id": 14, "cat": "Entrantes", "nombre": "Sopa del día", "desc": "Pregunta al camarero", "precio": 5.9}, {"id": 15, "cat": "Entrantes", "nombre": "Pan de la casa con alioli", "desc": "Pan tostado a la brasa", "precio": 3.5}, {"id": 16, "cat": "Parrilla", "nombre": "Chuletón a la brasa", "desc": "Madurado, para compartir o no", "precio": 24.9}, {"id": 17, "cat": "Parrilla", "nombre": "Entrecot de ternera", "desc": "Con patatas fritas caseras", "precio": 18.9}, {"id": 18, "cat": "Parrilla", "nombre": "Solomillo de ternera", "desc": "Con salsa de pimienta o roquefort", "precio": 21.9}, {"id": 19, "cat": "Parrilla", "nombre": "Churrasco de ternera", "desc": "Con patatas y ensalada", "precio": 13.5}, {"id": 20, "cat": "Parrilla", "nombre": "Costillas BBQ", "desc": "Glaseadas a fuego lento", "precio": 15.9}, {"id": 21, "cat": "Parrilla", "nombre": "Secreto ibérico", "desc": "Con pimientos asados", "precio": 16.5}, {"id": 22, "cat": "Parrilla", "nombre": "Pluma ibérica", "desc": "A la brasa, sal en escamas", "precio": 17.9}, {"id": 23, "cat": "Parrilla", "nombre": "Presa ibérica", "desc": "Con patatas panadera", "precio": 16.9}, {"id": 24, "cat": "Parrilla", "nombre": "Pollo a la parrilla", "desc": "Marinado de la casa", "precio": 11.9}, {"id": 25, "cat": "Parrilla", "nombre": "Muslos de pollo a la brasa", "desc": "Con chimichurri suave", "precio": 10.9}, {"id": 26, "cat": "Parrilla", "nombre": "Brocheta mixta", "desc": "Ternera, pollo y verduras", "precio": 14.9}, {"id": 27, "cat": "Parrilla", "nombre": "Brocheta de cordero", "desc": "Con verduras a la brasa", "precio": 16.9}, {"id": 28, "cat": "Parrilla", "nombre": "Chuletillas de cordero", "desc": "Con patatas y pimientos", "precio": 18.5}, {"id": 29, "cat": "Parrilla", "nombre": "Hamburguesa Alfredo", "desc": "Ternera, queso, bacon y patatas", "precio": 12.9}, {"id": 30, "cat": "Parrilla", "nombre": "Salmón a la parrilla", "desc": "Con verduras salteadas", "precio": 16.9}, {"id": 31, "cat": "Parrilla", "nombre": "Dorada a la brasa", "desc": "Con ensalada y limón", "precio": 17.9}, {"id": 32, "cat": "Parrilla", "nombre": "Pulpo a la brasa", "desc": "Patata confitada y pimentón", "precio": 19.9}, {"id": 33, "cat": "Para compartir", "nombre": "Parrillada Alfredo", "desc": "Churrasco, costillas, criollo y pollo", "precio": 34.9}, {"id": 34, "cat": "Para compartir", "nombre": "Parrillada familiar", "desc": "Para 4 personas: ternera, pollo, costillas y criollo", "precio": 54.9}, {"id": 35, "cat": "Para compartir", "nombre": "Tabla de ibéricos y quesos", "desc": "Para 2-3 personas", "precio": 18.9}, {"id": 36, "cat": "Para compartir", "nombre": "Tabla de quesos", "desc": "Con membrillo y nueces", "precio": 14.9}, {"id": 37, "cat": "Para compartir", "nombre": "Huevos rotos con jamón", "desc": "Patatas caseras", "precio": 11.5}, {"id": 38, "cat": "Para compartir", "nombre": "Huevos rotos con chistorra", "desc": "Patatas caseras", "precio": 11.9}, {"id": 39, "cat": "Para compartir", "nombre": "Fritura mixta", "desc": "Calamares, gambas y pescado", "precio": 19.9}, {"id": 40, "cat": "Para compartir", "nombre": "Nachos Alfredo", "desc": "Queso fundido, guacamole y pico de gallo", "precio": 10.9}, {"id": 41, "cat": "Guarniciones", "nombre": "Patatas fritas caseras", "desc": "Con sal en escamas", "precio": 4.5}, {"id": 42, "cat": "Guarniciones", "nombre": "Patatas panadera", "desc": "Con cebolla y pimiento", "precio": 4.9}, {"id": 43, "cat": "Guarniciones", "nombre": "Verduras a la brasa", "desc": "Calabacín, pimiento, cebolla y champiñón", "precio": 5.9}, {"id": 44, "cat": "Guarniciones", "nombre": "Ensalada de guarnición", "desc": "Lechuga, tomate y cebolla", "precio": 3.9}, {"id": 45, "cat": "Guarniciones", "nombre": "Arroz blanco", "desc": "Suelto, con ajo", "precio": 3.5}, {"id": 46, "cat": "Guarniciones", "nombre": "Champiñones a la brasa", "desc": "Con ajo y perejil", "precio": 5.5}, {"id": 47, "cat": "Guarniciones", "nombre": "Mazorca a la brasa", "desc": "Con mantequilla y sal", "precio": 4.5}, {"id": 48, "cat": "Guarniciones", "nombre": "Salsa chimichurri extra", "desc": "Casera", "precio": 1.5}, {"id": 49, "cat": "Guarniciones", "nombre": "Salsa BBQ extra", "desc": "Casera", "precio": 1.5}, {"id": 50, "cat": "Guarniciones", "nombre": "Alioli extra", "desc": "Casero", "precio": 1.5}, {"id": 51, "cat": "Postres", "nombre": "Tarta de queso al horno", "desc": "Con frutos rojos", "precio": 5.5}, {"id": 52, "cat": "Postres", "nombre": "Brownie con helado", "desc": "Chocolate caliente", "precio": 5.9}, {"id": 53, "cat": "Postres", "nombre": "Flan casero", "desc": "Caramelo tostado", "precio": 4.5}, {"id": 54, "cat": "Postres", "nombre": "Tiramisú", "desc": "Clásico italiano", "precio": 5.9}, {"id": 55, "cat": "Postres", "nombre": "Arroz con leche", "desc": "Con canela", "precio": 4.5}, {"id": 56, "cat": "Postres", "nombre": "Helado artesano", "desc": "Vainilla, chocolate o fresa", "precio": 4.9}, {"id": 57, "cat": "Postres", "nombre": "Fruta de temporada", "desc": "Según mercado", "precio": 4.5}, {"id": 58, "cat": "Postres", "nombre": "Coulant de chocolate", "desc": "Corazón fundido, con helado", "precio": 6.5}, {"id": 59, "cat": "Bebidas", "nombre": "Agua mineral", "desc": "50 cl", "precio": 1.5}, {"id": 60, "cat": "Bebidas", "nombre": "Agua con gas", "desc": "50 cl", "precio": 1.8}, {"id": 61, "cat": "Bebidas", "nombre": "Refresco", "desc": "Coca-Cola, Fanta, Sprite", "precio": 2.5}, {"id": 62, "cat": "Bebidas", "nombre": "Zumo natural de naranja", "desc": "Recién exprimido", "precio": 3.5}, {"id": 63, "cat": "Bebidas", "nombre": "Cerveza de barril", "desc": "Caña", "precio": 2.8}, {"id": 64, "cat": "Bebidas", "nombre": "Cerveza botellín", "desc": "33 cl", "precio": 3.0}, {"id": 65, "cat": "Bebidas", "nombre": "Cerveza sin alcohol", "desc": "33 cl", "precio": 2.8}, {"id": 66, "cat": "Bebidas", "nombre": "Vino de la casa", "desc": "Copa", "precio": 3.5}, {"id": 67, "cat": "Bebidas", "nombre": "Botella vino tinto", "desc": "Rioja o Ribera", "precio": 16.9}, {"id": 68, "cat": "Bebidas", "nombre": "Botella vino blanco", "desc": "Albariño o Rueda", "precio": 15.9}, {"id": 69, "cat": "Bebidas", "nombre": "Tinto de verano", "desc": "Con limón o gaseosa", "precio": 3.5}, {"id": 70, "cat": "Bebidas", "nombre": "Sangría", "desc": "Jarra 1 litro", "precio": 12.9}, {"id": 71, "cat": "Bebidas", "nombre": "Café", "desc": "Solo, con leche o cortado", "precio": 1.6}, {"id": 72, "cat": "Bebidas", "nombre": "Café con hielo", "desc": "", "precio": 1.8}, {"id": 73, "cat": "Bebidas", "nombre": "Infusión", "desc": "Té, manzanilla o poleo", "precio": 1.8}];
// === CONTRASEÑA PERSONAL / CAJA ===
// La contraseña no va escrita en el código: solo su huella SHA-256.
// Para cambiarla, calcula la huella de la nueva con el mismo texto inicial
// 'carta-alfredo-personal-v2:' delante y sustituye el valor de abajo.
const HUELLA_CONTRASENA_PERSONAL='2c01bc620780bbcf3f9c27adf397e3421692ff997aeafecf38449cc9e0b8f236';
async function huellaTexto(texto){
  const datos=new TextEncoder().encode(texto);
  const resumen=await crypto.subtle.digest('SHA-256',datos);
  return [...new Uint8Array(resumen)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
function protegerConPin(alEntrar){
  const local=(new URLSearchParams(location.search).get('local')||'alfredo');
  const clave='personal-ok-v2-'+local, claveIntentos='personal-intentos-v2-'+local;
  try{
    const hasta=Number(sessionStorage.getItem(clave)||0);
    if(hasta>Date.now()){alEntrar();return}
  }catch(e){}
  const capa=document.createElement('div');
  capa.style.cssText='position:fixed;inset:0;background:#201106;color:#f5ead9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;z-index:9999;font-family:Arial;padding:24px;text-align:center';
  capa.innerHTML='<h1 style="margin:0;font-size:40px">🔒 Personal</h1><p style="font-size:24px;margin:0">Introduce la contraseña de personal</p>'
    +'<input id="pinInput" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="40" placeholder="Contraseña" style="font-size:30px;padding:16px;width:min(380px,90vw);text-align:center;border-radius:14px;border:0">'
    +'<button id="pinBtn" style="font-size:28px;padding:16px 42px;border-radius:14px;border:0;background:#e8a33d;font-weight:900;cursor:pointer">Entrar</button>'
    +'<div id="pinError" style="color:#ff9c9c;font-size:22px;font-weight:bold;min-height:28px"></div>';
  document.body.appendChild(capa);
  const input=capa.querySelector('#pinInput'),error=capa.querySelector('#pinError'),boton=capa.querySelector('#pinBtn');
  function leerIntentos(){try{return JSON.parse(localStorage.getItem(claveIntentos))||{fallos:0,bloqueoHasta:0}}catch(e){return{fallos:0,bloqueoHasta:0}}}
  function guardarIntentos(v){try{localStorage.setItem(claveIntentos,JSON.stringify(v))}catch(e){}}
  async function comprobar(){
    const intentos=leerIntentos();
    const espera=Math.ceil((intentos.bloqueoHasta-Date.now())/1000);
    if(espera>0){error.textContent='Demasiados intentos. Espera '+espera+' segundos.';return}
    boton.disabled=true;
    let correcta=false;
    try{correcta=(await huellaTexto('carta-alfredo-personal-v2:'+input.value.trim()))===HUELLA_CONTRASENA_PERSONAL}catch(e){}
    boton.disabled=false;
    if(correcta){
      guardarIntentos({fallos:0,bloqueoHasta:0});
      // Sesión de personal de 8 horas en esta pestaña.
      try{sessionStorage.setItem(clave,String(Date.now()+8*60*60*1000))}catch(e){}
      capa.remove();alEntrar();
    }else{
      intentos.fallos=(intentos.fallos||0)+1;
      if(intentos.fallos>=5){intentos.bloqueoHasta=Date.now()+5*60*1000;intentos.fallos=0;error.textContent='Demasiados intentos. Bloqueado 5 minutos.'}
      else error.textContent='Contraseña incorrecta';
      guardarIntentos(intentos);
      input.value='';input.focus();
    }
  }
  boton.addEventListener('click',comprobar);
  input.addEventListener('keydown',e=>{if(e.key==='Enter')comprobar()});
  input.focus();
}
// === FIREBASE FIRESTORE ===
// Pega aquí la configuración pública de la app web del proyecto carta-alfredo.
// Sin configuración usa localStorage (solo mismo navegador) para no romper la carta.
const FIREBASE_CONFIG={apiKey:"AIzaSyAHon_qdp1DR98jdfwMCvAEAD8OL9ZLMn8",authDomain:"carta-alfredo.firebaseapp.com",projectId:"carta-alfredo",storageBucket:"carta-alfredo.firebasestorage.app",messagingSenderId:"1061638087376",appId:"1:1061638087376:web:9e895679be412a803f34d5"};
const LOCAL_ID=(new URLSearchParams(location.search).get('local')||'alfredo').replace(/[^a-z0-9-]/gi,'').toLowerCase()||'alfredo';
const CLAVE_PEDIDOS=LOCAL_ID+'-pedidos-v2', CLAVE_AGOTADOS=LOCAL_ID+'-agotados-v2', CLAVE_SESIONES=LOCAL_ID+'-sesiones-v3';
function leer(clave,defecto){try{const v=JSON.parse(localStorage.getItem(clave));return Array.isArray(v)?v:defecto}catch(e){return defecto}}
function leerObjeto(clave){try{const v=JSON.parse(localStorage.getItem(clave));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(e){return {}}}
function guardar(clave,valor){localStorage.setItem(clave,JSON.stringify(valor))}
let _db=null,_pedidosCache=null,_agotadosCache=null,_sesionesCache=null;
function pedidos(){return _pedidosCache||leer(CLAVE_PEDIDOS,[])}
function agotados(){return _agotadosCache||leer(CLAVE_AGOTADOS,[])}
// === SEGURIDAD POR MESA: LLAVE EN EL CHIP ===
// El enlace grabado en el chip de cada mesa lleva su llave secreta
// (?mesa=1&llave=...). Al abrir desde el chip se puede pedir sin escribir
// nada, durante 10 minutos; apoyando otra vez se renueva. Al cobrar,
// cobrarMesa() sube la época de la mesa y toda sesión abierta antes muere:
// quien se fue con la página abierta ya no puede pedir para los siguientes.
// Nadie tiene que hacer nada extra: ni cliente ni camarero.
//
// OJO, dónde vive el estado de las mesas: las reglas de Firestore
// PUBLICADAS (2026-12-27) solo permiten las colecciones pedidos y
// agotados; leer locales/{local}/mesas devuelve 403 (comprobado
// 2026-12-31), y por eso la entrada con llave no creaba sesión.
// Hasta que se publiquen las firestore.rules de este repo, el estado
// de sesiones vive en el documento agotados/mesas (campo sesiones),
// que sí está permitido. No borrar ese documento.
const LLAVES_MESA={1:'aca6cc805e0c',2:'2d8159bd3521',3:'00b5d5e43e7a',4:'099c6422f1c6',5:'77c4d3ace181',6:'c44050a4706b',7:'31c1b9b82ff9',8:'7c68be8e2966',9:'bf015938a4e4',10:'0a5bfd74c8c9'};
const DURACION_SESION_MS=10*60*1000;
function sesiones(){return _sesionesCache||leerObjeto(CLAVE_SESIONES)}
function estadoMesa(mesa){const e=sesiones()[mesa];return e&&typeof e==='object'?e:{epoca:String(e||''),aprobadaEpoca:'',solicitudEpoca:''}}
function epocaMesa(mesa){return String(estadoMesa(mesa).epoca||'')}
function mesaAprobada(mesa){const e=estadoMesa(mesa);return !!e.epoca&&String(e.aprobadaEpoca||'')===String(e.epoca)}
function mesaQuierePedir(mesa){const e=estadoMesa(mesa);return !!e.epoca&&String(e.solicitudEpoca||'')===String(e.epoca)&&!mesaAprobada(mesa)}
function llaveCorrecta(mesa,llave){return !!llave&&String(llave)===LLAVES_MESA[mesa]}
function enlaceMesa(mesa){return location.origin+location.pathname.replace(/[^/]*$/,'')+'?mesa='+mesa+'&llave='+LLAVES_MESA[mesa]}
function pedidoDeSesionActual(p){
  const actual=epocaMesa(p.mesa);
  return !actual||String(p.sesion||'')===actual;
}
function refSesiones(){return _db.collection('locales').doc(LOCAL_ID).collection('agotados').doc('mesas')}
function sesionesDesdeMapa(mapa){
  const obj={};
  Object.entries(mapa||{}).forEach(([mesa,d])=>{obj[mesa]={epoca:String((d&&d.epoca)||''),aprobadaEpoca:String((d&&d.aprobadaEpoca)||''),solicitudEpoca:String((d&&d.solicitudEpoca)||'')}});
  return obj;
}
async function asegurarSesiones(mesas){
  if(_db){
    try{
      const ref=refSesiones();
      const mapa=await _db.runTransaction(async tx=>{
        const doc=await tx.get(ref);
        const sesionesMapa={...((doc.exists&&doc.data().sesiones)||{})};
        let cambiado=!doc.exists;
        mesas.forEach(mesa=>{
          if(!(Number(sesionesMapa[mesa]&&sesionesMapa[mesa].epoca)>=1)){
            sesionesMapa[mesa]={epoca:1,aprobadaEpoca:0,solicitudEpoca:0};
            cambiado=true;
          }
        });
        if(cambiado)tx.set(ref,{ids:[],sesiones:sesionesMapa},{merge:true});
        return sesionesMapa;
      });
      _sesionesCache={...sesiones(),...sesionesDesdeMapa(mapa)};
    }catch(e){console.error(e)}
    return;
  }
  const obj={...sesiones()};let cambiado=false;
  mesas.forEach(mesa=>{if(!(Number(estadoMesa(mesa).epoca)>=1)){obj[mesa]={epoca:'1',aprobadaEpoca:'0',solicitudEpoca:'0'};cambiado=true}});
  _sesionesCache=obj;
  if(cambiado)guardar(CLAVE_SESIONES,obj);
}
// Devuelve la época actual si la llave es la de esa mesa; si no, ''.
async function validarLlaveMesa(mesa,llave){
  if(!llaveCorrecta(mesa,llave))return '';
  if(_db){
    try{
      const doc=await refSesiones().get();
      const mapa=(doc.exists&&doc.data().sesiones)||{};
      _sesionesCache={...sesiones(),...sesionesDesdeMapa(mapa)};
      if(!epocaMesa(mesa)){
        // Primera vez en esta mesa: crear su sesión y volver a leerla.
        await asegurarSesiones([mesa]);
      }
      return epocaMesa(mesa);
    }catch(e){console.error(e)}
  }else if(!epocaMesa(mesa)){
    await asegurarSesiones([mesa]);
  }
  return epocaMesa(mesa);
}
// === APROBACIÓN DEL PRIMER PEDIDO ===
// Al abrir desde el chip, si la mesa aún no está aprobada en esta sesión,
// se avisa al camarero («Mesa X quiere pedir»). Con un toque acepta y
// desde ahí todos los móviles de esa mesa pueden pedir. Al cobrar cambia
// la época y el siguiente grupo necesita aprobación nueva.
async function solicitarAprobacion(mesa,epoca){
  if(mesaAprobada(mesa)||String(estadoMesa(mesa).solicitudEpoca||'')===String(epoca))return;
  if(_db){
    try{
      await asegurarSesiones([mesa]);
      await refSesiones().update({ids:[],['sesiones.'+mesa+'.solicitudEpoca']:Number(epoca)});
      _sesionesCache={...sesiones(),[mesa]:{...estadoMesa(mesa),solicitudEpoca:String(epoca)}};
    }catch(e){console.error(e)}
  }else{
    const obj={...sesiones(),[mesa]:{...estadoMesa(mesa),solicitudEpoca:String(epoca)}};
    _sesionesCache=obj;guardar(CLAVE_SESIONES,obj);
  }
}
async function aprobarMesa(mesa){
  const epoca=epocaMesa(mesa);
  if(_db){
    await asegurarSesiones([mesa]);
    await refSesiones().update({ids:[],['sesiones.'+mesa+'.aprobadaEpoca']:Number(epocaMesa(mesa))});
    _sesionesCache={...sesiones(),[mesa]:{...estadoMesa(mesa),aprobadaEpoca:epocaMesa(mesa)}};
  }else{
    const obj={...sesiones(),[mesa]:{...estadoMesa(mesa),aprobadaEpoca:epoca}};
    _sesionesCache=obj;guardar(CLAVE_SESIONES,obj);
  }
}
function escaparHtml(v){return String(v||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function euros(n){return Number(n||0).toFixed(2).replace('.',',')+' €'}
// === PRECIOS FIJADOS POR EL SISTEMA ===
// El móvil del cliente solo dice qué producto (id) y cuántos. El nombre y el
// precio salen siempre de PRODUCTOS, y el total se recalcula aquí y también
// al mostrar/cobrar: aunque alguien altere un precio en su móvil o en un
// pedido guardado, la cuenta usa el precio de la carta.
function productoReal(item){
  if(!item)return null;
  return PRODUCTOS.find(p=>p.id===Number(item.id))||PRODUCTOS.find(p=>p.nombre===item.nombre)||null;
}
function nombreReal(item){const p=productoReal(item);return p?p.nombre:escaparHtml(item&&item.nombre||'Producto')}
function precioReal(item){const p=productoReal(item);return p?p.precio:0}
function cantidadReal(item){const n=Math.floor(Number(item&&item.cantidad));return Number.isFinite(n)?Math.min(20,Math.max(0,n)):0}
function totalPedido(pedido){
  const suma=(pedido&&Array.isArray(pedido.items)?pedido.items:[]).reduce((s,x)=>s+precioReal(x)*cantidadReal(x),0);
  return Math.round(suma*100)/100;
}
function prepararPedido(pedido){
  const porId={};
  (Array.isArray(pedido.items)?pedido.items:[]).forEach(x=>{
    const p=productoReal(x),cantidad=cantidadReal(x);
    if(p&&cantidad>0)porId[p.id]=Math.min(20,(porId[p.id]||0)+cantidad);
  });
  const items=Object.entries(porId).map(([id,cantidad])=>{
    const p=PRODUCTOS.find(x=>x.id===Number(id));
    return{id:p.id,nombre:p.nombre,precio:p.precio,cantidad:cantidad};
  });
  if(!items.length)throw new Error('Elige algo primero');
  if(items.reduce((s,x)=>s+x.cantidad,0)>60)throw new Error('Pedido demasiado grande. Habla con el camarero.');
  return{...pedido,items:items,total:totalPedido({items:items})};
}
// === LÍMITE DE PEDIDOS SEGUIDOS ===
// Por mesa y sesión: mínimo 30 segundos entre pedidos y máximo 5 pedidos
// en 10 minutos. Al cobrar cambia la sesión y el contador empieza de cero.
const ESPERA_ENTRE_PEDIDOS_MS=30*1000, MAX_PEDIDOS_10_MIN=5, VENTANA_PEDIDOS_MS=10*60*1000;
function momentoPedido(p){
  if(p.creadoEn&&typeof p.creadoEn.toMillis==='function')return p.creadoEn.toMillis();
  return Number(p.creadoEnCliente)||0;
}
function comprobarLimitePedidos(mesa,sesion){
  const ahora=Date.now();
  const recientes=pedidos()
    .filter(p=>p.mesa===mesa&&String(p.sesion||'')===String(sesion||''))
    .map(momentoPedido).filter(t=>t>ahora-VENTANA_PEDIDOS_MS).sort((a,b)=>b-a);
  let ultimo=recientes[0]||0;
  try{ultimo=Math.max(ultimo,Number(localStorage.getItem(LOCAL_ID+'-ultimo-pedido-'+mesa+'-'+sesion)||0))}catch(e){}
  if(ultimo&&ahora-ultimo<ESPERA_ENTRE_PEDIDOS_MS){
    throw new Error('Espera '+Math.ceil((ESPERA_ENTRE_PEDIDOS_MS-(ahora-ultimo))/1000)+' segundos para pedir otra vez.');
  }
  if(recientes.length>=MAX_PEDIDOS_10_MIN){
    throw new Error('Esta mesa ya ha hecho '+MAX_PEDIDOS_10_MIN+' pedidos en 10 minutos. Habla con el camarero.');
  }
}
function iniciarDatos(alCambiar){
  if(FIREBASE_CONFIG&&window.firebase){
    try{
      if(!firebase.apps.length)firebase.initializeApp(FIREBASE_CONFIG);
      _db=firebase.firestore();
      const localRef=_db.collection('locales').doc(LOCAL_ID);
      localRef.collection('pedidos').orderBy('creadoEn','asc').onSnapshot(s=>{
        _pedidosCache=s.docs.map(doc=>({id:doc.id,...doc.data()}));alCambiar();
      },e=>{console.error(e);alCambiar()});
      localRef.collection('agotados').onSnapshot(s=>{
        s.docs.forEach(doc=>{
          if(doc.id==='lista')_agotadosCache=Array.isArray(doc.data().ids)?doc.data().ids:[];
          if(doc.id==='mesas')_sesionesCache=sesionesDesdeMapa(doc.data().sesiones);
        });
        alCambiar();
      },e=>{console.error(e);alCambiar()});
      return;
    }catch(e){console.error(e)}
  }
  alCambiar();
}
async function crearPedido(pedido){
  // Nombre, precio y total se reconstruyen desde la carta, nunca del cliente.
  const limpio=prepararPedido(pedido);
  comprobarLimitePedidos(limpio.mesa,limpio.sesion);
  limpio.creadoEnCliente=Date.now();
  if(_db){
    await _db.collection('locales').doc(LOCAL_ID).collection('pedidos').add({...limpio,creadoEn:firebase.firestore.FieldValue.serverTimestamp()});
  }else{
    const lista=pedidos();limpio.id=limpio.id||('p'+Date.now());lista.push(limpio);guardar(CLAVE_PEDIDOS,lista);
  }
  try{localStorage.setItem(LOCAL_ID+'-ultimo-pedido-'+limpio.mesa+'-'+limpio.sesion,String(limpio.creadoEnCliente))}catch(e){}
}
async function actualizarEstado(id,estado){
  if(_db){await _db.collection('locales').doc(LOCAL_ID).collection('pedidos').doc(id).update({estado});return}
  const l=pedidos();const p=l.find(x=>x.id===id);if(p){p.estado=estado;guardar(CLAVE_PEDIDOS,l)}
}
async function guardarAgotados(ids){
  if(_db){await _db.collection('locales').doc(LOCAL_ID).collection('agotados').doc('lista').set({ids});return}
  guardar(CLAVE_AGOTADOS,ids);
}

async function cobrarMesa(mesa){
  const pendientes=pedidos().filter(p=>p.mesa===mesa&&p.estado!=='Cancelado'&&p.estado!=='Cobrado');
  // Al cobrar sube la época: toda sesión abierta antes queda muerta y
  // para pedir otra vez hay que volver a apoyar el móvil en el chip.
  const nuevaEpoca=String((Number(epocaMesa(mesa))||1)+1);
  if(_db){
    await asegurarSesiones([mesa]);
    const localRef=_db.collection('locales').doc(LOCAL_ID);
    const batch=_db.batch();
    pendientes.forEach(p=>batch.update(localRef.collection('pedidos').doc(p.id),{estado:'Cobrado'}));
    batch.update(localRef.collection('agotados').doc('mesas'),{ids:[],['sesiones.'+mesa+'.epoca']:Number(nuevaEpoca)});
    await batch.commit();
    _sesionesCache={...sesiones(),[mesa]:{...estadoMesa(mesa),epoca:nuevaEpoca}};
    return nuevaEpoca;
  }
  const l=pedidos();l.forEach(p=>{if(p.mesa===mesa&&p.estado!=='Cancelado')p.estado='Cobrado'});guardar(CLAVE_PEDIDOS,l);
  const obj={...sesiones(),[mesa]:{...estadoMesa(mesa),epoca:nuevaEpoca}};_sesionesCache=obj;guardar(CLAVE_SESIONES,obj);
  return nuevaEpoca;
}
