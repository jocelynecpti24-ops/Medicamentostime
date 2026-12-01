var router = require('express').Router();
var { Medicamento } = require('../conexion');
var { Op } = require('sequelize');

router.get('/', async (req, res) => {
    res.render("pages/index");
});

router.get('/insertarMedicamento', (req, res) => {
    res.render("pages/insertarMedicamento");
});

router.post('/guardarMedicamento', (req, res) => {
    const datos = {
        nombreComercial: req.body.nombreComercial,
        sustanciaActiva: req.body.sustanciaActiva,
        presentacion: req.body.presentacion,
        concentracion: req.body.concentracion,
        controlado: req.body.controlado === 'on' ? true : false,
        numeroLote: req.body.numeroLote,
        fechaCaducidad: req.body.fechaCaducidad,
        cantidadInicial: req.body.cantidadInicial
    };
    Medicamento.create(datos)
    .then(() => {
        res.redirect('/listarMedicamento');
    })
    .catch((error) => {
        console.error("Error al guardar el medicamento:", error);
        res.status(500).send("Error al guardar el medicamento");
    });
});

router.get('/listarMedicamento', (req, res) => {
    Medicamento.findAll()
    .then((data) => {
        res.render("pages/listarMedicamentos", { medicamentos: data });
    })
    .catch((error) => {
        console.error("Error al obtener los medicamentos:", error);
        res.status(500).send("Error al obtener los medicamentos");
    });
});

router.get('/consultarMedicamento', (req, res) => {
    const busqueda = req.query.busqueda || '';
    if (busqueda === '') {
        return res.render("pages/consultarMedicamento", { medicamentos: [], busqueda: '' });
    }
    Medicamento.findAll({
        where: {
            [Op.or]: [
                { nombreComercial: { [Op.like]: `%${busqueda}%` } },
                { sustanciaActiva: { [Op.like]: `%${busqueda}%` } },
                { numeroLote: { [Op.like]: `%${busqueda}%` } }
            ]
        }
    })
    .then((data) => {
        res.render("pages/consultarMedicamento", { medicamentos: data, busqueda: busqueda });
    })
    .catch((error) => {
        console.error("Error al consultar:", error);
        res.status(500).send("Error al consultar medicamentos");
    });
});

router.get('/modificarMedicamentoLista', (req, res) => {
    Medicamento.findAll()
    .then((data) => {
        res.render("pages/modificarLista", { medicamentos: data });
    })
    .catch((error) => {
        console.error("Error:", error);
        res.status(500).send("Error al obtener los medicamentos");
    });
});

router.get('/eliminarMedicamentoLista', (req, res) => {
    Medicamento.findAll()
    .then((data) => {
        res.render("pages/eliminarLista", { medicamentos: data });
    })
    .catch((error) => {
        console.error("Error:", error);
        res.status(500).send("Error al obtener los medicamentos");
    });
});

router.get('/buscarMedicamento/:idMedicamento', (req, res) => {
    Medicamento.findAll({
        where: {
            idMedicamento: req.params.idMedicamento
        }
    })
    .then((data) => {
        res.render("pages/modificarMedicamento", { medicamento: data[0] });
    })
    .catch((error) => {
        console.error("Error al buscar el medicamento:", error);
        res.status(500).send("Error al buscar el medicamento");
    });
});

router.post('/modificarMedicamento', (req, res) => {
    var idMedicamento = req.body.idMedicamento;
    const medicamentoModificado = {
        nombreComercial: req.body.nombreComercial,
        sustanciaActiva: req.body.sustanciaActiva,
        presentacion: req.body.presentacion,
        concentracion: req.body.concentracion,
        controlado: req.body.controlado === 'on' ? true : false,
        numeroLote: req.body.numeroLote,
        fechaCaducidad: req.body.fechaCaducidad,
        cantidadInicial: req.body.cantidadInicial
    };

    Medicamento.update(medicamentoModificado, {
        where: { idMedicamento: idMedicamento }
    })
    .then(() => {
        res.redirect('/listarMedicamento');
    })
    .catch((error) => {
        console.error("Error al modificar el medicamento:", error);
        res.status(500).send("Error al modificar el medicamento");
    });
});

router.get('/eliminarMedicamento/:idMedicamento', (req, res) => {
    Medicamento.destroy({
        where: { idMedicamento: req.params.idMedicamento }
    })
    .then(() => {
        res.redirect('/listarMedicamento');
    })
    .catch((error) => {
        console.error("Error al eliminar el medicamento:", error);
        res.status(500).send("Error al eliminar el medicamento");
    });
});

module.exports = router;
