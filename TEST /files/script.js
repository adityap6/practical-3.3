// THIS IS ALL AI BASED, AND I AM USING IT AS A REFERNCE TO HELP ME SET UP MY MAIN PROJECT


let rnd = (l,u) => Math.random() * (u-l) + l;
let colors = ["red","orange","yellow","lime","cyan","magenta"];
let randomColor = () => colors[Math.floor(rnd(0,colors.length))];
let scene, game, targets = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  game = new Game();

  for(let i = 0; i < 3; i++){
    targets.push(new Target());
  }

  // colorful pillars in the background
  for(let i = 0; i < 9; i++){
    new Pillar(-12 + i*3, colors[i % colors.length]);
  }

  // count every click as a shot (for accuracy)
  window.onclick = ()=>{
    game.shoot();
  }

  // press R to play again
  window.addEventListener("keydown",function(e){
    if(e.key == "r"){
      game.restart();
    }
  })

  loop();
})

function loop(){
  for(let target of targets){
    target.move();
  }
  game.showText();
  window.requestAnimationFrame(loop);
}

// keeps track of score, time and the text on screen
class Game{
  constructor(){
    this.hud = document.getElementById("hud");
    this.reset();
  }
  reset(){
    this.score = 0;
    this.shots = 0;
    this.t = 30;
    this.playing = false;
    this.over = false;
  }
  shoot(){
    if(this.playing){
      this.shots++;
    }
  }
  addPoint(){
    if(!this.playing){
      this.playing = true;
      setTimeout(()=>{ this.countdown(); },1000);
    }
    this.score++;
  }
  countdown(){
    this.t--;
    if(this.t <= 0){
      this.playing = false;
      this.over = true;
    } else {
      setTimeout(()=>{ this.countdown(); },1000);
    }
  }
  restart(){
    if(!this.over){
      return;
    }
    this.reset();
    for(let target of targets){
      target.respawn();
    }
  }
  showText(){
    let accuracy = 100;
    if(this.shots > 0){
      accuracy = Math.round(this.score / this.shots * 100);
    }
    let message = `Time: ${this.t}  Score: ${this.score}  Accuracy: ${accuracy}%`;
    if(this.over){
      message = `Time's up! Score: ${this.score}  Accuracy: ${accuracy}%  (press R)`;
    } else if(!this.playing){
      message = "Click a target to start";
    }
    this.hud.setAttribute("value",message);
  }
}

// one sphere you can shoot
class Target{
  constructor(){
    this.obj = document.createElement("a-sphere");
    this.obj.setAttribute("radius",0.35);
    this.obj.setAttribute("data-raycastable","");

    // turn white while the crosshair is on it
    this.obj.addEventListener("mouseenter",()=>{
      this.obj.setAttribute("color","white");
    })
    this.obj.addEventListener("mouseleave",()=>{
      this.obj.setAttribute("color",this.color);
    })
    this.obj.addEventListener("click",()=>{
      this.hit();
    })

    this.respawn();
    scene.append(this.obj);
  }
  respawn(){
    this.x = rnd(-4,4);
    this.y = rnd(0.5,3.5);
    this.z = rnd(-3,-1);
    this.dx = rnd(-0.01,0.01);
    this.color = randomColor();
    this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
    this.obj.setAttribute("color",this.color);
  }
  hit(){
    if(game.over){
      return;
    }
    game.addPoint();
    this.respawn();
  }
  move(){
    if(!game.playing){
      return;
    }
    this.x += this.dx;
    if(this.x < -4 || this.x > 4){
      this.dx = -this.dx;
    }
    this.obj.object3D.position.x = this.x;
  }
}

// background decoration
class Pillar{
  constructor(x,color){
    this.obj = document.createElement("a-box");
    this.obj.setAttribute("position",{x:x, y:3, z:-10});
    this.obj.setAttribute("height",6);
    this.obj.setAttribute("color",color);
    scene.append(this.obj);
  }
}
