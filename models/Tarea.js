import mongoose from 'mongoose';

// Define el esquema (estructura de la colección)
const TareaSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El título es obligatorio.'],
    maxlength: [40, 'El título no puede tener más de 40 caracteres.'],
  },
  descripcion: {
    type: String,
    required: true,
  },
  completada: {
    type: Boolean,
    default: false,
  },
});

// Exporta el modelo. Si ya existe, lo reutiliza; si no, lo crea.
export default mongoose.models.Tarea || mongoose.model('Tarea', TareaSchema);