var express = require('express');
var router = express.Router();
var pool = require('./../models/bd'); // Traemos la conexión a la base de dats

/* GET home page */
router.get('/', async function(req, res, next) {
  try {
    // 1. Buscamos todos los autos
    const autos = await pool.query('SELECT * FROM autos');
    
    // 2. Se los pasamos a la vista 'index'
    res.render('index', { 
      title: 'Motor Zone',
      autos
    });
  } catch (error) {
    console.log(error);
    res.send("Error al cargar la portada");
  }
});

module.exports = router;