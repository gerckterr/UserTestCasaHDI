/**
 * User test Seguro de Casa HDI: recibe cada sesión del prototipo y la escribe en este Google Sheet.
 * Una fila por sesión (session_id). Si la sesión vuelve a enviar datos, se actualiza la misma fila,
 * así se ve hasta qué pantalla llegó cada persona aunque abandone.
 *
 * Instalación: ver README.md del repositorio.
 */

const HOJA_SESIONES = 'Sesiones R2';
const HOJA_ATORADOS = 'Me atoré R2';

const PASOS = ['landing', 'casa', 'contacto', 'codigo', 'paquetes', 'q1', 'identidad', 'ine', 'datos',
  'poliza', 'q2', 'pago', 'listo', 'q3', 'fin'];

const COLUMNAS = [
  ['session_id', s => s.sid],
  ['version', s => s.version],
  ['escala', s => s.escala],
  ['fecha_inicio', s => s.inicio],
  ['fecha_fin', s => s.fin || ''],
  ['nombre', s => (s.perfil || {}).nombre || ''],
  ['dispositivo', s => s.dispositivo],
  ['tiene_seguro_casa', s => (s.perfil || {}).seguro_casa || ''],
  ['ha_comprado_en_linea', s => (s.perfil || {}).compro_en_linea || ''],
  ['pantalla_alcanzada', s => s.ultimo_paso],
  ['paso_max_funnel', s => ['Portada', 'Casa', 'Contacto', 'Código', 'Paquetes', 'Identidad', 'Póliza', 'Pago', 'Listo'][s.max_idx || 0]],
  ['completo', s => s.completo ? 'Sí' : 'No'],
  ['abandono_me_atore', s => s.abandono ? 'Sí' : 'No'],
  ['dueno_o_renta', s => e(s).tipo === 'renta' ? 'Renta' : e(s).tipo === 'dueno' ? 'Dueño' : ''],
  ['valor_declarado', s => e(s).valor || ''],
  ['valor_modo', s => e(s).valor_modo || ''],
  ['paquete', s => e(s).paquete || ''],
  ['periodicidad_en_paquetes', s => e(s).periodicidad || ''],
  ['periodicidad_al_pagar', s => e(s).periodicidad_final || ''],
  ['pago', s => e(s).pago || ''],
  ['cobrado_hoy', s => e(s).cobrado_hoy || ''],
  ['detalle_pago', s => e(s).detalle || ''],
  ['identidad', s => e(s).identidad || ''],
  ['domicilio_coincide', s => e(s).coincide || ''],
  ['vivienda', s => e(s).vivienda || ''],
  ['pisos', s => e(s).pisos || ''],
  ['rfc_editado', s => e(s).rfc_editado === undefined ? '' : (e(s).rfc_editado ? 'Sí' : 'No')],
  ['seg_tramo1', s => tramo(s, 'landing', 'q1')],
  ['seg_tramo2', s => tramo(s, 'identidad', 'q2')],
  ['seg_tramo3', s => tramo(s, 'pago', 'q3')],
  ['seg_total', s => tramo(s, 'landing', 'fin')],
  ['t1_facil', s => r(s, 't1', 't1_facil')],
  ['t1_como_eligio_valor', s => r(s, 't1', 't1_valor')],
  ['t1_claro_que_cubre', s => r(s, 't1', 't1_cobertura')],
  ['t1_diferencia_paquetes', s => r(s, 't1', 't1_dif')],
  ['t1_por_que_paquete', s => r(s, 't1', 't1_porque')],
  ['t1_entendio_msi', s => r(s, 't1', 't1_msi')],
  ['t2_facil', s => r(s, 't2', 't2_facil')],
  ['t2_comodo_identidad', s => r(s, 't2', 't2_comodo')],
  ['t2_entendio_pregunta_domicilio', s => r(s, 't2', 't2_coincide')],
  ['t2_dudas', s => r(s, 't2', 't2_duda')],
  ['f_supe_en_que_paso', s => r(s, 't3', 'f_paso')],
  ['f_lenguaje_claro', s => r(s, 't3', 'f_lenguaje')],
  ['f_lo_hice_solo', s => r(s, 't3', 'f_solo')],
  ['f_seguro_con_tarjeta', s => r(s, 't3', 'f_tarjeta')],
  ['f_contratarias', s => r(s, 't3', 'f_contratarias')],
  ['f_entendiste_cuanto_pagas', s => r(s, 't3', 'f_entendiste')],
  ['f_lo_mas_dificil', s => r(s, 't3', 'f_dificil')],
  ['f_que_esperas_despues', s => r(s, 't3', 'f_despues')],
  ['veces_me_atore', s => (s.atorado || []).length],
  ['me_atore_detalle', s => (s.atorado || []).map(a => a.paso + ': ' + a.motivo).join(' | ')],
  ['ev_cambio_periodicidad', s => ev(s, 'cambio_periodicidad')],
  ['ev_cambiar_a_anual', s => ev(s, 'cambiar_a_anual')],
  ['ev_ver_todas_coberturas', s => ev(s, 'ver_todas_coberturas')],
  ['coberturas_abiertas', s => Object.keys(s.eventos || {}).filter(k => k.indexOf('cobertura_') === 0).reduce((t, k) => t + s.eventos[k], 0)],
  ['coberturas_detalle', s => Object.keys(s.eventos || {}).filter(k => k.indexOf('cobertura_') === 0).map(k => k.slice(10) + ' ×' + s.eventos[k]).join(', ')],
  ['ev_valor_boton', s => ev(s, 'valor_boton')],
  ['ev_valor_manual', s => ev(s, 'valor_manual')],
  ['ev_condiciones_generales', s => ev(s, 'ver_condiciones_generales')],
  ['ev_cambio_paquete', s => ev(s, 'cambio_paquete')],
  ['ev_codigo_error', s => ev(s, 'codigo_error')],
  ['ev_reenviar_codigo', s => ev(s, 'reenviar_codigo')],
  ['ev_cambiar_numero', s => ev(s, 'cambiar_numero')],
  ['ev_regresar', s => ev(s, 'regresar')],
  ['ev_ayuda', s => ev(s, 'ayuda')],
  ['ev_descargar_poliza', s => ev(s, 'descargar_poliza')],
  ['pasos_json', s => JSON.stringify(s.pasos || [])],
  ['actualizado', () => new Date()]
];

function e(s) { return s.eleccion || {}; }
function r(s, t, k) { const v = ((s.respuestas || {})[t] || {})[k]; return v === undefined ? '' : v; }
function ev(s, k) { return (s.eventos || {})[k] || 0; }
function primera(s, paso) { const p = (s.pasos || []).find(x => x[0] === paso); return p ? p[1] : null; }
function tramo(s, desde, hasta) {
  const a = primera(s, desde), b = primera(s, hasta);
  return a === null || b === null ? '' : b - a;
}

function hoja(ss, nombre, encabezados) {
  let sh = ss.getSheetByName(nombre);
  if (!sh) sh = ss.insertSheet(nombre);
  if (sh.getLastRow() === 0) {
    sh.appendRow(encabezados);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, encabezados.length).setFontWeight('bold').setBackground('#00672A').setFontColor('#FFFFFF');
  }
  return sh;
}

function doPost(req) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const s = JSON.parse(req.postData.contents);
    if (!s || !s.sid) return salida({ ok: false, error: 'sin session_id' });
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = hoja(ss, HOJA_SESIONES, COLUMNAS.map(c => c[0]));
    const fila = COLUMNAS.map(c => { try { return c[1](s); } catch (err) { return ''; } });

    const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(v => String(v[0])) : [];
    const i = ids.indexOf(String(s.sid));
    if (i === -1) sh.appendRow(fila);
    else sh.getRange(i + 2, 1, 1, fila.length).setValues([fila]);

    // Una fila por cada "Me atoré", sin duplicar al reenviar la sesión.
    const at = s.atorado || [];
    if (at.length) {
      const sa = hoja(ss, HOJA_ATORADOS, ['session_id', 'nombre', 'paso', 'segundo', 'motivo']);
      const ya = sa.getLastRow() > 1 ? sa.getRange(2, 1, sa.getLastRow() - 1, 4).getValues()
        .filter(v => String(v[0]) === String(s.sid)).map(v => v[2] + '|' + v[3]) : [];
      at.forEach(a => {
        if (ya.indexOf(a.paso + '|' + a.seg) === -1) sa.appendRow([s.sid, (s.perfil || {}).nombre || '', a.paso, a.seg, a.motivo]);
      });
    }
    return salida({ ok: true });
  } catch (err) {
    return salida({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return salida({ ok: true, mensaje: 'User test Casa HDI: Web App activa' }); }

function salida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
