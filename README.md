# 🎵 SoundList — Reproductor de Música con Lista Doble Enlazada

> **Taller: Listas Dobles** | Java 21 + Spring Boot 3 + React + TypeScript

---

## 📐 Arquitectura

```
music-player/
├── backend/          ← Java 21 + Spring Boot 3  → Deploy en Render
│   └── src/main/java/com/musicplayer/
│       ├── model/
│       │   ├── Song.java         ← Modelo de canción
│       │   └── SongNode.java     ← Nodo de la lista doble
│       ├── service/
│       │   └── PlaylistService.java  ← LISTA DOBLE ENLAZADA
│       ├── controller/
│       │   └── PlaylistController.java  ← REST API
│       ├── dto/
│       │   └── PlaylistDto.java
│       └── MusicPlayerApplication.java
└── frontend/         ← React + TypeScript + Vite → Deploy en Vercel
    └── src/
        ├── components/
        │   ├── Sidebar.tsx       ← Lista de canciones
        │   ├── SongItem.tsx      ← Ítem individual
        │   ├── Player.tsx        ← Barra reproductora
        │   ├── SearchPanel.tsx   ← Búsqueda en tiempo real
        │   ├── AddSongModal.tsx  ← Modal para agregar
        │   └── Toast.tsx         ← Notificaciones
        ├── services/
        │   ├── api.ts            ← Llamadas al backend
        │   └── musicSearch.ts   ← Búsqueda iTunes API
        └── App.tsx
```

---

## 🧠 Estructura de Datos: Lista Doble Enlazada

```
HEAD ←→ [Song A] ←→ [Song B] ←→ [Song C] ←→ TAIL
                        ↑
                     CURRENT
```

### Operaciones implementadas (`PlaylistService.java`):

| Operación | Método | Descripción |
|-----------|--------|-------------|
| Agregar al inicio | `addToFront(song)` | O(1) — actualiza HEAD |
| Agregar al final | `addToEnd(song)` | O(1) — actualiza TAIL |
| Agregar en posición | `addAtPosition(song, pos)` | O(n) — recorre hasta pos |
| Eliminar | `removeSong(id)` | O(n) — busca por ID |
| Avanzar | `goForward()` | O(1) — mueve CURRENT |
| Retroceder | `goBackward()` | O(1) — mueve CURRENT |
| Adelantar canción | `moveSongForward(id)` | O(n) — intercambia con next |
| Retroceder canción | `moveSongBackward(id)` | O(n) — intercambia con prev |
| Seleccionar actual | `setCurrentSong(id)` | O(n) — busca por ID |
| Limpiar lista | `clearPlaylist()` | O(1) — resetea todo |

---

## 🚀 Ejecutar localmente

### Backend (IntelliJ IDEA):

1. Abre IntelliJ IDEA
2. File → Open → selecciona la carpeta `backend/`
3. Espera que Maven descargue dependencias
4. Clic derecho en `MusicPlayerApplication.java` → Run
5. El servidor inicia en `http://localhost:8080`

O desde terminal:
```bash
cd backend
mvn spring-boot:run
```

### Frontend:

```bash
cd frontend
npm install
npm run dev
# Abre http://localhost:5173
```

---

## 🌐 Deploy en Producción

### 1. Backend → Render

1. Sube el proyecto a GitHub
2. Ve a [render.com](https://render.com) → New → Web Service
3. Conecta tu repositorio
4. Configura:
   - **Root Directory:** `backend`
   - **Build Command:** `mvn clean package -DskipTests`
   - **Start Command:** `java -jar target/music-player-backend-1.0.0.jar`
   - **Environment:** Java
5. Deploy — copia la URL (ej: `https://music-player-xxx.onrender.com`)

### 2. Frontend → Vercel

1. Ve a [vercel.com](https://vercel.com) → New Project
2. Importa tu repositorio
3. Configura:
   - **Root Directory:** `frontend`
   - **Framework:** Vite
4. Agrega variable de entorno:
   - `VITE_API_URL` = tu URL de Render
5. Deploy

---

## 📡 API REST Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/playlist/state` | Estado completo de la lista |
| `POST` | `/api/playlist/add` | Agregar canción (front/end/posición) |
| `DELETE` | `/api/playlist/remove/{id}` | Eliminar canción |
| `DELETE` | `/api/playlist/clear` | Limpiar toda la lista |
| `POST` | `/api/playlist/forward` | Siguiente canción |
| `POST` | `/api/playlist/backward` | Canción anterior |
| `POST` | `/api/playlist/current` | Seleccionar canción actual |
| `POST` | `/api/playlist/move-forward/{id}` | Adelantar posición en lista |
| `POST` | `/api/playlist/move-backward/{id}` | Retroceder posición en lista |
| `POST` | `/api/playlist/loop` | Activar/desactivar repetición |

### Ejemplo: Agregar canción al inicio
```json
POST /api/playlist/add
{
  "song": {
    "title": "Blinding Lights",
    "artist": "The Weeknd",
    "album": "After Hours",
    "durationSeconds": 200,
    "coverUrl": "https://..."
  },
  "position": "front"
}
```

---

## ✨ Funcionalidades

### Requeridas por el taller:
- ✅ Agregar canción al **inicio**
- ✅ Agregar canción al **final**
- ✅ Agregar canción en **cualquier posición**
- ✅ **Eliminar** canción de la lista
- ✅ **Adelantar** canción (mover hacia adelante en la lista)
- ✅ **Retroceder** canción (mover hacia atrás en la lista)
- ✅ Frontend interactivo

### Funcionalidades adicionales:
- 🔍 **Búsqueda en tiempo real** de música real (iTunes API)
- 🎵 **Reproducción de audio** (preview de 30 segundos)
- 🔗 **Link a Spotify** para cada canción
- 🔁 **Modo loop** (repetición de lista)
- 📍 **Selección directa** de canción actual
- 🎨 **Diseño premium** inspirado en Spotify/Apple Music
- 🍞 **Notificaciones toast** para feedback del usuario
- 🧹 **Limpiar lista** completa

---

## 🛠 Tecnologías

| Capa | Tecnología |
|------|-----------|
| Backend | Java 21, Spring Boot 3.2, Lombok, Maven |
| Frontend | React 18, TypeScript, Vite, CSS Modules |
| API de música | iTunes Search API (gratuita, sin auth) |
| Deploy backend | Render.com |
| Deploy frontend | Vercel |

---

## 👨‍🎓 Taller: Listas Dobles

Este proyecto implementa una **lista doblemente enlazada** donde cada nodo `SongNode` contiene:
- `song` — datos de la canción
- `prev` — puntero al nodo anterior
- `next` — puntero al nodo siguiente

La lista mantiene referencias a `head` (inicio), `tail` (fin) y `current` (canción actualmente seleccionada), permitiendo navegación O(1) en ambas direcciones.
