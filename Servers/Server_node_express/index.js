// Importa el módulo Express para facilitar la creación del servidor
const express = require('express');

// Define el puerto en el que escuchará el servidor
const PORT = 3000;

// Crea una instancia de la aplicación Express
const server = express();

// Crea un router para definir rutas separadamente
const router = express.Router();

// Ruta raíz: responde con un saludo
router.get('/', (req, res) => {
  res.send('Hello Prometeo!');
});

// Ruta /movies: responde con una lista de películas
router.get('/movies', (req, res) => {
  const movies = ['Harry Potter', 'Titanic', 'Back to the Future'];
  res.send(movies);
});

// http://localhost:3000/movies/Titanic

router.get('/movies/:movie', (req, res) => {
    const nameMovie = req.params.movie //Guardo en una variable el valor introducido en la url
    const movies = ['Harry Potter', 'Titanic', 'Back to the Future'];
		//Busco el indice donde se encuentra la coincidencia    
		const findMovieIndex = movies.indexOf(nameMovie);
		//Si no hay coincidencia devuelvo mensaje de que no coincide
    if (findMovieIndex === -1) {
        res.send('No se ha encontrado la película');
    }
    res.send(movies[findMovieIndex]);//Envío la respuesta encontrada.
})
// http://localhost:3000/query/?nombre=paco&apellido=pepe

router.get('/query', (req, res) => {
  const nombre = req.query.nombre
  const apellido = req.query.apellido
	// const {nombre,apellido} = req.query
  res.send("¡Hola Mundo! os saluda => " + nombre + " " + apellido + 
    " desde GET 2, con Query params")   
})

// Usa el router para manejar las rutas desde la raíz
server.use('/', router);

// Inicia el servidor y muestra un mensaje en consola
server.listen(PORT, () => {
  console.log(`Server running in <http://localhost>:${PORT}`);
});