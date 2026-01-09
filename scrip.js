let MyBtnMode = document.querySelector("#toggle-mode");
let BtnTaskAdd = document.querySelector("#add-task");
let MyBoxTask = document.querySelector("#task-title");
let MySect = document.querySelector(".task-list");
let DoneBtn = document.querySelector(".NewTask input[type='checkbox']");
let DarkMode = false;
let AllTasks = [];
class Task {
  static counter = 0;
  constructor(name, Pryoritie, Date) {
    this.id = Task.counter++;
    this.n = name;
    /*     const ValidPre = ["Low", "Normal", "High"];
     */ this.P = Pryoritie;
    this.D = Date;
    this.done = false;
  }
}
function Load() {
  if (GetTasks()) {
    AllTasks.forEach((t) => {
      CreateNewTaskDiv(t);
      MakingCheckAfterLoad(t);
    });
  }
  TotalTask();

  PendingTasks();
}
function boxIsEmpty(Box) {
  return Box.value === "";
}
function MakingCheckAfterLoad(T) {
  let id;
  if (T.done === true) {
    id = T.id;
  }

  const checkBox = document.querySelector(`#Div-${id} input[type='checkbox']`);
  if (checkBox) checkBox.checked = true;
}

MyBtnMode.addEventListener("click", DarkBG);
function DarkBG() {
  if (DarkMode === false) {
    document.body.classList.add("dark");
    MyBtnMode.innerHTML = "☀️";
    DarkMode = true;
  } else if (DarkMode === true) {
    DarkMode = false;
    document.body.classList.remove("dark");
    document.body.classList.add("Light");
    MyBtnMode.innerHTML = "🌙";
  }
}
function NewDivTask(MyNewDivTask, Tas) {
  MyNewDivTask.classList.add("NewTask");
  MyNewDivTask.style.backgroundColor = "gray";
  MySect.append(MyNewDivTask);
  MyNewDivTask.id = `Div-${Tas.id}`;
  setTimeout(() => MyNewDivTask.classList.add("show"), 10);
  MyNewDivTask.style.display = "flex";
  MyNewDivTask.style.justifyContent = "space-between";
  let taskInfo = document.createElement("span");
  taskInfo.textContent = `${Tas.n} (${Tas.P}) - ${Tas.D}`;

  MyNewDivTask.append(taskInfo);

  if (Tas.done === true) {
    const taskDiv = document.querySelector(`#Div-${Tas.id}`);
    if (taskDiv) {
      taskDiv.style.backgroundColor = "lightgreen";
    }
  }
}
function AddBtnCheck(MyDiv) {
  let DoneBtn = document.createElement("input");
  DoneBtn.type = "checkbox";
  MyDiv.append(DoneBtn);

  DoneBtn.addEventListener("change", (Tas) => {
    if (DoneBtn.checked) {
      MyDiv.style.backgroundColor = "lightgreen";
      Tas.done = true;
      let Did;
      Did = MyDiv.id.replace("Div-", "");
      EditChecktask(Did, AllTasks);
      CountCompletedtasks();
      PendingTasks();
    } else {
      MyDiv.style.backgroundColor = "#ddd";
      CountCompletedtasks();
      PendingTasks();
    }
  });
}
function AddDeleteBtn(MyDiv, Tas) {
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️ Delete";
  deleteBtn.style.backgroundColor = "crimson";
  deleteBtn.style.color = "white";
  deleteBtn.style.border = "none";
  deleteBtn.style.padding = "6px 10px";
  deleteBtn.style.borderRadius = "6px";
  deleteBtn.style.cursor = "pointer";
  MyDiv.append(deleteBtn);
  TotalOfTasks = document.getElementsByClassName("NewTask");
  let Did;
  Did = MyDiv.id.replace("Div-", "");

  // عند الضغط يُحذف العنصر
  deleteBtn.addEventListener("click", () => {
    MyDiv.remove();
    RemoveTask(parseInt(Did), AllTasks);
    TotalOfTasks--;
    TotalTask();
    CountCompletedtasks();
    PendingTasks();
  });
}
function CreateNewTaskDiv(Tas) {
  let MyNewDivTask = document.createElement("div");
  NewDivTask(MyNewDivTask, Tas);
  AddBtnCheck(MyNewDivTask);
  AddDeleteBtn(MyNewDivTask);
}
function CountCompletedtasks() {
  TotalOfTasks = document.getElementsByClassName("NewTask");
  let DoneBtns = document.querySelectorAll(".NewTask input[type='checkbox']");

  let c = 0;
  DoneBtns.forEach((e) => {
    if (e.checked) {
      c++;
    }
  });

  document.querySelector("#done").textContent = c;
}
function PendingTasks() {
  let PTasks = document.querySelector("#pending").textContent;
  let CTaks = document.querySelector("#done").textContent;
  let Total = document.querySelector("#total").textContent;
  document.querySelector("#pending").textContent = Total - CTaks;
}
function TotalTask() {
  TotalOfTasks = document.getElementsByClassName("NewTask");
  document.querySelector("#total").textContent = TotalOfTasks.length;
}
function SaveTasks(AllTasks) {
  localStorage.setItem("tasks", JSON.stringify(AllTasks));
}
function GetTasks() {
  let SavedTasks = localStorage.getItem("tasks");

  if (SavedTasks) {
    AllTasks = JSON.parse(SavedTasks);
    return true;
  }
  return false;
}
function AddTask() {
  if (!boxIsEmpty(MyBoxTask)) {
    const Tas = new Task(
      MyBoxTask.value.trim(),
      document.querySelector("#task-priority").value.trim(),
      document.querySelector("#task-date").value.trim()
    );
    AllTasks.push(Tas);

    CreateNewTaskDiv(Tas);
    SaveTasks(AllTasks);

    MyBoxTask.value = "";
    TotalTask();
    PendingTasks();
  }
}
function RemoveTask(id, AllTasks) {
  id = parseInt(id);

  let MyTasks = AllTasks.filter((t) => t.id !== id);
  SaveTasks(MyTasks);
  AllTasks.length = 0;
  AllTasks.push(...MyTasks);
}
function EditChecktask(id, AllTasks) {
  id = parseInt(id);
  AllTasks.forEach((t) => {
    if (t.id === id) {
      t.done = true;
    }
  });
  SaveTasks(AllTasks);
}

BtnTaskAdd.addEventListener("click", function () {
  AddTask();
});
window.addEventListener("load", Load);
