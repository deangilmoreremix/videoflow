import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Shared';
import { Video, Users, Zap, Shield } from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {/* Nav */}
      <nav className="flex h-20 items-center justify-between px-6 lg:px-12 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-teal-500 flex items-center justify-center">
            <Video className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">VideoFlow</span>
        </div>
        <div className="flex gap-4">
          <Button variant="ghost" onClick={() => navigate('/login')}>Log in</Button>
          <Button onClick={() => navigate('/register')}>Get Started</Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 text-center lg:px-12 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-900/20 via-slate-900 to-slate-900 pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Scale your outreach with <span className="text-teal-400">AI Personalization</span>
          </h1>
          <p className="mb-10 text-lg text-slate-400">
            Transform a single photo into thousands of personalized videos. 
            Engage leads with lifelike talking avatars addressing them by name.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" onClick={() => navigate('/register')}>Start Free Trial</Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/login')}>View Demo</Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-800/50 py-24 px-6 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-900 p-8 border border-slate-800">
              <div className="mb-4 h-12 w-12 rounded-lg bg-teal-500/10 flex items-center justify-center">
                <Video className="h-6 w-6 text-teal-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Talking Avatars</h3>
              <p className="text-slate-400">Upload a photo and create a lifelike avatar that speaks any script in 29+ languages.</p>
            </div>
            <div className="rounded-2xl bg-slate-900 p-8 border border-slate-800">
              <div className="mb-4 h-12 w-12 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Bulk Generation</h3>
              <p className="text-slate-400">Upload a CSV of leads. We generate a unique, personalized video for every single row.</p>
            </div>
            <div className="rounded-2xl bg-slate-900 p-8 border border-slate-800">
              <div className="mb-4 h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Zap className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Lightning Fast</h3>
              <p className="text-slate-400">Generate hundreds of videos in minutes with our high-concurrency rendering engine.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-6 text-center text-slate-500">
        <p>&copy; 2023 VideoFlow AI. All rights reserved.</p>
      </footer>
    </div>
  );
};