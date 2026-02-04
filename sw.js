/* Vamos a tener un arreglo con diferentes archivos que vamos a estar cachando y en caso de que no tengamos
conexión a internet, va a obtener unas copias de ese caché o leer esos datos de caché y va a mostrarlos. */
const nombreCache = 'apv-v3';
const errorPagina = './error.html';
const archivos = [
    './',
    './index.html',
    errorPagina,
    './css/bootstrap.css',
    './css/styles.css',
    './js/app.js',
    './js/apv.js',
    './manifest.json'
];


// Instalar el service Worker, no se puede utilizar window, por lo tanto se utiliza self
// el install solamente se ejecuta una sola vez cuando se instala el service worker
//cuando se instala es un buen lugar para cachear lo que son ciertos archivos.
self.addEventListener('install', e => {
    console.log('Instalado el Service Worker');
    
    //waitUntil: espera hasta que se haya descargado todo los caches
    e.waitUntil(
        /* va a instalar el servis worker y vamos a esperar hasta que se descarguen todos los archivos de caché. Va a ir los cachando y los va a agregar al caché que utiliza una función llamada addAll para agregar un arreglo de archivos. */

        caches.open(nombreCache)
            .then( cache => { // Esta función es asincrona...
                console.log('cacheando...');
                cache.addAll(archivos);
            })
    );
});

// Activar el service worker...
//Se ejecuta cuando se activa el service worker
//Cuando se activa es un buen lugar para nuevas versiones de nuestra progressive web application.
self.addEventListener('activate', e => {
    console.log('Service Worker Activado');
    // Actualizar la PWA //
    e.waitUntil(
        caches.keys()
            .then(keys => {
                //console.log(keys); 
                 return Promise.all(
                    keys.filter(key => key !== nombreCache)
                        .map(key => caches.delete(key)) // borra  versiones anteriores
                    )
            })
        )
    
});

//Evento fetch para descargar los archivos estaticos
// Fetch events para el CSS, HTML, imagenes JS, y hasta llamados a fetch..
self.addEventListener('fetch', e => {
    console.log('Fetch.. ', e);

        e.respondWith(//dale esta respuesta una vez que estemos haciendo este fetch 
        caches.match(e.request)//revisa el tipo de request, en caso de que exista en el cache va a cargar el cache
            .then(respuestaCache => {
                return (respuestaCache ? respuestaCache : caches.match(errorPagina))
            })
        // .cache(() => caches.match('./error.html'))
    )
});


/* Una característica de las progressive web applications es que se pueden instalar incluso en un navegador de escritorio o también en un teléfono. Eso le va a dar la apariencia de una aplicación nativa.

Para que una progressive web application se puede instalar. Tiene que tener tres cosas primero, un manifest válido Segundo, tiene que tener un dominio https o ser un local. Y tercero, tienes que tener registrado Eleven Listener de Fetch. */