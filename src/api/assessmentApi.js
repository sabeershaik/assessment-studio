const QUESTIONS_KEY = 'assessment_studio_questions';
const STUDENTS_KEY = 'assessment_studio_students';

const defaultQuestions = [
  { id: 1, title: 'Most powerful piece in chess.', answer: 'Queen', difficulty: 'Easy', topic: 'General Knowledge' },
  { id: 2, title: 'What does CPU stand for?', answer: 'Central Processing Unit', difficulty: 'Easy', topic: 'Computers' },
  { id: 3, title: 'Which data structure uses FIFO?', answer: 'Queue', difficulty: 'Medium', topic: 'Computers' },
  { id: 4, title: 'What is the derivative of x²?', answer: '2x', difficulty: 'Easy', topic: 'Mathematics' },
  { id: 5, title: 'What is the time complexity of binary search?', answer: 'O(log n)', difficulty: 'Medium', topic: 'Computers' },
  { id: 6, title: 'Name the SI unit of electric capacitance.', answer: 'Farad', difficulty: 'Hard', topic: 'Science' },
];

const defaultStudents = [
  { id: 1, name: 'Demo User', email: 'user1@gmail.com', roll: '34345', department: 'CSE', year: '2025', level: 'UG', batch: '2025' },
  { id: 2, name: 'User 2', email: 'user2@gmail.com', roll: '2093', department: 'CSE', year: '2025', level: 'UG', batch: '2025' },
  { id: 3, name: 'Ananya Rao', email: 'ananya@example.com', roll: '2104', department: 'ECE', year: '2026', level: 'UG', batch: '2026' },
  { id: 4, name: 'Rahul Kumar', email: 'rahul@example.com', roll: '3101', department: 'IT', year: '2024', level: 'PG', batch: '2024' },
];

const loadFromStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [...fallback];
  } catch {
    return [...fallback];
  }
};

const saveToStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

let questionsDb = loadFromStorage(QUESTIONS_KEY, defaultQuestions);
let studentsDb = loadFromStorage(STUDENTS_KEY, defaultStudents);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getQuestions() {
  await wait(300);
  return [...questionsDb];
}

export async function createQuestion(newQuestion) {
  await wait(300);
  const created = {
    ...newQuestion,
    id: Math.max(...questionsDb.map((q) => q.id), 0) + 1,
  };
  questionsDb = [...questionsDb, created];
  saveToStorage(QUESTIONS_KEY, questionsDb);
  return created;
}

export async function deleteQuestion(id) {
  await wait(250);
  questionsDb = questionsDb.filter((q) => q.id !== id);
  saveToStorage(QUESTIONS_KEY, questionsDb);
  return id;
}

export async function getStudents() {
  await wait(300);
  return [...studentsDb];
}

export async function importStudentRows(newRows) {
  await wait(300);
  studentsDb = [...studentsDb, ...newRows];
  saveToStorage(STUDENTS_KEY, studentsDb);
  return newRows;
}