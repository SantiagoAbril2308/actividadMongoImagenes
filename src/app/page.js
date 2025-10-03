// app/page.js
// Este es un Server Component de Next.js para mostrar los datos de la colección 'actividad'.

/**
 * Función para obtener los datos de la colección 'actividad' a través de la API.
 * Asume que tu API está en /api/tareas y retorna un JSON con { success: true, data: [...] }.
 */
async function getEmpresas() {
  // Asegúrate de que esta URL coincida con la ruta donde tienes tu API (por ejemplo, /api/tareas).
  const API_URL = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/tareas`;
  
  const res = await fetch(API_URL, {
    cache: 'no-store' // Garantiza que siempre se obtienen los datos más recientes.
  });

  if (!res.ok) {
    throw new Error(`Fallo al obtener los datos de la colección Actividad. Estado: ${res.status}`);
  }

  return res.json();
}

/**
 * Componente principal que muestra la lista de empresas.
 */
export default async function EmpresasPage() {
  let data;
  try {
    data = await getEmpresas();
  } catch (error) {
    return (
      <div className="p-8 text-center bg-red-900 text-white min-h-screen">
        <h2 className="text-xl font-bold">Error de Conexión o API</h2>
        <p className="mt-2 text-sm">{error.message}</p>
        <p className="mt-2 text-xs">Asegúrate que tu servidor de MongoDB y tu API route están activos.</p>
      </div>
    );
  }
  
  const empresas = data.data;

  return (
    <div className="p-6 max-w-7xl mx-auto bg-gray-900 min-h-screen text-white">
      <h1 className="text-4xl font-extrabold text-center mb-10 pt-4 text-blue-400">
        Lista de Empresas (Colección Actividad)
      </h1>
      
      {empresas.length === 0 ? (
        <p className="text-gray-500 text-center text-lg">
          No hay documentos en la colección 'actividad'.
        </p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {empresas.map((empresa) => (
            <li 
              key={empresa._id} 
              className="p-5 border border-blue-600 rounded-lg shadow-2xl bg-gray-800 text-white transition transform hover:scale-[1.02] duration-300"
            >
              
              {/* Título de la Empresa */}
              <h2 className="font-black text-xl text-blue-400 mb-3 border-b border-blue-700 pb-2">
                {empresa['Nombre de la Empresa']} 
              </h2>
              
              {/* Descripción */}
              <p className="text-sm text-gray-300 mb-4 h-20 overflow-hidden">
                {empresa['Descripción (Servicios Principales)']}
              </p>
              
              {/* Información de Contacto */}
              <div className="text-sm space-y-2 mt-3 border-t border-gray-700 pt-3">
                <p>
                  📧 Correo: <span className="font-medium text-green-500 break-words">{empresa['Correo Electrónico']}</span>
                </p>
                <p>
                  📞 Teléfono: <span className="font-medium">{empresa['Teléfono(s)']}</span>
                </p>
                <p>
                  🔗 Web: <span className="font-medium text-purple-400">{empresa['Web']}</span>
                </p>
              </div>
              
              {/* 🖼️ Renderizado de la Imagen Base64 */}
              {empresa.img && (
                <div className="mt-5 border-t border-gray-700 pt-4 flex flex-col items-center">
                    <h4 className="font-semibold text-sm mb-3 text-gray-400">
                      {/* Diagnóstico: muestra la longitud para verificar si la cadena está completa */}
                      Imagen ({empresa.img.length} caracteres)
                    </h4>
                    <img
                        // 🔑 ÚLTIMO INTENTO DE CÓDIGO: Asumimos que la cadena ya contiene el prefijo "data:image/..."
                        src={String(empresa.img).trim()} 
                        alt={`Imagen de ${empresa['Nombre de la Empresa']}`}
                        className="w-full h-32 object-contain border border-gray-600 rounded-md bg-white p-1" 
                        loading="lazy"
                    />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
