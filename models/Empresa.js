// models/Empresa.js
import mongoose from 'mongoose';

const EmpresaSchema = new mongoose.Schema({
  // Asegúrate de que los nombres de los campos coincidan EXACTAMENTE
  // con los que tienes en MongoDB Compass (incluyendo mayúsculas/espacios).
  "Nombre de la Empresa": { type: String, required: true, trim: true },
  "Descripción (Servicios Principales)": { type: String, required: true },
  "Teléfono(s)": { type: String },
  "Correo Electrónico": { type: String, unique: true, required: true },
  "Web": { type: String },
  "img": { type: String },
});

// 🔑 CLAVE: Forzar a Mongoose a usar el nombre 'actividad'
EmpresaSchema.set('collection', 'actividad'); 

// Utiliza 'Empresa' como nombre del modelo, pero se mapea a la colección 'actividad'
export default mongoose.models.Empresa || mongoose.model('Empresa', EmpresaSchema);