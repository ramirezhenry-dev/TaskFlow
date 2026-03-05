# TaskFlow 🗂️

Sistema de gestión de tareas y recordatorios multiplataforma — disponible en desktop y móvil, sincronizado en tiempo real.

## 📦 Estructura del proyecto

```
TaskFlow/
├── backend/     → API REST con Node.js + Express + Firebase
├── desktop/     → App de escritorio con Electron + React
├── mobile/      → App móvil con React Native + Expo
└── shared/      → Constantes y utilidades compartidas
```

## 🛠️ Tecnologías

| Parte | Stack |
|---|---|
| Backend | Node.js, Express, Firebase Admin |
| Desktop | Electron, React, Vite |
| Móvil | React Native, Expo |
| Base de datos | Firebase Firestore |
| Autenticación | Firebase Auth |
| Notificaciones | Firebase Cloud Messaging |

## 🚀 Cómo empezar

### 1. Clona el repositorio
```bash
git clone https://github.com/tu-usuario/TaskFlow.git
cd TaskFlow
```

### 2. Configura el backend
```bash
cd backend
npm install
cp .env.example .env
# Llena las variables de Firebase en .env
npm run dev
```

### 3. Inicia la app desktop
```bash
cd desktop
npm install
npm run dev
```

### 4. Inicia la app móvil
```bash
cd mobile
npm install
npx expo start
```

## 📋 Funcionalidades

- ✅ Crear, editar y eliminar tareas
- ⏰ Recordatorios con fecha y hora
- 🔔 Notificaciones push (móvil) y del sistema (desktop)
- 🔄 Sincronización en tiempo real entre dispositivos
- 🔐 Autenticación con email/contraseña o Google

## 📄 Licencia

MIT
