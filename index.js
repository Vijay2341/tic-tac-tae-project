let allcells = document.querySelectorAll(".child")
console.log(allcells)

for (let cell of allcells){
//     
cell.addEventListener("click",(e)=>{
    handleclick(e)

})
}
let CircleTurn = true

function handleclick(e){
    
    console.log(e.target)

    let turn=CircleTurn? "🔴":"🔵"
    e.target.innerHTML=turn;

    if (checkwinner(turn)){
        document.querySelector(".winner").classList.add("show")
        document.querySelector(".winner-message").innerHTML=`${turn} won the game.`
    }
    else if (checkdraw()){
        document.querySelector(".winner").classList.add("show")
        document.querySelector(".winner-message").innerHTML=`Game-Draw`
    }
else{
    CircleTurn=!CircleTurn;

}
   
}

let winCondition=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]


function checkwinner(turn){
    return winCondition.some((innerArray)=>{
        return innerArray.every((cellIndex)=>{
            return allcells[cellIndex].innerHTML==turn
        })
    })

}
let cells=[]

for(let cell of allcells){
    cells.push(cell)
}

function checkdraw(){
    return cells.every((el)=>{
        return el.innerHTML ==  "🔴" || el.innerHTML == "🔵"
    })
}

document.querySelector("#restart").addEventListener("click",()=>{
    window.location.reload()
})