export const diagramas = {
  'lente-democratica': [
    {
      titulo: { es: 'Fuentes oficiales', en: 'Official sources' },
      tipo: 'fuente',
      nodos: [
        { etiqueta: 'Votaciones', detalle: { es: 'JSON del Congreso', en: 'Congress JSON' } },
        { etiqueta: 'Iniciativas', detalle: { es: 'y mandatos', en: 'and mandates' } },
        { etiqueta: { es: 'Intervenciones', en: 'Speeches' }, detalle: { es: 'diario de sesiones', en: 'session record' } },
        { etiqueta: { es: 'Programas', en: 'Manifestos' }, detalle: { es: 'y declaraciones de bienes', en: 'and wealth declarations' } }
      ]
    },
    {
      titulo: { es: 'Ingesta en Python', en: 'Python ingest' },
      tipo: 'proceso',
      nodos: [
        {
          etiqueta: { es: 'Normalización', en: 'Normalisation' },
          detalle: { es: 'en la carga, no en la consulta', en: 'at load time, not query time' }
        },
        {
          etiqueta: { es: 'Identidad en cascada', en: 'Cascading identity' },
          detalle: { es: 'alias → trigramas → LLM → revisión', en: 'alias → trigrams → LLM → review' }
        },
        {
          etiqueta: 'FORMACIONELECTORAL',
          detalle: { es: 'desambigua el Grupo Mixto', en: 'disambiguates the Mixed Group' }
        }
      ]
    },
    {
      titulo: { es: 'PostgreSQL', en: 'PostgreSQL' },
      tipo: 'datos',
      nodos: [
        { etiqueta: { es: 'Esquema único', en: 'Single schema' }, detalle: { es: 'sobre Supabase', en: 'on Supabase' } },
        {
          etiqueta: { es: 'Vistas materializadas', en: 'Materialised views' },
          detalle: { es: 'para los agregados de cada carga', en: 'for per-load aggregates' }
        },
        { etiqueta: { es: 'Clasificación CAP', en: 'CAP classification' }, detalle: { es: 'por política pública', en: 'by policy area' } }
      ]
    },
    {
      titulo: { es: 'Capa editorial', en: 'Editorial layer' },
      tipo: 'analisis',
      nodos: [
        {
          etiqueta: { es: 'Mapa ideológico', en: 'Ideological map' },
          detalle: { es: 'diferencial balanceado + test de permutación', en: 'balanced differential + permutation test' }
        },
        {
          etiqueta: { es: 'Coherencia de promesas', en: 'Promise coherence' },
          detalle: { es: 'oculta bajo el 35% de cobertura', en: 'hidden below 35% coverage' }
        },
        {
          etiqueta: { es: 'Resúmenes llanos', en: 'Plain-language summaries' },
          detalle: { es: 'corregibles sin reprocesar', en: 'fixable without reprocessing' }
        }
      ]
    },
    {
      titulo: { es: 'Cliente', en: 'Client' },
      tipo: 'cliente',
      nodos: [{ etiqueta: 'React 18 + Vite', detalle: { es: 'lee de Supabase', en: 'reads from Supabase' } }]
    }
  ],

  zolarium: [
    {
      titulo: { es: 'Dispositivo', en: 'Device' },
      tipo: 'cliente',
      nodos: [
        { etiqueta: 'React 19 + Vite', detalle: { es: 'PWA offline-first', en: 'offline-first PWA' } },
        {
          etiqueta: { es: 'Service worker propio', en: 'Own service worker' },
          detalle: { es: 'sin librería de caché', en: 'no caching library' }
        },
        { etiqueta: 'TWA', detalle: { es: 'empaquetada para Android', en: 'packaged for Android' } }
      ]
    },
    {
      titulo: { es: 'Motor en el cliente', en: 'On-device engine' },
      tipo: 'proceso',
      nodos: [
        { etiqueta: { es: 'Vector natal', en: 'Natal vector' }, detalle: { es: 'calculado en el dispositivo', en: 'computed on device' } },
        { etiqueta: { es: '48 arquetipos', en: '48 archetypes' }, detalle: { es: 'test de 36 preguntas', en: '36-question test' } },
        {
          etiqueta: { es: 'Regresión logística', en: 'Logistic regression' },
          detalle: { es: 'en línea, se ajusta al deslizar', en: 'online, fits on swipe' }
        }
      ]
    },
    {
      titulo: 'Supabase',
      tipo: 'datos',
      nodos: [
        { etiqueta: { es: 'Políticas por fila', en: 'Row-level policies' }, detalle: { es: 'escritura anónima revocada', en: 'anon writes revoked' } },
        { etiqueta: 'record_swipe', detalle: { es: 'RPC que entrena el motor', en: 'RPC that trains the engine' } },
        { etiqueta: { es: 'Panel de administración', en: 'Admin panel' }, detalle: { es: 'fuera del bundle público', en: 'out of the public bundle' } }
      ]
    },
    {
      titulo: { es: 'Sin servidor', en: 'Serverless' },
      tipo: 'analisis',
      nodos: [
        { etiqueta: { es: 'Lecturas con LLM', en: 'LLM readings' }, detalle: { es: 'clave fuera del cliente', en: 'key out of the client' } },
        { etiqueta: { es: 'Tarjetas en canvas', en: 'Canvas cards' }, detalle: { es: 'sin servicio de imágenes', en: 'no image service' } }
      ]
    }
  ],

  'pyme-copilot': [
    {
      titulo: { es: 'Documentos', en: 'Documents' },
      tipo: 'fuente',
      nodos: [{ etiqueta: { es: 'Sube la empresa', en: 'Uploaded by the company' }, detalle: { es: 'PDF y texto', en: 'PDF and text' } }]
    },
    {
      titulo: { es: 'Indexado', en: 'Indexing' },
      tipo: 'proceso',
      nodos: [
        {
          etiqueta: { es: 'Troceado con solape', en: 'Overlapping chunks' },
          detalle: { es: 'para no partir una idea', en: 'so an idea is not cut' }
        },
        { etiqueta: 'Embeddings', detalle: { es: 'una pasada por fragmento', en: 'one pass per chunk' } }
      ]
    },
    {
      titulo: 'pgvector',
      tipo: 'datos',
      nodos: [
        {
          etiqueta: { es: 'Dentro de Postgres', en: 'Inside Postgres' },
          detalle: { es: 'sin base vectorial aparte', en: 'no separate vector database' }
        },
        { etiqueta: { es: 'Búsqueda semántica', en: 'Semantic search' }, detalle: { es: 'recupera los k fragmentos', en: 'retrieves the top k chunks' } }
      ]
    },
    {
      titulo: { es: 'Respuesta', en: 'Answer' },
      tipo: 'analisis',
      nodos: [
        {
          etiqueta: { es: 'Prompt de anclaje', en: 'Grounding prompt' },
          detalle: { es: 'sólo desde lo recuperado', en: 'only from what was retrieved' }
        },
        {
          etiqueta: { es: 'Función serverless', en: 'Serverless function' },
          detalle: { es: 'única puerta al modelo', en: 'single door to the model' }
        },
        { etiqueta: { es: 'Cita en línea', en: 'Inline citation' }, detalle: { es: 'o dice que no lo sabe', en: 'or says it does not know' } }
      ]
    }
  ],

  iaranavi: [
    {
      titulo: { es: 'Entrada', en: 'Input' },
      tipo: 'fuente',
      nodos: [
        { etiqueta: 'Scroll', detalle: { es: 'progreso de cada escena', en: 'progress of each scene' } },
        { etiqueta: { es: 'Contenido', en: 'Content' }, detalle: { es: 'producto, mapa y vídeos', en: 'product, map and films' } }
      ]
    },
    {
      titulo: 'Next.js + React',
      tipo: 'proceso',
      nodos: [
        { etiqueta: { es: 'Motor de escenas', en: 'Scene engine' }, detalle: { es: 'pasa el avance al CSS', en: 'hands progress to CSS' } },
        { etiqueta: { es: 'Idiomas', en: 'Languages' }, detalle: { es: 'español e inglés', en: 'English and Spanish' } }
      ]
    },
    {
      titulo: { es: 'Vista', en: 'View' },
      tipo: 'cliente',
      nodos: [
        { etiqueta: { es: 'Vídeo', en: 'Film' }, detalle: { es: 'según idioma y orientación', en: 'by language and orientation' } },
        { etiqueta: 'CSS', detalle: { es: 'transiciones y animación', en: 'transitions and animation' } }
      ]
    }
  ],

  'travel-to-spain': [
    {
      titulo: { es: 'Dato público', en: 'Public data' },
      tipo: 'fuente',
      nodos: [{ etiqueta: 'Dataestur', detalle: { es: 'devuelve Excel, no JSON', en: 'returns Excel, not JSON' } }]
    },
    {
      titulo: { es: 'Sin servidor', en: 'Serverless' },
      tipo: 'proceso',
      nodos: [
        { etiqueta: { es: 'Proxy', en: 'Proxy' }, detalle: { es: 'resuelve el CORS', en: 'solves CORS' } },
        { etiqueta: { es: 'Única puerta', en: 'Single door' }, detalle: { es: 'hacia la API pública', en: 'to the public API' } }
      ]
    },
    {
      titulo: { es: 'Navegador', en: 'Browser' },
      tipo: 'cliente',
      nodos: [
        { etiqueta: 'SheetJS', detalle: { es: 'parsea la hoja en el cliente', en: 'parses the sheet client-side' } },
        {
          etiqueta: { es: 'Sin almacenamiento', en: 'No storage layer' },
          detalle: { es: 'nada intermedio que mantener', en: 'nothing in between to maintain' }
        }
      ]
    },
    {
      titulo: { es: 'Vista', en: 'View' },
      tipo: 'analisis',
      nodos: [
        { etiqueta: 'Recharts', detalle: { es: 'color por comunidad', en: 'colour per region' } },
        {
          etiqueta: { es: 'Estado en la URL', en: 'State in the URL' },
          detalle: { es: 'cada destino es enlazable', en: 'every destination is linkable' }
        }
      ]
    }
  ]
}

export function diagramaDeProyecto(slug) {
  return diagramas[slug] || null
}
