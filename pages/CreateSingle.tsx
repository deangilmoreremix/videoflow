import React, { useState, useEffect } from 'react';
import { Card, Button, Input, TextArea } from '../components/ui/Shared';
import { api } from '../services/api';
import { Voice } from '../types';
import { UploadCloud, Play, CheckCircle2 } from 'lucide-react';

const STEPS = ['Upload Photo', 'Script & Voice', 'Preview', 'Result'];

export const CreateSingle = () => {
  const [step, setStep] = useState(0);
  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [script, setScript] = useState('');
  const [selectedVoice, setSelectedVoice] = useState<string>('');
  const [voices, setVoices] = useState<Voice[]>([]);
  const [generating, setGenerating] = useState(false);
  const [resultVideo, setResultVideo] = useState<any>(null);

  useEffect(() => {
    api.avatar.getVoices().then(setVoices);
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
      setPreviewUrl(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const video = await api.avatar.generateSingle(script, selectedVoice, image);
      setResultVideo(video);
      setStep(3);
    } catch (error) {
      console.error(error);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Steps Indicator */}
      <div className="mb-8 flex items-center justify-between">
        {STEPS.map((s, i) => (
          <div key={i} className="flex flex-col items-center flex-1 relative">
            <div className={`
              flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors z-10 bg-slate-900
              ${i <= step ? 'border-teal-500 text-teal-500' : 'border-slate-700 text-slate-700'}
            `}>
              {i < step ? <CheckCircle2 className="h-6 w-6" /> : <span>{i + 1}</span>}
            </div>
            <span className={`mt-2 text-xs font-medium ${i <= step ? 'text-teal-400' : 'text-slate-600'}`}>{s}</span>
            {i !== STEPS.length - 1 && (
              <div className={`absolute top-5 left-1/2 w-full h-0.5 -z-0 ${i < step ? 'bg-teal-500' : 'bg-slate-700'}`} />
            )}
          </div>
        ))}
      </div>

      <Card className="p-8 min-h-[500px]">
        {step === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
            <div className="p-8 border-2 border-dashed border-slate-700 rounded-2xl bg-slate-800/50 hover:bg-slate-800/80 transition-colors w-full max-w-md">
              {previewUrl ? (
                <div className="relative">
                  <img src={previewUrl} alt="Preview" className="w-full h-64 object-cover rounded-lg mx-auto" />
                  <button onClick={() => { setImage(null); setPreviewUrl(null); }} className="absolute top-2 right-2 bg-black/50 rounded-full p-1 text-white hover:bg-red-500">✕</button>
                </div>
              ) : (
                <label className="cursor-pointer flex flex-col items-center">
                  <UploadCloud className="h-16 w-16 text-teal-500 mb-4" />
                  <h3 className="text-lg font-medium text-white">Upload a portrait photo</h3>
                  <p className="text-sm text-slate-400 mt-2">JPG or PNG, max 10MB</p>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
              )}
            </div>
            <Button disabled={!image} onClick={() => setStep(1)}>Next Step</Button>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Select Voice</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                  {voices.map(voice => (
                    <div 
                      key={voice.id}
                      onClick={() => setSelectedVoice(voice.id)}
                      className={`p-3 rounded-lg border cursor-pointer flex items-center justify-between ${selectedVoice === voice.id ? 'border-teal-500 bg-teal-500/10' : 'border-slate-700 hover:border-slate-500'}`}
                    >
                      <div>
                        <p className="text-sm font-medium text-white">{voice.name}</p>
                        <p className="text-xs text-slate-400">{voice.language}</p>
                      </div>
                      <button className="p-2 rounded-full bg-slate-700 hover:bg-teal-500 hover:text-white transition-colors">
                        <Play className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Script</h3>
                <TextArea 
                  placeholder="Type what you want the avatar to say..." 
                  className="h-64 resize-none"
                  value={script}
                  onChange={(e) => setScript(e.target.value)}
                />
                <p className="text-right text-xs text-slate-500 mt-2">{script.length} chars</p>
              </div>
            </div>
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(0)}>Back</Button>
              <Button disabled={!selectedVoice || !script} onClick={() => setStep(2)}>Next Step</Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="text-center space-y-6">
            <h3 className="text-xl font-bold text-white">Ready to generate?</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto text-left bg-slate-900 p-6 rounded-xl border border-slate-800">
              <div className="flex gap-4">
                 <img src={previewUrl || ''} className="w-24 h-32 object-cover rounded-lg bg-slate-800" alt="Source" />
                 <div>
                   <p className="text-xs text-slate-500 uppercase font-bold">Source Image</p>
                   <p className="text-sm text-white truncate w-32">{image?.name}</p>
                 </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold mb-2">Voice & Script</p>
                <p className="text-sm text-white mb-1">Voice: {voices.find(v => v.id === selectedVoice)?.name}</p>
                <p className="text-sm text-slate-400 line-clamp-3 italic">"{script}"</p>
              </div>
            </div>
            <div className="flex justify-center gap-4 pt-8">
               <Button variant="outline" onClick={() => setStep(1)}>Edit</Button>
               <Button onClick={handleGenerate} isLoading={generating}>Generate Video (2 Credits)</Button>
            </div>
          </div>
        )}

        {step === 3 && resultVideo && (
          <div className="text-center py-12">
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-teal-500/10">
              <CheckCircle2 className="h-8 w-8 text-teal-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Generation Started!</h2>
            <p className="text-slate-400 mb-8">Your video is being processed. You will be notified when it's ready.</p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={() => window.location.hash = '#/library'}>Go to Library</Button>
              <Button onClick={() => {
                setStep(0);
                setScript('');
                setImage(null);
                setPreviewUrl(null);
                setResultVideo(null);
              }}>Create Another</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};