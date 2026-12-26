# VOID CULT (boceto completo)
Requiere Node 20+.  `npm install` y luego `npm run dev`.

## Dirección artística
Fanzine fotocopiado + campaña de moda: foto en blanco y negro, rojo sangre como único acento,
titulares condensados gigantes (Big Shoulders), texto en Archivo, gótica solo en el logo.
El scroll apila capas que alternan negro y hueso. Sin esquinas redondeadas ni sombras.

## Conectar Laravel
Definí `VITE_API_URL` en `.env`. Endpoints esperados: GET /products, POST /orders, POST /auth/{login,register,recover}.
El formato de producto está en `src/types/product.ts`. Faltan tokens de sesión y Mercado Pago.

## Antes de publicar
Reemplazar fotos, precios, stock y textos de prueba. Configurar el hosting para que toda ruta sirva index.html.
