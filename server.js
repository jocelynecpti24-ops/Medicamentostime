var express = require('express');
var path = require('path');
var medicamentoRoutes = require('./routes/medicamento-routes');

var app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));

app.use('/', medicamentoRoutes);

var port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log("Servidor iniciando en el puerto:  " + port);
});
