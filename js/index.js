var bookmarkName = document.getElementById("BookmarkName");
var bookmarkURL = document.getElementById("BookmarkURL");
var bookmarkList;

console.log(localStorage.getItem("bookmarkList"));

if(localStorage.getItem("bookmarkList") == null){
    bookmarkList =[]
}else{
    bookmarkList = JSON.parse(localStorage.getItem("bookmarkList"));
    console.log(bookmarkList);
    displayBookmark(bookmarkList);
}

function submit(){
    if(validateName() == true){
    if(validateUrl() == true){
    var bookmark = {
        name: bookmarkName.value,
        url: bookmarkURL.value
    }
    bookmarkList.push(bookmark);
    displayBookmark(bookmarkList);
    localStorage.setItem("bookmarkList",JSON.stringify(bookmarkList));
    clearBookmark();
} else {
    alertName.classList.add("d-block");
    alertURL.classList.add("d-block");
}
} else {
    alert('error');
}
}


function validateName(){
    var regex = /^([a-zA-Z]+)$/;
    if(regex.test(bookmarkName.value)==true){
    return true;
    }else{
        return false;
    }
}

function validateUrl(){
    var regex = /^(ftp|http|https):\/\/[^ "]+$/;
    if(regex.test(bookmarkURL.value)==true){
        alertURL.classList.add("d-none");
    return true;
    }else{
        return false;
    }
}

function displayBookmark(list){
    var cartona = ``;
    for(var i=0; i<list.length; i++){
    cartona += `<div class="d-flex align-items-center my-2 p-3" id="bookmarkContent">
    <div class="content_one">
        <h4 class="fw-bold"> ${list[i].name} </h4>
    </div>
    <div class="content_two">
        <a class="btn btn-primary" href="${list[i].url}" target="_blank">visit</a>
        <button onclick="deleteBookmark(${i})" class="btn btn-danger">Delete</button>
    </div>
</div>`
    }
    document.getElementById("bookmarkRes").innerHTML = cartona;
}

function clearBookmark(){
    bookmarkName.value = "";
    bookmarkURL.value = "";
}

function deleteBookmark(index){
    bookmarkList.splice(index,1);
    localStorage.setItem("bookmarkList",JSON.stringify(bookmarkList));
    displayBookmark(bookmarkList);
}