const courses = document.querySelectorAll(".course");
const filter = document.querySelector("#domain-filter");
const selectionList = document.querySelector("#selection-list");
const selectionTotal = document.querySelector("#selection-total");
const clearButton = document.querySelector("#clear-selection");

let selected = [];

try {
  const saved = JSON.parse(localStorage.getItem("formation-selection") || "[]");
  if (Array.isArray(saved)) {
    selected = saved;
  }
} catch (error) {
  selected = [];
}

filter.addEventListener("change", function () {
  courses.forEach(function (course) {
    const matches = filter.value === "all" || course.dataset.domain === filter.value;
    course.hidden = !matches;
  });
});

function saveSelection() {
  localStorage.setItem("formation-selection", JSON.stringify(selected));
}

function showSelection() {
  selectionList.innerHTML = "";

  if (selected.length === 0) {
    selectionList.innerHTML = "<li>Aucune formation sélectionnée.</li>";
  } else {
    selected.forEach(function (course) {
      const item = document.createElement("li");
      item.textContent = course.title + " - " + course.price + " TND";
      selectionList.appendChild(item);
    });
  }

  const total = selected.reduce(function (sum, course) {
    return sum + course.price;
  }, 0);

  selectionTotal.textContent = "Total : " + total + " TND";
  clearButton.disabled = selected.length === 0;

  courses.forEach(function (course) {
    const button = course.querySelector(".add-button");
    const isSelected = selected.some(function (item) {
      return item.id === course.dataset.id;
    });

    button.textContent = isSelected ? "Ajoutée" : "Ajouter";
    button.disabled = isSelected;
  });

  saveSelection();
}

courses.forEach(function (course) {
  const button = course.querySelector(".add-button");
  button.addEventListener("click", function () {
    selected.push({
      id: course.dataset.id,
      title: course.dataset.title,
      price: Number(course.dataset.price)
    });
    showSelection();
  });
});

clearButton.addEventListener("click", function () {
  selected = [];
  showSelection();
});

showSelection();
