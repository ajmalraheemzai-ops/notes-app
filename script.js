const addBox = document.querySelector(".add-box"),
popupBox = document.querySelector(".popup-box"),
popupTitle = popupBox.querySelector("header p"),
closeIcon = popupBox.querySelector("header i"),
titleTag = popupBox.querySelector("input"),
descTag = popupBox.querySelector("textarea"),
addBtn = popupBox.querySelector("button");

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const notes = JSON.parse(localStorage.getItem("notes") || "[]");

let isUpdate = false, updateId;

/* Open Popup */
addBox.addEventListener("click", () => {
    popupTitle.innerText = "New Note";
    addBtn.innerText = "Save Note";
    popupBox.classList.add("show");
});

/* Close Popup */
closeIcon.addEventListener("click", () => {
    isUpdate = false;
    titleTag.value = descTag.value = "";
    popupBox.classList.remove("show");
});

/* Show Notes */
function showNotes() {
    document.querySelectorAll(".note").forEach(n => n.remove());

    notes.forEach((note,id)=>{
        let li = `
        <li class="note">
          <div>
            <p>${note.title}</p>
            <span>${note.description}</span>
          </div>

          <div class="bottom-content">
            <span>${note.date}</span>
            <div>
              <i onclick="editNote(${id})" class="uil uil-edit"></i>
              <i onclick="deleteNote(${id})" class="uil uil-trash"></i>
            </div>
          </div>
        </li>`;

        addBox.insertAdjacentHTML("afterend", li);
    });
}
showNotes();

/* Add Note */
addBtn.addEventListener("click", e=>{
    e.preventDefault();

    let title = titleTag.value.trim();
    let description = descTag.value.trim();

    if(!title && !description) return;

    let date = new Date();
    let note = {
        title,
        description,
        date: `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`
    };

    if(isUpdate){
        notes[updateId] = note;
        isUpdate = false;
    }else{
        notes.push(note);
    }

    localStorage.setItem("notes", JSON.stringify(notes));
    showNotes();
    closeIcon.click();
});

/* Delete */
function deleteNote(id){
    if(confirm("Delete this note?")){
        notes.splice(id,1);
        localStorage.setItem("notes", JSON.stringify(notes));
        showNotes();
    }
}

/* Edit */
function editNote(id){
    let note = notes[id];
    titleTag.value = note.title;
    descTag.value = note.description;

    updateId = id;
    isUpdate = true;

    popupTitle.innerText = "Edit Note";
    addBtn.innerText = "Update";

    popupBox.classList.add("show");
}