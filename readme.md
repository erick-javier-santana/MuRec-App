# MuRec - App de Reconocimiento Musical

## 1. Identificación del Proyecto

- **Nombre de la App:** MuRec
- **Asignatura/Profesor:** Desarrollo de Aplicaciones Móviles / M.C. Leonel González Vidales
- **Periodo/Fecha:** Noviembre 2025
- **URL del Repositorio:** https://github.com/erick-javier-santana/MuRec-App

## 2. Descripción del Proyecto

MuRec es una aplicación móvil de reconocimiento musical tipo Shazam que permite a los usuarios identificar canciones en tiempo real mediante la grabación de audio. La aplicación captura el sonido ambiente, lo procesa a través de un backend Node.js y utiliza la API de Shazam para devolver información completa sobre la canción detectada.

### Características Principales:
- 🎵 **Reconocimiento Musical en Tiempo Real**: Identifica canciones en 8 segundos de grabación
- 🎤 **Grabación de Audio de Alta Calidad**: Utiliza expo-av para capturar audio con calidad óptima
- 📊 **Información Completa de Canciones**: Muestra título, artista, portada del álbum y género musical
- 🔄 **Procesamiento Backend Local**: Servidor Node.js que maneja las peticiones de reconocimiento
- 🎨 **Interfaz Intuitiva y Moderna**: Diseño minimalista enfocado en la experiencia del usuario
- ⚡ **Sin Límites de Uso**: Utiliza node-shazam API completamente gratuita sin restricciones

### Funcionalidades Implementadas:
- Pantalla única con botón central de grabación
- Indicador visual durante la grabación (8 segundos)
- Pantalla de carga mientras se procesa el audio
- Visualización de resultados con portada de álbum, título, artista y género
- Manejo robusto de errores y timeouts
- Limpieza automática de archivos temporales en el servidor

## 3. Tecnologías y Versiones Utilizadas

### Stack Tecnológico Frontend:
- **React Native:** 0.76.3
- **React:** 18.3.1
- **Expo:** ~52.0.0
- **expo-av:** ~14.0.7 (Grabación de audio)
- **axios:** ^1.7.0 (Peticiones HTTP)

### Stack Tecnológico Backend:
- **Node.js:** v18.17.0 o superior
- **Express:** ^4.18.2 (Servidor web)
- **Multer:** ^1.4.5-lts.1 (Manejo de archivos)
- **node-shazam:** ^1.3.0 (API de reconocimiento musical)

### Herramientas de Desarrollo Requeridas:

- **Node.js:** v18.17.0 o superior
```bash
  node --version
  ```
- **NPM:** 9.0.0+
```bash
  npm --version
  # o
  yarn --version
  ```
- **Expo CLI:** v6.3.0+
```bash
  npx expo --version
  ```
- **Dispositivo físico con Expo Go** o emulador Android/iOS

### Verificación de Entorno:
```bash
npx expo doctor
```

## 4. Estructura del Proyecto

### Organización de Archivos:

#### Frontend (music-recognition-app):

music-recognition-app/
├── App.js                   # Componente principal de la aplicación
├── app.json                 # Configuración de Expo
├── package.json             # Dependencias del frontend
└── assets/                  # Recursos estáticos (opcional)

#### Backend (music-recognition-api):

music-recognition-api/
├── server.js                # Servidor Express con endpoint de reconocimiento
├── package.json             # Dependencias del backend
└── uploads/                 # Carpeta temporal para archivos de audio (auto-generada)

### Arquitectura de la Aplicación:
- **App.js**: Componente principal que maneja la grabación, interfaz de usuario y comunicación con el backend.
- **server.js**: Servidor Express que recibe archivos de audio, los procesa con node-shazam y devuelve los resultados.
- **node-shazam**: Librería que interactúa directamente con la API de Shazam mediante ingeniería inversa.

### Flujo de Datos:
1. Usuario presiona el botón de reconocimiento
2. App graba 8 segundos de audio con expo-av
3. Audio se envía al backend vía FormData
4. Backend procesa el audio con node-shazam
5. Resultados se devuelven al frontend
6. App muestra la información de la canción

## 5. Instalación y Configuración

```bash
# Clonar el repositorio
git clone https://github.com/erick-javier-santana/MuRec-App

# Instalar dependencias
npm install
```

### Dependencias del Proyecto:

#### Frontend:
| Dependencia | Versión | Propósito |
|-------------|---------|-----------|
| `expo` | ~52.0.0 | Framework de desarrollo móvil |
| `expo-av` | ~14.0.7 | Grabación y reproducción de audio |
| `axios` | ^1.7.0 | Cliente HTTP para peticiones al backend |
| `react` | 18.3.1 | Biblioteca de interfaz de usuario |
| `react-native` | 0.76.3 | Framework móvil multiplataforma |

#### Backend:
| Dependencia | Versión | Propósito |
|-------------|---------|-----------|
| `express` | ^4.18.2 | Framework web para Node.js |
| `multer` | ^1.4.5-lts.1 | Middleware para manejo de archivos multipart/form-data |
| `node-shazam` | ^1.3.0 | API de reconocimiento musical de Shazam |

### Configuración de IP Local:

1. **Obtener tu IP local:**

Windows:ipconfig

Busca "Dirección IPv4" (ejemplo: `192.168.1.100`)

Mac/Linux:ifconfig

Busca "inet" (ejemplo: `192.168.1.100`)

2. **Actualizar en App.js:**

```bash
# Reemplaza TU_IP_LOCAL con tu IP real 
const response = await axios.post(
'http://192.168.1.100:3000/recognize', // Ejemplo
formData,
...
);
```

### Verificar instalación:

```bash
#Frontend
cd music-recognition-app
npm list --depth=0

#Backend
cd music-recognition-api
npm list --depth=0
```

## 6. Ejecución de la Aplicación

### Iniciar el Backend:

```bash
cd music-recognition-api

#Iniciar servidor
node server.js

#Deberías ver:
🚀 Servidor corriendo en:
http://localhost:3000

#📝 Para usar desde tu teléfono, usa tu IP local
Ejemplo: http://192.168.1.X:3000
```

### Iniciar el Frontend:
```bash
cd music-recognition-app
npx expo start
```

### Scripts Disponibles (Frontend):

```bash
# Iniciar servidor de desarrollo
npm start
# o
npx expo start

# Ejecutar en Android (emulador/dispositivo)
npm run android
# o
npx expo start --android

# Ejecutar en iOS (solo macOS)
npm run ios
# o  
npx expo start --ios

# Ejecutar en web
npm run web
# o
npx expo start --web
```

### Primera Ejecución:

1. **Iniciar el servidor backend:**

```bash
cd music-recognition-api
node server.js
```

2. **En otra terminal, iniciar Expo:**

```bash
cd music-recognition-app
npx expo start
```

3. **Conectar dispositivo:**
- **Android/iOS:** Instalar Expo Go y escanear el código QR
- **Emulador:** Presionar 'a' para Android o 'i' para iOS

### Notas de Entorno:
- **Backend debe estar corriendo** antes de usar la app
- **Teléfono y PC deben estar en la misma red WiFi**
- **Puerto 3000 debe estar disponible** en tu firewall
- **Dispositivo físico recomendado** para mejor rendimiento de audio

## 7. Funcionalidades de la Aplicación

### Pantalla Principal - Reconocimiento:
- **Botón Central de Grabación**: Botón circular grande y visible para iniciar el reconocimiento.
- **Estados Visuales**:
- Verde: Listo para grabar
- Rojo: Grabando (8 segundos automáticos)
- Spinner: Procesando audio
- **Timer de Grabación**: Indica el tiempo restante durante la grabación.

![Pantalla1](screenshots/pantallaprincipal.jpg)

### Resultados de Reconocimiento:
- **Portada del Álbum**: Imagen de alta calidad de la carátula.
- **Título de la Canción**: Nombre completo de la pista identificada.
- **Artista**: Nombre del artista o banda.
- **Género Musical**: Categoría musical de la canción.
- **Metadatos Adicionales**: Información extra proporcionada por Shazam.

![Pantalla1](screenshots/pantallaresultados.jpg)


### Características Técnicas:
- **Grabación Automática**: Se detiene automáticamente después de 8 segundos
- **Timeout Configurable**: 60 segundos para procesar solicitudes (ajustable)
- **Manejo de Errores**: Mensajes claros para errores de conexión, timeout y reconocimiento fallido
- **Limpieza Automática**: Los archivos de audio temporales se eliminan después de procesar
- **Diseño Responsivo**: Optimizado para diferentes tamaños de pantalla móvil

### Manejo de Permisos:
- **Solicitud Automática**: La app solicita permisos de micrófono al iniciar
- **Manejo de Denegación**: Muestra alerta si se deniegan los permisos
- **Configuración de Audio iOS**: Permite grabación en modo silencioso

## 8. Desarrollo y Extensión

### Próximas Funcionalidades Sugeridas:
- **Historial de Búsquedas**: Guardar las canciones identificadas en AsyncStorage o base de datos
- **Compartir Resultados**: Integración con redes sociales para compartir canciones
- **Enlaces a Servicios de Streaming**: Botones para abrir en Spotify, Apple Music, YouTube
- **Modo Offline**: Caché de canciones recientes para consulta sin conexión
- **Configuración de Duración**: Permitir al usuario ajustar el tiempo de grabación
- **Múltiples Idiomas**: Soporte para diferentes localizaciones

### Agregar Nuevas Pantallas:
1. Crear nueva carpeta en `src/screens/`
2. Implementar el componente de pantalla
3. Agregar navegación usando React Navigation (si se requiere múltiples pantallas)

## 9. Troubleshooting

### Problemas Comunes:

| Problema | Solución |
|----------|----------|
| **Error: Asset not found (icon.png)** | `npx expo start -c` o eliminar referencias a assets en app.json |
| **AxiosError: timeout of 60000ms exceeded** | Verificar que el backend esté corriendo y accesible desde tu IP |
| **Error de conexión al backend** | Verificar IP local en App.js, asegurar misma red WiFi |
| **No se puede grabar audio** | Verificar permisos de micrófono en configuración del dispositivo |
| **Backend no reconoce la canción** | Verificar calidad de audio, intentar con música más clara o cercana |
| **Puerto 3000 ocupado** | Cambiar puerto en server.js: `const PORT = 3001;` |
| **Metro cache corrupto** | `npx expo start --clear` |

### Comandos Útiles:
```bash
# Verificar entorno
npx expo doctor

# Limpiar cache
npx expo start --clear

# Reinstalar dependencias
rm -rf node_modules package-lock.json && npm install
```

## 10. Recursos y Documentación

### Documentación Oficial:
- [Documentación de Expo](https://docs.expo.dev/)
- [Expo AV - Audio Recording](https://docs.expo.dev/versions/latest/sdk/audio/)
- [React Native Docs](https://reactnative.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [node-shazam NPM](https://www.npmjs.com/package/node-shazam)
- [Axios Documentation](https://axios-http.com/)

### Tutoriales Relacionados:
- [Build a Shazam clone with Node.js](https://dev.to/build-shazam-clone)
- [React Native Audio Recording](https://docs.expo.dev/versions/latest/sdk/audio/)
- [Multer File Upload](https://github.com/expressjs/multer)

### Comunidades y Soporte:
- [Stack Overflow - React Native](https://stackoverflow.com/questions/tagged/react-native)
- [Expo Forums](https://forums.expo.dev/)
- [Reddit - r/reactnative](https://reddit.com/r/reactnative)

---

**Desarrollado por:** Erick Javier Santana Toledo  
**Fecha de Última Actualización:** Noviembre 2025  
**Versión:** 1.0.0