const toast = document.querySelector('#toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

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
