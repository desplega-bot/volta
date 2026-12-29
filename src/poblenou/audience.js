import { H } from '../land.js';

const guests = ['student_f','office_man','linen_woman','student_m','mum','dad','polo_man','office_woman','skater'];

/** Borrow the street crowd while the Flexroom is visible. Release its animation rows before returning to the café. */
export function audience(visit) {
  const {room,stage,G} = visit, people = G.traffic.people, crowd = people.crowd;
  if (!crowd || people.lent) return;
  const {p,last,k,cam} = people, {parent,visible} = crowd;
  people.p = [];
  people.lent = true;
  stage.scene.add(crowd);
  crowd.visible = true;
  const places = room.seats.slice(0,room.plan.study.seats.length);
  for (const [i,seat] of places.entries()) {
    if ((i*37)%11 < 3 || people.free.length<=8) continue;
    const {x,z,high} = seat, yaw = room.floors.fa + seat.yaw;
    const id = guests[(i*7+Math.floor(i/9))%guests.length];
    const guest = people.make({ id, x,z,y:room.floors.fy-H(x,z),yaw,mode:'sit',sit:high,how:'inside',home:[x,z,yaw] });
    if (!guest) break;
    guest.has = [];
    guest.R = guest.L = guest.s0.R = guest.s0.L = 'lap';
    seat.taken = true;
  }
  return {
    applaud() {
      const mix = G.sound.m;
      if (!mix) return;
      const c = mix.c, rate = c.sampleRate, buffer = c.createBuffer(1,rate*2.4,rate);
      const data = buffer.getChannelData(0);
      for (let i=0;i<320;i++) {
        const start = Math.floor(Math.random()*rate*2.25);
        const gain = .07*Math.sin(Math.PI*start/data.length);
        let last = 0;
        for (let j=0;j<rate*.086;j++) {
          last = .68*last+.32*(2*Math.random()-1);
          data[start+j] += gain*last*Math.exp(-j/(rate*.014));
        }
      }
      const source = c.createBufferSource();
      source.buffer = buffer;
      source.connect(mix.ui);
      source.start();
      return source;
    },
    draw(camera,dt,cheer) {
      people.cam = camera;
      for (const guest of people.p) {
        guest.t += dt;
        guest.gaze = -.055 + Math.sin(guest.t*2+guest.seed)*.038 + Math.min(1,cheer)*Math.sin(guest.t*12)*.12;
        if (cheer>.12 && guest.seed<8) {
          const spread = .047+.105*Math.abs(Math.sin(guest.t*(10+guest.seed*.4)));
          guest.s0.at = [[-spread,.91,-.32],[spread,.91,-.32]];
        } else guest.s0.at = null;
      }
      people.draw(dt,visit.foot.pos,people.clock || 0);
    },
    leave() {
      for (const guest of people.p) people.free.push(guest.row);
      Object.assign(people,{p,last,k,cam,lent:false});
      parent.add(crowd);
      crowd.visible = visible;
    },
  };
}
