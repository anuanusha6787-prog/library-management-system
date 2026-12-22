function addBook() {
    let bookName = document.getElementById("bookName").value;
    let author = document.getElementById("author").value;

    if (bookName === "" || author === "") {
        alert("Please enter all details");
        return;
    }

    let li = document.createElement("li");
    li.textContent = bookName + " - " + author + " ";

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.onclick = function() {
        li.remove();
    };

    let editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.onclick = function() {
        let newName = prompt("Enter new book name:");
        let newAuthor = prompt("Enter new author name:");

        if (newName && newAuthor) {
            li.firstChild.textContent = newName + " - " + newAuthor + " ";
        }
    };

    li.appendChild(deleteButton);
    li.appendChild(editButton);

    document.getElementById("bookList").appendChild(li);

    document.getElementById("bookName").value = "";
    document.getElementById("author").value = "";
}

function searchBook() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let books = document.querySelectorAll("#bookList li");

    books.forEach(book => {
        let bookText = book.firstChild.textContent.toLowerCase();
        if (bookText.includes(input)) {
            book.style.display = "";
        } else {
            book.style.display = "none";
        }
    });
}
 
        

