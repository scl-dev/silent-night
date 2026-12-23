# Re-records public/voice/es from src/voice-es.json. Needs ffmpeg, sherpa-onnx<1.13 and the vits-piper-es_ES-davefx-medium model (set MODEL to its folder).
# The shipped recordings are the clearest of up to six takes of each line.
import json,subprocess,sherpa_onnx as S,soundfile as sf,os,sys,numpy as np
D=os.environ.get('MODEL','vits-piper-es_ES-davefx-medium')+'/';O='public/voice/es/';os.makedirs(O,exist_ok=True)
tts=S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(vits=S.OfflineTtsVitsModelConfig(model=D+'es_ES-davefx-medium.onnx',tokens=D+'tokens.txt',data_dir=D+'espeak-ng-data',noise_scale=.55,noise_scale_w=.7,length_scale=1.12),num_threads=2),max_num_sentences=1))
C=json.load(open('src/voice-es.json'));only=sys.argv[1:]
for k,x in C.items():
    if only and k not in only: continue
    a=tts.generate(x,sid=0,speed=1.0);sf.write('/tmp/v.wav',np.array(a.samples,dtype='float32'),a.sample_rate)
    subprocess.check_call(['ffmpeg','-y','-loglevel','error','-i','/tmp/v.wav','-af','silenceremove=start_periods=1:start_threshold=-45dB,asetpts=N/SR/TB,adelay=120,loudnorm=I=-16:TP=-1.5,apad=pad_dur=0.35','-ar','44100','-ac','1','-b:a','64k',O+k+'.mp3'])
print(len(os.listdir(O)),sum(os.path.getsize(O+f) for f in os.listdir(O))//1024,'KB')
