let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newgamebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg")
let count = 0;

let turn0 = true;
const winpattern =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetgame =() =>{
    turn0 = true;
    enableboxes();
    msgcontainer.classList.add("hide");
}


boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        count++;
       console.log(count);
        if(turn0){
            box.innerText ="o";
            turn0=false;
        }else{
            box.innerText="x";
            turn0=true;
        }
        box.disabled=true;
        checkwinner();
    })
})

const disableboxes = ()=>{
for(box of boxes){
    box.disabled =true;
}};
const enableboxes = ()=>{
for(box of boxes){
    box.disabled =false;
    box.innerText ="";
}
}

const showwinner =(winner)=>{
msg.innerText=`Congratulations ,Winner is ${winner}`;
msgcontainer.classList.remove("hide");
disableboxes();
}
const showdraw = ()=>{
    msg.innerText= "Match is Draw";
    msgcontainer.classList.remove("hide");

}

const checkwinner = ()=>{
    for(let pattern of winpattern){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val!= "" && pos3val!=""){
            if(pos1val === pos2val && pos2val ===pos3val){
                showwinner(pos1val);
            }
          
        }
    }
    if(count === 9 ){
                showdraw();
            }
}

reset.addEventListener("click",resetgame);
newgamebtn.addEventListener("click",resetgame);











