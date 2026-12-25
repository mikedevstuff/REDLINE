/** The Garage's numbers: each with the formula behind it, today's values in it, and what it means in a battle. */
import { Design, EMISSIVITY, ENERGY_TIME, GAMMA, INTAKE_BAR, MARS_G, MAX_PISTON_SPEED, SIGMA, STOCK, Spec, TREADS, T_LIMIT, T_SKY, WEAPONS, WHEELS, costOf, curve, displacement, driveStep, enginePoint, freshDrive, gradeability, knockLimit, massBreakdown, motorPoint, ottoEfficiency, packLimitKw, radiated, redline, shaftPoint, slipFor, specOf, topSpeed, traction, wheelForce } from '../sim/vehicle';
import { PACE, VISION_BASE, pierce, signature } from '../sim/battle';
import { soilFor } from '../sim/terrain';
import { n0 } from './dom';

export const FIRM = soilFor(0.35), SAND = soilFor(0.85);
export interface Fact { id: string; label: string; value: number; show: string; unit: string; better: 1 | -1; tip: string; digits: number }

const tip = (title: string, formula: string, now: string, field: string) =>
  `<b>${title}</b><p><code>${formula}</code></p>${now ? `<p class="dim">${now}</p>` : ''}<p>${field}</p>`;
const sup = (n: string) => `<sup>${n}</sup>`;

/** Heat, use and temperature over one sol's battle of steady driving. */
export function cruise(spec: Spec): { used: number; tempK: number; speed: number } {
  const s = freshDrive(spec);
  let far = 0;
  for (let i = 0; i < 450; i++) {
    driveStep(spec, s, { target: PACE.move, grade: 0, soil: FIRM, dust: 0, cold: 0, radiator: 1 }, 0.1);
    far += s.speed * 0.1;
  }
  return { used: 1 - s.store / spec.store, tempK: s.tempK, speed: far / 45 };
}

export interface Heat { made: number; shed: number; seconds: number }
/** Flat out: heat into the coolant, heat the panels can lose at the limit, and how long until power is cut. */
export function heatOf(d: Design): Heat {
  const spec = specOf(d);
  const peak = spec.table.reduce((a, b) => (b.power > a.power ? b : a));
  const made = (peak.power / Math.max(0.05, peak.eff)) * peak.coolant;
  const shed = radiated(d.radiator, spec.tLimit, 12);
  let t = d.drive === 'methane' ? 390 : 290, s = 0;
  while (t < spec.tLimit && s < 180) {
    t += ((made - radiated(d.radiator, t, 12)) / spec.heatMass) * 1.35 * 0.25;
    s += 0.25;
  }
  return { made, shed, seconds: s };
}

export function factsOf(d: Design): Fact[] {
  const spec = specOf(d), e = d.drive === 'methane', c = cruise(spec), heat = heatOf(d);
  const pk = spec.table.reduce((a, b) => (b.power > a.power ? b : a)), tk = spec.table.reduce((a, b) => (b.torque > a.torque ? b : a));
  const tf = traction(d, spec.mass, FIRM), ts = traction(d, spec.mass, SAND);
  const weight = spec.mass * MARS_G;
  const top = topSpeed(d, FIRM, 0.35), firm = gradeability(d, FIRM), sand = gradeability(d, SAND);
  const sig = signature({ speed: Math.min(c.speed, PACE.move), tempK: c.tempK, radiatorM2: d.radiator, order: 'move', still: false });
  const f1 = wheelForce(spec, 0, 0).force;
  const parts = massBreakdown(d).map((m) => `${m.part} ${n0(m.kg)}`).join(', ');
  const out: [string, string, number, string, 1 | -1, number, string][] = [
    ['mass', 'Mass', spec.mass, 'kg', -1, 0, tip('Mass', 'm = sum of every part', parts, `Weight on Mars is only 38% of Earth's, but every kilo still sinks tires into sand, slows climbs and burns fuel. Heavier rovers do survive a little more damage.`)],
    ['cost', 'Cost', spec.cost, 'parts', -1, 0, tip('Cost', 'parts = drive + gears + armor + radiators + weapon + tread + 26', '', `A base at full power makes around 25 parts a sol. Cheap rovers mean more rovers. The four you start with are charged against your starting parts too.`)],
    ['kw', 'Peak power', spec.peakKw, 'kW', 1, 0, tip('Power', 'P = T &times; 2&pi; &times; rpm / 60', `${n0(pk.torque)} N&middot;m at ${n0(pk.rpm)} rpm`, 'Power is what holds speed on a long climb. Torque gets you moving, power keeps you going.')],
    ['nm', 'Peak torque', spec.peakTorque, 'N&middot;m', 1, 0, e
      ? tip('Torque', 'T = BMEP &times; V / 4&pi;', `${(tk.bmep / 1e5).toFixed(1)} bar &times; ${(displacement(d) * 1000).toFixed(2)} litres / 4&pi;, at ${n0(tk.rpm)} rpm`, 'Twist at the crankshaft. Times the gearing, it is the push at the wheels.')
      : tip('Torque', 'T = P / &omega;, held flat below base speed', `${d.motorKw} kW at 4,500 rpm`, 'A motor gives all its torque from a standstill, so it pulls out of sand that would stall an engine.')],
    ['pw', 'Power to mass', (spec.peakKw * 1000) / spec.mass, 'W/kg', 1, 1, tip('Power to mass', 'P / m', `${n0(spec.peakKw)} kW / ${n0(spec.mass)} kg`, `Climbing a 1 in 3 slope at 10 m/s needs about ${(MARS_G * 10 * 0.316 / 0.93).toFixed(0)} W for every kilo, before sand takes its share.`)],
    ['top', 'On a 35% hill', top * 3.6, 'km/h', 1, 0, tip('Speed it can hold up a 35% hill', 'push(v) = m g sin&theta; + rolling drag', `needs ${n0(spec.mass * MARS_G * 0.33 + tf.drag)} N at the wheels, all the way up`, `On the flat almost anything keeps pace, because there is no air to push through. Hills sort designs out. Move asks for ${n0(PACE.move * 3.6)} km/h and Assault for ${n0(PACE.assault * 3.6)}, a bit more on tall tires, so extra speed here is spare power.`)],
    ['hill', 'Climbs, firm', firm * 100, '% grade', 1, 0, tip('Steepest hill on firm ground', 'push = m g sin&theta; + drag', `first gear gives ${n0(f1)} N, the rover weighs ${n0(weight)} N`, 'Routes are planned around slopes steeper than this, so a weak climber takes the long way. The proving hill is about 35%, from a standing start.')],
    ['sand', 'Climbs, sand', sand * 100, '% grade', 1, 0, tip('Steepest hill on loose sand', 'grip = (A c + W tan&phi;) &times; tread', `grip ${n0(ts.max)} N, sinks ${(ts.sink * 1000).toFixed(0)} mm, drag ${n0(ts.drag)} N`, 'Sand gives way before the engine does. Wider, taller tires spread the load. Near zero means it bogs down in dunes.')],
    ['hot', 'Flat out for', heat.seconds, 's', 1, 0, tip('Time at full power before power is cut', 't = C &Delta;T / (Q made &minus; Q shed)', `makes ${n0(heat.made / 1000)} kW of heat, sheds ${n0(heat.shed / 1000)} kW at the limit`, `Air this thin carries away almost nothing, so heat must be radiated. At ${n0(T_LIMIT[d.drive] - 273)} &deg;C the controller cuts power to 38%, and further if it keeps climbing. A battle lasts 45 s.`)],
    ['range', 'Tank lasts', 1 / Math.max(0.01, c.used), 'sols', 1, 1, tip('Sols of driving on one fill', e ? 'burn = charge &times; V &times; rpm / 120' : 'draw = shaft power / efficiency', `${e ? `${d.fuel} kg of methane with ${d.fuel * 4} kg of oxygen` : `${d.batteryKwh} kWh`}, ${n0(c.used * 100)}% used by 45 s of Move`, 'Rovers refill only beside a supplied site. Below 1, it can run dry in the middle of a battle.')],
    ['hp', 'Health', spec.hp, '', 1, 0, tip('Health', '88 + 0.015 &times; mass', '', 'Damage it can take after armor. Armor decides how much of each hit gets through at all.')],
    ['seen', 'Seen from', VISION_BASE * sig, 'm', -1, 0, tip('Distance it can be picked out while driving', '290 m &times; (0.62 + heat + dust plume)', `radiators at ${n0(c.tempK - 273)} &deg;C, T${sup('4')} glow over ${d.radiator} m${sup('2')}`, 'Big hot radiators shine in the infrared. An electric rover runs cooler and gets closer before it is spotted.')],
  ];
  return out.map(([id, label, value, unit, better, digits, t]) => ({
    id, label, value, unit, better, digits, tip: t,
    show: id === 'hot' && value >= 180 ? 'no limit' : value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }),
  }));
}

/** The radiated part alone, W, at the temperature limit. */
const glowing = (d: Design) => 2 * d.radiator * EMISSIVITY * SIGMA * (specOf(d).tLimit ** 4 - T_SKY ** 4);

/** Plain warnings about a design that will not work well. */
export function warnings(d: Design): string[] {
  const out: string[] = [], spec = specOf(d), h = heatOf(d);
  if (gradeability(d, SAND) < 0.03) out.push('Cannot pull away on loose sand. Shorter gearing, more torque, less mass or bigger tires would fix it.');
  if (gradeability(d, FIRM) < 0.22) out.push('Too weak for the hills. It will take long detours.');
  if (d.drive === 'methane' && d.compression > knockLimit(d) + 0.01) out.push(`Knocking: compression ${d.compression} is over this bore's limit of ${knockLimit(d).toFixed(1)}. Power is lost and heat rises.`);
  if (d.drive === 'electric' && packLimitKw(d) < d.motorKw * 0.98) out.push(`The battery can feed only ${n0(packLimitKw(d))} of the motor's ${d.motorKw} kW.`);
  if (h.seconds < 20) out.push(`Overheats after ${n0(h.seconds)} s flat out, and each battle is 45 s.`);
  if (1 / Math.max(0.01, cruise(spec).used) < 1.1) out.push('Runs dry within one sol of driving.');
  return out;
}

/** Share of a hit that gets through, for the armor table. */
export const through = (d: Design) => Object.values(WEAPONS).map((w) => ({
  name: w.name, front: w.damage * pierce(w.pen, w.indirect ? d.armorSide : d.armorFront), side: w.damage * pierce(w.pen, d.armorSide), full: w.damage,
}));

export const SLIDER_TIP = (d: Design): Record<string, string> => {
  const litres = displacement(d) * 1000;
  return {
    bore: tip('Bore', 'V = &pi;/4 &times; bore&sup2; &times; stroke &times; cylinders', `${litres.toFixed(2)} litres`, 'Wider cylinders burn more fuel per stroke for more torque, and waste less heat into their walls. But the flame has further to go, so the fuel knocks at a lower compression.'),
    stroke: tip('Stroke', 'piston speed = 2 &times; stroke &times; rpm / 60', `redline ${n0(redline(d))} rpm at ${MAX_PISTON_SPEED} m/s`, 'A long stroke adds torque but the piston travels further each turn, so the engine cannot rev as high.'),
    cylinders: tip('Cylinders', 'V = one cylinder &times; how many', `${litres.toFixed(2)} litres`, 'More cylinders, more torque at the same revs. Also more mass, cost, fuel and heat.'),
    compression: tip('Compression ratio', `efficiency = 1 &minus; r${sup('1 &minus; &gamma;')}`, `1 &minus; ${d.compression}${sup((1 - GAMMA).toFixed(2))} = ${(ottoEfficiency(d.compression) * 100).toFixed(1)}%. Knock limit ${knockLimit(d).toFixed(1)}`, 'Squeezing harder gets more work from the same methane and leaves less heat to lose, right up to the knock limit. Past it, the charge explodes instead of burning.'),
    fuel: tip('Methane', 'CH&#8324; + 2 O&#8322; &rarr; CO&#8322; + 2 H&#8322;O', `${d.fuel} kg needs ${d.fuel * 4} kg of oxygen with it`, 'There is no air to breathe here, so the rover carries four times as much oxygen as fuel.'),
    motorKw: tip('Motor size', 'torque = power / base speed', `${n0(motorPoint(d, 1000).torque)} N&middot;m`, 'Strong from a standstill. It also needs a battery big enough to feed it.'),
    batteryKwh: tip('Battery', 'most power = 2.2 &times; capacity', `${n0(packLimitKw(d))} kW, less in the cold of a storm`, 'Range and the power it can feed the motor, at 5.3 kg for each kWh.'),
    final: tip('Final drive', 'push = torque &times; gear &times; final / tire radius', `first gear overall ${(d.gears[0] * d.final).toFixed(1)} to 1`, 'Multiplies every gear. Shorter (a bigger number) climbs harder and tops out sooner.'),
    gear: tip('Gear ratio', 'wheel rpm = engine rpm / (gear &times; final)', '', 'A big number pulls hard and runs out of revs early. Close steps keep the engine near its best rpm.'),
    tireR: tip('Tire radius', 'push = torque / radius', `contact patch ${(d.tireR * 0.72 * 100).toFixed(0)} cm long`, 'Tall tires sink less, roll faster and sit higher. They also need shorter gearing to pull the same.'),
    tireW: tip('Tire width', 'sinkage = pressure / soil stiffness', `sinks ${(traction(d, specOf(d).mass, SAND).sink * 1000).toFixed(0)} mm in loose sand`, 'Spreads the load on sand. Extra width is dead weight on rock.'),
    armorFront: tip('Front armor', 'share = 10% + 90% &times; S(pen / plate)', `S climbs smoothly from 0 at 0.45 to 1 at 1.35. A 30 mm autocannon shell on ${d.armorFront} mm: ${(30 / d.armorFront).toFixed(2)}, so ${n0(pierce(30, d.armorFront) * 100)}% gets through`, 'Enemies ahead of you hit this. It is most of what keeps an Assault alive. Under 16 mm, splinters and near misses get in too, for up to 45% more damage.'),
    armorSide: tip('Side armor', '11 m&sup2; of plate against 3.2 in front', `${d.armorSide} mm`, 'Each millimeter costs over three times as much mass as in front. Mortars always hit here, from above. Under 16 mm, splinters get in as well.'),
    radiator: tip('Radiator area', `Q = 2 A [&epsilon; &sigma; (T${sup('4')} &minus; T&#8320;${sup('4')}) + h (T &minus; T air)]`, `at the limit, ${n0(glowing(d) / 1000)} kW leaves as infrared glow and ${n0((radiated(d.radiator, specOf(d).tLimit, 12) - glowing(d)) / 1000)} kW goes to the thin air rushing past at 43 km/h`, 'Both faces of each panel radiate. Bigger panels let you run flat out for longer, but they glow, and the enemy sees that.'),
  };
};

export { curve, enginePoint, shaftPoint, slipFor, specOf, wheelForce, costOf, STOCK, TREADS, WEAPONS, WHEELS, ENERGY_TIME, INTAKE_BAR };
