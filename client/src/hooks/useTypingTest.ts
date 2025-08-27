import { useState, useEffect, useCallback, useRef } from 'react';
import { getRandomSentence, type SentenceMode } from '@/data/sentences';

export interface TypingStats {
  wpm: number;
  accuracy: number;
  timeTaken: number;
  correctChars: number;
  totalChars: number;
}

export const useTypingTest = () => {
  const [sentence, setSentence] = useState<string>('');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userInput, setUserInput] = useState<string>('');
  const [isTestActive, setIsTestActive] = useState<boolean>(false);
  const [isTestComplete, setIsTestComplete] = useState<boolean>(false);
  const [stats, setStats] = useState<TypingStats | null>(null);
  const [currentMode, setCurrentMode] = useState<SentenceMode>('english');
  
  const startTimeRef = useRef<number | null>(null);
  const correctCharsRef = useRef<number>(0);
  const sentenceRef = useRef<string>('');

  // Initialize with a random sentence
  useEffect(() => {
    const newSentence = getRandomSentence(currentMode);
    setSentence(newSentence);
    sentenceRef.current = newSentence;
  }, [currentMode]);

  const calculateStats = useCallback((endTime: number, finalUserInput: string): TypingStats => {
    const timeTakenMs = endTime - (startTimeRef.current || endTime);
    const timeTakenMinutes = timeTakenMs / 60000;
    const timeTakenSeconds = timeTakenMs / 1000;
    
    const correctChars = correctCharsRef.current;
    const totalChars = finalUserInput.length;
    
    // Calculate words (assuming average word length of 5 characters)
    const wordsTyped = correctChars / 5;
    const wpm = Math.round(wordsTyped / timeTakenMinutes) || 0;
    const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 0;

    return {
      wpm,
      accuracy,
      timeTaken: parseFloat(timeTakenSeconds.toFixed(1)),
      correctChars,
      totalChars
    };
  }, []);

  const startNewTest = useCallback(() => {
    const newSentence = getRandomSentence(currentMode);
    setSentence(newSentence);
    sentenceRef.current = newSentence;
    setCurrentIndex(0);
    setUserInput('');
    setIsTestActive(false);
    setIsTestComplete(false);
    setStats(null);
    startTimeRef.current = null;
    correctCharsRef.current = 0;
  }, [currentMode]);

  const changeMode = useCallback((mode: SentenceMode) => {
    setCurrentMode(mode);
    // Auto-start new test when mode changes
    setTimeout(() => {
      const newSentence = getRandomSentence(mode);
      setSentence(newSentence);
      sentenceRef.current = newSentence;
      setCurrentIndex(0);
      setUserInput('');
      setIsTestActive(false);
      setIsTestComplete(false);
      setStats(null);
      startTimeRef.current = null;
      correctCharsRef.current = 0;
    }, 100);
  }, []);

  const completeTest = useCallback(() => {
    if (!isTestActive) return;
    
    const endTime = Date.now();
    const finalStats = calculateStats(endTime, userInput);
    
    setStats(finalStats);
    setIsTestComplete(true);
    setIsTestActive(false);
  }, [isTestActive, userInput, calculateStats]);

  const handleKeyPress = useCallback((key: string) => {
    if (isTestComplete) return;

    // Start test on first keypress (ignore Enter)
    if (!isTestActive && key !== 'Enter' && key.length === 1) {
      setIsTestActive(true);
      startTimeRef.current = Date.now();
      correctCharsRef.current = 0;
    }

    // Ignore Enter key completely
    if (key === 'Enter') {
      return;
    }

    // Handle Backspace
    if (key === 'Backspace') {
      if (currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
        setUserInput(prev => prev.slice(0, -1));
        // Recalculate correct chars
        const newInput = userInput.slice(0, -1);
        correctCharsRef.current = 0;
        for (let i = 0; i < newInput.length; i++) {
          if (newInput[i] === sentenceRef.current[i]) {
            correctCharsRef.current++;
          }
        }
      }
      return;
    }

    // Handle regular character input
    if (currentIndex < sentenceRef.current.length && key.length === 1) {
      const newInput = userInput + key;
      setUserInput(newInput);
      setCurrentIndex(prev => prev + 1);

      // Update correct character count
      if (key === sentenceRef.current[currentIndex]) {
        correctCharsRef.current++;
      }

      // Check if test is complete
      if (currentIndex + 1 >= sentenceRef.current.length) {
        setTimeout(completeTest, 100);
      }
    }
  }, [isTestComplete, isTestActive, currentIndex, userInput, completeTest]);

  const getCharacterStatus = useCallback((index: number): 'correct' | 'incorrect' | 'current' | 'pending' => {
    if (index === currentIndex) return 'current';
    if (index < userInput.length) {
      return userInput[index] === sentenceRef.current[index] ? 'correct' : 'incorrect';
    }
    return 'pending';
  }, [currentIndex, userInput]);

  const progress = sentence.length > 0 ? (currentIndex / sentence.length) * 100 : 0;

  return {
    sentence,
    currentIndex,
    userInput,
    isTestActive,
    isTestComplete,
    stats,
    progress,
    currentMode,
    getCharacterStatus,
    handleKeyPress,
    startNewTest,
    changeMode
  };
};
