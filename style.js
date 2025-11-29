

function makeBubble() {
    let clutter = ""

    for (let i = 1; i <= 168; i++) {
        let num = Math.floor(Math.random() * 20) + 1
        clutter = clutter + `<div class="bubble">${num}</div>`
    }

    document.querySelector(".pbtm").innerHTML = clutter

}

makeBubble()

let timer = 60;
function runTimer() {

    let my =setInterval(function () {
        if(timer>0){
           timer--;
           document.querySelector(".timervalue").innerHTML=timer;
       }
       else{
        clearInterval(my)
        document.querySelector(".pbtm").innerHTML=`<div class="over">Game is Over....</div><div class="result">your score is ${score}</div><div class="restart">Restart</div>`
        document.querySelector(".hit").textContent="0"
        document.querySelector(".scoreval").textContent="0"
        Restart()
       }
    }, 1000)
    
}

runTimer()

let hitrn;
function getNewHit(){
     hitrn = Math.floor(Math.random() *20) + 1
     document.querySelector(".hit").textContent=hitrn
}
getNewHit()


let score=0
function incScore(){
    score =score+10
    document.querySelector(".scoreval").textContent=score
}

document.querySelector(".pbtm").addEventListener("click", function(e){
      let clickNumber=Number(e.target.textContent)
      if(clickNumber===hitrn){
        incScore()
        getNewHit()
        makeBubble()
      }
})   


function Restart(){
document.querySelector(".restart").addEventListener("click", function(){
        document.querySelector(".timervalue").textContent="60"
            makeBubble()
            timer=60;
            runTimer()
            getNewHit()
        })

}

Restart()





































// let bx=document.querySelectorAll(".bubble")

      
// bx.forEach(element => {
//     element.addEventListener("click", function() {
//     console.log(element);
    
        
//     })
    
// });