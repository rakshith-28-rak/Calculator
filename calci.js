let button = document.querySelector(".btn")
let input = document.querySelector("input")

function addvalue(para){
    input.value += para;
}

function clearAll(){
    input.value="";
}

function delone(){
    input.value = input.value.slice(0,input.value.length - 1);
}

function ans(){
    input.value = eval(input.value); 
   
}