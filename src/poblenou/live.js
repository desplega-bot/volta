import { Vector3 } from 'three';
import './live.css';
import { audience } from './audience.js';
import { panel, mark } from './studio.js';
import { endings, rounds, speakers } from './pitch.js';

const quit = { text:'Leave the mic', quit:true };
const reactions = ['weak','fair','great'];

export class LivePitch {
  constructor(visit) {
    this.visit = visit;
    this.f = visit.foot;
    this.room = visit.room;
    this.sound = visit.G.sound;
    this.actors = {};
    this.clips = new Map();
    this.cheer = 0;
    this.audience = audience(visit);
    this.load();
  }

  async load() {
    try {
      const {makeActor} = await import('./presenters.js');
      for (const role of Object.keys(panel)) {
        if (this.closed) return;
        const actor = await makeActor(role,this.visit.G.renderer);
        if (this.closed) { actor.dispose(); return; }
        this.actors[role] = actor;
        this.room.root.add(actor.root);
        actor.look = this.point(mark[0],1.6,mark[1]);
        actor.settle(.6);
      }
    } catch (error) {
      if (!this.closed) console.error('Loading the Itnig stage',error);
    }
  }

  point(x,y,z) {
    const floor = this.room.floors, [a,b] = floor.out(x,z);
    return new Vector3(a,floor.fy+y,b);
  }

  near() {
    const m = this.point(mark[0],0,mark[1]);
    return Math.hypot(m.x-this.f.pos.x,m.z-this.f.pos.z)<2.05;
  }

  start() {
    const f = this.f, spot = this.point(mark[0],0,mark[1]);
    this.before = [f.pos.x,f.pos.z,f.y,f.yaw];
    f.land(this.room.floors,spot.x,spot.z,spot.y,this.room.floors.fa+Math.PI/2);
    this.visit.G.walk.head = f.yaw;
    f.blend = null;
    f.ask.root.classList.add('on-air');
    this.sound.start();
    this.score = 0;
    this.question(0);
  }

  cut(role) {
    const f = this.f, tall = innerWidth<=innerHeight;
    this.role = role;
    this.aspect = innerWidth/innerHeight;
    const shot = (from,at,fov) => {
      const relative = p => { p.y -= f.lift; return p.toArray(); };
      this.shot = f.shot = {from:relative(from),at:relative(at),fov};
    };
    if (role==='audience') {
      shot(this.point(27.27,2.44,6.9),this.point(21.3,tall?.38:1.28,tall?6.9:5.4),tall?76:49);
      return;
    }
    const {x,z,y,yaw} = panel[role], eye = role==='berta'?1.6:y+1.28;
    const d = tall?1.41:1.32, sx = Math.sin(yaw), sz = -Math.cos(yaw);
    const shift = tall ? 0 : Math.min(.32,this.aspect*.16);
    shot(this.point(x+sx*d,eye+.04,z+sz*d),this.point(x+sz*shift,eye-(tall?.32:.08),z-sx*shift),tall?48:36);
  }

  clip(id) {
    const c = this.sound.c;
    if (!c) return null;
    if (!this.clips.has(id)) {
      const audio = fetch(`./data/voices/itnig/${id}.mp3`)
        .then(r=>r.ok?r.arrayBuffer():Promise.reject())
        .then(bytes=>c.decodeAudioData(bytes)).catch(()=>null);
      this.clips.set(id,audio);
    }
    return this.clips.get(id);
  }

  hush() {
    this.source?.stop();
    this.applause?.stop();
    this.applause = this.source = null;
    for (const actor of Object.values(this.actors)) actor.hush();
  }

  async speak(card,role,id) {
    const buffer = await this.clip(id);
    if (this.closed || this.f.ask.now!==card || this.card!==card) return;
    const seconds = buffer?.duration ?? card.text.split(' ').length/2.7;
    if (buffer && this.sound.m) {
      const src = this.source = this.sound.c.createBufferSource();
      src.buffer = buffer;
      src.connect(this.sound.m.ui);
      src.start();
    }
    for (const [name,actor] of Object.entries(this.actors)) {
      if (name===role) {
        actor.do('talk');
        actor.speak(card.text,seconds);
      } else actor.listen(seconds);
    }
  }

  show(role,id,title,text,small,options) {
    this.hush();
    this.cut(role);
    const who = `● LIVE   /   itnig   ·   ${speakers[role]}`;
    this.card = {chat:true,who,title,text,small,options:[...options,quit]};
    this.f.ask.show(this.card);
    this.speak(this.card,role,id);
  }

  question(i) {
    const {question,answers} = rounds[i];
    const note = i===0 ? 'Scripted pitch · Stock AI voices' : '';
    this.show('berta',`question-${i}`,`Molla  ·  ${i+1} / ${rounds.length}`,question,note,answers.map(([text],j)=>({text,go:()=>this.answer(i,j)})));
    answers.forEach((_,j)=>this.clip(`reply-${i}-${j}`));
  }

  answer(i,j) {
    const {host,answers} = rounds[i], [,points,text,translation] = answers[j];
    this.score += points;
    const more = i+1<rounds.length;
    this.show(host,`reply-${i}-${j}`,'',text,translation,[{text:more?'Next question':'Hear the verdict',go:()=>more?this.question(i+1):this.verdict()}]);
    for (const actor of Object.values(this.actors)) actor.react(reactions[points]);
    this.cheer = points*.45;
  }

  verdict() {
    const n = this.score>=6?2:this.score>=3?1:0;
    const [role,text,translation] = endings[n];
    this.show(role,`closing-${n}`,['Try another pitch','A second meeting','Two introductions'][n]+`  ·  ${this.score}/8`,text,translation,[
      {text:'Pitch again',go:()=>{ this.score=0; this.question(0); }},
    ]);
    this.cut('audience');
    this.cheer = 2.4;
    this.applause = this.audience?.applaud();
  }

  stop() {
    this.hush();
    const f = this.f;
    f.ask.root.classList.remove('on-air');
    if (this.card && f.ask.now===this.card) f.ask.close();
    if (this.shot && f.shot===this.shot) f.shot = null;
    if (this.before && f.floor===this.room.floors) {
      f.land(f.floor,...this.before);
      this.visit.G.walk.head = f.yaw;
    }
    this.card = this.shot = this.before = null;
  }

  draw(camera,dt) {
    if (this.card && this.f.ask.now!==this.card) this.stop();
    if (this.card && this.aspect!==innerWidth/innerHeight) this.cut(this.role);
    this.cheer = Math.max(0,this.cheer-dt);
    this.audience?.draw(camera,dt,this.cheer);
    for (const actor of Object.values(this.actors)) {
      actor.far(camera.position.distanceTo(actor.headAt()));
      actor.update(dt);
    }
  }

  dispose() {
    this.closed = true;
    this.stop();
    this.audience?.leave();
    for (const actor of Object.values(this.actors)) actor.dispose();
    this.clips.clear();
  }
}
