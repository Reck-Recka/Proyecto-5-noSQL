const mongoose = require('mongoose');

const urlDb = 'mongodb://localhost:27017/proyecto-basico-express-movies';

const connect = async () => {
    try {
        await mongoose.connect(urlDb);
        console.log('Conectado a la base de datos correctamente');
    } catch(error) {
        console.log('Error al conectar con la base de datos', error);
    }
};

module.exports = { connect };