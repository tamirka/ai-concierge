
import React from 'react';
import {
  ArrowRightIcon, BriefcaseIcon, CpuIcon, DatabaseIcon, LanguagesIcon, MessageCircleIcon, Wand2Icon
} from './icons/Icons';

interface LandingPageProps {
  onEnter: () => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-lg border border-slate-700 transform hover:-translate-y-1 transition-transform duration-300 shadow-lg hover:shadow-indigo-500/20">
    <div className="flex items-center justify-center w-12 h-12 bg-indigo-600/30 text-indigo-400 rounded-full mb-4 border border-indigo-500/50">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-slate-100 mb-2">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{children}</p>
  </div>
);

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans overflow-y-auto">
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#8085ff] to-[#3730a3] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
        </div>

        <main className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 sm:text-6xl">
              The Future of Assistance
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Your personal AI Concierge, ready to help with bookings, directions, and recommendations through an intelligent voice and text interface.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button
                onClick={onEnter}
                className="group relative inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white bg-indigo-600 rounded-lg shadow-lg hover:bg-indigo-500 transition-all duration-300 overflow-hidden"
              >
                <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
                <span className="relative flex items-center">
                  Enter Concierge
                  <ArrowRightIcon className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </div>
          </div>

          <div className="mt-24 sm:mt-32">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <FeatureCard icon={<MessageCircleIcon />} title="Voice & Text Interface">
                Communicate naturally via voice or text. Our advanced ASR and TTS technologies ensure your conversations are seamless and intuitive.
              </FeatureCard>
              <FeatureCard icon={<Wand2Icon />} title="Proactive AI Agent Mode">
                Enable AI Agent Mode for proactive suggestions and context-aware assistance that anticipates your needs before you even ask.
              </FeatureCard>
              <FeatureCard icon={<BriefcaseIcon />} title="Bookings & Reservations">
                Effortlessly handle bookings for restaurants, confirm hotel availability, or cancel appointments. Your personal assistant is here to help.
              </FeatureCard>
              <FeatureCard icon={<LanguagesIcon />} title="Directions & Recommendations">
                Get clear, turn-by-turn directions and discover curated local gems. From the best coffee shops to cultural hotspots, explore with confidence.
              </FeatureCard>
              <FeatureCard icon={<DatabaseIcon />} title="Customizable Knowledge Base">
                Upload your own documents to provide the AI with specific, private context for hyper-personalized answers and a truly unique experience.
              </FeatureCard>
              <FeatureCard icon={<CpuIcon />} title="Scalable & Future-Ready">
                Built on a modular, scalable architecture that's ready to grow with new features and integrate with future technologies like robotics.
              </FeatureCard>
            </div>
          </div>
        </main>

        <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
          <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#3730a3] to-[#8085ff] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
        </div>
      </div>
       <footer className="text-center p-6 text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} AI Concierge System. All rights reserved.</p>
      </footer>
    </div>
  );
};
