import { useState, useEffect, useCallback, useRef } from 'react';
import { getRandomWords, type WordMode } from '@/data/sentences';

export interface TypingStats {
  wpm: number;
  accuracy: number;
  timeElapsed: number;
  correctChars: number;
  totalChars: number;
}

export const useTypingTest = () => {
  const [words, setWords] = useState<string[]>([]);
  const [currentWordIndex, setCurrentWordIndex] = useState<number>(0);
  const [currentCharIndex, setCurrentCharIndex] = useState<number>(0);
  const [userInput, setUserInput] = useState<string>('');
  const [isTestActive, setIsTestActive] = useState<boolean>(false);
  const [isTestComplete, setIsTestComplete] = useState<boolean>(false);
  const [stats, setStats] = useState<TypingStats | null>(null);
  const [currentMode, setCurrentMode] = useState<WordMode>('english');
  const [includePunctuation, setIncludePunctuation] = useState<boolean>(false);
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(false);
  
  const startTimeRef = useRef<number | null>(null);
  const correctCharsRef = useRef<number>(0);
  const totalCharsRef = useRef<number>(0);
  const wordsRef = useRef<string[]>([]);

  // Initialize with random words
  useEffect(() => {
    const newWords = getRandomWords(currentMode, 500, includePunctuation, includeNumbers);
    setWords(newWords);
    wordsRef.current = newWords;
    setCurrentWordIndex(0);
    setCurrentCharIndex(0);
    setUserInput('');
    setIsTestActive(false);
    setIsTestComplete(false);
    setStats(null);
  }, [currentMode, includePunctuation, includeNumbers]);

  const calculateStats = useCallback(() => {
    if (startTimeRef.current) {
      const endTime = Date.now();
      const timeElapsed = (endTime - startTimeRef.current) / 1000; // in seconds
      const timeElapsedMinutes = timeElapsed / 60;
      const wordsTyped = totalCharsRef.current / 5; // standard word length
      const wpm = Math.round(wordsTyped / timeElapsedMinutes);
      const accuracy = totalCharsRef.current > 0 ? Math.round((correctCharsRef.current / totalCharsRef.current) * 100) : 0;
      
      setStats({
        wpm,
        accuracy,
        timeElapsed: Math.round(timeElapsed),
        correctChars: correctCharsRef.current,
        totalChars: totalCharsRef.current
      });
    }
  }, []);

  const startNewTest = useCallback(() => {
    const newWords = getRandomWords(currentMode, 500, includePunctuation, includeNumbers);
    setWords(newWords);
    wordsRef.current = newWords;
    setCurrentWordIndex(0);
    setCurrentCharIndex(0);
    setUserInput('');
    setIsTestActive(false);
    setIsTestComplete(false);
    setStats(null);
    startTimeRef.current = null;
    correctCharsRef.current = 0;
    totalCharsRef.current = 0;
  }, [currentMode, includePunctuation, includeNumbers]);

  const changeMode = useCallback((mode: WordMode) => {
    // If clicking the same mode that's already active, switch back to English
    if (currentMode === mode && mode !== 'english') {
      setCurrentMode('english');
    } else {
      setCurrentMode(mode);
      // Reset punctuation and numbers when switching to code modes
      if (mode !== 'english') {
        setIncludePunctuation(false);
        setIncludeNumbers(false);
      }
    }
  }, [currentMode]);

  const completeTest = useCallback(() => {
    if (isTestActive) {
      calculateStats();
      setIsTestComplete(true);
      setIsTestActive(false);
    }
  }, [isTestActive, calculateStats]);

  const getCharacterStatus = useCallback((wordIndex: number, charIndex: number) => {
    // Calculate the absolute character index in the full words array
    const allWords = wordsRef.current;
    const wordStart = allWords.slice(0, wordIndex).reduce((acc, word) => acc + word.length + 1, 0);
    const absoluteCharIndex = wordStart + charIndex;
    
    if (absoluteCharIndex >= userInput.length) {
      return 'pending';
    }
    
    const expectedChar = wordIndex < allWords.length && charIndex < allWords[wordIndex].length 
      ? allWords[wordIndex][charIndex] 
      : ' ';
    const typedChar = userInput[absoluteCharIndex];
    
    return expectedChar === typedChar ? 'correct' : 'incorrect';
  }, [userInput]);

  const handleKeyPress = useCallback((key: string) => {
    if (isTestComplete) return;

    // Start test on first keypress
    if (!isTestActive && key.length === 1) {
      setIsTestActive(true);
      startTimeRef.current = Date.now();
    }

    if (key === 'Backspace') {
      setUserInput(prev => prev.slice(0, -1));
      return;
    }

    if (key.length === 1) {
      const newInput = userInput + key;
      setUserInput(newInput);
      
      // Update counters
      totalCharsRef.current = newInput.length;
      
      // Calculate correct characters
      let correctCount = 0;
      let wordIndex = 0;
      let charIndex = 0;
      
      for (let i = 0; i < newInput.length && wordIndex < words.length; i++) {
        if (charIndex >= words[wordIndex].length) {
          // Space between words
          if (newInput[i] === ' ') {
            correctCount++;
          }
          wordIndex++;
          charIndex = 0;
        } else {
          // Character within word
          if (newInput[i] === words[wordIndex][charIndex]) {
            correctCount++;
          }
          charIndex++;
        }
      }
      
      correctCharsRef.current = correctCount;

      // Update current position
      let currentWordIdx = 0;
      let currentCharIdx = 0;
      let totalChars = 0;
      
      while (currentWordIdx < words.length && totalChars < newInput.length) {
        if (currentCharIdx >= words[currentWordIdx].length) {
          totalChars++; // space
          currentWordIdx++;
          currentCharIdx = 0;
        } else {
          totalChars++;
          currentCharIdx++;
        }
      }
      
      setCurrentWordIndex(currentWordIdx);
      setCurrentCharIndex(currentCharIdx);

      // Complete test after 50 words or 1 minute
      if (currentWordIdx >= 50 || (startTimeRef.current && Date.now() - startTimeRef.current >= 60000)) {
        completeTest();
      }
    }
  }, [userInput, words, isTestActive, isTestComplete, completeTest]);

  // Get visible words (3 lines of 14 words each = 42 words total)
  const getVisibleWords = useCallback(() => {
    const wordsPerLine = 14;
    const totalLines = 3;
    const totalVisibleWords = wordsPerLine * totalLines; // 42 words
    
    // Calculate which line we're currently on
    const currentLine = Math.floor(currentWordIndex / wordsPerLine);
    
    // Start from the beginning of the current line if we're on line 0 or 1
    // If we're on line 2 or beyond, start from (currentLine - 1) so line 2 becomes line 1
    const startLine = Math.max(0, currentLine - 1);
    const startWordIndex = startLine * wordsPerLine;
    
    return words.slice(startWordIndex, startWordIndex + totalVisibleWords);
  }, [words, currentWordIndex]);

  const progress = words.length > 0 ? Math.min((currentWordIndex / 50) * 100, 100) : 0;

  const togglePunctuation = useCallback(() => {
    setIncludePunctuation(prev => !prev);
  }, []);

  const toggleNumbers = useCallback(() => {
    setIncludeNumbers(prev => !prev);
  }, []);

  // Calculate the visible word index relative to the displayed words
  const getVisibleWordIndex = useCallback(() => {
    const wordsPerLine = 14;
    const currentLine = Math.floor(currentWordIndex / wordsPerLine);
    const startLine = Math.max(0, currentLine - 1);
    const startWordIndex = startLine * wordsPerLine;
    return currentWordIndex - startWordIndex;
  }, [currentWordIndex]);

  return {
    words: getVisibleWords(),
    allWords: words,
    currentWordIndex: getVisibleWordIndex(),
    currentCharIndex,
    userInput,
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
  };
};