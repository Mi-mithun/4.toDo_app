const inputbox = document.querySelector(".input-box");
const listcontainer = document.querySelector(".list-container");


function addTask(){
    if(inputbox.value === ''){
        alert("You Must Write Somthing!")
    } else{
        let li = document.createElement("li");
        li.innerHTML = inputbox.value;
        listcontainer.appendChild(li)

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        span.classList.add('close');

    }
    inputbox.value = "";
    saveData()
}

listcontainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData()
        
    }else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData()
    }
},false)
  
function saveData(){
    localStorage.setItem("data", listcontainer.innerHTML);
}
function showData(){
    const data = localStorage.getItem("data");
    if(data){
        listcontainer.innerHTML = data;
    }
}
showData()