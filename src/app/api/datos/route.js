
import dbConnect from '../../lib/dbConnect';


export default async function handler(req, res) {
  await dbConnect(); // Asegura la conexión a la DB

  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        // const datos = await TuModelo.find({});
        // res.status(200).json({ success: true, data: datos });
        res.status(200).json({ success: true, message: 'Conectado. Implementa tu lógica de datos.' });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    // ... otros métodos (POST, PUT, DELETE)
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
      break;
  }
}