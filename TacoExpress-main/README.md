# TacoExpress

Proyecto multiplataforma para gestionar el menú y los pedidos de Taquería Los Hernández. El repositorio contiene:

- `app/`: aplicación web con Next.js (App Router).
- `services/`: acceso web a pedidos y operaciones iniciales de autenticación Firebase.
- `lib/firebase.js`: inicialización de Firebase para la web.
- `TacoExpressMobile/`: aplicación móvil con Expo y React Native.
- `TacoExpressMobile/src/services/firestore.js`: operaciones iniciales de Firestore para móvil.
- `firestore.rules`: reglas iniciales de seguridad para Firestore.

## Requisitos

- Node.js LTS (recomendado 20 o superior).
- npm.
- Proyecto creado en [Firebase Console](https://console.firebase.google.com/).
- Firestore Database habilitado y Authentication configurado.

## 1. Configurar Firebase

1. Crea un proyecto en Firebase Console.
2. Registra una aplicación web y copia su configuración.
3. Habilita **Authentication > Sign-in method > Email/Password**.
4. Crea una base de datos en **Firestore Database**.
5. El servicio web `services/authService.js` ya incluye registro e inicio de sesión con correo/contraseña y acceso con Google mediante ventana emergente. Para usar Google, habilita el proveedor Google en Firebase Authentication y conecta estas funciones a una pantalla de acceso.
6. En la raíz, copia `.env.example` como `.env.local` y completa las seis variables `NEXT_PUBLIC_FIREBASE_*`.
7. En `TacoExpressMobile/`, copia `.env.example` como `.env` y coloca los mismos valores con prefijo `EXPO_PUBLIC_FIREBASE_*`.
8. No subas `.env.local` ni `.env` a GitHub. Las variables públicas de Firebase identifican la aplicación; la seguridad real debe estar en las reglas de Firestore y Authentication.

## 2. Ejecutar la web

Desde la raíz del proyecto:

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## 3. Ejecutar la aplicación móvil

```bash
cd TacoExpressMobile
npm install
npx expo start
```

Escanea el QR con Expo Go o ejecuta en un emulador compatible.

## 4. Estructura compartida de Firestore

Las dos plataformas usan el mismo proyecto Firebase y estas colecciones:

### `products`

Documento sugerido:

```json
{
  "nombre": "Tacos al pastor",
  "descripcion": "Tortilla de maíz con carne al pastor, cebolla y cilantro.",
  "categoria": "Tacos",
  "precio": 3.5,
  "imagen": "/imagenes/tacos.jpg",
  "disponible": true
}
```

### `orders`

Documento sugerido:

```json
{
  "userId": "UID_DE_FIREBASE_AUTH",
  "customerName": "Nombre del cliente",
  "items": [{ "name": "Tacos al pastor", "quantity": 2, "price": 3.5 }],
  "total": 7,
  "status": "En espera",
  "createdAt": "2026-11-20T18:00:00.000Z",
  "platform": "mobile"
}
```

Los estados usados por la interfaz web son `En espera`, `En preparación`, `Listo para entregar` y `Entregado`.

## 5. Reglas y seguridad

Revisa `firestore.rules` antes de publicar. Las reglas incluidas son una base: permiten lectura pública del menú y restringen pedidos a usuarios autenticados. Para que el panel web administrativo pueda consultar todos los pedidos y cambiar estados, se debe implementar una cuenta administrativa y asignarle el custom claim `admin` desde un entorno confiable (por ejemplo, Firebase Admin SDK en un servidor). **No** asignes ese permiso desde el navegador ni publiques credenciales de servicio.

Al consultar pedidos por usuario, Firestore puede solicitar un índice compuesto; si aparece un enlace de creación de índice en la consola, créalo para el proyecto.

## Estado de esta entrega inicial

Esta carpeta prepara la conexión Firebase/Firestore y documenta la estructura común de datos. No representa todavía una entrega final completa: falta conectar las funciones de autenticación web a una pantalla, implementar Google nativo en móvil, el acceso administrativo seguro, completar el flujo de compra móvil, validar todos los módulos y probar las reglas con usuarios reales.

## Despliegue

La web se puede importar desde GitHub en Vercel. Configura allí las mismas variables `NEXT_PUBLIC_FIREBASE_*` antes de desplegar. La app móvil se compila y distribuye por separado con Expo/EAS.
