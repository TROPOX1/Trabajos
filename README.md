# 🎮 Juegos Phaser 3 - Casos Prácticos

Proyecto educativo que implementa dos juegos clásicos usando **Phaser 3**, un framework de JavaScript para crear juegos 2D.

## 📋 Juegos Incluidos

### 1. MARIO - Sistema de Plataformas
**Objetivo:** Recolecta todas las monedas para ganar

**Características:**
- Gravedad simulada (300 px/s²)
- Colisiones estáticas (plataformas) vs dinámicas (jugador)
- Sistema de salto condicional (solo si está tocando suelo)
- 12 monedas con sistema de puntuación
- Efectos visuales de recolección

**Controles:**
- `← →` = Movimiento
- `↑` = Saltar

**Conceptos aprendidos:**
- Vectores de velocidad y aceleración
- Colisiones y detección de contacto
- Sistemas de puntuación
- Interfaz gráfica dinámica

---

### 2. PAC-MAN - Laberinto con IA
**Objetivo:** Recolecta todos los puntos sin que te atrape el fantasma

**Características:**
- Movimiento continuo en 4 direcciones
- IA básica de persecución (comparación de vectores X, Y)
- ~30 puntos distribuidos en el laberinto
- Condiciones de victoria y derrota
- Detección de colisión mortal

**Controles:**
- `← → ↑ ↓` = Movimiento continuo

**Conceptos aprendidos:**
- Algoritmos de persecución simple
- Comparación de coordenadas para IA
- Gestión de estados de juego (Win/Loss)
- Movimiento continuo vs discreto
- Laberintos y mapeo

---

## 🚀 Cómo Ejecutar

### Opción 1: Directamente en el navegador
```
https://TROPOX1.github.io/Trabajos/
```

### Opción 2: Servidor local
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js
npx http-server

# Luego abre http://localhost:8000
```

### Opción 3: Descargar y abrir
1. Descarga los archivos
2. Abre `index.html` en tu navegador

---

## 📁 Estructura del Proyecto

```
Trabajos/
├── index.html      # Página principal con interfaz
├── games.js        # Lógica de ambos juegos
└── README.md       # Esta documentación
```

---

## 🎯 Requisitos Técnicos Cumplidos

### CASO 1: MARIO
- ✅ Lienzo 800×600 con física Arcade
- ✅ Preload (vacío, todo en create)
- ✅ Grupo estático de plataformas con colisiones
- ✅ Jugador con física dinámica
- ✅ Animaciones de estado
- ✅ Control por teclado (cursors)
- ✅ Salto dinámico (condicional: touching.down)
- ✅ Grupo dinámico de monedas
- ✅ Sistema de overlap y recolección
- ✅ Puntuación (+10 por moneda)
- ✅ Condición de victoria

### CASO 2: PAC-MAN
- ✅ Mapeo de laberinto con bordes y obstáculos
- ✅ setCollideWorldBounds para límites
- ✅ Movimiento continuo en 4 direcciones
- ✅ IA básica de persecución (distancia X, Y)
- ✅ ~30 Pac-dots distribuidos
- ✅ Sistema de puntuación (+5 por punto)
- ✅ Contador de puntos restantes
- ✅ Condición de victoria (puntos = 0)
- ✅ Condición de derrota (Game Over)
- ✅ Efectos visuales (cambio de color)

---

## 🎮 Gameplay

### Mario
1. Apareces en la izquierda
2. Salta entre plataformas
3. Recolecta todas las monedas (amarillas)
4. ¡Gana cuando las recojas todas!

### Pac-Man
1. Apareces en la izquierda
2. Muévete por el laberinto recogiendo puntos (blancos)
3. Evita al fantasma rojo
4. ¡Gana si recoges todos los puntos!
5. ¡Pierdes si el fantasma te toca!

---

## 🛠️ Tecnologías Usadas

- **Phaser 3.55.2** - Framework de juegos
- **HTML5** - Estructura
- **CSS3** - Estilos
- **JavaScript ES6** - Lógica

---

## 📚 Conceptos de Programación

### Orientación a Objetos
- Manejo de estado global
- Métodos de ciclo de vida (create, update)
- Encapsulación de lógica

### Programación Funcional
- Callbacks para eventos
- Funciones puras para lógica
- Separación de responsabilidades

### Lógica de Juegos
- Física 2D
- Colisiones y overlaps
- Sistemas de puntuación
- Inteligencia artificial básica
- Máquinas de estados

---

## 💡 Posibles Mejoras

- [ ] Agregar sonidos y música
- [ ] Implementar niveles de dificultad
- [ ] Múltiples enemigos en Pac-Man
- [ ] Power-ups
- [ ] Sistema de vidas
- [ ] Tabla de puntuaciones máximas
- [ ] Animaciones más complejas
- [ ] Efectos de partículas avanzados

---

## 📖 Referencias

- [Documentación Phaser 3](https://photonstorm.github.io/phaser3-docs/)
- [Ejemplos Phaser](https://labs.phaser.io/)
- [Física 2D en Juegos](https://en.wikipedia.org/wiki/Physics_engine)

---

**Autor:** TROPOX1  
**Año:** 2024  
**Estado:** ✅ Completado  
**Versión:** 1.0.0
