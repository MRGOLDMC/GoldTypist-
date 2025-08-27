export const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Pack my box with five dozen liquor jugs.",
  "How vexingly quick daft zebras jump!",
  "Waltz, bad nymph, for quick jigs vex.",
  "Sphinx of black quartz, judge my vow.",
  "The five boxing wizards jump quickly.",
  "Jackdaws love my big sphinx of quartz.",
  "Mr. Jock, TV quiz PhD., bags few lynx.",
  "Programming is the art of telling another human what one wants the computer to do.",
  "Code is like humor. When you have to explain it, it's bad.",
  "First, solve the problem. Then, write the code.",
  "The best error message is the one that never shows up.",
  "Debugging is twice as hard as writing the code in the first place.",
  "Clean code always looks like it was written by someone who cares.",
  "Any fool can write code that a computer can understand.",
  "Good programmers write code that humans can understand.",
  "Experience is the name everyone gives to their mistakes.",
  "The most important property of a program is whether it accomplishes the intention of its user.",
  "Simplicity is the ultimate sophistication in software design.",
  "Talk is cheap. Show me the code and let the results speak."
];

export const getRandomSentence = (): string => {
  return sentences[Math.floor(Math.random() * sentences.length)];
};
