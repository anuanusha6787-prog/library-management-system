function addBook(){
let bookName=
document.getElementByld("bookName").value;
let author=
document.getElementByld("author").value;

if(bookName===""|| author===""){
alert("Please enter all details");
return;
}

let li=document.createElement("li")

li.textContent=bookName+"-"+author;

document.getElementByld("bookList").appendchi
ld(li);
document.getElementByld("bookName").value="";
document.getElementByld("author").value="";
}
