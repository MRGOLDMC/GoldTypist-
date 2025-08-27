import { useEffect } from 'react';
import { useTypingTest } from '@/hooks/useTypingTest';
import TestResults from '@/components/TestResults';

const TypingTest = () => {
  const {
    sentence,
    currentIndex,
    isTestActive,
    isTestComplete,
    stats,
    progress,
    getCharacterStatus,
    handleKeyPress,
    startNewTest
  } = useTypingTest();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Prevent default behavior for certain keys
      if (event.key === 'Backspace' || event.key === 'Enter') {
        event.preventDefault();
      }
      
      handleKeyPress(event.key);
    };

    // Focus the window to ensure key events are captured
    window.focus();
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyPress]);

  if (isTestComplete && stats) {
    return (
      <TestResults 
        stats={stats} 
        onStartNew={startNewTest}
        sentence={sentence}
      />
    );
  }

  return (
    <div className={`min-h-screen bg-background text-foreground typing-focus ${isTestActive ? 'active' : ''}`}>
      {/* Header */}
      <header className="pt-8 pb-4 text-center blur-content">
        <h1 className="text-2xl font-bold gold-gradient mb-2">
          monkeytype
        </h1>
        <div className="flex justify-center space-x-4 text-sm text-muted-foreground">
          <span className="hover-gold cursor-pointer">punctuation</span>
          <span className="hover-gold cursor-pointer">numbers</span>
          <span className="text-primary">time</span>
          <span className="hover-gold cursor-pointer">words</span>
          <span className="hover-gold cursor-pointer">quote</span>
          <span className="hover-gold cursor-pointer">zen</span>
          <span className="hover-gold cursor-pointer">custom</span>
        </div>
      </header>

      {/* Main Typing Area */}
      <main className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Time/Mode selector */}
          <div className="mb-8 blur-content">
            <div className="flex justify-center space-x-4 text-muted-foreground mb-4">
              <button className="hover-gold">15</button>
              <button className="hover-gold">30</button>
              <button className="text-primary border-b border-primary">60</button>
              <button className="hover-gold">120</button>
              <button className="hover-gold">custom</button>
            </div>
          </div>

          {/* Typing Text */}
          <div className="mb-8">
            <div 
              className="typing-container text-center max-w-3xl mx-auto"
              data-testid="typing-text"
            >
              {sentence.split('').map((char, index) => {
                const status = getCharacterStatus(index);
                return (
                  <span
                    key={index}
                    className={`typing-char ${status}`}
                    data-testid={`char-${index}`}
                  >
                    {char}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4 blur-content">
            <button
              onClick={startNewTest}
              className="minimal-button"
              data-testid="button-new-test"
            >
              ↻ restart test
            </button>
            <button className="minimal-button">
              ⚙ settings
            </button>
          </div>

          {/* Stats display during typing */}
          {isTestActive && (
            <div className="mt-8 text-primary text-sm blur-content">
              Progress: {Math.round(progress)}%
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 text-center blur-content">
        <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
          <a href="#" className="hover-gold">contact</a>
          <a href="#" className="hover-gold">support</a>
          <a href="#" className="hover-gold">github</a>
          <a href="#" className="hover-gold">discord</a>
          <a href="#" className="hover-gold">twitter</a>
        </div>
      </footer>
    </div>
  );
};

export default TypingTest;
