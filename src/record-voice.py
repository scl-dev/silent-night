# Re-records public/voice from src/voice.json. Needs ffmpeg, sherpa-onnx<1.13 and the kokoro-en-v0_19 model beside this folder.
import json,subprocess,sherpa_onnx as S,soundfile as sf,os,sys,numpy as np
D='kokoro-en-v0_19/';O='public/voice/';os.makedirs(O,exist_ok=True)
tts=S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(kokoro=S.OfflineTtsKokoroModelConfig(model=D+'model.onnx',voices=D+'voices.bin',tokens=D+'tokens.txt',data_dir=D+'espeak-ng-data'),num_threads=2),max_num_sentences=1))
C=json.load(open('src/voice.json'));only=sys.argv[1:]
for k,x in C.items():
    if only and k not in only: continue
    parts=[]
    a=tts.generate(x,sid=9,speed=.88);y=np.array(a.samples,dtype='float32')
    sf.write('/tmp/v.wav',y,a.sample_rate)
    subprocess.check_call(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-af','silenceremove=start_periods=1:start_threshold=-45dB,asetpts=N/SR/TB,adelay=120,loudnorm=I=-16:TP=-1.5,apad=pad_dur=0.35','-ar','44100','-ac','1','-b:a','64k',O+k+'.mp3'])
print(len(os.listdir(O)),sum(os.path.getsize(O+f) for f in os.listdir(O))//1024,'KB')
