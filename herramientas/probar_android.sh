#!/bin/bash
# Instala la app en el emulador, la abre y comprueba que el curso aparece en pantalla.
set -e
I=io.github.deserteaglepmp.rutac1
adb install RutaC1-Android.apk; adb logcat -c; adb shell am start -W -n $I/.MainActivity
for i in $(seq 12); do sleep 5; adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1 || true; if adb shell cat /sdcard/u.xml | grep -q "Hacer prueba de nivel"; then ok=1; break; fi; done
adb exec-out screencap -p > android.png
adb logcat -d | grep -iE "Capacitor/Console|FATAL" | tail -20 || true
test -n "$ok" && echo "La app abre y muestra el curso"
