import { Color } from 'three';
import { U } from '../data.js';
import { H } from '../land.js';
import { Stage } from '../inside/stage.js';
import { directory, entrances, pavement } from './doors.js';
import { Kit, dispose } from './kit.js';

const distance = (p,x,z) => Math.hypot(p.x-x,p.z-z);
const title = room => directory[room.id] ?? room.plan.name;

function front(door, y) {
  const k = new Kit(), red = door.id === 'c0', accent = red ? 0xf32a56 : 0xf6b92b;
  if (door.id === 'p0') {
    k.box(0,2.89,.12,10.2,.89,.26,0x18332f);
    for (const side of [-1,1]) {
      k.box(side*3.13,1.23,.13,3.72,2.46,.21,0x26373c);
      for (let i=0; i<4; i++) {
        const x = side*(1.75+i*.93);
        k.box(x,1.33,.246,.86,2.2,.025,0x456367);
        k.box(x,1.1,.268,.86,.06,.02,accent,'light');
      }
      k.sign(side>0?'coworking':'itnig',side*3.31,2.92,.261,2.32,.48);
    }
  }
  k.box(0,1.34,.1,2.52,2.68,.22,0x26373c);
  for (const side of [-1,1]) {
    k.box(side*.59,1.35,.22,1.13,2.43,.04,0x506365);
    k.box(side*1.23,1.33,.25,.085,2.66,.08,accent,'light');
    k.box(side*.1,1.16,.33,.045,.58,.075,0xe2d6c3);
  }
  k.box(0,2.93,.16,3.54,.68,.44,0x202827);
  k.sign(door.name,0,2.93,.39,3.4,.56,'#ffffff',red ? '#d21b45' : '#18332f');
  k.box(0,2.56,.36,3.27,.045,.11,accent,'light');
  const root = k.finish();
  root.position.set(door.x,y,door.z);
  root.rotation.y = -door.yaw;
  return root;
}

function floorMap(room) {
  const f = room.floors;
  return {
    names: room.doors.map(([a,b,,,text]) => {
      const [x,z] = f.out(a,b);
      return { x,z,text,turn:f.fa };
    }),
    draw(g, x, z, k, cx, cy, w, h, night) {
      g.setTransform(1,0,0,1,0,0);
      g.fillStyle = night ? '#222931' : '#c7dad6';
      g.fillRect(0,0,w,h);
      g.setTransform(k,0,0,k,cx-x*k,cy-z*k);
      g.beginPath();
      for (const point of room.border) g.lineTo(...f.out(...point));
      g.closePath();
      g.fillStyle = night ? '#3d4449' : '#fff8ed';
      g.fill();
      g.strokeStyle = night ? '#bcbcaf' : '#757673';
      g.lineWidth = .37;
      g.beginPath();
      for (const l of f.walls) if (l.y1 > f.fy+1) { g.moveTo(l.ax,l.az); g.lineTo(l.bx,l.bz); }
      g.stroke();
      for (const [a,b,,target] of room.doors) {
        const [u,v] = f.out(a,b);
        g.fillStyle = target==='street' ? '#19955b' : '#db6433';
        g.fillRect(u-1,v-1,2,2);
      }
    },
  };
}

export class Poblenou {
  constructor(below) {
    this.b = below;
    this.G = below.G;
    this.foot = below.foot;
    this.foot.more.push(this);
    this.fronts = new Map();
    for (const door of entrances) {
      const [x,z] = pavement(door);
      this.G.gps?.add({id:'poblenou '+door.id, x,z, icon:'door', label:door.name, data:{text:'On foot, press E at the coloured doorway.'}});
    }
  }

  get on() { return !!this.room && this.foot.floor === this.room.floors; }
  get place() { return {street:this.room.id in directory?'Factorial':'Itnig',hood:title(this.room),cross:'',two:true}; }
  get plan2d() { return this.room.map ??= floorMap(this.room); }

  frame() {
    if (this.room && !this.on) this.end();
    for (const door of entrances) {
      const near = distance(this.foot.pos,door.x,door.z)<120;
      let root = this.fronts.get(door);
      if (near && !root) {
        root = front(door,this.ground(door));
        this.b.street.add(root);
        this.fronts.set(door,root);
      }
      if (root) root.visible = near;
    }
  }

  ground(door) {
    const [x,z] = pavement(door);
    return H(x,z) + this.G.streets.height(x,z);
  }

  near() {
    const f = this.foot;
    if (!f.on || f.away) return;
    return entrances.find(d=>distance(f.pos,d.x,d.z)<3.35);
  }

  async enter(door) {
    if (this.busy || this.near()!==door) return;
    this.busy = true;
    const f = this.foot;
    f.glide();
    try {
      this.builder ??= await import('./rooms.js');
      if (this.near()!==door) return;
      if (!this.stage) {
        this.stage = new Stage(this.b);
        this.stage.scene.name = 'Poblenou';
        this.stage.scene.background = new Color(0xb7d9ed);
        this.stage.sky.intensity = 1.15;
        this.stage.sun.intensity = 1.6;
      }
      this.entrance = door;
      this.outsideView = f.view;
      this.go(door.id,'street');
      f.loss.stop();
      const hints = {p0:'Stairs by reception. Find the podcast studio near the rear kitchen.',cafe:'The Flexroom is through the door on the right.',c0:'Turn right past the desk for the lift.'};
      this.G.ui.toast(door.name,hints[door.id] ?? 'Walk in and find a seat.', 'Press E beside a chair or at a marked door.',4000);
    } catch (error) {
      console.error('Entering '+door.name,error);
      this.G.ui.toast(door.name,'Unable to enter. Press E to try again.','',3500);
    } finally { this.busy = false; }
  }

  unload() {
    this.live?.dispose();
    this.live = null;
    if (this.room) dispose(this.room.root);
    this.room = null;
  }

  go(id, from) {
    const room = this.builder.buildRoom(id,this.entrance,this.ground(this.entrance));
    const [x,z,yaw,,,facing = yaw] = room.doors.find(d=>d[3]===from);
    const f = this.foot, floors = room.floors;
    const lobby = id==='p0' && from==='street';
    const [a,b] = lobby ? floors.out(7.7,8.1) : floors.out(x+1.4*Math.sin(yaw),z-1.4*Math.cos(yaw));
    this.unload();
    this.room = room;
    this.stage.scene.add(room.root);
    f.view = 0;
    f.land(floors,a,b,floors.fy,facing+floors.fa);
    f.blend = null;
    f.last = [a,b,f.y];
    this.G.walk.head = f.yaw;
    this.G.bike.look = this.G.bike.camPitch = 0;
    this.b.mode = 'below';
    if (id==='flex') {
      this.live = new this.builder.LivePitch(this);
      this.G.ui.toast('Itnig Podcast · Live','Walk around the audience to the mic in front of the stage.','Press E to pitch your startup.',4500);
    }
    this.G.sound.ping(740,.19,.04);
  }

  leave() {
    const f = this.foot, d = this.entrance;
    f.land(null,...pavement(d),undefined,d.yaw+Math.PI);
    f.last = null;
    this.G.walk.head = f.yaw;
    if (f.left && !f.left.away && !f.left.dock) f.loss.start();
    this.end();
  }

  end() {
    this.foot.view = this.outsideView;
    this.beforeSeat = null;
    this.unload();
  }

  lift() {
    const here = this.room;
    this.foot.ask.show({ title:'Factorial · Illacuna', bell:true, options:[
      ...Object.entries(directory).filter(([id])=>id!==here.id).map(([id,text])=>({text,go:()=>{
        if (this.on && here===this.room) this.go(id,'lift');
      }})),
      {text:'Stay here',quit:true},
    ] });
  }

  sit(seat) {
    const f = this.foot, yaw = this.room.floors.fa + seat.yaw;
    this.beforeSeat = [f.pos.x,f.pos.z];
    f.glide();
    f.pos.set(seat.x+.32*Math.sin(yaw),0,seat.z-.32*Math.cos(yaw));
    f.sat = seat;
    this.G.walk.head = yaw;
    f.play('sit',{ high: seat.high, face:yaw });
    this.G.ui.hint('<kbd class="tap">E</kbd> Stand up');
    f.h = '';
  }

  update() {
    if (!this.on) return;
    const f = this.foot;
    if (f.act?.name==='sit' && (this.G.I.go || this.G.I.hop)) { f.sat = null; f.play('rise'); }
    if (this.beforeSeat && !f.act && !f.sat) {
      f.pos.set(this.beforeSeat[0],0,this.beforeSeat[1]);
      this.beforeSeat = f.shot = null;
      this.G.ui.hint('');
    }
  }

  action() {
    if (!this.on) {
      const d = this.near();
      return d && ['Enter '+d.name,()=>this.enter(d)];
    }
    const f = this.foot, room = this.room;
    if (f.act || f.sat || this.live?.card) return;
    if (this.live?.near()) return ['Pitch live on the Itnig Podcast',()=>this.live.start()];
    for (const [x,z,,target,label] of room.doors) {
      if (distance(f.pos,...room.floors.out(x,z))>2.05) continue;
      if (target==='street') return ['Leave · '+label,()=>this.leave()];
      if (target==='lift') return ['Choose a floor',()=>this.lift()];
      return [label,()=>this.go(target,room.id)];
    }
    let best, range = 1.24;
    for (const seat of room.seats) {
      if (seat.taken) continue;
      const d = distance(f.pos,seat.x,seat.z);
      if (d>=range) continue;
      if (d>.05 && room.floors.room(f.pos.x,f.y+1.22,f.pos.z,(seat.x-f.pos.x)/d,(seat.z-f.pos.z)/d,d)<d) continue;
      best = seat;
      range = d;
    }
    if (best) return ['Sit on the '+best.name,()=>this.sit(best)];
  }

  hint() { const action = this.action(); return action ? '<kbd class="tap">E</kbd> '+action[0] : ''; }
  key(k) {
    if (k!=='use') return false;
    if (this.busy) return true;
    const action = this.action();
    if (!action) return false;
    action[1]();
    return true;
  }

  render(finish,camera,dt) {
    const b = this.b, f = this.foot, scene = this.stage.scene;
    b.mode = 'below'; b.depth = 1; b.open(null); b.above.tick();
    if (b.hero.parent!==scene) scene.add(b.hero);
    if (camera.parent && camera.parent!==scene) scene.add(camera);
    this.stage.follow(f.pos.x,f.y,f.pos.z);
    this.live?.draw(camera,dt);
    const night = U.uNight.value, wet = U.uWet.value;
    finish.paint = (r,s,c)=>{
      b.swap();
      try { r.render(s,c); } finally { b.swap(); }
      U.uNight.value = U.uWet.value = 0;
    };
    try { finish.render(scene,camera,1.1); }
    finally { finish.paint = null; U.uNight.value = night; U.uWet.value = wet; }
  }
}
