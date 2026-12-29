const pi = Math.PI;

export const entrances = [
  { id: 'p0', name: 'Itnig Spaces · Pujades 94', x: 1997.55, z: -1031.72, yaw: pi },
  { id: 'garden', name: 'Itnig · The Garden', x: 1976.3, z: -1022.1, yaw: pi * .75 },
  { id: 'coworking', name: 'Itnig · Pujades 69', x: 1996, z: -1079.55, yaw: 0 },
  { id: 'cafe', name: 'Itnig Café · Pujades 100', x: 2019.78, z: -1055.3, yaw: pi / 2 },
  { id: 'c0', name: 'Factorial · Illacuna', x: 2436.42, z: -1563.03, yaw: pi * .25 },
];

export function pavement({x, z, yaw}) {
  return [x - 1.65 * Math.sin(yaw), z + 1.65 * Math.cos(yaw)];
}

const street = 'street', lift = 'lift';
const upstairs = [13.35, 25.35, 0, lift, 'Lift', .85];
export const doors = {
  p0: [[8.3, 5.86, .75*pi, street, 'Pujades', 2.92], [14.55, 6.78, pi, 'p1', 'P1 · Offices'], [18.55, 36.69, 0, 'studio', 'Podcast']],
  p1: [[13.32, 11.5, pi, 'p0', 'P0 · Reception']],
  studio: [[4.5, 7.9, 0, 'p0', 'Reception']],
  garden: [[.04, 3.8, pi/2, street, 'Pujades']],
  coworking: [[11.7, 17.96, 0, street, 'Pujades', .64]],
  cafe: [[6.1, 8.95, 0, street, 'Pujades'], [12.95, 3.4, -pi/2, 'flex', 'Flexroom']],
  flex: [[.05, 9.8, pi/2, 'cafe', 'Itnig Café']],
  c0: [[3.5, 36.05, 0, street, 'Llacuna', .5], [14, 30.53, pi, lift, 'Lift']],
  c1: [upstairs], c2: [upstairs], c3: [upstairs], c4: [upstairs],
  a: [[23, 10.75, 0, lift, 'Lift']],
};

export const directory = {
  c0: 'C · Lobby and street', c1: 'C1 · Town hall', c2: 'C2 · Terrace',
  c3: 'C3 · Team floor', c4: 'C4 · Quiet floor', a: 'A · Offices',
};
