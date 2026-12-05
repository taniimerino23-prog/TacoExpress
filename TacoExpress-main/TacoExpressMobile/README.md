# TacoExpress Mobile

Aplicación móvil de TacoExpress construida con Expo, React Native, React Navigation y Firebase Authentication/Cloud Firestore.

## Configuración

1. Instala Node.js LTS.
2. En esta carpeta ejecuta `npm install`.
3. Copia `.env.example` a `.env`.
4. Completa las variables `EXPO_PUBLIC_FIREBASE_*` con la configuración del mismo proyecto Firebase usado por la web.
5. Habilita Email/Password en Firebase Authentication y crea Firestore.
6. Ejecuta `npx expo start` y abre la aplicación con Expo Go o un emulador compatible.

## Servicios disponibles

`src/services/firestore.js` contiene funciones iniciales para leer productos, crear pedidos y consultar pedidos del usuario autenticado. La colección de pedidos es `orders` y la de productos es `products`, compartidas con la web.

## Pendiente de integración

El servicio está preparado, pero las pantallas de menú y pedidos aún necesitan conectarse al flujo de compra completo. También falta implementar inicio de sesión social y pruebas integrales.
