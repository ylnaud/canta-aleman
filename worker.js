// Canta Alemán vive ahora dentro de Frasuna (decisión de Duanly,
// 2026-12-28). Este Worker ya no sirve la app independiente: redirige
// de forma permanente cualquier ruta del enlace antiguo workers.dev a
// la página nativa, para que quien tenga el enlace viejo llegue a la
// nueva y no a un error. No borrar este Worker: es la redirección.
const DESTINO = 'https://frasuna.com/es/de/canta-aleman/';

export default {
  fetch() {
    return Response.redirect(DESTINO, 301);
  },
};
