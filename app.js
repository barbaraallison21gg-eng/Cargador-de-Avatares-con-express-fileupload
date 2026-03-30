// --- 1. IMPORTACIONES (Las herramientas que traemos) ---
const express = require('express');
const fileUpload = require('express-fileupload');
const path = require('path');

const app = express();

// --- 2. CONFIGURACIÓN (Preparar las herramientas) ---
// Esto permite que Express entienda cuando le envías archivos
app.use(fileUpload());

// --- 3. EL ENDPOINT (Aquí pegas el Paso 3) ---
// Esta es la "puerta" que recibirá las fotos
app.post('/upload/avatar/:userId', (req, res) => {
    
    // Verificamos si el usuario olvidó adjuntar el archivo
    if (!req.files || !req.files.avatar) {
        return res.status(400).json({ error: 'No se encontró el archivo llamado "avatar"' });
    }

    const archivo = req.files.avatar;
    const usuarioId = req.params.userId;

    // Extraemos la extensión (ejemplo: 'jpg')
    const extension = archivo.name.split('.').pop().toLowerCase();
    const permitidos = ['jpg', 'jpeg', 'png', 'gif'];

    // Validamos que sea una imagen real
    if (!permitidos.includes(extension)) {
        return res.status(400).json({ error: 'Formato no permitido. Usa JPG o PNG.' });
    }

    // Definimos el nombre: "123.jpg" y la ruta hacia la carpeta uploads/avatars
    const nombreFinal = `${usuarioId}.${extension}`;
    const rutaParaGuardar = path.join(__dirname, 'uploads', 'avatar', nombreFinal);

    // Movamos el archivo del "limbo" temporal a nuestra carpeta real
    archivo.mv(rutaParaGuardar, (err) => {
        if (err) return res.status(500).send(err);

        res.json({
            mensaje: "¡Avatar actualizado!",
            url_interna: `/uploads/avatar/${nombreFinal}`
        });
    });
});

// --- 4. ENCENDER EL SERVIDOR ---
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor encendido en http://localhost:${PORT}`);
});