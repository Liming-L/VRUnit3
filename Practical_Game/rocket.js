
class Rocket{
  constructor(){
    this.obj = document.createElement("a-entity");

    let top=document.createElement("a-cone");
    top.setAttribute("radius-top", "0");
    top.setAttribute("radius-bottom", "0.5");
    top.setAttribute("height", "1");
    top.setAttribute("color", "red");
    top.setAttribute("position", "0 0 -2");
    this.obj.append(top);

    let base=document.createElement("a-cylinder");
    base.setAttribute("radius","0.5");
    base.setAttribute("height","2");
    base.setAttribute("src","Danger.jpg");
    base.setAttribute("repeat","2 1");
    base.setAttribute("position","0 -1.5 -2");
    this.obj.append(base);

    let bottom=document.createElement("a-cone");
    bottom.setAttribute("radius-top", "0");
    bottom.setAttribute("radius-bottom", "0.25");
    bottom.setAttribute("height", "2");
    bottom.setAttribute("color", "orange");
    bottom.setAttribute("position", "0 -3.5 -2");
    bottom.setAttribute("rotation", "180 0 0");
    bottom.setAttribute("opacity","0.8");
    this.obj.append(bottom);

    let pos = camera.object3D.position;
    this.obj.setAttribute("position",{x:pos.x,y:pos.y,z:pos.z});
    scene.append(this.obj);

    let theta = camera.object3D.rotation.y + Math.PI;
    let phi = camera.object3D.rotation.x;

    this.obj.setAttribute("rotation",{
      x: 90 - phi * 180 / Math.PI,
      y: theta * 180 / Math.PI,
      z: 0
    });

    let v = 0.1;
    let v_xz = v * Math.cos(phi);

    this.dz = v_xz * Math.cos(theta);
    this.dx = v_xz * Math.sin(theta);
    this.dy = v * Math.sin(phi);
  }

  fly(){
    this.obj.object3D.position.x += this.dx;
    this.obj.object3D.position.y += this.dy;
    this.obj.object3D.position.z += this.dz;
  }
}
