const multipliers = [1, 1/1.6, 1/1.6/1.6, 1.6, 1.6*1.6, 1/1.6/1.6/1.6, 1.6*1.6*1.6];
export const moves = [250,300,350,450,350,400,450,550];

export function calculate(p, slot, cpm) {
  const a = p.a + slot.a, b = p.b + slot.b, h = p.h + slot.h;
  const attack = a * cpm, defense = b * cpm, hp = Math.floor(h * cpm);
  const resist = multipliers[slot.resist];
  const shield = defense * 60 * resist;
  // ザマゼンタは最初からウォール1枚分を加算。
  const endurance = hp * defense * resist + (p.no === '889' ? shield : 0);
  const result = {
    a_w: Math.round(attack*100)/100, b_w: Math.round(defense*100)/100, h_w: hp,
    cp: Math.floor(a * Math.sqrt(b) * Math.sqrt(h) * cpm * cpm / 10),
    a_index: Math.round(attack * multipliers[slot.week] * moves[slot.move]),
    hb_index: Math.round(endurance), b_index: Math.round(shield)
  };
  for (const n of [1,3,5,7,9]) result['b_'+n] = Math.round(endurance + shield*n);
  return result;
}
