// Importar el módulo HTTP incorporado en Node.js.
// Este módulo permite crear servidores web que pueden recibir y responder a solicitudes HTTP.
const http = require('http');

// Definir una función que actuará como manejador de solicitudes (request handler).
// Esta función se ejecuta automáticamente cada vez que el servidor recibe una petición.
//
// Parámetros:
// - req (request): contiene información sobre la solicitud del cliente, como la URL, el método (GET, POST...), cabeceras, etc.
// - res (response): permite construir y enviar una respuesta al cliente.
//
// En este ejemplo, simplemente imprimimos en consola la URL solicitada por el cliente.
// No estamos enviando ninguna respuesta (res.end), por lo que el navegador se quedaría esperando indefinidamente.
const requestHandler = (req, res) => {
  console.log(req.url); // Muestra la ruta solicitada (por ejemplo: '/', '/contact', etc.)
  // Si la URL solicitada es "/hello"
  if (req.url === '/hello') {
    // Establece el tipo de contenido como JSON (aunque debería ser 'application/json' si fuera JSON real)
    res.setHeader('Content-Type', 'text/json');

    // Establece el código de estado HTTP 200 (OK)
    res.writeHead(200);

    // Finaliza la respuesta enviando un texto
    res.end('Hello from NodeJS!');
  }
};

// Definir el puerto donde el servidor va a estar escuchando.
// El puerto 3000 es comúnmente usado en desarrollo local.
const PORT = 3000;

// Crear el servidor HTTP utilizando la función createServer y pasando el manejador de solicitudes.
// Esto devuelve un objeto servidor que sabe cómo reaccionar ante peticiones entrantes.
const server = http.createServer(requestHandler);

// Iniciar el servidor para que escuche en el puerto definido.
// El segundo argumento es una función callback que se ejecuta una vez que el servidor ha comenzado con éxito.
//
// En este caso, se imprime en consola un mensaje que indica que el servidor ya está activo y en qué URL.
server.listen(PORT, () => {
  console.log(`Server started in <http://localhost>:${PORT}`);
});