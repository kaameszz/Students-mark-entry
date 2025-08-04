let task = document.getElementById("task");
let text = document.getElementById("text");
let classInput = document.getElementById("class");

let data = document.getElementById("data");

task.addEventListener("submit", function addData(e) {
  e.preventDefault();

  let name = text.value;
  let studentClass = classInput.value;

  let subjects = [];
  for (let i = 1; i <= 5; i++) {
    let subName = document.getElementById(`sub${i}name`).value;
    let subMark = parseInt(document.getElementById(`sub${i}mark`).value);
    subjects.push({ name: subName, mark: subMark });
    document.getElementById(`sub${i}Header`).innerText = subName;
  }

  let tr = document.createElement("tr");

  let nameCell = document.createElement("td");
  nameCell.innerText = name;
  nameCell.setAttribute("contenteditable", "false");
  tr.appendChild(nameCell);

  let classCell = document.createElement("td");
  classCell.innerText = studentClass;
  classCell.setAttribute("contenteditable", "false");
  tr.appendChild(classCell);

  let subjectCells = [];
  subjects.forEach((sub) => {
    let td = document.createElement("td");
    td.innerText = sub.mark;
    td.className = getGradeClass(sub.mark);
    td.setAttribute("contenteditable", "false");
    subjectCells.push(td);
    tr.appendChild(td);
  });

  // Action buttons
  let actionCell = document.createElement("td");

  let editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.className = "action-btn edit-btn";

  let saveBtn = document.createElement("button");
  saveBtn.innerText = "Save";
  saveBtn.className = "action-btn save-btn";
  saveBtn.style.display = "none";

  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.className = "action-btn delete-btn";

  // Edit action
  editBtn.onclick = () => {
    nameCell.setAttribute("contenteditable", "true");
    classCell.setAttribute("contenteditable", "true");
    subjectCells.forEach((td) => td.setAttribute("contenteditable", "true"));
    editBtn.style.display = "none";
    saveBtn.style.display = "inline-block";
  };

  // Save action
  saveBtn.onclick = () => {
    nameCell.setAttribute("contenteditable", "false");
    classCell.setAttribute("contenteditable", "false");
    subjectCells.forEach((td) => {
      td.setAttribute("contenteditable", "false");
      let updatedMark = parseInt(td.innerText);
      if (!isNaN(updatedMark)) {
        td.className = getGradeClass(updatedMark);
      }
    });
    editBtn.style.display = "inline-block";
    saveBtn.style.display = "none";
  };

  // Delete action
  deleteBtn.onclick = () => tr.remove();

  actionCell.appendChild(editBtn);
  actionCell.appendChild(saveBtn);
  actionCell.appendChild(deleteBtn);
  tr.appendChild(actionCell);

  data.appendChild(tr);
  task.reset();
});

function getGradeClass(mark) {
  if (mark < 45) return "fail";
  if (mark < 60) return "c-grade";
  if (mark < 75) return "b-grade";
  if (mark < 90) return "a-grade";
  return "o-grade";
}


document.getElementById("exportExcel").addEventListener("click", function () {
  let table = document.querySelector("table");
  let wb = XLSX.utils.table_to_book(table, { sheet: "Students" });
  XLSX.writeFile(wb, "student_data.xlsx");
});
