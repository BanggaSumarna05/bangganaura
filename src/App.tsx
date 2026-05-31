import { useState } from 'react';
import { appData } from './data/appData';
import FloatingSticker from './components/UI/FloatingSticker';
import AudioController from './components/UI/AudioController';
import HeroScene from './components/Scenes/HeroScene';
import InteractiveScene from './components/Scenes/InteractiveScene';
import FormExpressionScene from './components/Scenes/FormExpressionScene';
import TransitionScene from './components/Scenes/TransitionScene';
import ResultScene from './components/Scenes/ResultScene';

interface FeelingExpression {
  nickname: string;
  message: string;
  loveLevel: string;
}

export default function App() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [userChoices, setUserChoices] = useState<string[]>([]);
  const [feelingExpression, setFeelingExpression] = useState<FeelingExpression | null>(null);

  const steps = appData.steps;
  const currentStep = steps[currentStepIndex];

  // Action handlers
  const handleNextFromHero = () => {
    setCurrentStepIndex(1); // progress to first interactive question
  };

  const handleSelectOption = (optionId: string) => {
    setUserChoices((prev) => [...prev, optionId]);
    setCurrentStepIndex((prev) => prev + 1); // progress to next step (either next question or form)
  };

  const handleFormComplete = (expression: FeelingExpression) => {
    setFeelingExpression(expression);
    setCurrentStepIndex((prev) => prev + 1); // progress to transition screen
  };

  const handleTransitionComplete = () => {
    setCurrentStepIndex((prev) => prev + 1); // progress to result screen
  };

  const handleRestart = () => {
    setUserChoices([]);
    setFeelingExpression(null);
    setCurrentStepIndex(0); // restart experience
  };

  return (
    <div className="relative min-h-screen w-full bg-[#7ec8f8] flex flex-col justify-between overflow-hidden">
      
      {/* Dynamic Grid Background Overlay representing retro look */}
      <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#000_1.5px,transparent_1.5px),linear-gradient(to_bottom,#000_1.5px,transparent_1.5px)] bg-[size:32px_32px] pointer-events-none z-0" />

      {/* Floating Rainbow / Bubble clouds layout decorations on extreme background boundaries */}
      <div className="absolute top-[0%] right-[0%] w-60 h-60 bg-gradient-to-br from-[#ffc0db] to-[#e60023] rounded-full blur-[100px] opacity-40 mix-blend-multiply pointer-events-none z-1" />
      <div className="absolute bottom-[10%] left-[0%] w-72 h-72 bg-gradient-to-tr from-[#7ec8f8] to-[#ffc0db] rounded-full blur-[120px] opacity-45 mix-blend-screen pointer-events-none z-1" />

      {/* WIX Styled Top Header Bar */}
      <header className="w-full z-30 px-6 py-4 flex items-center justify-between select-none relative">
        <div className="flex items-center gap-1.5">
          {/* Fat chunky logo icon */}
          <span className="font-space font-black text-3xl sm:text-4xl text-black tracking-tight filter drop-shadow-[2px_2px_0px_#fff] flex items-center gap-1.5">
            Bangga <span className="text-[#e60023] animate-pulse inline-block">❤️</span> Naura
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#e60023] border border-black animate-ping" />
        </div>

        {/* Cute pill navigation links */}
        <div className="flex gap-3">
        </div>
      </header>

      {/* Background Universal Stickers Layer (Floating Stickers) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-10">
        {appData.stickers.map((sticker) => (
          <FloatingSticker
            key={sticker.id}
            type={sticker.type}
            positionClass={sticker.positionClass}
            scale={sticker.scale}
            rotation={sticker.rotation}
          />
        ))}
      </div>

      {/* Primary Interactive Scene Stage */}
      <main className="w-full max-w-7xl mx-auto flex-grow flex items-center justify-center relative z-20">
        {currentStep.type === 'HERO' && (
          <HeroScene
            title={currentStep.title}
            subtitle={currentStep.subtitle || ""}
            buttonText={currentStep.buttonText || ""}
            onNext={handleNextFromHero}
          />
        )}

        {currentStep.type === 'INTERACTIVE' && (
          <InteractiveScene
            key={currentStep.id} // use key to force unmounting & triggering entry anims per question
            question={currentStep.question || ""}
            options={currentStep.options || []}
            onSelect={handleSelectOption}
          />
        )}

        {currentStep.type === 'FORM' && (
          <FormExpressionScene
            onNext={handleFormComplete}
          />
        )}

        {currentStep.type === 'TRANSITION' && (
          <TransitionScene
            title={currentStep.title}
            subtitle={currentStep.subtitle || ""}
            duration={3000}
            onComplete={handleTransitionComplete}
          />
        )}

        {currentStep.type === 'RESULT' && (
          <ResultScene
            choice={userChoices[0] || 'cozy-coffee'}
            feelingExpression={feelingExpression}
            onRestart={handleRestart}
          />
        )}
      </main>

      {/* Romantic lo-fi track controller widget with play/pause and volume slider */}
      <AudioController />


    </div>
  );
}
