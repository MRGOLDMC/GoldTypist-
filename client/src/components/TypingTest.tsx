import { useEffect } from 'react';
import { useTypingTest } from '@/hooks/useTypingTest';
import TestResults from '@/components/TestResults';

const TypingTest = () => {
  const {
    words,
    allWords,
    currentWordIndex,
    currentCharIndex,
    isTestActive,
    isTestComplete,
    stats,
    progress,
    currentMode,
    includePunctuation,
    includeNumbers,
    getCharacterStatus,
    handleKeyPress,
    startNewTest,
    changeMode,
    togglePunctuation,
    toggleNumbers
  } = useTypingTest();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Prevent default behavior for certain keys
      if (event.key === 'Backspace') {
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
        sentence={allWords.slice(0, 20).join(' ')}
      />
    );
  }

  return (
    <div className={`min-h-screen bg-background text-foreground typing-focus ${isTestActive ? 'active' : ''}`}>
      {/* Header */}
      <header className="pt-8 pb-4 text-center blur-content">
        <h1 className="text-2xl font-bold gold-gradient mb-2">
          goldtypist
        </h1>
        <div className="flex justify-center space-x-4 text-sm text-muted-foreground">
          <span className="text-primary cursor-pointer">words</span>
          <span className="hover-gold cursor-pointer">search</span>
        </div>
      </header>

      {/* Main Typing Area */}
      <main className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Mode selector */}
          <div className="mb-8 blur-content">
            <div className="flex justify-center space-x-6 text-muted-foreground mb-4">
              <button 
                className={currentMode === 'english' ? 'text-primary border-b border-primary' : 'hover-gold'}
                onClick={() => changeMode('english')}
                disabled={currentMode !== 'english' && ['python', 'html', 'react', 'javascript', 'css'].includes(currentMode)}
              >
                english
              </button>
              <button 
                className={includePunctuation ? 'text-primary border-b border-primary' : 'hover-gold'}
                onClick={togglePunctuation}
                disabled={currentMode !== 'english'}
              >
                + punctuation
              </button>
              <button 
                className={includeNumbers ? 'text-primary border-b border-primary' : 'hover-gold'}
                onClick={toggleNumbers}
                disabled={currentMode !== 'english'}
              >
                + numbers
              </button>
            </div>
            <div className="flex justify-center space-x-4 text-sm text-muted-foreground">
              <button 
                className={currentMode === 'python' ? 'text-primary border-b border-primary' : 'hover-gold'}
                onClick={() => changeMode('python')}
              >
                python
              </button>
              <button 
                className={currentMode === 'html' ? 'text-primary border-b border-primary' : 'hover-gold'}
                onClick={() => changeMode('html')}
              >
                html
              </button>
              <button 
                className={currentMode === 'react' ? 'text-primary border-b border-primary' : 'hover-gold'}
                onClick={() => changeMode('react')}
              >
                react js
              </button>
              <button 
                className={currentMode === 'javascript' ? 'text-primary border-b border-primary' : 'hover-gold'}
                onClick={() => changeMode('javascript')}
              >
                javascript
              </button>
              <button 
                className={currentMode === 'css' ? 'text-primary border-b border-primary' : 'hover-gold'}
                onClick={() => changeMode('css')}
              >
                css
              </button>
            </div>
          </div>

          {/* Typing Text */}
          <div className="mb-8">
            <div 
              className="typing-container text-center max-w-4xl mx-auto text-2xl font-mono leading-relaxed"
              data-testid="typing-text"
            >
              <div className="typing-lines-container">
                {[0, 1, 2].map(lineIndex => {
                  const wordsPerLine = 14;
                  const lineStartIndex = lineIndex * wordsPerLine;
                  const lineWords = words.slice(lineStartIndex, lineStartIndex + wordsPerLine);
                  
                  return (
                    <div key={lineIndex} className="typing-line flex flex-wrap gap-x-3 mb-4 justify-start">
                      {lineWords.map((word, wordIndexInLine) => {
                        const absoluteWordIndex = lineStartIndex + wordIndexInLine;
                        return (
                          <div key={absoluteWordIndex} className="flex relative">
                            {word.split('').map((char, charIndex) => {
                              const status = getCharacterStatus(absoluteWordIndex, charIndex);
                              const isCurrentChar = absoluteWordIndex === currentWordIndex && charIndex === currentCharIndex;
                              return (
                                <span
                                  key={charIndex}
                                  className={`typing-char ${status} ${isCurrentChar ? 'relative' : ''}`}
                                  data-testid={`char-${absoluteWordIndex}-${charIndex}`}
                                >
                                  {char}
                                  {isCurrentChar && (
                                    <span className="absolute -top-0.5 -bottom-0.5 left-0 w-0.5 bg-primary animate-pulse" />
                                  )}
                                </span>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={startNewTest}
              className="minimal-button"
              data-testid="button-new-test"
            >
              ↻ restart test
            </button>
            <button className="minimal-button blur-content">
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
