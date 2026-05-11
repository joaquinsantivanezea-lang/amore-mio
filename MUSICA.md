# 🎵 GUÍA DE MÚSICA - Mi Amor

## 📁 Estructura de Carpetas para Música

El código está listo para música. Solo necesitas crear la carpeta y los archivos:

```
amor/
└── assets/
    └── music/
        ├── musica_login.mp3
        ├── musica_login.ogg      (alternativo, para compatibilidad)
        ├── musica_main.mp3
        └── musica_main.ogg       (alternativo, para compatibilidad)
```

## 🎶 Nombres de Archivos EXACTOS

**IMPORTANTE:** Los nombres deben ser EXACTAMENTE estos (minúsculas, sin espacios):

### Música de Login
```
musica_login.mp3
```
- Se reproduce al cargar la página
- Loop infinito hasta que el usuario haga login correcto
- Volumen: 0.3 (bajo, elegante)
- Fade out automático cuando login es correcto (1s)

### Música Principal
```
musica_main.mp3
```
- Se reproduce después del login correcto
- Loop infinito durante toda la experiencia
- Inicia en volumen 0
- Fade in automático (2s)
- Volumen final: 0.3 (bajo, elegante)

## 📊 Especificaciones de Audio

Para mejor compatibilidad, proporciona AMBOS formatos:

```
musica_login.mp3       (comprimido, menor peso)
musica_login.ogg       (alternativa si MP3 falla)
musica_main.mp3        (comprimido, menor peso)
musica_main.ogg        (alternativa si MP3 falla)
```

**Recomendado:**
- Formato: MP3 (máxima compatibilidad)
- Bitrate: 128-192 kbps (balace calidad/peso)
- Duración: 3-5 minutos (loop suave)
- Volumen RMS: -3dB a -6dB (evitar clipping)

## 🔧 Cómo Agregar tu Música

### Paso 1: Crear carpeta
```bash
mkdir -p assets/music
```

### Paso 2: Copiar archivos
```bash
# Copiar tus archivos de música a:
amor/assets/music/musica_login.mp3
amor/assets/music/musica_main.mp3
```

### Paso 3: Listo
¡No necesitas cambiar código! Todo está automático.

## 🎚️ El Sistema Automático

El código ya incluye:

### ✅ Reproducción automática
```javascript
musicSystem = new MusicSystem();
musicSystem.playLoginMusic(); // Se ejecuta al cargar
```

### ✅ Fade out de login
```javascript
musicSystem.stopLoginMusic(() => {
    // Fade out elegante en 1 segundo
    // Después inicia música main
});
```

### ✅ Fade in de main
```javascript
musicSystem.playMainMusic(); // Inicia en volumen 0
musicSystem.fadeInMainMusic(); // Sube gradualmente a 0.3
```

### ✅ Volúmenes configurados
```javascript
this.loginMusic.volume = 0.3;   // Login a 30%
this.mainMusic.volume = 0;      // Main empieza en 0
// Final: this.mainMusic.volume = 0.3; // Main a 30%
```

### ✅ Loop automático
```javascript
this.loginMusic.loop = true;    // Login loop infinito
this.mainMusic.loop = true;     // Main loop infinito
```

## 🎯 Flujo de Música

```
1. PÁGINA CARGA
   ↓
2. musicSystem = new MusicSystem() 
   ↓
3. musicSystem.playLoginMusic()
   - Reproduce musica_login.mp3
   - Loop infinito
   - Volumen 0.3
   ↓
4. USUARIO HACE LOGIN CORRECTO
   ↓
5. transitionToMain()
   - musicSystem.stopLoginMusic()
   - Fade out login (1s)
   ↓
6. musicSystem.playMainMusic()
   - Reproduce musica_main.mp3
   - Inicia en volumen 0
   - Fade in (2s)
   - Volumen final 0.3
   - Loop infinito
   ↓
7. DISFRUTA LA EXPERIENCIA CON MÚSICA
```

## ⚙️ Personalización de Volúmenes

Si quieres cambiar volúmenes, edita `script.js`:

```javascript
// Línea ~21 en MusicSystem constructor
this.loginMusic.volume = 0.3;  // Cambiar este número (0-1)
this.mainMusic.volume = 0;      // Se cambia en fadeInMainMusic()

// Línea ~52 en fadeInMainMusic()
if (this.mainMusic.volume < 0.3) {  // Cambiar 0.3
    this.mainMusic.volume = Math.min(0.3, ...  // Y aquí también
```

## 🔄 Personalización de Tiempos

Si quieres cambiar velocidad de fade:

```javascript
// En stopLoginMusic() - Línea ~41
}, 100);  // Cada 100ms ajusta volumen
         // Baja = más rápido, Sube = más lento

// En fadeInMainMusic() - Línea ~59
}, 100);  // Cada 100ms ajusta volumen
         // Mismo sistema
```

## 🌐 Autoplay y Navegadores

**Nota importante:** Los navegadores modernos requieren user interaction para autoplay con sonido.

El código maneja esto automáticamente:

```javascript
// Si el navegador bloquea autoplay,
// la música se reproduje después del primer click
document.addEventListener('click', () => {
    if (musicSystem.loginMusic.paused) {
        musicSystem.playLoginMusic();
    }
}, { once: true });
```

## 🔊 Recomendaciones para Música

### Música de Login
- **Mood:** Romántica, cinematográfica, elegante
- **Tempo:** Moderado (80-100 BPM)
- **Duración:** 3-4 minutos
- **Instrumentación:** Strings, piano, pads suaves
- **Efectos:** Reverb, delay suave
- **Volumen:** Bajo (0.3) para no abrumar

### Música Principal
- **Mood:** Emocional, cálida, mágica
- **Tempo:** Moderado a lento (60-90 BPM)
- **Duración:** 3-5 minutos
- **Instrumentación:** Orquesta, sintetizadores, pads
- **Efectos:** Eco cinematográfico, reverb premium
- **Volumen:** Bajo (0.3) para ambiente romántico

## 📝 Checklist

- [ ] Cree carpeta `assets/music/`
- [ ] Agregue `musica_login.mp3`
- [ ] Agregue `musica_main.mp3`
- [ ] Pruebe en navegador
- [ ] Escuche fade out/fade in
- [ ] Verifique loops infinitos
- [ ] ¡Disfrute! 🎵💗

## 🎵 Alternativa: Formatos múltiples

Para máxima compatibilidad, proporciona ambos formatos:

```bash
# MP3 (primario - todos lo soportan)
assets/music/musica_login.mp3
assets/music/musica_main.mp3

# OGG (alternativa si MP3 falla)
assets/music/musica_login.ogg
assets/music/musica_main.ogg
```

El HTML ya está configurado para intentar MP3 primero, luego OGG.

## 🚀 ¡Listo!

Simplemente:
1. ✅ Copia archivos a `assets/music/`
2. ✅ Usa nombres exactos: `musica_login.mp3` y `musica_main.mp3`
3. ✅ ¡Abre el HTML y disfruta!

**Todo automático. El código está 100% listo.** 🎬💗✨

---

## 📞 Troubleshooting

### La música no se reproduce
1. Verifica que la carpeta esté en `amor/assets/music/`
2. Verifica que los nombres sean exactos (minúsculas)
3. Intenta hacer click en la página
4. Abre la consola del navegador (F12) para ver errores

### Solo se escucha música de login
- Asegúrate de que `musica_main.mp3` existe
- Verifica las credenciales de login

### La música se corta
- Tus archivos pueden estar dañados
- Intenta con otros archivos de audio
- Verifica formato MP3 válido

### Sonido muy bajo o muy alto
- Edita los valores de `volume` en `script.js`
- Rango: 0 (silencio) a 1 (máximo)
- Recomendado: 0.3 (30%)

---

**Hecho con muchísimo amor** 🎵💗✨
