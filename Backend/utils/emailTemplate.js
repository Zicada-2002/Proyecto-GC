exports.welcome = (nombre, mensaje) => {
return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .header { background: #4F46E5; color: white; padding: 20px; }
        .content { padding: 20px; }
        </style>
    </head>
    <body>
        <div class="header">
        <h1>¡Bienvenido a la Tienda de Carlos!</h1>
        </div>
        <div class="content">
        <p>Hola <strong>${nombre}</strong>,</p>
        <p>${mensaje}</p>
        <p>Gracias por registrarte en nuestra tienda.</p>
        <br>
        <p>Saludos,</p>
        <p><strong>Equipo de la Tienda de Carlos</strong></p>
        </div>
    </body>
    </html>
`;
};