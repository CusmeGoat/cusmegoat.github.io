// Public, illustrative paths. No company identifiers, live data or production connections.
export interface Walkthrough {
  title: [string, string];
  story: string;
  decision: string;
  testLabel: string;
  normal: [string, string, string];
  exception: [string, string, string];
  layers: [string, string, string][];
}

export const paths: Record<string, Walkthrough> = {
  agrocommunity: {
    title: ['Una pregunta,', 'un viaje menos.'],
    story: 'En una zona rural de Daule, consultar un documento implicaba ir a la sede de la asociación. Creamos una app para que los socios pudieran preguntar desde su celular.',
    decision: 'Los documentos se preparan al subirlos. Cuando alguien pregunta, la búsqueda compara significados y recupera el fragmento junto con la página que lo respalda.',
    testLabel: 'Probar sin fuente',
    normal: ['¿Qué llevo para pedir mi certificado de afiliación?', 'Presenta el formulario y una copia de tu identificación en secretaría.', 'Guía de trámites · pág. 3'],
    exception: ['¿Cuánto cuesta el certificado de afiliación?', 'La guía no indica el costo. Confírmalo con la secretaría de la asociación.', 'Sin evidencia sobre el costo'],
    layers: [
      ['App móvil', 'React Native', 'La app envía la pregunta del socio y muestra la respuesta junto a la fuente.'],
      ['Validar acceso', 'Node.js · Express', 'La API comprueba la sesión del socio antes de enviar la consulta al buscador.'],
      ['Buscar por significado', 'Python · FastAPI', 'El servicio representa la pregunta como un vector para compararla con los fragmentos del documento.'],
      ['Recuperar texto', 'PostgreSQL · pgvector', 'La búsqueda devuelve texto y página. Un fragmento parecido puede no contener el dato solicitado.'],
    ],
  },
  documentacion: {
    title: ['Del repositorio', 'al pase técnico.'],
    story: 'Creé un generador de borradores para que el equipo revise los datos de un despliegue sin transcribirlos de varios archivos.',
    decision: 'Cada dato conserva su origen. Los campos pendientes quedan visibles para la revisión humana antes del pase.',
    testLabel: 'Omitir un manifiesto',
    normal: ['Preparar el pase de inventario v1.2', 'Se identificaron la versión, la configuración de despliegue y la ruta de verificación.', 'Borradores de Word y Excel'],
    exception: ['Falta el manifiesto del ambiente', 'La versión está disponible. La configuración de despliegue queda pendiente de revisión.', 'Falta una fuente'],
    layers: [
      ['Seleccionar versión', 'Git', 'La referencia de Git identifica qué revisión se está documentando.'],
      ['Leer el proyecto', 'Maven · OpenShift 4', 'El descriptor de Maven y los manifiestos aportan datos de la aplicación y del ambiente.'],
      ['Organizar datos', 'Python · Flask', 'El generador asocia cada valor a su archivo de origen y marca los campos que requieren revisión.'],
      ['Crear borradores', 'OOXML', 'El equipo recibe documentos editables y revisa la información antes de aprobar el pase.'],
    ],
  },
  bolsillo: {
    title: ['Un gasto,', 'un saldo al día.'],
    story: 'Creé Mi Bolsillo para consultar los movimientos del mes, registrar gastos y programar pagos recurrentes desde distintos dispositivos.',
    decision: 'La interfaz distingue los ingresos de los gastos y muestra los movimientos de la cuenta activa. El ejemplo usa datos ficticios.',
    testLabel: 'Probar monto inválido',
    normal: ['Registrar un gasto de $8,50', 'Con ingresos de $150,00 y gastos anteriores de $64,50, el total gastado sube a $73,00.', 'Saldo disponible · $77,00'],
    exception: ['Registrar un gasto de $0,00', 'Ingresa un importe mayor que cero. El ejemplo conserva el saldo anterior y no registra el gasto.', 'Saldo sin cambios · $85,50'],
    layers: [
      ['Captura', 'React · TypeScript', 'El formulario recibe el importe y permite corregir los datos antes de guardar.'],
      ['Validación', 'TypeScript', 'En la demo, el cálculo se hace en centavos y se rechazan importes no válidos.'],
      ['Acceso personal', 'Supabase', 'La cuenta activa determina qué movimientos se pueden consultar en la aplicación.'],
      ['Movimientos', 'PostgreSQL', 'Los ingresos y gastos del mes permiten calcular el saldo disponible.'],
    ],
  },
  'caso-1': {
    title: ['De la solicitud', 'a la aprobación.'],
    story: 'Desarrollé flujos para registrar, consultar y aprobar solicitudes de distribuidores. También participé en el despliegue de las aplicaciones.',
    decision: 'El formulario guía al usuario y el servicio valida la operación antes de guardar los datos.',
    testLabel: 'Omitir un dato',
    normal: ['Enviar solicitud de registro', 'La información está completa. La solicitud entra en la bandeja de aprobaciones.', 'Pendiente de aprobación'],
    exception: ['Falta el identificador del distribuidor', 'La interfaz señala el campo pendiente y permite completar la solicitud.', 'En edición'],
    layers: [
      ['Formulario', 'Angular · PrimeNG', 'Los componentes organizan la captura, consulta y edición de solicitudes.'],
      ['Validaciones', 'Java 17 · Spring Boot', 'Los servicios REST verifican los datos de la operación.'],
      ['Registro', 'Oracle', 'El registro queda disponible para su consulta y aprobación.'],
      ['Operación', 'OpenShift 4', 'Las imágenes y manifiestos permiten desplegar frontend y backend por ambiente.'],
    ],
  },
  'caso-2': {
    title: ['Una decisión', 'con su motivo.'],
    story: 'Ajusté reglas de evaluación y mensajes de diagnóstico para que el analista pueda entender por qué una solicitud pasa a revisión.',
    decision: 'La evaluación se realiza en el servicio. La pantalla traduce el resultado a un mensaje que el analista pueda usar.',
    testLabel: 'Simular revisión',
    normal: ['Evaluar una solicitud de servicio', 'La información del ejemplo está completa y la evaluación permite continuar la venta.', 'Continuar'],
    exception: ['Faltan datos para la evaluación', 'El analista recibe el motivo y puede revisar qué información debe completar.', 'Revisión manual'],
    layers: [
      ['Solicitud', 'Angular', 'La interfaz recoge los datos necesarios para iniciar la evaluación.'],
      ['Información', 'Oracle · MongoDB', 'El servicio consulta los datos asociados a la solicitud.'],
      ['Evaluación', 'Java · Spring', 'Las validaciones determinan si la operación continúa o requiere revisión.'],
      ['Diagnóstico', 'Angular', 'El analista consulta el resultado y el motivo en la misma interfaz.'],
    ],
  },
  'caso-3': {
    title: ['De muchas filas', 'a un lote trazable.'],
    story: 'Implementé la carga desde Excel y una bitácora para que el equipo pueda buscar y exportar los resultados de cada lote.',
    decision: 'El lote sirve de referencia para localizar los registros que necesitan revisión y consultar el resultado del proceso.',
    testLabel: 'Probar una fila incompleta',
    normal: ['Importar una hoja de clientes', 'El lote queda disponible para consultar los resultados de la carga.', 'Lote registrado'],
    exception: ['Una fila está incompleta', 'El equipo consulta la bitácora del ejemplo para localizar la fila y corregirla.', 'Lote con observaciones'],
    layers: [
      ['Origen', 'Excel', 'La hoja agrupa la información que se va a importar.'],
      ['Carga', 'Oracle SQL', 'Los registros se procesan como parte del lote seleccionado.'],
      ['Seguimiento', 'Bitácora', 'Los resultados se pueden buscar y exportar para su revisión.'],
    ],
  },
  'caso-4': {
    title: ['Un archivo', 'verificado al llegar.'],
    story: 'Colaboré en el intercambio de archivos entre una aplicación local y un portal. El objetivo era detectar alteraciones durante el traslado.',
    decision: 'La verificación comprueba la integridad y autenticidad del archivo. La confidencialidad se trata por separado.',
    testLabel: 'Simular archivo alterado',
    normal: ['Recibir un archivo de ejemplo', 'La verificación coincide y el flujo puede continuar.', 'Integridad verificada'],
    exception: ['El archivo cambió durante el traslado', 'La verificación falla y el ejemplo detiene la importación.', 'Archivo rechazado'],
    layers: [
      ['Preparación', 'Python', 'La aplicación local prepara el archivo para su intercambio.'],
      ['Recepción', 'Angular', 'El portal permite seleccionar y cargar el archivo.'],
      ['Verificación', 'Java · Spring Boot', 'El servicio comprueba la integridad del archivo mediante HMAC-SHA256.'],
      ['Procesamiento', 'PL/SQL', 'La carga continúa después de las validaciones del servicio.'],
    ],
  },
  'caso-5': {
    title: ['De un cambio', 'a un servicio activo.'],
    story: 'Participé en migraciones a OpenShift 4. Ajusté imágenes, manifiestos y recursos por ambiente y revisé los servicios después del despliegue.',
    decision: 'Un pipeline terminado no garantiza que la aplicación atienda tráfico. También reviso el estado de los servicios y las pruebas del ambiente.',
    testLabel: 'Simular un HTTP 503',
    normal: ['Publicar una nueva versión', 'La comprobación de disponibilidad responde correctamente. El equipo puede validar la aplicación.', 'HTTP 200 · Disponible'],
    exception: ['La versión está desplegada', 'El servicio devuelve un error. Revisa la ruta, los destinos del servicio y el estado de los pods.', 'HTTP 503 · Sin servicio'],
    layers: [
      ['Versión', 'GitLab', 'La revisión de código identifica el cambio que se va a entregar.'],
      ['Pipeline', 'Jenkins · SonarQube', 'El equipo revisa la ejecución y los resultados del análisis de calidad.'],
      ['Imagen', 'Docker', 'El Dockerfile define cómo se prepara la aplicación para su ejecución.'],
      ['Despliegue', 'OpenShift 4', 'Los manifiestos definen la configuración del ambiente. Las pruebas confirman la disponibilidad.'],
    ],
  },
  'caso-6': {
    title: ['Cada solicitud,', 'en un solo formato.'],
    story: 'Trabajé en la normalización de solicitudes y su consulta desde Angular. El ambiente incluye tableros de monitoreo.',
    decision: 'Un formato común facilita la consulta desde la API. Los tableros ayudan a observar el comportamiento del entorno.',
    testLabel: 'Probar datos incompletos',
    normal: ['Recibir una solicitud', 'El servicio normaliza el registro y la interfaz lo recupera desde la API.', 'Disponible para consulta'],
    exception: ['Falta un dato requerido', 'En el ejemplo se aparta el registro para revisarlo antes de incorporarlo a las consultas.', 'Requiere corrección'],
    layers: [
      ['Normalización', 'Java · Spring Boot', 'El servicio transforma las solicitudes al formato común.'],
      ['Persistencia', 'MySQL', 'La base de datos conserva la solicitud normalizada.'],
      ['Consulta', 'API REST · Angular', 'La interfaz obtiene los registros desde el servicio.'],
      ['Monitoreo', 'Grafana · Docker Compose', 'Los tableros del entorno permiten observar el servicio.'],
    ],
  },
};
