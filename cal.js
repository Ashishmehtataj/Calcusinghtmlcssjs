let input = document.querySelector('.input input')
let btn = document.querySelector('.btn')


function takinginput(val){
    if(input.value == "ERROR"){
        input.value = val;
    }else{
        input.value += val;
    }
}

function clearinput(){
    input.value = ""
}

function backspace(){
    input.value = input.value.slice(0,-1)
}

function calculatevalue(){
    try{
        input.value = eval(input.value)
    }catch{
        input.value = "ERROR"
    }
}