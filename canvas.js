$(document).ready(function(){
var canvas = document.getElementById("canvas");
var c = canvas.getContext('2d');

canvas.width = innerWidth
canvas.height = innerHeight

const colori = ['#2185C5', '#7ECEFD', '#FFF6E5', '#FF7F66']


addEventListener('resize', () => {
  canvas.width = innerWidth
  canvas.height = innerHeight

  init()
})
var d=false;
$(document).on("mousedown",function(){
    d=true;
})

$(document).on("mouseup",function(){
    d=false;;
})
// oggetto
class Particella{
  constructor(x, y, radius, color) {
    this.x = x
    this.y = y
    this.radius = radius
    this.color = color
  }

  draw() {
    c.beginPath()
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false)
    c.shadowColor=this.color;
    c.shadowBlur=15;
    c.fillStyle = this.color
    c.fill()
    c.closePath()
  }

  update() {
    this.draw()
  }
}
$("#logo").on("click", function(e) {
    e.preventDefault();
  });

var p
function init() {
  p = []

  for (var i = 0; i < 1500; i++) {
    var canvasWidth = canvas.width + 1000
    var canvasHeight = canvas.height + 2000
    var x=Math.random()*canvasWidth-canvasWidth/2;
    var y=Math.random()*canvasHeight-canvasHeight/2;
    var r=Math.random()*4;

    p.push(new Particella(x,y,r,colori[Math.floor(Math.random()*colori.length)]))
  }

  console.log(p)
}

var radianti=0;
let a=1;
// Animation Loop
function animate() {
  requestAnimationFrame(animate)
  c.fillStyle=`rgba(10,10,10,${a})`
  
  c.fillRect(0, 0, canvas.width, canvas.height)
  
  c.save()
  c.translate(canvas.width/2, canvas.height/2);
  c.rotate(radianti)
  p.forEach( e=> {
    e.update();
  });   
  c.restore();
  radianti+=0.002;
  if(d && a>0.03){
    a-=0.01
  }
  else if(!d && a<=1){
    a+=0.01
  }

}

init()
animate()


})
