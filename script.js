
let notes = JSON.parse(localStorage.getItem("myNotes")) || [];  

let editId = null;

function saveNote() {

    const title = document.getElementById("noteTitle").value.trim();

    const content = document.getElementById("noteContent").value.trim();

    if (!title || !content) {
        alert("Please enter both a title and note content!");
        return;
    }

    if (editId !== null) {

        const note = notes.find(n => n.id === editId);

        note.title = title;
        note.content = content;
        note.date = new Date().toLocaleString();

        editId = null;

    } else {

        notes.unshift({
            id: Date.now(),
            title: title,
            content: content,
            date: new Date().toLocaleString()
        });

    }

    localStorage.setItem("myNotes", JSON.stringify(notes));

    clearEditor();

    displayNotes();
}

function displayNotes(filter = "") {

    const grid = document.getElementById("notesGrid");

    const empty = document.getElementById("emptyMessage");

    grid.innerHTML = "";

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(filter.toLowerCase()) ||
        note.content.toLowerCase().includes(filter.toLowerCase())
    );

    empty.style.display = filteredNotes.length ? "none" : "block";

    filteredNotes.forEach(note => {

        const card = document.createElement("div");

        card.className = "note";

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const date = document.createElement("small");
        date.textContent = "Last updated: " + note.date;

        const actions = document.createElement("div");
        actions.className = "actions";

        const edit = document.createElement("button");
        edit.className = "edit-btn";
        edit.textContent = "Edit";
        edit.onclick = () => editNote(note.id);

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Delete";
        remove.onclick = () => deleteNote(note.id);

        actions.append(edit, remove);

        card.append(title, content, date, actions);

        grid.appendChild(card);

    });
}

function editNote(id) {

    const note = notes.find(n => n.id === id);

    document.getElementById("noteTitle").value = note.title;

    document.getElementById("noteContent").value = note.content;

    document.getElementById("formTitle").textContent = "Edit Note";

    editId = id;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function deleteNote(id) {

    if (!confirm("Are you sure you want to delete this note?")) {
        return;
    }

    notes = notes.filter(note => note.id !== id);

    localStorage.setItem("myNotes", JSON.stringify(notes));

    displayNotes(document.getElementById("search").value);
}

function clearEditor() {

    document.getElementById("noteTitle").value = "";

    document.getElementById("noteContent").value = "";

    document.getElementById("formTitle").textContent = "Create a New Note";

    editId = null;
}

document.getElementById("search").addEventListener("input", function() {

    displayNotes(this.value);

});

displayNotes();
