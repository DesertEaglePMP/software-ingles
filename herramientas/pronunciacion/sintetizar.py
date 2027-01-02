"""Genera voz con fonemas exactos: cada frase bien dicha y con un error concreto."""
import json,sys,random,re,numpy as np,onnxruntime as ort,soxr,subprocess,os
from multiprocessing import Pool
random.seed(int(sys.argv[2]) if len(sys.argv)>2 else 1)
T=os.environ['VOCES']+'/vits-piper-en_US-%s-medium/en_US-%s-medium.onnx'
jobs=json.load(open(sys.argv[1]))
IPA=dict(AA='ɑː',AE='æ',AH='ʌ',AO='ɔː',AW='aʊ',AY='aɪ',EH='ɛ',ER='ɜː',EY='eɪ',IH='ɪ',IY='iː',OW='oʊ',OY='ɔɪ',UH='ʊ',UW='uː',B='b',CH='tʃ',D='d',DH='ð',F='f',G='ɡ',HH='h',JH='dʒ',K='k',L='l',M='m',N='n',NG='ŋ',P='p',R='ɹ',S='s',SH='ʃ',T='t',TH='θ',V='v',W='w',Y='j',Z='z',ZH='ʒ')
def ipa(ws):
    o=[]
    for w in ws:
        s=''
        for p in w:
            b=p.rstrip('012');st=p[-1] if p[-1] in '012' else ''
            v=IPA[b]
            if b=='AH' and st=='0':v='ə'
            if b=='ER' and st=='0':v='ɚ'
            s+=('ˈ' if st=='1' else 'ˌ' if st=='2' else '')+v
        o.append(s)
    return ' '.join(o)+'.'
S={}
def sess(m):
    if m not in S:
        so=ort.SessionOptions();so.intra_op_num_threads=1;S[m]=(ort.InferenceSession(T%(m,m),so),json.load(open(T%(m,m)+'.json')))
    return S[m]
def go(j):
    s,c=sess(j['m']);idm=c['phoneme_id_map'];ids=[1]+[0]
    for ch in ipa(j['ph']):
        if ch in idm:ids+=idm[ch]+[0]
    ids+=[2]
    f={'input':np.array([ids],np.int64),'input_lengths':np.array([len(ids)],np.int64),'scales':np.array([.6,j['rate'],.7],np.float32)}
    if c['num_speakers']>1:f['sid']=np.array([j['spk']],np.int64)
    a=s.run(None,f)[0].squeeze();a=soxr.resample(a,c['audio']['sample_rate'],16000)
    a=a/np.abs(a).max()*.6;n=j.get('noise',.003);a=np.concatenate([np.zeros(4000),a,np.zeros(4000)]);a=a+np.random.randn(len(a))*n
    a.astype(np.float32).tofile(j['f'])
with Pool(4) as p:p.map(go,jobs,chunksize=8)
print(len(jobs))
