var express = require('express');
var router = express.Router(); // se define el router

/* GET página de nosotros */
router.get('/', function(req, res, next) {
  res.render('nosotros', { title: 'Nosotros - Zone Motors' }); 
});

module.exports = router; 