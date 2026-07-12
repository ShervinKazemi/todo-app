"use strict";

//Body
const body = document.body;

// Buttons
const btnSignUp = document.querySelector(".btn-signup");
const btnDeleteAll = document.querySelector(".btn-delete-all");
const btnAddTask = document.querySelector(".btn-add-task");
const btnCloseModal = document.querySelectorAll(".btn-close-modal");
const btnConfirm = document.querySelector(".btn-confirm");
const btnDeleteModal = document.querySelector(".btn-delete-modal");
const btnLogout = document.querySelector(".btn-logout");
const btnLogoutModal = document.querySelector(".btn-logout-modal");

//  User Profile
const userProfile = document.querySelector(".user-profile");
const userImage = document.querySelector(".user-image");
const userName = document.querySelector(".user-name");

// Inputs
const inputAddTask = document.querySelector(".input-add-task");
const inputUserName = document.querySelector("#signup-username");
const inputPassword = document.querySelector("#signup-password");

// modal
const modalSignUp = document.querySelector(".modal-signup");
const modalDelete = document.querySelector(".modal-delete");
const modalLogout = document.querySelector(".modal-logout");

// Message
const message = document.querySelector(".message");
const messageBox = document.querySelector(".message-box");

// Todo list
const todoList = document.querySelector("#todo-list");

// Accounts
const shervinAccount = {
  name: "Shervin",
  username: "shervin",
  password: 1234,
  img: "./images/shervin.jpg",
  tasks: [],
};

const saraAccount = {
  name: "Sara",
  username: "sara",
  password: 4567,
  img: "./images/sara.jpg",
  tasks: [],
};

const accoutns = [shervinAccount, saraAccount];

// Functions
const displayMessage = (string) => {
  messageBox.classList.remove("hidden");
  message.textContent = string;
};

// Modal Behavior
function openModal(modal) {
  body.classList.add("overflow-hidden");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeModal(modal) {
  body.classList.remove("overflow-hidden");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

btnSignUp.addEventListener("click", () => openModal(modalSignUp));

btnDeleteAll.addEventListener("click", () => openModal(modalDelete));

btnLogout.addEventListener("click", () => openModal(modalLogout));

btnCloseModal.forEach((btn) =>
  btn.addEventListener("click", function () {
    const modal = btn.closest(".modal");
    closeModal(modal);
  }),
);

// Login Logic
let currentAccount;

function displayTask(tasks) {
  const sortedTasks = [...tasks].sort((a, b) => b.active - a.active);
  todoList.innerHTML = "";
  todoList.classList.remove("hidden");
  todoList.classList.add("flex");
  messageBox.classList.add("hidden");

  sortedTasks.forEach((task) => {
    const html = `
                <li data-id="${task.id}" class="group">
                <label
                    class="flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-10 shadow-sm cursor-pointer group-has-checked:opacity-60">

                    <!-- Checkbox -->
                    <div class="flex items-center gap-x-3">
                        <input type="checkbox" class="peer hidden" ${task.active ? "checked" : ""}>

                        <div
                            class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-gray-300 peer-checked:bg-primary-lighter transition-all">

                            <img class="hidden size-3 group-has-checked:block" src="images/ic_done.svg" alt="">
                        </div>

                        <span
                            class="text-lg text-gray-800 transition-all peer-checked:text-gray-400 peer-checked:line-through">
                            ${task.title}
                        </span>
                    </div>

                    <!-- Delete Task -->
                    <a href="#" class="btn-delete-task">
                        <svg class="size-6 hover:text-rose-500 transition-all duration-200"
                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </a>
                </label>
            </li>
    `;
    return todoList.insertAdjacentHTML("afterbegin", html);
  });
}

btnConfirm.addEventListener("click", function (e) {
  e.preventDefault();
  currentAccount = accoutns.find((acc) => acc.username === inputUserName.value);
  if (currentAccount.password === Number(inputPassword.value)) {
    // Show User Profile
    btnSignUp.classList.remove("flex");
    btnSignUp.classList.add("hidden");
    userProfile.classList.remove("hidden");
    userProfile.classList.add("flex");

    userImage.src = currentAccount.img;
    userName.textContent = currentAccount.name;

    if (currentAccount.tasks.length > 0) {
      displayTask(currentAccount.tasks);
    } else {
      displayMessage("Please add some todo to do");
    }
  } else {
    displayMessage("password invalid");
  }

  inputUserName.value = "";
  inputPassword.value = "";
  closeModal(modalSignUp);
});

btnLogoutModal.addEventListener("click", function () {
  currentAccount = "";
  btnSignUp.classList.remove("hidden");
  userProfile.classList.remove("flex");
  userProfile.classList.add("hidden");
  todoList.innerHTML = "";
  closeModal(modalLogout);
  displayMessage("Please sign up to your account");
});

btnAddTask.addEventListener("click", function (e) {
  e.preventDefault();
  const task = inputAddTask.value;

  if (currentAccount) {
    currentAccount.tasks.push({ id: Date.now(), title: task, active: false });
    displayTask(currentAccount.tasks);
  } else {
    displayMessage("Signup needed");
  }

  inputAddTask.value = "";
});

todoList.addEventListener("change", function (e) {
  if (!e.target.matches('input[type="checkbox"]')) return;

  const id = Number(e.target.closest("li").dataset.id);

  const task = currentAccount.tasks.find((task) => task.id === id);

  task.active = e.target.checked;

  displayTask(currentAccount.tasks);

  console.log(currentAccount.tasks);
});

todoList.addEventListener("click", function (e) {
  const btnDelete = e.target.closest(".btn-delete-task");

  if (!btnDelete) return;

  e.preventDefault();

  const id = Number(btnDelete.closest("li").dataset.id);

  currentAccount.tasks = currentAccount.tasks.filter((task) => task.id !== id);

  displayTask(currentAccount.tasks);
});

btnDeleteModal.addEventListener("click", function () {
  if (currentAccount) {
    currentAccount.tasks = [];
    displayTask(currentAccount.tasks);
    displayMessage("Please add some todo to do");
  } else {
    displayMessage("Signup needed");
  }

  closeModal(modalDelete);
});
