// 旧版の配列位置から図鑑番号への変換専用。並びを変更しない。
const legacyIds = '823,818,059,892,815,196,107,475,466,244,861,139,068,143,141,237,009,687,526,130,099,471,521,094,812,282,635,106,145,135,888,889,780,134,884,245,849,870,569,213,464,365,530,766,052,700,242,832,012,555,416,025,146,065,467,003,144,615,136,330,197,858,250,321,461,851,350,890,376,302,820,164,243,026,380,381,131,470,006,249,378,379,377,510,000,778,839'.split(',');
export function read(key, fallback = null) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
export function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { return false; }
}
export const current = 'dmax.v2.current';
export const favorites = 'dmax.v2.favorites';

export function migrate(defaults) {
  const prefix = 'garlic:' + location.hostname + location.pathname + '>form>';
  return defaults.map((base,i) => {
    const name = 'poke' + [3,1,2][i];
    const get = (type,suffix) => read(prefix + type + '.' + name + suffix);
    const slot = {...base};
    slot.no = legacyIds[get('select','')] ?? base.no;
    for (const key of ['a','b','h','l','week','resist']) {
      const type = ['week','resist'].includes(key) ? 'select' : 'input';
      const value = get(type,'_'+key);
      if (value !== null && value !== '') slot[key] = Number(value);
    }
    // 旧版では威力しか保存されていないため、450は初期設定のキョLv3を優先。
    slot.move = ({250:0,300:1,350:2,400:5,450:6,550:7})[get('select','_a_l')] ?? base.move;
    return slot;
  });
}
