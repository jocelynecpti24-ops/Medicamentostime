var sequelize = require("sequelize");

module.exports = (conexion) => {
    const MedicamentoSchema = conexion.define("medicamento", {
        idMedicamento: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombreComercial: {
            type: sequelize.STRING
        },
        sustanciaActiva: {
            type: sequelize.STRING
        },
        presentacion: {
            type: sequelize.STRING
        },
        concentracion: {
            type: sequelize.STRING
        },
        controlado: {
            type: sequelize.BOOLEAN,
            defaultValue: false
        },
        numeroLote: {
            type: sequelize.STRING
        },
        fechaCaducidad: {
            type: sequelize.DATEONLY
        },
        cantidadInicial: {
            type: sequelize.INTEGER
        }
    });

    return MedicamentoSchema;
};
