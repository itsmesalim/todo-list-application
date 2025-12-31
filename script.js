const todoValue = document.getElementById("todoText");
const todoAlert = document.getElementById("Alert");
const listItems = document.getElementById("list-items");
const addUpdate = document.getElementById("addUpdateClick");

let todo = JSON.parse(localStorage.getItem("todo-list"));
if (!todo) {
  todo = [];
}

const createToDoItems = () => {
  if (todoValue.value === "") {
    todoAlert.innerText = "Please enter your todo text!";
    todoValue.focus();

    Toastify({
      text: "Please enter your todo text!",
      duration: 3000,
      newWindow: true,
      close: true,
      gravity: "top",
      position: "right",
      stopOnFocus: true,
      style: {
        background: "linear-gradient(to right, #f7b733, #fc4a1a)",
      },
      onClick: () => {}, // Callback after click
    }).showToast();
  } else {
    let isPresent = false;
    todo.forEach((element) => {
      if (element.item == todoValue.value) {
        isPresent = true;
      }
    });

    if (isPresent) {
      todoAlert.innerText = "This item already exist in todo list!";
      todoValue.focus();
      return;
    }

    let li = document.createElement("li");

    const todoItems = `
        <div title="Hit Double Click and Complete" ondblclick="completedToDoItems(this)" id="todoItem">
          ${todoValue.value}
        </div>
        <div>
            <i class="fa-solid fa-pen edit todo-controls" onclick="updateToDoItems(this)"></i>
            <i class="fa-solid fa-trash-can delete todo-controls" onclick="deleteToDoItems(this)"></i>
        </div>
    `;

    li.innerHTML = todoItems;
    listItems.appendChild(li);

    if (!todo) {
      todo = [];
    }

    let itemList = { item: todoValue.value, status: false };
    todo.push(itemList);
    setLocalStorage();

    Swal.fire({
      icon: "success",
      title: "Item Created Successfully!",
      showConfirmButton: false,
      timer: 2000,
    });
  }

  todoValue.value = "";
};

const clearError = () => {
  document.getElementById("Alert").innerText = "";
};

const readToDoItems = () => {
  todo.forEach((element) => {
    let li = document.createElement("li");
    let style = "";
    if (element.status) {
      style = "style = 'text-decoration: line-through; cursor: pointer;'";
    }

    const todoItems = `
        <div ${style} ondblclick="completedToDoItems(this)" id="todoItem">
            ${element.item}
            ${
              style === ""
                ? ""
                : "<i class='todo-controls fa-solid fa-check' id='completeIcon'></i>"
            }
        </div>
        <div>
        ${
          style === ""
            ? '<i class="fa-solid fa-pen edit todo-controls" onclick="updateToDoItems(this)"></i>'
            : ""
        }
            
          <i class="fa-solid fa-trash-can delete todo-controls" onclick="deleteToDoItems(this)"></i>
        </div>
    `;
    li.innerHTML = todoItems;
    listItems.appendChild(li);
  });
};

readToDoItems();

const updateToDoItems = (e) => {
  if (
    e.parentElement.parentElement.querySelector("div").style.textDecoration ===
    ""
  ) {
    todoValue.value =
      e.parentElement.parentElement.querySelector("div").innerText;
    updateText = e.parentElement.parentElement.querySelector("div");
    addUpdate.setAttribute("onclick", "updateOnSelectionItems()");
    addUpdate.className = "fa-solid fa-arrows-rotate";
    todoValue.focus();
  }
};

const updateOnSelectionItems = () => {
  let isPresent = false;
  todo.forEach((element) => {
    if (element.item == todoValue.value) {
      isPresent = true;
    }
  });

  if (isPresent) {
    todoAlert.innerText = "This item already exist in todo list!";
    todoValue.focus();
    return;
  }

  todo.forEach((element) => {
    if (element.item == updateText.innerText) {
      element.item = todoValue.value;
    }
  });
  setLocalStorage();

  updateText.innerText = todoValue.value;
  addUpdate.setAttribute("onclick", "createToDoItems()");
  addUpdate.className = "fa-solid fa-plus";
  todoValue.value = "";

  Swal.fire({
    icon: "success",
    title: "Item Updated Successfully!",
    showConfirmButton: false,
    timer: 2000,
  });
};

const deleteToDoItems = (e) => {
  let deleteValue =
    e.parentElement.parentElement.querySelector("div").innerText;

  Swal.fire({
    title: "Are you sure?",
    text: `Are you sure you want to delete "${deleteValue}"?`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      todo.splice(e, 1);
      e.parentElement.parentElement.remove();
      setLocalStorage();

      Swal.fire({
        title: "Deleted!",
        text: `"${deleteValue}" has been deleted.`,
        icon: "success",
      });
    }
  });
};

const completedToDoItems = (e) => {
  if (e.parentElement.querySelector("div").style.textDecoration === "") {
    const completeCheck = document.createElement("i");
    completeCheck.setAttribute("class", "todo-controls fa-solid fa-check");
    completeCheck.setAttribute("id", "completeIcon");
    e.parentElement.querySelector("div").style.textDecoration = "line-through";
    e.parentElement.querySelector("div").appendChild(completeCheck);
    e.parentElement.querySelector(".edit")?.remove();

    todo.forEach((element) => {
      if (
        e.parentElement.querySelector("div").innerText.trim() == element.item
      ) {
        element.status = true;
      }
    });

    setLocalStorage();
    Swal.fire({
      position: "top-center",
      icon: "success",
      title: "Todo item Completed Successfully!",
      showConfirmButton: false,
      timer: 2000,
    });
  }
};

const setLocalStorage = () => {
  localStorage.setItem("todo-list", JSON.stringify(todo));
};
