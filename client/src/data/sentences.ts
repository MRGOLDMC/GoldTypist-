export const englishSentences = [
  "The quick brown fox jumps over the lazy dog",
  "Pack my box with five dozen liquor jugs",
  "How vexingly quick daft zebras jump",
  "Waltz bad nymph for quick jigs vex",
  "Sphinx of black quartz judge my vow",
  "The five boxing wizards jump quickly",
  "Jackdaws love my big sphinx of quartz",
  "Programming is the art of telling another human what one wants the computer to do",
  "Code is like humor when you have to explain it its bad",
  "First solve the problem then write the code",
  "The best error message is the one that never shows up",
  "Debugging is twice as hard as writing the code in the first place",
  "Clean code always looks like it was written by someone who cares",
  "Any fool can write code that a computer can understand",
  "Good programmers write code that humans can understand",
  "Experience is the name everyone gives to their mistakes",
  "The most important property of a program is whether it accomplishes the intention of its user",
  "Simplicity is the ultimate sophistication in software design",
  "Talk is cheap show me the code and let the results speak",
  "Practice makes perfect when learning to type faster",
  "Speed comes with accuracy and consistent daily practice",
  "Focus on proper finger placement for better typing rhythm",
  "Muscle memory develops through repetition and patience",
  "Good posture helps maintain typing speed and reduces fatigue"
];

export const pythonSentences = [
  "def calculate_fibonacci(n): return n if n <= 1 else calculate_fibonacci(n-1) + calculate_fibonacci(n-2)",
  "import pandas as pd import numpy as np from sklearn.model_selection import train_test_split",
  "class DatabaseManager: def __init__(self, connection_string): self.connection = sqlite3.connect(connection_string)",
  "for item in enumerate(my_list): print(f'Index {item[0]}: {item[1]}')",
  "lambda x: x**2 if x > 0 else 0",
  "try: result = divide(a, b) except ZeroDivisionError: print('Cannot divide by zero')",
  "with open('data.txt', 'r') as file: content = file.read().strip()",
  "app = Flask(__name__) @app.route('/api/users') def get_users(): return jsonify(users)",
  "df.groupby('category').agg({'price': 'mean', 'quantity': 'sum'})",
  "async def fetch_data(session, url): async with session.get(url) as response: return await response.json()"
];

export const htmlSentences = [
  "<div class='container'><header><h1>Welcome to our website</h1></header></div>",
  "<form action='/submit' method='post'><input type='text' name='username' required></form>",
  "<nav><ul><li><a href='#home'>Home</a></li><li><a href='#about'>About</a></li></ul></nav>",
  "<section class='hero'><img src='banner.jpg' alt='Hero banner'></section>",
  "<table><thead><tr><th>Name</th><th>Email</th></tr></thead><tbody></tbody></table>",
  "<button onclick='handleClick()' disabled>Click me</button>",
  "<meta charset='UTF-8'><meta name='viewport' content='width=device-width, initial-scale=1.0'>",
  "<link rel='stylesheet' href='styles.css'><script src='app.js'></script>",
  "<article><p>This is a paragraph with <strong>bold text</strong> and <em>italic text</em></p></article>",
  "<footer>&copy; 2024 Company Name. All rights reserved.</footer>"
];

export const reactSentences = [
  "const [count, setCount] = useState(0); const [loading, setLoading] = useState(false);",
  "useEffect(() => { fetchData(); }, [dependencies]);",
  "const handleSubmit = (e) => { e.preventDefault(); onSubmit(formData); };",
  "export default function Component({ title, children }) { return <div>{title}{children}</div>; }",
  "const memoizedValue = useMemo(() => expensiveCalculation(a, b), [a, b]);",
  "import { useState, useEffect, useCallback } from 'react';",
  "const MyComponent = ({ data }) => { return data.map(item => <Item key={item.id} {...item} />); };",
  "const { data, error, isLoading } = useQuery('todos', fetchTodos);",
  "const router = useRouter(); const pathname = usePathname();",
  "interface Props { title: string; onClick: () => void; disabled?: boolean; }"
];

export const javascriptSentences = [
  "const result = array.filter(item => item.active).map(item => item.name);",
  "async function fetchUserData(userId) { const response = await fetch(`/api/users/${userId}`); return response.json(); }",
  "const debounce = (func, delay) => { let timeoutId; return (...args) => { clearTimeout(timeoutId); timeoutId = setTimeout(() => func.apply(null, args), delay); }; };",
  "const { name, email, ...rest } = user; const updatedUser = { ...user, lastLogin: new Date() };",
  "document.addEventListener('DOMContentLoaded', () => { initializeApp(); });",
  "const sum = numbers.reduce((acc, num) => acc + num, 0);",
  "try { const data = JSON.parse(jsonString); } catch (error) { console.error('Invalid JSON:', error); }",
  "const promise = new Promise((resolve, reject) => { setTimeout(() => resolve('done'), 1000); });",
  "const isValid = email.includes('@') && password.length >= 8;",
  "localStorage.setItem('user', JSON.stringify(userData));"
];

export const cssSentences = [
  ".container { display: flex; justify-content: center; align-items: center; }",
  "@media (max-width: 768px) { .sidebar { display: none; } }",
  ".button:hover { background-color: #007bff; transform: scale(1.05); }",
  "grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));",
  "box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); border-radius: 8px;",
  "transition: all 0.3s ease-in-out; animation: fadeIn 0.5s forwards;",
  "@keyframes slideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }",
  ":root { --primary-color: #3498db; --secondary-color: #2ecc71; }",
  "position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);",
  "background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"
];

export const sentenceCollections = {
  english: englishSentences,
  python: pythonSentences,
  html: htmlSentences,
  react: reactSentences,
  javascript: javascriptSentences,
  css: cssSentences
};

export type SentenceMode = keyof typeof sentenceCollections;

export const getRandomSentence = (mode: SentenceMode = 'english'): string => {
  const sentences = sentenceCollections[mode];
  return sentences[Math.floor(Math.random() * sentences.length)];
};
