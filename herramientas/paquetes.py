"""Crea recursos/RutaC1-Anki.apkg y RutaC1-Obsidian.zip desde una app sin progreso. Requiere playwright y anki."""
import os,http.server,functools,threading,tempfile
from playwright.sync_api import sync_playwright
from anki.collection import Collection,ImportCsvRequest,ExportAnkiPackageOptions
from anki.import_export_pb2 import ExportLimit
from anki.generic_pb2 import Empty
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory='site'));threading.Thread(target=s.serve_forever,daemon=True).start()
T=tempfile.mkdtemp()
with sync_playwright() as pw:
    p=pw.chromium.launch(executable_path=os.environ.get('CHROME')).new_page();p.goto(f'http://127.0.0.1:{s.server_port}/#enlaces')
    for f,o in(('anki',T+'/a.txt'),('obsidian','recursos/RutaC1-Obsidian.zip')):
        with p.expect_download() as d:p.locator(f'[data-f={f}]').first.click()
        d.value.save_as(o)
c=Collection(T+'/c.anki2');c.import_csv(ImportCsvRequest(path=T+'/a.txt',metadata=c.get_csv_metadata(path=T+'/a.txt',delimiter=None)))
c.export_anki_package(out_path='recursos/RutaC1-Anki.apkg',options=ExportAnkiPackageOptions(legacy=True),limit=ExportLimit(whole_collection=Empty()));print(c.card_count(),'tarjetas')
