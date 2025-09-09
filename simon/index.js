let gameSeq = [];
let userSeq = [];
let GameLevel;
let bodyBG = document.querySelector("body")
// let newGameSeq ;
// let newUserseq ;

let level = 0;

let h3 = document.querySelector("h3")

btns = ["color1" ,"color2" ,"color3" ,"color4"  ]

let started = false;
// game start keypress
document.addEventListener("keydown" , function(){
    if(started == false){
        started = true;
        console.log("game is start");

        levelup();
    }
    console.log("press");
    
})

// level up
function levelup (){
    level++;
    h3.innerText = `level ${level}`
   GameLevel = level;

    let indx = Math.floor(Math.random()*4);
    let randomColor =  btns[indx];
    let randbtn = document.querySelector(`.${randomColor}`);
    color(randbtn);
 console.log(randomColor)
  gameSeq.push(randomColor);
}
// flash
function color(btns){
    btns.classList.add("flash");
    setTimeout(function(){
       btns.classList.remove("flash") 
    },300)    
}

// select all box and click 
let allBtns = document.querySelectorAll(".divBox");
for(let btns of allBtns){
    btns.addEventListener("click" , function(event){
        console.dir(event.currentTarget.classList[1]);
        userSeq.push(event.currentTarget.classList[1]
);
        comparision();
    })
    
}

 function comparision() {
     let idx = userSeq.length - 1;

        if(gameSeq[idx] !== userSeq[idx]){
       console.log("chud gaye");
       reset();
       return;
    }
    if(userSeq.length === gameSeq.length){
        console.log("bhai chl gya");
        userSeq = [];
        levelup();
    }
}

function reset(){
    bodyBG.classList.add("youLoss");
    h3.innerText = `Game Over at Level ${GameLevel}`;

setTimeout(function(){
    bodyBG.classList.remove("youLoss")
    h3.innerText = `Press any key to Restart`
},500);

    gameSeq = [];
    userSeq = [];
    level = 0;
    started = false;
}