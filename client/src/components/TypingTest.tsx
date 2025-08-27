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
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 gold-gradient">
          Gold Typist
        </h1>
        <p className="text-muted-foreground text-lg">
          Professional typing speed test
        </p>
      </header>

      {/* Typing Area */}
      <main className="space-y-8">
        <div className="bg-card rounded-lg border border-border p-8 md:p-12 shadow-2xl">
          <div className="mb-8">
            <div 
              className="text-2xl md:text-3xl leading-relaxed font-normal tracking-wide select-none"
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

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="bg-muted rounded-full h-2 overflow-hidden">
              <div 
                className="bg-primary h-full transition-all duration-300"
                style={{ width: `${progress}%` }}
                data-testid="progress-bar"
              />
            </div>
            <div className="flex justify-between mt-2 text-sm text-muted-foreground">
              <span data-testid="current-progress">{currentIndex}</span>
              <span data-testid="total-characters">{sentence.length} characters</span>
            </div>
          </div>

          {/* Instructions */}
          <div className="text-center text-muted-foreground">
            <p className="mb-2">
              {isTestActive ? 'Keep typing...' : 'Start typing to begin the test'}
            </p>
            <p className="text-sm">
              Press Enter when finished or complete the entire sentence
            </p>
          </div>
        </div>

        {/* New Test Button */}
        <div className="text-center">
          <button
            onClick={startNewTest}
            className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-medium hover:bg-secondary/90 transition-colors hover-gold"
            data-testid="button-new-test"
          >
            New Test
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 text-center text-muted-foreground">
        <div className="space-y-4">
          <div className="flex justify-center space-x-8 text-sm">
            <a href="#" className="hover-gold" data-testid="link-about">About</a>
            <a href="#" className="hover-gold" data-testid="link-leaderboard">Leaderboard</a>
            <a href="#" className="hover-gold" data-testid="link-settings">Settings</a>
          </div>
          <p className="text-xs">© 2024 Gold Typist. Enhance your typing skills with precision.</p>
        </div>
      </footer>
    </div>
  );
};

export default TypingTest;
