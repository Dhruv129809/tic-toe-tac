let board=["","","","","","","","",""]
let player="X"

const boardDiv=document.getElementById("board")
const status=document.getElementById("status")
const winnerList=document.getElementById("winnerList")

function draw(){

boardDiv.innerHTML=""

board.forEach((c,i)=>{

let cell=document.createElement("div")
cell.className="cell"
cell.innerText=c
cell.onclick=()=>move(i)

boardDiv.appendChild(cell)

})

}

function move(i){

if(board[i]!="") return

document.getElementById("clickSound").play()

board[i]=player

if(check(player)){
status.innerText=player+" wins"

let name=document.getElementById("playerName").value || "Player"

let li=document.createElement("li")
li.innerText=name+" won"
winnerList.appendChild(li)

draw()
return
}

player=player=="X"?"O":"X"

if(document.getElementById("mode").value=="ai" && player=="O"){
aiMove()
}

draw()

}

function aiMove(){

let bestScore=-Infinity
let move

for(let i=0;i<9;i++){

if(board[i]==""){

board[i]="O"

let score=minimax(board,0,false)

board[i]=""

if(score>bestScore){
bestScore=score
move=i
}

}

}

board[move]="O"

player="X"

}

function minimax(board,depth,isMax){

if(check("O")) return 1
if(check("X")) return -1
if(board.every(c=>c!="")) return 0

if(isMax){

let best=-Infinity

for(let i=0;i<9;i++){

if(board[i]==""){

board[i]="O"
best=Math.max(best,minimax(board,depth+1,false))
board[i]=""

}

}

return best

}else{

let best=Infinity

for(let i=0;i<9;i++){

if(board[i]==""){

board[i]="X"
best=Math.min(best,minimax(board,depth+1,true))
board[i]=""

}

}

return best

}

}

function check(p){

let win=[[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]]

return win.some(pattern=>pattern.every(i=>board[i]==p))

}

function restart(){

board=["","","","","","","","",""]
player="X"
status.innerText=""
draw()

}

draw()