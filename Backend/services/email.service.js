const gmailService = require('./gmail.service');
const emailTemplate = require('../utils/emailTemplate');

exports.sendWelcomeEmail = async (email, nombre, mensaje) => {
  const htmlContent = emailTemplate.welcome(nombre, mensaje);
  
  await gmailService.sendEmail(
    email,
    '¡Bienvenido a la Tienda de Carlos!',
    htmlContent
  );
};