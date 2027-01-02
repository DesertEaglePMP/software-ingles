# Ruta C1: inglés para TOEFL e IELTS

Curso de inglés para hispanohablantes, de A1 a C1, con tres simulacros completos de TOEFL iBT (formato 2026) y tres de IELTS Academic.

**[Abrir la página web](https://deserteaglepmp.github.io/software-ingles/)** · **[Descargar la app](https://github.com/DesertEaglePMP/software-ingles/releases/latest)**

## Instalar

La página web tiene un botón **Instalar** que reconoce tu equipo y muestra la opción correcta.

| Equipo | Qué hacer |
|---|---|
| Android 8 o posterior | Descarga `RutaC1-Android.apk` y ábrelo. Android pedirá permitir la instalación desde el navegador. |
| iPhone y iPad | Abre la página web en Safari, toca Compartir y luego Agregar a inicio. |
| Windows | `RutaC1-Windows.exe`. Si aparece SmartScreen: Más información, Ejecutar de todas formas. |
| Mac | `RutaC1-Mac.dmg`. La primera vez, autoriza la app en Ajustes del Sistema, Privacidad y seguridad. |
| Linux | `RutaC1-Linux.AppImage`, con permiso de ejecución. |

Los instaladores no llevan firma comercial, por eso los sistemas muestran esos avisos. Cada versión trae `SHA256.txt` para comprobar la descarga.

## Qué incluye

- Un camino de 40 unidades con seis paradas cada una: 240 lecciones cortas de palabras, reglas, frases, escucha y habla, más un reto para superar la unidad. Prueba de nivel al inicio y pruebas para saltar lo que ya sabes.
- Puntos, tres misiones diarias y racha. Lo que fallas vuelve al final de la lección; no hay vidas ni esperas.
- Una guía por unidad con la teoría completa, el cuestionario y una tarea.
- Asistente para conversar por voz en inglés, con corrección de gramática, y corrector de pronunciación que revisa cada palabra sonido por sonido.
- 533 palabras con pronunciación AFI, definición y ejemplo, con repaso espaciado y contrarreloj.
- Cuatro audiolibros con texto sincronizado, leídos por la voz del dispositivo.
- Tres simulacros de TOEFL, cada uno con Reading y Listening adaptativos en dos etapas, Writing y Speaking.
- Tres simulacros de IELTS Academic, cada uno con 40 preguntas de Listening, 40 de Reading, dos tareas de Writing y tres partes de Speaking.
- Cada respuesta de Reading y Listening se justifica con la frase literal del texto o del audio.
- Exporta a Anki, Obsidian, Notion (CSV), Quizlet y calendario.

## Límites

- Las preguntas son originales. No son exámenes oficiales, y este proyecto no está afiliado a ETS, IELTS ni Cambridge.
- Las bandas de Reading y Listening son estimaciones. ETS no publica una tabla de aciertos a banda para el formato nuevo.
- La corrección de Writing y Speaking usa Claude con una clave de API propia, que se guarda solo en tu dispositivo. Orienta, no reemplaza a un evaluador.
- El Speaking de los simulacros se evalúa por la transcripción: no mide la pronunciación. En la app de computadora no hay dictado, así que se escribe la respuesta o se usa Chrome.
- La conversación libre usa Claude con la misma clave. Sin clave hay conversaciones guiadas, y la pronunciación se corrige igual.
- El corrector de pronunciación solo se midió con voces sintéticas. No distingue bien «b» de «v», «s» de «z» ni «d» de la «th» de this, y no evalúa la entonación. El análisis se hace en el dispositivo; el dictado, en cambio, usa el servicio de voz del navegador o del celular.
- El progreso se guarda en cada dispositivo. Para pasarlo a otro, usa la copia de seguridad en Enlaces.

## Desarrollo

```bash
npm ci
npm run contenido    # genera site/data desde src/ y comprueba que cada respuesta tenga evidencia literal
npm run web          # http://localhost:8080
npm run escritorio   # app de computadora
pip install playwright && CHROME=$(which google-chrome) python tests/e2e.py site /tmp
CHROME=$(which google-chrome) python tests/camino.py site /tmp   # resuelve las 240 lecciones
CHROME=$(which google-chrome) python tests/voz.py site /tmp   # asistente y pronunciación, con micrófono simulado
```

La página se publica al subir cambios a `main`. Si `package.json` trae un número de versión nuevo, también se compilan las apps, se prueban y se crea la versión.

Para que Android pueda actualizar la app sin desinstalarla, todas las versiones deben llevar la misma firma. Crea un almacén de claves con alias `rutac1` y guárdalo en los secretos `ANDROID_KEYSTORE_B64` y `ANDROID_KEYSTORE_PASS` del repositorio. Sin ellos, cada versión usa una clave de un solo uso: guarda tu copia de seguridad antes de desinstalar la versión anterior.

El material de terceros y sus licencias están en [TERCEROS.md](TERCEROS.md).
