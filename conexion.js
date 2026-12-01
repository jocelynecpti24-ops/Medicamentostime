const { Sequelize } = require("sequelize");
const mysql2 = require("mysql2");

var medicamentoSchema = require("./models/medicamento");

const conexion = new Sequelize("medicamentosDSM1", "2nW4cMoKQnHg5iT.root", "kKdRia4s0j9ij0Kz", {
    host: "gateway01.us-west-2.prod.aws.tidbcloud.com",
    port: 4000,
    dialect: "mysql",
    dialectModule: mysql2,
    dialectOptions: {
        ssl: {
            rejectUnauthorized: true
        }
    },
    logging: false
});

const Medicamento = medicamentoSchema(conexion);

conexion.sync({ force: false })
    .then(() => {
        console.log("Conexion exitosa a la base de datos");
    })
    .catch((error) => {
        console.error("Error al conectar a la base de datos:", error);
    });

module.exports = {
    Medicamento
};