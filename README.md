# 🎙️ Práctica 5.3 — IA Multimodal para IoT ("Dora")

Aplicación web independiente y modular para teleoperación asistida por voz con IA (**Gemini `gemini-3.5-flash-lite`** y **Groq `whisper-large-v3-turbo` + `llama-3.3-70b-versatile`**) integrada al backend FastAPI/RDS/WSS de la Excavadora IoT sin conectar hardware físico.

🌐 **GitHub Pages (HTTPS):** `https://brachiel22200769.github.io/practica-5-3-ia-iot/`

---

## 🗣️ Tabla de Frases de Voz y Códigos Reales (Unidad #1)

Palabra clave obligatoria configurada en servidor: **`dora`**.

| Frase de ejemplo | Código real | Comando del catálogo | Duración |
| :--- | :---: | :--- | :--- |
| *"Dora, gira a la izquierda"* | `1` | `GIRANDO IZQUIERDA` | `1500 ms` (auto-stop) |
| *"Dora, avanza dos segundos"* | `2` | `AVANZANDO` | `2000 ms` (auto-stop) |
| *"Dora, retrocede"* | `3` | `RETROCEDIENDO` | `1500 ms` (auto-stop) |
| *"Dora, gira a la derecha"* | `4` | `GIRANDO DERECHA` | `1500 ms` (auto-stop) |
| *"Dora, toca el claxon"* | `5` | `SONIDO` | `0 ms` (acción puntual) |
| *"Dora, enciende la excavadora"* | `6` | `ON/OFF` | `0 ms` (acción puntual) |
| *"Dora, prende las luces"* | `7` | `LUZ` | `0 ms` (acción puntual) |
| *"Dora, activa el modo demo"* | `8` | `MODO DEMO` | `0 ms` (acción puntual) |
| *"Dora, mueve el brazo a la izquierda"* | `9` | `BRAZO IZQUIERDA` | `1500 ms` (auto-stop) |
| *"Dora, sube la garra"* | `10` | `GARRA ARRIBA` | `1500 ms` (auto-stop) |
| *"Dora, baja la garra"* | `11` | `GARRA ABAJO` | `1500 ms` (auto-stop) |
| *"Dora, mueve el brazo a la derecha"* | `12` | `BRAZO DERECHA` | `1500 ms` (auto-stop) |
| *"Dora, detente"* / Botón **STOP DIRECTO** | `13` | `DETENIDO` | `0 ms` (parada directa) |

**Notas de ejecución:**
- Los movimientos continuos (`1–4` y `9–12`) admiten duración acotada entre `500 ms` y `5000 ms` (por defecto `1500 ms`) y envían automáticamente `13 — DETENIDO` al finalizar.
- Las acciones puntuales (`5, 6, 7, 8, 13`) se ejecutan con duración `0 ms` sin interrupción automática.

**Casos rechazados automáticamente (`valido: false`):**
- Falta la palabra clave (*"avanza"* sin decir *"Dora"*).
- Negaciones (*"Dora, no avances"*, *"Dora, no prendas las luces"*).
- Instrucciones múltiples (*"Dora, avanza y luego gira a la derecha"*).
- Silencio, ruido incomprensible o acciones fuera del catálogo (*"Dora, vuela"*).

---

## 🔒 Checklist de Seguridad

- [x] API keys (`GEMINI_API_KEY`, `GROQ_API_KEY`) únicamente en `.env` del servidor (excluidas en `.gitignore`).
- [x] Endpoint auxiliar `POST /api/voice/interpret` protegido con JWT (`get_current_actor`), rate limit en memoria, validación de MIME, tamaño (≤ 2 MB) y duración (≤ 8 s).
- [x] Contrato estricto con Pydantic (`extra="forbid"`) + validación determinista en Python.
- [x] La IA propone (`ejecutado: false`); nunca ejecuta ni inventa rutas.
- [x] Arranque en **Modo Local**, confirmación manual obligatoria y **STOP directo (`13`)** sin pasar por IA.
- [x] Failsafe automático al ocultar la pestaña, fallar HTTP o desconectar WSS (sin reenvío automático al reconectar).
- [x] Renderizado seguro con `textContent` y sin almacenamiento de audio en servidor.

---

## 🧪 Pruebas Unitarias

- **Backend (Python / Pydantic):** `python -m pytest tests/test_voice_contract.py -v` (7/7 pruebas de contrato, wake word, negaciones, múltiples órdenes y catálogo).
- **Frontend (Node.js):** `node ./tests/voice-controller.test.js` (máquina de estados, expiración de propuestas, mapeo de comandos, modo local/real, STOP directo y failsafe).

---

## 📱 Compatibilidad Móvil (Android / iOS)

- **HTTPS obligatorio:** `getUserMedia` y `MediaRecorder` requieren GitHub Pages (HTTPS) o `localhost`.
- **Formatos MIME:** Android/Chrome suele grabar en `audio/webm;codecs=opus`; iOS Safari graba en `audio/mp4`. `audio-manager.js` detecta automáticamente el formato soportado y libera las pistas del micrófono al finalizar o cancelar.

---

## 🔗 Integración Futura en `CONTROL`

Al igual que `gestos.html` (5.1) y `giroscopio.html` (5.2), este módulo está aislado en `assets/` para integrarse en `control_excavadora_web` como `voz.html` compartiendo el token JWT y la unidad activa mediante `sessionStorage` (`excavadora_shared_session`).

---

Desarrollado por **Erick Brachiel Silva Barriga** · Ingeniería en Sistemas Computacionales, Instituto Tecnológico de Pachuca (2026).
