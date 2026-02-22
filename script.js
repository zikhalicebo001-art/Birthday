function startParty(){
    createFireworks(window.innerWidth/2, window.innerHeight/2)
}

function blowCandles(){

    let cake=document.querySelector(".cake")
    cake.innerHTML="🍰"

    let rect=cake.getBoundingClientRect()

    createFireworks(
        rect.left + rect.width/2,
        rect.top + rect.height/2
    )
}

function createFireworks(x, y){

const colors = ["#ffd300","#ff7a00","#ff006e","#00eaff","#ffffff"]

for(let i=0;i<120;i++){

let spark=document.createElement("div")
spark.className="spark"

spark.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)]
spark.style.boxShadow = "0 0 10px white, 0 0 20px currentColor"

document.body.appendChild(spark)

let angle=Math.random()*Math.PI*2
let velocity=Math.random()*300+150

let xMove=Math.cos(angle)*velocity
let yMove=Math.sin(angle)*velocity

spark.style.left=x+"px"
spark.style.top=y+"px"

spark.animate([
{transform:"translate(0,0) scale(1)",opacity:1},
{transform:`translate(${xMove}px,${yMove}px) scale(0.2)`,opacity:0}
],
{
duration:1400,
easing:"ease-out"
})

setTimeout(()=>spark.remove(),1400)

}
}