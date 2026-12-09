# Mi WhatsApp

Aplicación web de mensajería inspirada en WhatsApp, desarrollada como trabajo práctico final del módulo Frontend de la Diplomatura en Programación Web Full Stack (UTN).

Link de la app publicada: https://tp-whats-app.vercel.app

## Desafío elegido

Desarrollar una aplicación de mensajería similar a WhatsApp, con una lista de contactos y una pantalla de chat para cada uno, donde se puedan enviar mensajes.

## Funcionalidades

- Lista de contactos con foto, nombre, último mensaje y hora.
- Buscador de contactos por nombre, usando parámetros de búsqueda en la URL (?buscar=).
- Pantalla de chat para cada contacto (/chat/:id), con burbujas diferenciadas para los mensajes enviados y recibidos.
- Formulario para enviar mensajes nuevos, que se agregan al chat y actualizan el último mensaje en la lista.
- Diseño responsivo, de 320 px a 2000 px.
- Estilos accesibles, con buen contraste de colores y etiquetas para lectores de pantalla.

## Tecnologías y librerías

- React (con Vite)
- React Router (react-router-dom): rutas, useParams y useSearchParams
- Context API de React, para compartir los contactos y los mensajes entre páginas
- useState, para el manejo de estados
- CSS con Flexbox y media queries
- Vercel, para el despliegue

## Estructura del proyecto

- src/components: ContactoItem, Chat y Mensaje
- src/context: ContactosContext (estado compartido)
- src/data: contactos.js (datos de ejemplo)
- src/pages: Inicio (lista y buscador) y ChatPage (chat de un contacto)
- src/App.jsx: definición de las rutas
- src/main.jsx: punto de entrada

## Cómo ejecutarlo localmente

npm install
npm run dev

## Dificultades

- Trabajar desde dos computadoras distintas, lo que resolví usando Git y GitHub (git clone, git push y git pull).
- Entender cómo pasar datos entre componentes con props, y por qué los mensajes se perdían al cambiar de página, lo que resolví con Context.
- Entender cómo funciona el estado (useState) y por qué la página se recargaba al enviar el formulario, lo que resolví con e.preventDefault().
- Diferenciar los mensajes enviados y recibidos con colores y posiciones distintas, usando un ternario para elegir la clase CSS.
- Un error por diferencias entre mayúsculas y minúsculas en el nombre de un archivo, que podía romper el despliegue en Vercel.