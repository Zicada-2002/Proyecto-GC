const express = require('express');
const router = express.Router();
const oauth2Client = require('../config/gmail.config');

// Generar URL de autorización
router.get('/google', (req, res) => {
  const url = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: ['https://www.googleapis.com/auth/gmail.send'],
    prompt: 'consent'
  });
  res.redirect(url);
});

// Callback de OAuth
router.get('/callback', async (req, res) => {
  try {
    const { code } = req.query;
    const { tokens } = await oauth2Client.getToken(code);
    
    console.log('\n=================================');
    console.log('✅ AUTORIZACIÓN EXITOSA');
    console.log('=================================');
    console.log('Copia este REFRESH TOKEN en tu archivo .env:');
    console.log('\nGMAIL_REFRESH_TOKEN=' + tokens.refresh_token);
    console.log('\n=================================\n');

    res.send(`
    <html>
        <body style="font-family: Arial; padding: 40px; text-align: center;">
        <h1 style="color: #4f46e5;">✅ Autenticación Exitosa</h1>
        <p>Revisa la consola del servidor para obtener tu REFRESH TOKEN</p>
        <p>Cópialo y pégalo en tu archivo .env</p>
        <a href="http://localhost:5173" style="display: inline-block; margin-top: 20px; padding: 10px 20px; background: #4f46e5; color: white; text-decoration: none; border-radius: 5px;">Volver a la aplicación</a>
        </body>
    </html>
    `);
} catch (error) {
    console.error('Error en callback:', error);
    res.status(500).send('Error en la autenticación');
}
});

module.exports = router;