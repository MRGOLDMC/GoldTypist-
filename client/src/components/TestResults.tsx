import { TypingStats } from '@/hooks/useTypingTest';

interface TestResultsProps {
  stats: TypingStats;
  onStartNew: () => void;
  sentence: string;
}

const TestResults = ({ stats, onStartNew, sentence }: TestResultsProps) => {
  const getWpmRating = (wpm: number): string => {
    if (wpm >= 80) return 'Excellent!';
    if (wpm >= 60) return 'Above average!';
    if (wpm >= 40) return 'Good pace!';
    if (wpm >= 20) return 'Keep practicing!';
    return 'Room for improvement!';
  };

  const getAccuracyRating = (accuracy: number): string => {
    if (accuracy >= 95) return 'Excellent!';
    if (accuracy >= 90) return 'Very good!';
    if (accuracy >= 80) return 'Good!';
    if (accuracy >= 70) return 'Not bad!';
    return 'Focus on accuracy!';
  };

  const getTimeRating = (time: number): string => {
    if (time <= 30) return 'Lightning fast!';
    if (time <= 60) return 'Steady pace!';
    if (time <= 90) return 'Good rhythm!';
    return 'Take your time!';
  };

  const shareResults = () => {
    const text = `I just completed a typing test on Gold Typist! 📝⚡\n\n🏆 Results:\n⌨️ ${stats.wpm} WPM\n🎯 ${stats.accuracy}% Accuracy\n⏱️ ${stats.timeTaken}s\n\nText: "${sentence}"`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Gold Typist Results',
        text: text
      });
    } else {
      navigator.clipboard.writeText(text);
      // You could show a toast here indicating the text was copied
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="pt-8 pb-4 text-center">
        <h1 className="text-2xl font-bold gold-gradient mb-2">
          goldtypist
        </h1>
      </header>

      {/* Results */}
      <main className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="max-w-4xl mx-auto text-center fade-in">
          
          {/* Main Stats */}
          <div className="mb-12">
            <div className="flex justify-center items-end space-x-8 mb-4">
              <div className="text-center">
                <div className="text-6xl font-light text-primary mb-2" data-testid="wpm-value">
                  {stats.wpm}
                </div>
                <div className="text-muted-foreground text-sm">wpm</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-light text-foreground mb-2" data-testid="accuracy-value">
                  {stats.accuracy}%
                </div>
                <div className="text-muted-foreground text-sm">acc</div>
              </div>
            </div>
            
            <div className="text-muted-foreground text-sm">
              test completed in {stats.timeTaken}s
            </div>
          </div>

          {/* Detailed Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 text-center">
            <div>
              <div className="text-primary text-lg font-medium" data-testid="correct-chars">
                {stats.correctChars}
              </div>
              <div className="text-muted-foreground text-xs">correct</div>
            </div>
            <div>
              <div className="text-destructive text-lg font-medium" data-testid="incorrect-chars">
                {stats.totalChars - stats.correctChars}
              </div>
              <div className="text-muted-foreground text-xs">incorrect</div>
            </div>
            <div>
              <div className="text-foreground text-lg font-medium" data-testid="total-chars">
                {stats.totalChars}
              </div>
              <div className="text-muted-foreground text-xs">characters</div>
            </div>
            <div>
              <div className="text-foreground text-lg font-medium" data-testid="words-typed">
                {Math.floor(stats.correctChars / 5)}
              </div>
              <div className="text-muted-foreground text-xs">words</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button 
              onClick={onStartNew}
              className="minimal-button"
              data-testid="button-try-again"
            >
              ↻ restart test
            </button>
            <button 
              onClick={shareResults}
              className="minimal-button"
              data-testid="button-share-results"
            >
              📋 copy results
            </button>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 text-center">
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

export default TestResults;