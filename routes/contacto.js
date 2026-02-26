var express = require('express');
var router = express.Router();
var nodemailer = require('nodemailer');

router.get('/', (req, res) => {
    res.render('contacto', { layout: 'layout' });
});

router.post('/', async (req, res) => {
    const { nombre, email, mensaje } = req.body;

    // Configuración con tus credenciales de Mailtrap
    const transport = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
            user: "a63d06d8c25632", 
            pass: "bdeff6040cf4b2" 
        }
    });

    const emailMsg = {
        to: 'facuvi9@hotmail.com', // El mail donde van las consultas
        from: 'web@motorzone.com',
        subject: 'Contacto desde la Web - Motor Zone',
        html: `<strong>Nombre:</strong> ${nombre} <br> 
               <strong>Email:</strong> ${email} <br> 
               <strong>Mensaje:</strong> ${mensaje}`
    };

    try {
        await transport.sendMail(emailMsg);
        res.render('contacto', { 
            layout: 'layout', 
            message: '¡Enviado! Revisá tu pestaña de Mailtrap.' 
        });
    } catch (error) {
        console.log("Error detallado:", error);
        res.render('contacto', { 
            layout: 'layout', 
            message: 'Hubo un error al enviar el mensaje.' 
        });
    }
});

module.exports = router;