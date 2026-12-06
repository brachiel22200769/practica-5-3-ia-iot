# 🎙️ Práctica 5.3 — IA Multimodal para IoT ("Dora")

Aplicación web independiente y modular para teleoperación asistida por voz con IA (**Gemini** y **Groq**) integrada al backend FastAPI/RDS/WSS de la Excavadora IoT sin conectar hardware físico.

🌐 **GitHub Pages (HTTPS):** `https://brachiel22200769.github.io/practica-5-3-ia-iot/`

---

## 🗣️ Tabla de Frases de Voz y Códigos Reales

Palabra clave obligatoria configurada en servidor: **`dora`**.

| Frase de ejemplo | Código real | Comando del catálogo | Duración |
| :--- | :---: | :--- | :--- |
| *"Dora, avanza dos segundos"* | `1` | `AVANZAR` | `2000 ms` |
| *"Dora, retrocede"* | `2` | `RETROCEDER` | `1500 ms` |
| *"Dora, gira a la izquierda"* | `3` | `GIRO_IZQUIERDA` | `1500 ms` |
| *"Dora, gira a la derecha"* | `4` | `GIRO_DERECHA` | `1500 ms` |
| *"Dora, sube el brazo"* | `5` | `SUBIR_BRAZO` | `1500 ms` |
| *"Dora, baja el brazo"* | `6` | `BAJAR_BRAZO` | `1500 ms` |
| *"Dora, abre la pala"* | `7` | `ABRIR_PALA` | `1500 ms` |
| *"Dora, cierra la pala"* | `8` | `CERRAR_PALA` | `1500 ms` |
| *"Dora, rota la cabina a la izquierda"* | `9` | `CABINA_IZQUIERDA` | `1500 ms` |
| *"Dora, rota la cabina a la derecha"* | `10` | `CABINA_DERECHA` | `1500 ms` |
| *"Dora, prende las luces"* | `11` | `LUCES` | `1500 ms` |
| *"Dora, toca el claxon"* | `12` | `SONIDO` | `1500 ms` |
| *"Dora, detente"* / Botón **STOP DIRECTO** | `13` | `DETENIDO` | `0 ms` |

**Casos rechazados automáticamente (`valido: false`):**
- Falta la palabra clave (*"avanza"* sin decir *"Dora"*).
- Negaciones (*"Dora, no avances"*).
- Instrucciones múltiples (*"Dora, avanza y luego gira a la derecha"*).
- Silencio, ruido incomprensible o acciones fuera del catálogo (*"Dora, vuela"*).

---

## 🔒 Checklist de Seguridad

- [x] API keys (`GEMINI_API_KEY`, `GROQ_API_KEY`) únicamente en `.env` del servidor (excluidas en `.gitignore`).
- [x] Endpoint auxiliar `POST /api/voice/interpret` protegido con JWT (`get_current_actor`), rate limit en memoria, validación de MIME, tamaño (≤ 2 MB) y duración (≤ 8 s).
- [x] Contrato estricto con Pydantic (`extra="forbid"`) + validación determinista en Python.
- [x] La IA propone (`ejecutado: false`); nunca ejecuta ni inventa rutas.
- [x] Arranque en **Modo Local**, confirmación manual obligatoria y **STOP directo (`13`)** sin IA.
- [x] Failsafe automático al ocultar la pestaña, fallar HTTP o desconectar WSS (sin reenvío automático al reconectar).
- [x] Renderizado seguro con `textContent` y sin almacenamiento de audio en servidor.

---

## 📱 Compatibilidad Móvil (Android / iOS)

- **HTTPS obligatorio:** `getUserMedia` y `MediaRecorder` requieren GitHub Pages (HTTPS) o `localhost`.
- **Formatos MIME:** Android/Chrome suele grabar en `audio/webm;codecs=opus`; iOS Safari graba en `audio/mp4`. `audio-manager.js` detecta automáticamente el formato soportado y libera las pistas del micrófono al finalizar o cancelar.

---

## 🔗 Integración Futura en `CONTROL`

Al igual que `gestos.html` (5.1) y `giroscopio.html` (5.2), este módulo está aislado en `assets/` para integrarse en `control_excavadora_web` como `voz.html` compartiendo el token JWT y la unidad activa mediante `sessionStorage` (`excavadora_shared_session`).