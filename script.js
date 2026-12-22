function addBook() {
    let bookName = document.getElementById("bookName").value.trim();
    let author = document.getElementById("author").value.trim();

    if (bookName === "" || author === "") {
        alert("Please enter all details");
        return;
    }

    let li = document.createElement("li");

    let bookDetails = document.createElement("span");
    bookDetails.textContent = bookName + " - " + author + " ";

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
            bookDetails.textContent = newName + " - " + newAuthor + " ";
        }
    };

    li.appendChild(bookDetails);
    li.appendChild(deleteButton);
    li.appendChild(editButton);

    document.getElementById("bookList").appendChild(li);

    document.getElementById("bookName").value = "";
    document.getElementById("author").value = "";
}
function searchBook() {
    let input = document.getElementById("searchInput").value.toLowerCase().trim();

    let books = document.querySelectorAll("#bookList li");

    books.forEach(function(book) {
        let bookName = book.querySelector("span").textContent.toLowerCase();

        if (bookName.includes(input)) {
            book.style.display = "list-item";
        } else {
            book.style.display = "none";
        }
    });
}

