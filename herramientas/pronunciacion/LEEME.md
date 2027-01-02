# Cómo se mide el corrector

Se sintetizan frases con fonemas exactos, unas bien dichas y otras con un error típico, y se cuenta qué detecta el corrector.

1. Descarga las voces `vits-piper-en_US-{lessac,ryan,libritts_r}-medium` de [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models) y apunta `VOCES` a su carpeta.
2. `pip install onnxruntime numpy soxr` y, en la raíz, `npm ci && npm i --no-save soundswallower@0.6.3`.
3. Aquí: `node frases.mjs c.json 26 3`, `python sintetizar.py c.json 3`, `node evaluar.mjs c.json 0 1`, `python resumen.py c.json`.

`site/voz/en/referencia.json` guarda, por palabra y regla, lo más alto que obtienen diez voces que dicen bien las frases del curso. El corrector solo marca lo que supera ese valor. Se rehace con `referencia-frases.mjs`, `sintetizar.py cal.json` , `referencia-medir.mjs 0 1` y `referencia-unir.py` cuando cambian las frases.

Son voces sintéticas: falta medir con personas que hablan español.
