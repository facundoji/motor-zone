var express = require('express');
var router = express.Router();
var pool = require('./../models/bd');

router.get('/', async (req, res) => {
    const autos = await pool.query('SELECT * FROM autos');
    res.render('admin/index', { 
        layout: 'layout', 
        autos 
    });
});

router.get('/agregar', (req, res) => {
    res.render('admin/agregar', { layout: 'layout' });
});

router.post('/agregar', async (req, res) => {
    try {
        if (req.body.marca != "" && req.body.modelo != "" && req.body.precio != "") {
            await pool.query('INSERT INTO autos SET ?', [req.body]);
            res.redirect('/admin');
        } else {
            res.render('admin/agregar', { layout: 'layout', error: true, message: 'Completar todo' });
        }
    } catch (e) {
        res.render('admin/agregar', { layout: 'layout', error: true, message: 'Error al guardar' });
    }
});

router.get('/eliminar/:id', async (req, res) => {
    await pool.query('DELETE FROM autos WHERE id = ?', [req.params.id]);
    res.redirect('/admin');
});

router.get('/modificar/:id', async (req, res) => {
    let id = req.params.id;
    let auto = (await pool.query('SELECT * FROM autos WHERE id = ?', [id]))[0];
    res.render('admin/modificar', { layout: 'layout', auto });
});

router.post('/modificar', async (req, res) => {
    try {
        let obj = {
            marca: req.body.marca,
            modelo: req.body.modelo,
            precio: req.body.precio
        };
        await pool.query('UPDATE autos SET ? WHERE id = ?', [obj, req.body.id]);
        res.redirect('/admin');
    } catch (e) {
        res.render('admin/modificar', { layout: 'layout', error: true });
    }
});

module.exports = router;