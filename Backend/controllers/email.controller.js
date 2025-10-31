const emailService = require('../services/email.service');

exports.sendWelcomeEmail = async (req, res) => {
  try {
    const { email, nombre, mensaje } = req.body;

    await emailService.sendWelcomeEmail(email, nombre, mensaje);

    res.json({ 
      success: true, 
      message: 'Email enviado correctamente' 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
};