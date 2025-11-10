const express = require('express');
const multer = require('multer');
const fs = require('fs');
const { Shazam } = require('node-shazam');

const app = express();
const upload = multer({ dest: 'uploads/' });
const shazam = new Shazam();

// Crear carpeta uploads si no existe
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Endpoint para reconocer música
app.post('/recognize', upload.single('audio'), async (req, res) => {
  let audioPath = null;
  
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        message: 'No se recibió archivo de audio' 
      });
    }

    audioPath = req.file.path;
    console.log('📁 Archivo recibido:', audioPath);
    
    // Reconocer con Shazam
    console.log('🔍 Reconociendo música...');
    const recognise = await shazam.recognise(audioPath, 'es-MX');
    
    if (recognise && recognise.track) {
      console.log('✅ Canción identificada:', recognise.track.title);
      return res.json({
        success: true,
        data: recognise.track
      });
    } else {
      console.log('❌ No se identificó ninguna canción');
      return res.json({
        success: false,
        message: 'No se identificó ninguna canción'
      });
    }

  } catch (error) {
    console.error('❌ Error al reconocer:', error.message);
    
    return res.status(500).json({
      success: false,
      message: 'Error al procesar el audio',
      error: error.message
    });
    
  } finally {
    // Siempre limpiar el archivo temporal
    if (audioPath && fs.existsSync(audioPath)) {
      fs.unlinkSync(audioPath);
      console.log('🗑️ Archivo temporal eliminado');
    }
  }
});

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ 
    message: '🎵 API de reconocimiento musical funcionando',
    status: 'OK' 
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error del servidor:', err);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor'
  });
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 Servidor corriendo en:`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`\n📝 Para usar desde tu teléfono, usa tu IP local`);
  console.log(`   Ejemplo: http://192.168.1.X:${PORT}\n`);
});
