# 💗 Mi Amor - Experiencia Cinematográfica Premium

Una experiencia web romántica, interactiva y visualmente mágica hecha con puro HTML, CSS y JavaScript Vanilla.

## 🎬 Características

✨ **Experiencia Cinematográfica**
- Login premium con glassmorphism
- Transiciones suaves y fluidas
- Efectos de partículas románticas
- Animaciones elegantes con timing cinematográfico

💌 **Interactividad Completa**
- Sistema de login con pistas progresivas
- Respuestas dinámicas
- Carta romántica con efecto typewriter
- Galería de momentos especiales

🎨 **Diseño Premium**
- Colores pastel dreamy
- Glow effects y blur
- Cursor personalizado
- Responsive en todos los dispositivos

## 📂 Estructura de Archivos

```
amor/
├── index.html           (HTML principal)
├── style.css           (Estilos cinematográficos)
├── script.js           (Interactividad y animaciones)
└── assets/
    ├── images/
    │   ├── fondo_2.png
    │   ├── foto_1.jpeg
    │   ├── foto_2.jpeg
    │   └── foto_3.jpeg
    └── gifs/
        ├── hello_kitty_GIF.gif
        ├── sanrio_GIF.gif
        └── Devil_Kuromi_GIF.gif
```

## 🔑 Credenciales Login

**Usuario:** `PUDIN DE ALIM`
**Contraseña:** `La mujer de mi PUDIN`

### 💡 Pistas disponibles:

**Usuario:**
1. "Es el apodo más dulce del mundo 🥺"
2. "Tu pudín favorito…"
3. "PUDIN DE ALIM"

**Contraseña:**
1. "Es alguien muy especial…"
2. "La niña más hermosa…"
3. "La mujer de mi PUDIN"

## 🚀 Cómo Usar

### Opción 1: Abrir directamente
1. Descarga la carpeta `amor/`
2. Abre `index.html` en tu navegador
3. ¡Disfruta la experiencia!

### Opción 2: Servir localmente (recomendado)

**Con Python 3:**
```bash
cd amor
python -m http.server 8000
```
Luego abre: `http://localhost:8000`

**Con Node.js + http-server:**
```bash
npm install -g http-server
cd amor
http-server
```

**Con VS Code:**
1. Instala "Live Server" extension
2. Click derecho en `index.html`
3. Selecciona "Open with Live Server"

## 🎵 Sistema de Música Integrado

El proyecto **YA ESTÁ LISTO PARA MÚSICA**. Solo necesitas copiar tus archivos.

### 📁 Estructura para Música
```
amor/assets/music/
├── musica_login.mp3      (Tu música para login)
└── musica_main.mp3       (Tu música para experiencia)
```

### 🎶 Archivos REQUERIDOS (Nombres exactos)

**`musica_login.mp3`**
- Se reproduce al cargar la página
- Loop infinito
- Fade out automático cuando login es correcto

**`musica_main.mp3`**
- Se reproduce después del login correcto
- Loop infinito
- Fade in automático suave

### 🚀 Cómo Agregar Música

1. Crea carpeta `assets/music/` (ya existe, lista para archivos)
2. Convierte tus canciones a **MP3**
3. Renómbralas exactamente como se indica arriba
4. Copia los archivos a la carpeta
5. **¡LISTO!** No necesitas cambiar código, todo es automático

### 🎚️ Sistema Automático Incluido

✅ **Reproducción automática**
- Login music inicia al cargar
- Main music inicia después de login correcto

✅ **Fade Out/Fade In**
- Login music desaparece en 1 segundo
- Main music sube gradualmente

✅ **Loop Infinito**
- Ambas músicas loopean continuamente

✅ **Volúmenes Configurados**
- Login: 0.3 (bajo, elegante)
- Main: 0.3 (bajo, elegante)

✅ **Compatibilidad**
- Funciona en todos los navegadores modernos
- HTML ya incluye etiquetas `<audio>`

### 📝 Personalización

Si quieres cambiar volúmenes, edita `script.js`:
```javascript
// Línea ~21
this.loginMusic.volume = 0.3;  // Cambiar número (0-1)
this.mainMusic.volume = 0;
```

Ver archivo **MUSICA.md** para más detalles.

## 🎨 Personalización

### Cambiar Colores
Edita las variables CSS en `style.css`:
```css
:root {
    --pink-pastel: #FFB6D9;
    --blue-pastel: #B3E5FC;
    /* etc... */
}
```

### Cambiar Texto
- **Título:** `.login-title` en HTML
- **Mensaje principal:** `.main-message`
- **Carta:** Edita la variable `text` en `script.js`

### Cambiar Imágenes
Reemplaza archivos en `assets/images/` y `assets/gifs/`

## 🔧 Requisitos Técnicos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- No requiere servidor especial (funciona localmente)
- Soporte para:
  - CSS Grid y Flexbox
  - CSS Animations
  - JavaScript ES6+
  - backdrop-filter

## 📱 Responsividad

Diseñado para:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## ✨ Efectos Incluidos

- ✅ Cursor personalizado con glow
- ✅ Partículas flotantes
- ✅ Corazones cayendo
- ✅ Efecto typing en carta
- ✅ Transiciones cinematográficas
- ✅ Glassmorphism premium
- ✅ Animaciones suaves
- ✅ Parallax en fondo
- ✅ Hover effects elegantes
- ✅ Stickers flotantes

## 🎬 Flujo de Experiencia

1. **Login Screen** → Ingresa con credenciales
2. **Transición Cinematográfica** → Explosión de luz y corazones
3. **Mensaje Principal** → "AMOR ¿PENSASTE QUE ME OLVIDÉ DE TI?"
4. **Respuesta** → Elige SI o NO
5. **Carta Romántica** → Se escribe letra por letra
6. **Galería** → Muestra fotos especiales
7. **Estickers** → GIFs flotantes alrededor

## 💬 Notas

- Todo el código está comentado y es fácil de entender
- Puedes modificar cualquier aspecto sin necesidad de frameworks
- Los tiempos de animación están optimizados para máxima fluidez
- El proyecto es 100% vanilla, sin dependencias

## 🎁 Bonus Features

- Sistema de pistas interactivo
- Modal cinematográfico para pistas
- Cursor personalizado con partículas
- Fallback para navegadores antiguos
- Optimizado para VS Code

## 📝 Licencia

Este proyecto es una creación de amor. ¡Disfrútalo! 💗

---

**Hecho con muchísimo amor** ✨💕
