function addBook() {
    let bookName = document.getElementById("bookName").value;
    let author = document.getElementById("author").value;

    if (bookName === "" || author === "") {
        alert("Please enter all details");
        return;
    }

    let li = document.createElement("li");
    li.textContent = bookName + " - " + author;
    
    let deleteButton=document.createElement("button");
    deleteButton.textContent="Delete";
    
    deleteButton.addEventListener("click",function(){
        li.remove();
    });
    
    li.appendChild(deleteButton);

    document.getElementById("bookList").appendChild(li);

    document.getElementById("bookName").value = "";
    document.getElementById("author").value = "";
}
