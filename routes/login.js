var express = require('express');
var router = express.Router();

// Muestra el formulario
router.get('/', function(req, res, next) {
  res.render('admin/login', { 
    layout: 'layout'
  });
});

// Procesa los datos
router.post('/', async (req, res, next) => {
  var usuario = req.body.usuario;
  var password = req.body.password;

  // Datos fijos
  if (usuario == 'facundo' && password == '1234') {
    req.session.id_usuario = 1; 
    res.redirect('/admin');
  } else {
    res.render('admin/login', {
      layout: 'layout',
      error: true,
      message: 'Usuario o contraseña incorrectos'
    });
  }
});

module.exports = router;