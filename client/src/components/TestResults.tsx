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

      <div className="fade-in space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2 text-primary" data-testid="results-title">
            Test Results
          </h2>
          <p className="text-muted-foreground">
            Great job! Here are your typing statistics
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* WPM Card */}
          <div className="bg-card rounded-lg border border-border p-6 text-center hover:border-primary/50 transition-colors">
            <div 
              className="text-3xl font-bold text-primary mb-2"
              data-testid="wpm-value"
            >
              {stats.wpm}
            </div>
            <div className="text-muted-foreground">Words Per Minute</div>
            <div className="text-sm text-muted-foreground mt-1">
              {getWpmRating(stats.wpm)}
            </div>
          </div>

          {/* Accuracy Card */}
          <div className="bg-card rounded-lg border border-border p-6 text-center hover:border-success/50 transition-colors">
            <div 
              className="text-3xl font-bold text-success mb-2"
              data-testid="accuracy-value"
            >
              {stats.accuracy}%
            </div>
            <div className="text-muted-foreground">Accuracy</div>
            <div className="text-sm text-muted-foreground mt-1">
              {getAccuracyRating(stats.accuracy)}
            </div>
          </div>

          {/* Time Card */}
          <div className="bg-card rounded-lg border border-border p-6 text-center hover:border-accent/50 transition-colors">
            <div 
              className="text-3xl font-bold text-accent mb-2"
              data-testid="time-value"
            >
              {stats.timeTaken}s
            </div>
            <div className="text-muted-foreground">Time Taken</div>
            <div className="text-sm text-muted-foreground mt-1">
              {getTimeRating(stats.timeTaken)}
            </div>
          </div>
        </div>

        {/* Performance Details */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold mb-4 text-center">Performance Details</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-xl font-bold text-success" data-testid="correct-chars">
                {stats.correctChars}
              </div>
              <div className="text-sm text-muted-foreground">Correct Characters</div>
            </div>
            <div>
              <div className="text-xl font-bold text-destructive" data-testid="incorrect-chars">
                {stats.totalChars - stats.correctChars}
              </div>
              <div className="text-sm text-muted-foreground">Incorrect Characters</div>
            </div>
            <div>
              <div className="text-xl font-bold text-foreground" data-testid="total-chars">
                {stats.totalChars}
              </div>
              <div className="text-sm text-muted-foreground">Total Characters</div>
            </div>
            <div>
              <div className="text-xl font-bold text-primary" data-testid="words-typed">
                {Math.floor(stats.correctChars / 5)}
              </div>
              <div className="text-sm text-muted-foreground">Words Typed</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onStartNew}
            className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors hover-gold"
            data-testid="button-try-again"
          >
            Try Again
          </button>
          <button 
            onClick={shareResults}
            className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-medium hover:bg-secondary/90 transition-colors hover-gold"
            data-testid="button-share-results"
          >
            Share Results
          </button>
        </div>
      </div>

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

export default TestResults;
