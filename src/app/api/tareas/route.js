import dbConnect from '@/lib/dbConnect';
import Empresa from '@/models/Empresa'; // Modelo mapeado a la colección 'actividad'
import { NextResponse } from 'next/server';

export async function GET() {
  await dbConnect();

  try {
    // 🔍 Usa el modelo Empresa para buscar en la colección 'actividad'
    const empresas = await Empresa.find({}); 
    
    // 🔑 CLAVE: Mapear y sanear los datos antes de enviar la respuesta JSON.
    const datosFinales = empresas.map(empresa => {
      // Convertir el documento de Mongoose a un objeto plano de JavaScript
      const empresaObj = empresa.toObject(); 

      // 1. Verificar si el campo img existe y es una cadena
      if (empresaObj.img && typeof empresaObj.img === 'string') {
        // 2. Eliminar cualquier espacio en blanco, salto de línea o caracter no visible
        //    que pueda corromper la cadena Base64.
        empresaObj.img = empresaObj.img.trim();
      } else if (empresaObj.img && typeof empresaObj.img !== 'string') {
        // 3. Si por alguna razón Mongoose lo leyó como Buffer, lo convertimos a Base64.
        //    (Esto es una capa de seguridad extra).
        try {
          empresaObj.img = empresaObj.img.toString('base64').trim();
        } catch (e) {
          console.error("Error al convertir img a Base64:", e);
          empresaObj.img = null; // Asignar nulo si falla la conversión
        }
      }

      return empresaObj;
    });
    
    // Retorna los documentos saneados
    return NextResponse.json({ success: true, data: datosFinales });

  } catch (error) {
    console.error("Error al obtener datos de actividad:", error);
    return NextResponse.json({ success: false, error: 'Error de base de datos.' }, { status: 500 });
  }
}