/* vamos a revisar primero si nuestro navegador soporta el servis worker, si lo soporta, entonces lo vamos a registrar.
Para ello ponemos hay que unir. Y aquí ponemos Service Worker in Navigator y de esta forma vamos a verificar si soporta Service Worker */

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js' )
      .then( registrado => console.log('Se instalo correctamente...', registrado))
      .catch( error => console.log('Fallo la instalación...', error));
  } else {
    console.log('Service Worker No soportados');
  }
