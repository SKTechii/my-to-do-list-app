const heading =
  document.querySelector(
    "h1",
  );

const input =
  document.querySelector(
    'input[type="text"]',
  );
const addBtn =
  document.querySelector(
    ".input-container button",
  );

const list =
  document.querySelector(
    "ul",
  );

const warning =
  document.getElementById(
    "warning",
  );

// Function to handle checkbox and delete button
function addTaskFeatures(
  task,
  span,
) {
  const checkbox =
    document.createElement(
      "input",
    );

  checkbox.type =
    "checkbox";

  task.prepend(
    checkbox,
  );

  checkbox.addEventListener(
    "change",
    () => {
      if (
        checkbox.checked ===
        true
      ) {
        span.classList.add(
          "completed",
        );
      } else {
        span.classList.remove(
          "completed",
        );
      }
    },
  );

  const delBtn =
    document.createElement(
      "button",
    );

  delBtn.textContent =
    "delete";

  task.appendChild(
    delBtn,
  );

  delBtn.addEventListener(
    "click",
    () => {
      task.remove();
    },
  );
}

// Handle existing tasks
const tasks =
  document.querySelectorAll(
    "li",
  );

tasks.forEach(
  (
    task,
  ) => {
    const taskText =
      task.textContent;

    task.textContent =
      "";

    const span =
      document.createElement(
        "span",
      );

    span.textContent =
      taskText;

    task.appendChild(
      span,
    );

    addTaskFeatures(
      task,
      span,
    );
  },
);

// Handle newly added tasks
addBtn.addEventListener(
  "click",
  () => {
    if (
      input.value.trim() ===
      ""
    ) {
      warning.textContent =
        "Please enter a task";
    } else {
      const newTask =
        document.createElement(
          "li",
        );

      const span =
        document.createElement(
          "span",
        );

      span.textContent =
        input.value.trim();

      newTask.appendChild(
        span,
      );

      addTaskFeatures(
        newTask,
        span,
      );

      list.appendChild(
        newTask,
      );

      input.value =
        "";

      warning.textContent =
        "";
    }
  },
);

// Handle Enter key
input.addEventListener(
  "keydown",
  (
    e,
  ) => {
    if (
      e.key ===
      "Enter"
    ) {
      addBtn.click();
    }
  },
);
