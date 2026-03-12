// Creamos un array llamado 'inventarioServidores' que contiene cuatro objetos.
// Cada objeto representa un servidor con las propiedades: nombreHost, direccionIP y sistemaOperativo.
let inventarioServidores = [
    { nombreHost: "SRV-WEB-01", direccionIP: "192.168.1.10", sistemaOperativo: "Ubuntu Server" },
    { nombreHost: "SRV-BD-01", direccionIP: "192.168.1.20", sistemaOperativo: "Windows Server 2022" },
    { nombreHost: "SRV-APP-01", direccionIP: "192.168.1.30", sistemaOperativo: "Debian 12" },
    { nombreHost: "SRV-DNS-01", direccionIP: "192.168.1.40", sistemaOperativo: "CentOS 9" }
];

// Utilizamos el método 'prompt' para mostrar pop-ups secuenciales y pedir datos al usuario.
// Guardamos las respuestas del usuario en tres variables distintas.
let nuevoNombreHost = prompt("Introduce el nombreHost del nuevo servidor (ej. SRV-BACKUP-01):");
let nuevaDireccionIP = prompt("Introduce la direccionIP del nuevo servidor (ej. 192.168.1.50):");
let nuevoSistemaOperativo = prompt("Introduce el sistemaOperativo del nuevo servidor (ej. Red Hat):");

// Creamos un nuevo objeto 'nuevoServidor' asignándole las variables que acabamos de capturar del usuario.
let nuevoServidor = {
    nombreHost: nuevoNombreHost,
    direccionIP: nuevaDireccionIP,
    sistemaOperativo: nuevoSistemaOperativo
};

// Utilizamos el método 'push()' para añadir este nuevo objeto al final de nuestro array 'inventarioServidores'.
inventarioServidores.push(nuevoServidor);

// Accedemos de forma directa al segundo servidor del array.
// Como los arrays en JavaScript empiezan a contar desde el índice 0, el segundo elemento es el índice 1.
let segundoServidor = inventarioServidores[1];

// Utilizamos 'console.log()' para imprimir y mostrar los datos completos de ese segundo servidor en la consola del navegador.
console.log("Datos completos del segundo servidor almacenado:", segundoServidor);