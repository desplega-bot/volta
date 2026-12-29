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
    draw(camera,dt,cheer) {
      people.cam = camera;
      for (const guest of people.p) {
        guest.t += dt;
        guest.gaze = -.055 + Math.sin(guest.t*2+guest.seed)*.038 + cheer*Math.sin(guest.t*12)*.15;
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
