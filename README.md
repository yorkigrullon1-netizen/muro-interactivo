# 🧱 Muro Interactivo

Aplicación web desarrollada como proyecto final utilizando **JavaScript ES6, React y Firebase**.

El sistema permite a los visitantes visualizar publicaciones de la comunidad y a los usuarios registrados crear publicaciones mediante un sistema de autenticación.

---

## 🚀 Tecnologías utilizadas

- JavaScript ES6
- React
- Vite
- Firebase Authentication
- Cloud Firestore
- React Router DOM
- HTML5
- CSS3

---

## 📋 Funcionalidades

### 👀 1. Ver publicaciones

Los visitantes pueden acceder al muro sin necesidad de iniciar sesión y visualizar las publicaciones realizadas por los usuarios.

### 📝 2. Crear cuenta

Los usuarios pueden registrarse proporcionando:

- Nombre
- Apellido
- Usuario
- Clave

La autenticación es gestionada mediante **Firebase Authentication**.

Los datos del perfil se almacenan en **Cloud Firestore**.

### 🔐 3. Iniciar sesión

Los usuarios registrados pueden iniciar sesión utilizando:

- Usuario
- Clave

Firebase Authentication se encarga de validar las credenciales.

### 📢 4. Crear publicaciones

Solo los usuarios autenticados pueden crear nuevas publicaciones.

Cada publicación almacena:

- Contenido
- Usuario
- ID del usuario
- Fecha de publicación

Las publicaciones se almacenan en Cloud Firestore.

---

## 🏗️ Estructura del proyecto

```text
muro-interactivo/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Post.jsx
│   │   ├── PostForm.jsx
│   │   └── PostList.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   │
│   ├── services/
│   │   ├── authService.js
│   │   └── postService.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── firebase.js
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
