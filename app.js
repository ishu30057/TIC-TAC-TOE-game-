let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector("#new-btn");
let msgcontain = document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO = true;

const winpatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetgame = () =>{
    turnO=true;
    enableboxes();
    msgcontain.classList.add("hide");
} 

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(turnO){
            box.innerText="O";
            turnO= false;
            box.style.color="blue";
        } else{
            box.innerText="X";
            turnO= true;
            
        }
        box.disabled=true;
        checkwinner();
    });
});


const disableboxes = ()=> {
    for(let box of boxes){
        box.disabled=true;
    }
}


const enableboxes = ()=> {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}



const showwinner = (winner) =>{
      msg.innerText=`Congratulations , Winner is ${winner}`;
      msgcontain.classList.remove("hide");
      disableboxes();
}


const checkwinner = () => {
    for(let pattern of winpatterns){
            let post1val = boxes[pattern[0]].innerText;
            let post2val = boxes[pattern[1]].innerText;
            let post3val = boxes[pattern[2]].innerText;
            if(post1val!="" && post1val!="" && post2val != ""){
                    if(post1val == post2val && post2val == post3val){
                        showwinner(post1val);
                    }
            }
    }    
};

newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);

