const tasks = [
  { category: 'numbers', type: 'Числа и вычисления', difficulty: 'Базовый уровень', question: 'Вычислите: 3,6 + 2,45', answer: '6.05' },
  { category: 'numbers', type: 'Числа и вычисления', difficulty: 'Базовый уровень', question: 'Найдите значение выражения: 2⁴ − 3²', answer: '7' },
  { category: 'algebra', type: 'Алгебра', difficulty: 'Базовый уровень', question: 'Решите уравнение: 3x − 7 = 14', answer: '7' },
  { category: 'algebra', type: 'Алгебра', difficulty: 'Базовый уровень', question: 'Упростите выражение: 4a + 3a − 2', answer: '7a-2' },
  { category: 'geometry', type: 'Геометрия', difficulty: 'Базовый уровень', question: 'Периметр квадрата равен 28 см. Найдите его сторону.', answer: '7' },
  { category: 'geometry', type: 'Геометрия', difficulty: 'Базовый уровень', question: 'Площадь прямоугольника со сторонами 6 см и 4 см равна…', answer: '24' },
  { category: 'text', type: 'Текстовые задачи', difficulty: 'Базовый уровень', question: 'В магазине цена 800 рублей. Скидка 15%. Сколько рублей нужно заплатить?', answer: '680' },
  { category: 'text', type: 'Текстовые задачи', difficulty: 'Базовый уровень', question: 'Автомобиль проехал 180 км за 3 часа. Найдите его скорость.', answer: '60' }
];
let visibleTasks = tasks;
let taskIndex = 0;
const toast = document.querySelector('#toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
function renderTask() {
  const task = visibleTasks[taskIndex];
  document.querySelector('#taskType').textContent = task.type;
  document.querySelector('#taskDifficulty').textContent = task.difficulty;
  document.querySelector('#taskQuestion').textContent = task.question;
  document.querySelector('#taskCounter').textContent = `Задание ${taskIndex + 1} из ${visibleTasks.length}`;
  document.querySelector('#taskAnswer').value = '';
  document.querySelector('#taskFeedback').textContent = '';
  document.querySelector('#taskFeedback').className = 'task-feedback';
  document.querySelector('#nextTask').classList.remove('visible');
}
function normalizeAnswer(value) { return value.trim().toLowerCase().replace(',', '.').replace(/\s+/g, ''); }
function checkTask() {
  const task = visibleTasks[taskIndex];
  const input = document.querySelector('#taskAnswer');
  const feedback = document.querySelector('#taskFeedback');
  if (!input.value.trim()) { feedback.textContent = 'Введи ответ, чтобы проверить решение.'; feedback.className = 'task-feedback wrong'; return; }
  if (normalizeAnswer(input.value) === normalizeAnswer(task.answer)) {
    feedback.textContent = 'Верно! Отличная работа.';
    feedback.className = 'task-feedback correct';
  } else {
    feedback.textContent = `Пока неверно. Правильный ответ: ${task.answer}`;
    feedback.className = 'task-feedback wrong';
  }
  document.querySelector('#nextTask').classList.add('visible');
}
function setTaskFilter(filter) {
  visibleTasks = filter === 'all' ? tasks : tasks.filter((task) => task.category === filter);
  taskIndex = 0;
  renderTask();
}
renderTask();
document.querySelector('#checkAnswer').addEventListener('click', checkTask);
document.querySelector('#taskAnswer').addEventListener('keydown', (event) => { if (event.key === 'Enter') checkTask(); });
document.querySelector('#nextTask').addEventListener('click', () => { taskIndex = (taskIndex + 1) % visibleTasks.length; renderTask(); });
document.querySelectorAll('.task-tab').forEach((tab) => tab.addEventListener('click', () => {
  document.querySelectorAll('.task-tab').forEach((item) => item.classList.remove('active'));
  tab.classList.add('active');
  setTaskFilter(tab.dataset.filter);
}));

document.querySelector('#startPlan').addEventListener('click', () => {
  showToast('Математическая тренировка открыта — удачи!');
  document.querySelector('#practice').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.querySelector('#mockExam').addEventListener('click', () => showToast('Математический вариант готовится к старту'));
document.querySelectorAll('.topic-row').forEach((row) => {
  row.addEventListener('click', () => showToast(`Открываем практику: ${row.dataset.topic}`));
});
document.querySelector('.icon-button').addEventListener('click', () => showToast('Новых уведомлений нет'));
document.querySelector('.avatar').addEventListener('click', () => showToast('Профиль Анны'));
document.querySelector('#periodSelect').addEventListener('change', (event) => showToast(`Показан период: ${event.target.value.toLowerCase()}`));
