function addBook(){
let bookName=
document.getElementByld("bookname").value;
let author=
document.getElementByld("author").value;

if(bookName===""|| author===""){
alert("please enter all details");
return;
}

let li=document.createElement("li")

li.textContent=bookName+"-"+author;

document.getElementByld("bookList").appendchi
ld(li);
document.getElementByld("bookname").value="";
document.getElementByld("author").value="";
}
