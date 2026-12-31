"""Ajusta el proyecto Android que genera Capacitor: permisos, versión, iconos y colores.
Uso: python3 herramientas/android.py movil/android 1.0.0 12"""
import sys,re,shutil,glob,os
A,ver,num=sys.argv[1:4];M=f'{A}/app/src/main'
ver=ver if re.fullmatch(r'\d+(\.\d+)+',ver) else '0.0.0'
p=f'{M}/AndroidManifest.xml';s=open(p).read()
s=s.replace('</manifest>','''    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />
    <uses-feature android:name="android.hardware.microphone" android:required="false" />
    <queries>
        <intent><action android:name="android.intent.action.TTS_SERVICE" /></intent>
        <intent><action android:name="android.speech.RecognitionService" /></intent>
    </queries>
</manifest>''');open(p,'w').write(s)
p=f'{A}/app/build.gradle';s=open(p).read()
s,a=re.subn(r'versionCode\s*=?\s*\d+',f'versionCode {int(num)}',s);s,b=re.subn(r'versionName\s*=?\s*"[^"]*"',f'versionName "{ver}"',s);assert a==b==1
open(p,'w').write(s)
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','recursos','android')
for f in glob.glob(f'{R}/mipmap-*/*.png'):shutil.copy(f,f.replace(R,f'{M}/res'))
for f in glob.glob(f'{M}/res/drawable*/splash.png'):shutil.copy(f'{R}/splash.png',f)
p=f'{M}/res/values/ic_launcher_background.xml';open(p,'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#FFD91A</color></resources>\n')
for f in glob.glob(f'{M}/res/drawable*/ic_launcher_*.xml'):os.remove(f)
for f in glob.glob(f'{M}/res/mipmap-anydpi-v26/*.xml'):assert '@mipmap/ic_launcher_foreground' in open(f).read() and '@color/ic_launcher_background' in open(f).read(),f
