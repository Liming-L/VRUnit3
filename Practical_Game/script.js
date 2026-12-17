
let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, camera, rocket = [], ufo = [], car = [];

let health = 100;
let ammo = 0;
let score = 0;
let time = 0;
let gameOver = false;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");

  rocket = [];
  ufo = [];
  car = [];

  for(let i = 0; i < 8; i++){
    let x = rnd(-30,30);
    let y = rnd(20,30);
    let z = rnd(-30,30);
    let ufos = new UFO(x,y,z);
    ufo.push(ufos);
  }

  let car1 = new Car(-15,0.05,-14);
  let car2 = new Car(10,0.05,14);
  let car3 = new Car(35,0.05,0);

  car.push(car1);
  car.push(car2);
  car.push(car3);

  window.addEventListener("click",function(event){
    if(event.button === 0 && !gameOver){
      rocket.push(new Rocket());
    }
  });

  setInterval(function(){
    if(!gameOver){
      time++;
    }
  },1000);

  setTimeout(loop,100);
})

function loop(){

  if(!gameOver){

    for(let ufos of ufo){
      ufos.invade();
    }

    for(let cars of car){
      cars.drive();

      if(distance(camera,cars.obj) < 4.5 && !cars.hit){

        health -= rnd(10,21);

        if(health < 0){
          health = 0;
        }

        camera.object3D.position.x = 0;
        camera.object3D.position.z = -23;

        cars.hit = true;

        if(health === 0){
          gameOver = true;
        }
      }

      if(distance(camera,cars.obj) > 5){
        cars.hit = false;
      }
    }

    for(let rockets of rocket){
      rockets.fly();
    }
  }

  document.querySelector("#hud").setAttribute("value",
    "Health: " + health +
    "\nAmmo: " + ammo +
    "\nGems: " + score +
    "\nTime: " + time
  );

  if(gameOver){
    document.querySelector("#hud").setAttribute("value",
      "GAME OVER\nHealth: 0\nGems: " + score +
      "\nTime: " + time
    );
  }

  window.requestAnimationFrame(loop);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;

  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));

  return d;
}
