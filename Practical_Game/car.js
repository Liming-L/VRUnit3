class Car{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dx = 0.15;

    this.obj=document.createElement("a-entity");

    this.obj.setAttribute("scale","0.8 0.8 0.8");

    let body=document.createElement("a-box");
    body.setAttribute("width","7");
    body.setAttribute("height","1");
    body.setAttribute("depth","3.5");
    body.setAttribute("position","0 1 0");
    body.setAttribute("color","grey");
    this.obj.append(body);

    let top=document.createElement("a-box");
    top.setAttribute("width","3");
    top.setAttribute("height","1");
    top.setAttribute("depth","3");
    top.setAttribute("position","0 2 0");
    top.setAttribute("color","grey");
    this.obj.append(top);

    let window=document.createElement("a-box");
    window.setAttribute("width","2.001");
    window.setAttribute("height","1.5");
    window.setAttribute("depth","3.001");
    window.setAttribute("position","0 1.5 0");
    window.setAttribute("color","white");
    this.obj.append(window);

    let window1=document.createElement("a-box");
    window1.setAttribute("width","1.18");
    window1.setAttribute("height","0.5");
    window1.setAttribute("depth","2.99");
    window1.setAttribute("position","1.5 1.8 0");
    window1.setAttribute("rotation","0 0 -50");
    window1.setAttribute("color","white");
    this.obj.append(window1);

    let window2=document.createElement("a-box");
    window2.setAttribute("width","1.18");
    window2.setAttribute("height","0.3");
    window2.setAttribute("depth","2.99");
    window2.setAttribute("position","-1.5 1.8 0");
    window2.setAttribute("rotation","0 0 50");
    window2.setAttribute("color","white");
    this.obj.append(window2);

    let mirror1=document.createElement("a-cylinder");
    mirror1.setAttribute("width","0.5");
    mirror1.setAttribute("height","0.45");
    mirror1.setAttribute("depth","0.5");
    mirror1.setAttribute("position","1.15 1.6 -1.6");
    mirror1.setAttribute("radius","0.04");
    mirror1.setAttribute("rotation","90 0 0");
    mirror1.setAttribute("color","grey");
    this.obj.append(mirror1);

    let mirror2=document.createElement("a-cylinder");
    mirror2.setAttribute("width","0.5");
    mirror2.setAttribute("height","0.45");
    mirror2.setAttribute("depth","0.5");
    mirror2.setAttribute("position","1.15 1.6 1.6");
    mirror2.setAttribute("radius","0.04");
    mirror2.setAttribute("rotation","90 0 0");
    mirror2.setAttribute("color","grey");
    this.obj.append(mirror2);

    let mirror3=document.createElement("a-box");
    mirror3.setAttribute("width","0.35");
    mirror3.setAttribute("height","0.5");
    mirror3.setAttribute("depth","0.15");
    mirror3.setAttribute("position","1.15 2.0 -1.8");
    mirror3.setAttribute("rotation","0 90 0");
    mirror3.setAttribute("color","grey");
    this.obj.append(mirror3);

    let mirror4=document.createElement("a-box");
    mirror4.setAttribute("width","0.35");
    mirror4.setAttribute("height","0.5");
    mirror4.setAttribute("depth","0.15");
    mirror4.setAttribute("position","1.15 2.0 1.8");
    mirror4.setAttribute("rotation","0 90 0");
    mirror4.setAttribute("color","grey");
    this.obj.append(mirror4);

    let mirror5=document.createElement("a-box");
    mirror5.setAttribute("width","0.25");
    mirror5.setAttribute("height","0.35");
    mirror5.setAttribute("depth","0.1");
    mirror5.setAttribute("position","1.1 2.0 1.8");
    mirror5.setAttribute("rotation","0 90 0");
    mirror5.setAttribute("color","white");
    this.obj.append(mirror5);

    let mirror6=document.createElement("a-box");
    mirror6.setAttribute("width","0.25");
    mirror6.setAttribute("height","0.35");
    mirror6.setAttribute("depth","0.1");
    mirror6.setAttribute("position","1.1 2.0 -1.8");
    mirror6.setAttribute("rotation","0 90 0");
    mirror6.setAttribute("color","white");
    this.obj.append(mirror6);

    let mirror7=document.createElement("a-cylinder");
    mirror7.setAttribute("width","0.5");
    mirror7.setAttribute("height","0.2");
    mirror7.setAttribute("depth","0.5");
    mirror7.setAttribute("position","1.15 1.7 -1.789");
    mirror7.setAttribute("radius","0.04");
    mirror7.setAttribute("rotation","0 90 0");
    mirror7.setAttribute("color","grey");
    this.obj.append(mirror7);

    let mirror8=document.createElement("a-cylinder");
    mirror8.setAttribute("width","0.5");
    mirror8.setAttribute("height","0.2");
    mirror8.setAttribute("depth","0.5");
    mirror8.setAttribute("position","1.15 1.7 1.789");
    mirror8.setAttribute("radius","0.04");
    mirror8.setAttribute("rotation","0 90 0");
    mirror8.setAttribute("color","grey");
    this.obj.append(mirror8);

    let wheel1=document.createElement("a-torus");
    wheel1.setAttribute("position","2.1 0.5 1.6");
    wheel1.setAttribute("height","0.5");
    wheel1.setAttribute("radius","0.3");
    wheel1.setAttribute("color","black");
    this.obj.append(wheel1);

    let wheel2=document.createElement("a-torus");
    wheel2.setAttribute("position","2.1 0.5 -1.6");
    wheel2.setAttribute("height","0.5");
    wheel2.setAttribute("radius","0.3");
    wheel2.setAttribute("color","black");
    this.obj.append(wheel2);

    let wheel3=document.createElement("a-torus");
    wheel3.setAttribute("position","-2.1 0.5 1.6");
    wheel3.setAttribute("height","0.5");
    wheel3.setAttribute("radius","0.3");
    wheel3.setAttribute("color","black");
    this.obj.append(wheel3);

    let wheel4=document.createElement("a-torus");
    wheel4.setAttribute("position","-2.1 0.5 -1.6");
    wheel4.setAttribute("height","0.5");
    wheel4.setAttribute("radius","0.3");
    wheel4.setAttribute("color","black");
    this.obj.append(wheel4);

    let wheel5=document.createElement("a-torus");
    wheel5.setAttribute("position","-2.1 0.5 -1.6");
    wheel5.setAttribute("height","0.5");
    wheel5.setAttribute("radius","0.2");
    wheel5.setAttribute("color","white");
    this.obj.append(wheel5);

    let wheel6=document.createElement("a-torus");
    wheel6.setAttribute("position","2.1 0.5 1.6");
    wheel6.setAttribute("height","0.5");
    wheel6.setAttribute("radius","0.2");
    wheel6.setAttribute("color","white");
    this.obj.append(wheel6);

    let wheel7=document.createElement("a-torus");
    wheel7.setAttribute("position","2.1 0.5 -1.6");
    wheel7.setAttribute("height","0.5");
    wheel7.setAttribute("radius","0.2");
    wheel7.setAttribute("color","white");
    this.obj.append(wheel7);

    let wheel8=document.createElement("a-torus");
    wheel8.setAttribute("position","-2.1 0.5 1.6");
    wheel8.setAttribute("height","0.5");
    wheel8.setAttribute("radius","0.2");
    wheel8.setAttribute("color","white");
    this.obj.append(wheel8);

    let light1=document.createElement("a-sphere");
    light1.setAttribute("width","0.15");
    light1.setAttribute("height","0.4");
    light1.setAttribute("depth","0.9");
    light1.setAttribute("radius","0.15");
    light1.setAttribute("rotation","0 90 0");
    light1.setAttribute("position","3.5 1.3 1.1");
    light1.setAttribute("color","white");
    this.obj.append(light1);

    let light2=document.createElement("a-sphere");
    light2.setAttribute("width","0.15");
    light2.setAttribute("height","0.4");
    light2.setAttribute("depth","0.9");
    light2.setAttribute("radius","0.15");
    light2.setAttribute("rotation","0 90 0");
    light2.setAttribute("position","3.5 1.3 -1.1");
    light2.setAttribute("color","white");
    this.obj.append(light2);

    let light3=document.createElement("a-sphere");
    light3.setAttribute("width","0.15");
    light3.setAttribute("height","0.4");
    light3.setAttribute("depth","0.9");
    light3.setAttribute("radius","0.15");
    light3.setAttribute("rotation","0 90 0");
    light3.setAttribute("position","3.5 1.3 1.5");
    light3.setAttribute("color","white");
    this.obj.append(light3);

    let light4=document.createElement("a-sphere");
    light4.setAttribute("width","0.15");
    light4.setAttribute("height","0.4");
    light4.setAttribute("depth","0.9");
    light4.setAttribute("radius","0.15");
    light4.setAttribute("rotation","0 90 0");
    light4.setAttribute("position","3.5 1.3 -1.5");
    light4.setAttribute("color","white");
    this.obj.append(light4);

    let orange1=document.createElement("a-box");
    orange1.setAttribute("width","0.15");
    orange1.setAttribute("height","0.15");
    orange1.setAttribute("depth","0.6");
    orange1.setAttribute("position","3.5 1.05 1.3");
    orange1.setAttribute("color","orange");
    this.obj.append(orange1);

    let orange2=document.createElement("a-box");
    orange2.setAttribute("width","0.15");
    orange2.setAttribute("height","0.15");
    orange2.setAttribute("depth","0.6");
    orange2.setAttribute("position","3.5 1.05 -1.3");
    orange2.setAttribute("color","orange");
    this.obj.append(orange2);

    let silver1=document.createElement("a-box");
    silver1.setAttribute("width","0.15");
    silver1.setAttribute("height","0.005");
    silver1.setAttribute("depth","0.8");
    silver1.setAttribute("position","3.5 0.9 -1.3");
    silver1.setAttribute("color","silver");
    this.obj.append(silver1);

    let silver2=document.createElement("a-box");
    silver2.setAttribute("width","0.15");
    silver2.setAttribute("height","0.005");
    silver2.setAttribute("depth","0.8");
    silver2.setAttribute("position","3.5 0.9 1.3");
    silver2.setAttribute("color","silver");
    this.obj.append(silver2);

    let black1=document.createElement("a-box");
    black1.setAttribute("width","0.15");
    black1.setAttribute("height","0.25");
    black1.setAttribute("depth","0.65");
    black1.setAttribute("position","3.5 0.7 -1.3");
    black1.setAttribute("color","black");
    this.obj.append(black1);

    let black2=document.createElement("a-box");
    black2.setAttribute("width","0.15");
    black2.setAttribute("height","0.25");
    black2.setAttribute("depth","0.65");
    black2.setAttribute("position","3.5 0.7 1.3");
    black2.setAttribute("color","black");
    this.obj.append(black2);

    let light5=document.createElement("a-sphere");
    light5.setAttribute("width","0.15");
    light5.setAttribute("height","0.4");
    light5.setAttribute("depth","0.9");
    light5.setAttribute("radius","0.125");
    light5.setAttribute("rotation","0 90 0");
    light5.setAttribute("position","3.5 0.7 -1.5");
    light5.setAttribute("color","white");
    this.obj.append(light5);

    let light6=document.createElement("a-sphere");
    light6.setAttribute("width","0.15");
    light6.setAttribute("height","0.4");
    light6.setAttribute("depth","0.9");
    light6.setAttribute("radius","0.125");
    light6.setAttribute("rotation","0 90 0");
    light6.setAttribute("position","3.5 0.7 1.5");
    light6.setAttribute("color","white");
    this.obj.append(light6);

    let plate1=document.createElement("a-box");
    plate1.setAttribute("width","0.05");
    plate1.setAttribute("height","0.225");
    plate1.setAttribute("depth","1.2");
    plate1.setAttribute("position","3.5 0.7 0");
    plate1.setAttribute("src","Plate.png");
    this.obj.append(plate1);

    let plate2=document.createElement("a-box");
    plate2.setAttribute("width","0.05");
    plate2.setAttribute("height","0.225");
    plate2.setAttribute("depth","1.2");
    plate2.setAttribute("position","-3.5 0.7 0");
    plate2.setAttribute("src","Plate.png");
    this.obj.append(plate2);

    let red1=document.createElement("a-box");
    red1.setAttribute("width","0.15");
    red1.setAttribute("height","0.4");
    red1.setAttribute("depth","0.4");
    red1.setAttribute("rotation","90 0 0");
    red1.setAttribute("position","-3.5 1.2 0.9");
    red1.setAttribute("color","red");
    this.obj.append(red1);

    let red2=document.createElement("a-box");
    red2.setAttribute("width","0.15");
    red2.setAttribute("height","0.4");
    red2.setAttribute("depth","0.4");
    red2.setAttribute("rotation","90 0 0");
    red2.setAttribute("position","-3.5 1.2 -0.9");
    red2.setAttribute("color","red");
    this.obj.append(red2);

    let yellow1=document.createElement("a-box");
    yellow1.setAttribute("width","0.15");
    yellow1.setAttribute("height","0.4");
    yellow1.setAttribute("depth","0.4");
    yellow1.setAttribute("rotation","90 0 0");
    yellow1.setAttribute("position","-3.5 1.2 1.4");
    yellow1.setAttribute("color","yellow");
    this.obj.append(yellow1);

    let yellow2=document.createElement("a-box");
    yellow2.setAttribute("width","0.15");
    yellow2.setAttribute("height","0.4");
    yellow2.setAttribute("depth","0.4");
    yellow2.setAttribute("rotation","90 0 0");
    yellow2.setAttribute("position","-3.5 1.2 -1.4");
    yellow2.setAttribute("color","yellow");
    this.obj.append(yellow2);

    let badge=document.createElement("a-box");
    badge.setAttribute("width","0.05");
    badge.setAttribute("height","0.15");
    badge.setAttribute("depth","1.0");
    badge.setAttribute("position","-3.5 1.25 0");
    badge.setAttribute("src","Badge.png");
    this.obj.append(badge);

    let grill=document.createElement("a-box");
    grill.setAttribute("width","0.05");
    grill.setAttribute("height","0.6");
    grill.setAttribute("depth","1.55");
    grill.setAttribute("position","3.5 1.15 0");
    grill.setAttribute("color","silver");
    grill.setAttribute("src","Grill.png");
    this.obj.append(grill);

    let exhaust1=document.createElement("a-cylinder");
    exhaust1.setAttribute("width","0.15");
    exhaust1.setAttribute("height","0.8");
    exhaust1.setAttribute("depth","0.4");
    exhaust1.setAttribute("radius","0.1");
    exhaust1.setAttribute("rotation","0 0 90");
    exhaust1.setAttribute("position","-3.2 0.42 -0.7");
    exhaust1.setAttribute("color","black");
    this.obj.append(exhaust1);

    let exhaust2=document.createElement("a-cylinder");
    exhaust2.setAttribute("width","0.15");
    exhaust2.setAttribute("height","0.8");
    exhaust2.setAttribute("depth","0.4");
    exhaust2.setAttribute("radius","0.1");
    exhaust2.setAttribute("rotation","0 0 90");
    exhaust2.setAttribute("position","-3.2 0.42 0.7");
    exhaust2.setAttribute("color","black");
    this.obj.append(exhaust2);

    let bumper=document.createElement("a-box");
    bumper.setAttribute("width","0.05");
    bumper.setAttribute("height","0.25");
    bumper.setAttribute("depth","0.65");
    bumper.setAttribute("rotation","-19 0 0");
    bumper.setAttribute("position","-3.5 0.75 1.19");
    bumper.setAttribute("src","Bumper.png");
    this.obj.append(bumper);

    this.obj.setAttribute("position",{
      x:this.x,
      y:this.y,
      z:this.z
    });

    this.obj.setAttribute("class","cars");

    scene.append(this.obj);
  }

  drive(){

    this.x += this.dx;

    if(this.x > 45){
      this.x = -45;
    }

    this.obj.setAttribute("position",{
      x:this.x,
      y:this.y,
      z:this.z
    });
  }
}
