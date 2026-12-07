const courseCards = document.querySelectorAll('.course-item');
const filterSelect = document.querySelector('#domain-filter');
const resultsCount = document.querySelector('#results-count');
const selectionList = document.querySelector('#selection-list');
const selectionCount = document.querySelector('#selection-count');
const selectionTotal = document.querySelector('#selection-total');
const clearSelectionButton = document.querySelector('#clear-selection');
const dialog = document.querySelector('#course-dialog');
const dialogClose = document.querySelector('#dialog-close');
const selectionStorageKey = 'itech-formation-selection';
const courseCardsById = new Map([...courseCards].map((card) => [card.dataset.id, card]));

function loadSavedSelection() {
  try {
    const savedIds = JSON.parse(localStorage.getItem(selectionStorageKey) || '[]');
    if (!Array.isArray(savedIds)) return [];

    return [...new Set(savedIds)]
      .map((id) => courseCardsById.get(id))
      .filter(Boolean)
      .map((card) => ({ id: card.dataset.id, title: card.dataset.title, price: Number(card.dataset.price) }));
  } catch {
    return [];
  }
}

const selectedCourses = loadSavedSelection();

function saveSelection() {
  try {
    localStorage.setItem(selectionStorageKey, JSON.stringify(selectedCourses.map((course) => course.id)));
  } catch {
    // Selection still works for this visit when browser storage is unavailable.
  }
}

function formatPrice(price) {
  return `${price.toLocaleString('fr-FR')} TND`;
}

function updateCourseList() {
  let visibleCourses = 0;
  const selectedDomain = filterSelect.value;

  for (const card of courseCards) {
    const matches = selectedDomain === 'all' || card.dataset.domain === selectedDomain;
    card.hidden = !matches;
    if (matches) visibleCourses += 1;
  }

  resultsCount.textContent = `${visibleCourses} formation${visibleCourses > 1 ? 's' : ''}`;
}

function renderSelection() {
  selectionList.replaceChildren();
  let total = 0;

  if (selectedCourses.length === 0) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'empty-selection';
    emptyItem.textContent = 'Aucune formation sélectionnée pour le moment.';
    selectionList.append(emptyItem);
  }

  for (const course of selectedCourses) {
    total += course.price;
    const item = document.createElement('li');
    const name = document.createElement('span');
    const price = document.createElement('span');
    const removeButton = document.createElement('button');

    name.textContent = course.title;
    price.textContent = formatPrice(course.price);
    removeButton.className = 'remove-course';
    removeButton.type = 'button';
    removeButton.textContent = 'Retirer';
    removeButton.setAttribute('aria-label', `Retirer ${course.title} de la sélection`);
    removeButton.addEventListener('click', () => removeCourse(course.id));
    item.append(name, price, removeButton);
    selectionList.append(item);
  }

  selectionCount.textContent = selectedCourses.length;
  selectionTotal.textContent = formatPrice(total);
  clearSelectionButton.disabled = selectedCourses.length === 0;
  saveSelection();

  for (const card of courseCards) {
    const addButton = card.querySelector('.add-button');
    const isSelected = selectedCourses.some((course) => course.id === card.dataset.id);
    addButton.setAttribute('aria-pressed', String(isSelected));
    addButton.innerHTML = isSelected ? 'Ajoutée <span aria-hidden="true">✓</span>' : 'Ajouter <span aria-hidden="true">＋</span>';
  }
}

function addCourse(card) {
  const alreadySelected = selectedCourses.some((course) => course.id === card.dataset.id);
  if (alreadySelected) return;

  selectedCourses.push({
    id: card.dataset.id,
    title: card.dataset.title,
    price: Number(card.dataset.price),
  });
  renderSelection();
}

function removeCourse(courseId) {
  const courseIndex = selectedCourses.findIndex((course) => course.id === courseId);
  if (courseIndex !== -1) selectedCourses.splice(courseIndex, 1);
  renderSelection();
}

function showCourseDetails(card) {
  document.querySelector('#dialog-title').textContent = card.dataset.title;
  document.querySelector('#dialog-duration').textContent = `Durée : ${card.dataset.duration}`;
  document.querySelector('#dialog-level').textContent = `Niveau : ${card.dataset.level}`;
  document.querySelector('#dialog-price').textContent = formatPrice(Number(card.dataset.price));
  document.querySelector('#dialog-description').textContent = card.querySelector('.course-content > p:not(.course-kicker)').textContent;
  document.querySelector('#dialog-add').dataset.courseId = card.dataset.id;
  dialog.hidden = false;
  dialogClose.focus();
}

filterSelect.addEventListener('change', updateCourseList);

for (const card of courseCards) {
  card.querySelector('.add-button').addEventListener('click', () => addCourse(card));
  card.querySelector('.details-button').addEventListener('click', () => showCourseDetails(card));
}

document.querySelector('#dialog-add').addEventListener('click', (event) => {
  const course = document.querySelector(`[data-id="${event.currentTarget.dataset.courseId}"]`);
  if (course) addCourse(course);
  dialog.hidden = true;
});

dialogClose.addEventListener('click', () => { dialog.hidden = true; });
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.hidden = true;
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !dialog.hidden) dialog.hidden = true;
});
clearSelectionButton.addEventListener('click', () => {
  selectedCourses.length = 0;
  renderSelection();
});

updateCourseList();
renderSelection();
