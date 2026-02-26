const express = require('express');
const path = require('path');
const session = require('express-session');
require('dotenv').config();

const app = express();

// IMPORTAR RUTAS
var indexRouter = require('./routes/index');
var contactoRouter = require('./routes/contacto');
var nosotrosRouter = require('./routes/nosotros');
var adminRouter = require('./routes/admin');
var loginRouter = require('./routes/login');

// MOTOR DE VISTAS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

// MIDDLEWARES
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 'palabra-secreta-facundo',
  resave: false,
  saveUninitialized: true
}));

// la seguridad del admin login
var secured = async (req, res, next) => {
  try {
    if (req.session.id_usuario) {
      next();
    } else {
      res.redirect('/admin/login');
    }
  } catch (error) {
    console.log(error);
  }
}

//activa las rutas
app.use('/', indexRouter);
app.use('/contacto', contactoRouter);
app.use('/nosotros', nosotrosRouter);

// el login
app.use('/admin/login', loginRouter); 

// todo lo que empiece con /admin ahora pide usuario y clave
app.use('/admin', secured, adminRouter); 

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor en: http://localhost:${PORT}`);
});