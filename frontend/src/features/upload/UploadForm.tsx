import { ImageIcon, Leaf, Loader2, Upload, Verified } from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toaster, toast } from 'sonner';

import { predictionService } from '../../services/api';

interface PredictionData {
  disease: string;
  species: string;
  descriptions: Record<string, string>;
  treatments: Record<string, string>;
  confidence: number;
}

type Props = {
  onPress: () => void;
  image: {
    name: string;
    data: string | null;
  } | null;
};

export default function UploadForm({ image, onPress }: Props) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionData | null>(null);
  const navigate = useNavigate();

  const handlePrediction = useCallback(async () => {
    if (!image || !image.data) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(image.data);
      const blob = await response.blob();
      const file = new File([blob], image.name, { type: blob.type });

      const data = await predictionService.predictDisease(file);
      if (data.status) {
        setResult(data.data as PredictionData);
        toast.success('Analysis complete');
      } else {
        toast.error(data.message || 'Detection failed');
      }
    } catch (error) {
      console.error(error);
      toast.error('An error occurred during analysis');
    } finally {
      setLoading(false);
    }
  }, [image]);

  useEffect(() => {
    if (image && image.data) {
      handlePrediction();
    }
  }, [image, handlePrediction]);

  // STATE 1: No Image Selected - Large Center of Attention
  if (!image) {
    return (
      <div className='w-full max-w-5xl mx-auto'>
        <Toaster position='top-right' richColors />
        <div
          onClick={onPress}
          className='group relative w-full aspect-[21/9] min-h-[400px] border-4 border-dashed border-primary/10 rounded-[3rem] bg-surface-container-low/50 hover:bg-surface-container-low hover:border-primary/30 transition-all cursor-pointer flex flex-col items-center justify-center p-12 text-center overflow-hidden'
        >
          {/* Decorative Background Elements */}
          <div className='absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors'></div>
          <div className='absolute bottom-0 left-0 w-64 h-64 bg-tertiary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 group-hover:bg-tertiary/10 transition-colors'></div>

          <div className='relative z-10 flex flex-col items-center gap-6'>
            <div className='w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500 shadow-inner'>
              <span className='material-symbols-outlined text-5xl'>add_a_photo</span>
            </div>
            <div>
              <h2 className='text-3xl md:text-4xl font-black font-headline text-primary uppercase tracking-tighter'>
                Initiate Field Capture
              </h2>
              <p className='text-secondary font-medium text-lg mt-3 max-w-md mx-auto leading-relaxed'>
                Drag & drop or click to upload high-resolution field imagery for real-time pathogen
                identification.
              </p>
            </div>
            <div className='flex items-center gap-3 mt-4'>
              <span className='px-4 py-2 rounded-full bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-primary/20'>
                JPG / PNG
              </span>
              <span className='px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-black uppercase tracking-[0.2em]'>
                MAX 20MB
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // STATE 2: Image Selected - code.html 2-column structure
  return (
    <div className='grid grid-cols-1 md:grid-cols-12 gap-8 animate-in fade-in duration-700'>
      <Toaster position='top-right' richColors />

      {/* Side Column: Image Upload Display (4 cols) */}
      <aside className='md:col-span-5 lg:col-span-4 space-y-6'>
        <div
          onClick={onPress}
          className='bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_32px_rgba(0,0,0,0.04)] cursor-pointer group relative transition-all active:scale-[0.98]'
        >
          <div className='relative aspect-square'>
            <img
              src={image.data as string}
              alt='Captured leaf'
              className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
            />
            <div className='absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white'>
              <span className='material-symbols-outlined text-4xl mb-2'>cached</span>
              <p className='font-black uppercase tracking-widest text-[10px]'>Change Asset</p>
            </div>
            <div className='absolute top-4 left-4'>
              <span className='bg-primary/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-black font-headline uppercase tracking-widest'>
                Captured Insight
              </span>
            </div>
          </div>
          <div className='p-6 bg-surface-container-low border-t border-outline-variant/10'>
            <p className='text-[10px] font-black uppercase tracking-[0.2em] text-secondary mb-3'>
              Analysis Metadata
            </p>
            <div className='flex flex-col gap-2'>
              <div className='flex justify-between text-xs font-bold'>
                <span className='opacity-50 uppercase'>Source:</span>
                <span className='text-primary truncate ml-4'>{image.name}</span>
              </div>
              <div className='flex justify-between text-xs font-bold'>
                <span className='opacity-50 uppercase'>Timestamp:</span>
                <span className='text-primary'>
                  {new Date().toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Confidence Score Radial Shell */}
        {result && (
          <div className='bg-tertiary-container text-on-tertiary-container p-6 rounded-2xl relative overflow-hidden shadow-2xl'>
            <div className='absolute -right-8 -bottom-8 opacity-10'>
              <span className='material-symbols-outlined text-9xl'>verified</span>
            </div>
            <p className='text-[10px] uppercase tracking-widest font-black mb-1 opacity-70'>
              AI Confidence Score
            </p>
            <div className='flex items-baseline gap-2'>
              <span className='text-5xl font-headline font-black tracking-tighter'>
                {(result.confidence * 100).toFixed(0)}
                <span className='text-2xl font-normal'>%</span>
              </span>
              <span className='text-xs font-bold italic opacity-80 uppercase tracking-widest'>
                {result.confidence > 0.9 ? 'Highly Probable' : 'Probable'}
              </span>
            </div>
            <div className='mt-4 h-2 w-full bg-white/10 rounded-full overflow-hidden'>
              <div
                className='h-full bg-primary-fixed transition-all duration-1000 ease-out'
                style={{ width: `${result.confidence * 100}%` }}
              ></div>
            </div>
          </div>
        )}
      </aside>

      {/* Main Column: Analysis Details (8 cols) */}
      <div className='md:col-span-7 lg:col-span-8 space-y-8'>
        {loading ? (
          <div className='h-full min-h-[400px] flex flex-col items-center justify-center gap-8 py-20 bg-surface-container-low rounded-3xl'>
            <div className='relative'>
              <div className='w-20 h-20 border-4 border-primary/10 rounded-full'></div>
              <div className='absolute inset-0 w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin'></div>
            </div>
            <div className='text-center'>
              <h3 className='text-2xl font-black font-headline text-primary uppercase tracking-tighter'>
                Neural Processing
              </h3>
              <p className='text-secondary font-bold mt-2'>
                Scanning digital archive for pathogen signatures...
              </p>
            </div>
          </div>
        ) : result ? (
          <>
            <section className='space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-1000'>
              <div className='flex items-center gap-2 mb-2'>
                <span className='bg-error-container text-on-error-container px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm'>
                  Critical Diagnosis
                </span>
              </div>
              <h2 className='text-4xl md:text-6xl font-black font-headline text-primary tracking-tighter leading-none'>
                {result.disease}
              </h2>
              <p className='text-xl text-secondary font-black italic tracking-tight opacity-70'>
                {result.species}
              </p>
            </section>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
              {/* Symptoms Card */}
              <div className='bg-surface-container-low p-8 rounded-3xl border-l-8 border-primary shadow-sm hover:shadow-md transition-shadow'>
                <div className='flex items-center gap-3 mb-6'>
                  <span className='material-symbols-outlined text-primary font-black'>
                    visibility
                  </span>
                  <h3 className='font-headline text-xl font-black uppercase tracking-tighter'>
                    Observed Symptoms
                  </h3>
                </div>
                <ul className='space-y-5'>
                  {Object.entries(result.descriptions).map(([key, value]) => (
                    <li key={key} className='flex gap-4'>
                      <span className='text-primary font-black mt-1'>•</span>
                      <div>
                        <p className='text-[10px] font-black uppercase tracking-[0.1em] text-primary/40 mb-1'>
                          {key}
                        </p>
                        <p className='text-sm text-on-surface-variant leading-relaxed font-bold'>
                          {value}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Factors Card */}
              <div className='bg-surface-container-low p-8 rounded-3xl shadow-sm'>
                <div className='flex items-center gap-3 mb-6'>
                  <span className='material-symbols-outlined text-primary font-black'>
                    thermostat
                  </span>
                  <h3 className='font-headline text-xl font-black uppercase tracking-tighter'>
                    Environmental Factors
                  </h3>
                </div>
                <div className='space-y-4'>
                  <div className='flex items-center justify-between p-4 bg-surface-container-lowest rounded-2xl border border-primary/5'>
                    <span className='text-xs font-black uppercase tracking-widest text-secondary opacity-60'>
                      Humidity
                    </span>
                    <span className='font-black text-error text-xs uppercase bg-error/10 px-2 py-1 rounded'>
                      Elevated
                    </span>
                  </div>
                  <div className='flex items-center justify-between p-4 bg-surface-container-lowest rounded-2xl border border-primary/5'>
                    <span className='text-xs font-black uppercase tracking-widest text-secondary opacity-60'>
                      Pathogen Level
                    </span>
                    <span className='font-black text-xs uppercase bg-primary/10 text-primary px-2 py-1 rounded'>
                      Active
                    </span>
                  </div>
                </div>
              </div>

              {/* Tactical Recovery */}
              <div className='lg:col-span-2 bg-surface-container-low p-8 rounded-3xl shadow-sm'>
                <div className='flex items-center gap-3 mb-6'>
                  <span className='material-symbols-outlined text-primary font-black'>healing</span>
                  <h3 className='font-headline text-xl font-black uppercase tracking-tighter'>
                    Tactical Recovery
                  </h3>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  {Object.entries(result.treatments).map(([key, value]) => (
                    <div
                      key={key}
                      className='bg-surface-container-lowest p-6 rounded-2xl border border-primary/5 hover:border-primary/20 transition-colors'
                    >
                      <h4 className='font-black text-primary mb-2 text-[10px] uppercase tracking-[0.2em]'>
                        {key}
                      </h4>
                      <p className='text-sm text-secondary font-bold leading-relaxed'>{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Action Bar */}
            <div className='pt-6 flex flex-col sm:flex-row gap-4 items-center'>
              <button
                onClick={() => navigate('/treatments')}
                className='w-full sm:w-auto furrow-gradient text-white font-black px-10 py-5 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:opacity-90 hover:scale-[1.02] transition-all active:scale-95 uppercase tracking-widest text-xs'
              >
                View Treatment Protocols
                <span className='material-symbols-outlined font-black text-sm'>arrow_forward</span>
              </button>
              <button className='w-full sm:w-auto bg-surface-container-high text-on-surface font-black px-10 py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-surface-container-highest hover:scale-[1.02] transition-all text-xs uppercase tracking-widest'>
                <span className='material-symbols-outlined font-black text-sm'>download</span>
                Export Report
              </button>
            </div>
          </>
        ) : (
          <div className='h-full min-h-[500px] bg-surface-container-low/30 rounded-[3rem] flex flex-col items-center justify-center py-20 text-center'>
            <span className='material-symbols-outlined text-8xl text-primary/10 mb-6'>
              query_stats
            </span>
            <h3 className='text-2xl font-black font-headline text-primary/40 uppercase tracking-tighter'>
              Intelligence Pending
            </h3>
            <p className='text-secondary/40 font-bold text-sm max-w-xs mt-2'>
              System is awaiting diagnostic input from the asset column.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
