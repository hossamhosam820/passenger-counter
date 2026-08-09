let n=0
let count =document.getElementById("counterr")
let sa =document.getElementById("parag")
function increament(){
        n +=1
    count.textContent=n
}
function save(){
    if(sa.textContent==""){
        sa.textContent="Pervious saving : "
    }
    sa.textContent+=count.textContent+" - "
    count.textContent=n=0
}
