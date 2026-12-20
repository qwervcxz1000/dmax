// レベル補正値（PL, CPM）
const cpms = [
  {"PL":1,"CPM":0.0939999967813491},
  {"PL":1.5,"CPM":0.135137430784308},
  {"PL":2,"CPM":0.166397869586944},
  {"PL":2.5,"CPM":0.192650914456886},
  {"PL":3,"CPM":0.215732470154762},
  {"PL":3.5,"CPM":0.236572655026622},
  {"PL":4,"CPM":0.255720049142837},
  {"PL":4.5,"CPM":0.273530381100769},
  {"PL":5,"CPM":0.29024988412857},
  {"PL":5.5,"CPM":0.306057381335773},
  {"PL":6,"CPM":0.321087598800659},
  {"PL":6.5,"CPM":0.335445032295077},
  {"PL":7,"CPM":0.349212676286697},
  {"PL":7.5,"CPM":0.36245774877879},
  {"PL":8,"CPM":0.375235587358474},
  {"PL":8.5,"CPM":0.387592411085168},
  {"PL":9,"CPM":0.399567276239395},
  {"PL":9.5,"CPM":0.41119354951725},
  {"PL":10,"CPM":0.422500014305114},
  {"PL":10.5,"CPM":0.432926413410414},
  {"PL":11,"CPM":0.443107545375824},
  {"PL":11.5,"CPM":0.453059953871985},
  {"PL":12,"CPM":0.46279838681221},
  {"PL":12.5,"CPM":0.472336077786704},
  {"PL":13,"CPM":0.481684952974319},
  {"PL":13.5,"CPM":0.490855810259008},
  {"PL":14,"CPM":0.499858438968658},
  {"PL":14.5,"CPM":0.508701756943992},
  {"PL":15,"CPM":0.517393946647644},
  {"PL":15.5,"CPM":0.525942508771329},
  {"PL":16,"CPM":0.534354329109191},
  {"PL":16.5,"CPM":0.542635762230353},
  {"PL":17,"CPM":0.550792694091796},
  {"PL":17.5,"CPM":0.558830599438087},
  {"PL":18,"CPM":0.566754519939422},
  {"PL":18.5,"CPM":0.574569148039264},
  {"PL":19,"CPM":0.582278907299041},
  {"PL":19.5,"CPM":0.589887911977272},
  {"PL":20,"CPM":0.59740000963211},
  {"PL":20.5,"CPM":0.604823657502073},
  {"PL":21,"CPM":0.61215728521347},
  {"PL":21.5,"CPM":0.61940411056605},
  {"PL":22,"CPM":0.626567125320434},
  {"PL":22.5,"CPM":0.633649181622743},
  {"PL":23,"CPM":0.640652954578399},
  {"PL":23.5,"CPM":0.647580963301656},
  {"PL":24,"CPM":0.654435634613037},
  {"PL":24.5,"CPM":0.661219263506722},
  {"PL":25,"CPM":0.667934000492096},
  {"PL":25.5,"CPM":0.674581899290818},
  {"PL":26,"CPM":0.681164920330047},
  {"PL":26.5,"CPM":0.687684905887771},
  {"PL":27,"CPM":0.694143652915954},
  {"PL":27.5,"CPM":0.700542893277978},
  {"PL":28,"CPM":0.706884205341339},
  {"PL":28.5,"CPM":0.713169102333341},
  {"PL":29,"CPM":0.719399094581604},
  {"PL":29.5,"CPM":0.725575616972598},
  {"PL":30,"CPM":0.731700003147125},
  {"PL":30.5,"CPM":0.734741011137376},
  {"PL":31,"CPM":0.737769484519958},
  {"PL":31.5,"CPM":0.740785574597326},
  {"PL":32,"CPM":0.743789434432983},
  {"PL":32.5,"CPM":0.746781208702482},
  {"PL":33,"CPM":0.749761044979095},
  {"PL":33.5,"CPM":0.752729105305821},
  {"PL":34,"CPM":0.75568550825119},
  {"PL":34.5,"CPM":0.758630366519684},
  {"PL":35,"CPM":0.761563837528228},
  {"PL":35.5,"CPM":0.764486065255226},
  {"PL":36,"CPM":0.767397165298461},
  {"PL":36.5,"CPM":0.77029727397159},
  {"PL":37,"CPM":0.77318650484085},
  {"PL":37.5,"CPM":0.776064945942412},
  {"PL":38,"CPM":0.778932750225067},
  {"PL":38.5,"CPM":0.781790064808426},
  {"PL":39,"CPM":0.784636974334716},
  {"PL":39.5,"CPM":0.787473583646825},
  {"PL":40,"CPM":0.790300011634826},
  {"PL":40.5,"CPM":0.792803950958807},
  {"PL":41,"CPM":0.795300006866455},
  {"PL":41.5,"CPM":0.79780392148697},
  {"PL":42,"CPM":0.800300002098083},
  {"PL":42.5,"CPM":0.802803892322847},
  {"PL":43,"CPM":0.805299997329711},
  {"PL":43.5,"CPM":0.807803863460723},
  {"PL":44,"CPM":0.81029999256134},
  {"PL":44.5,"CPM":0.812803834895026},
  {"PL":45,"CPM":0.815299987792968},
  {"PL":45.5,"CPM":0.817803806620319},
  {"PL":46,"CPM":0.820299983024597},
  {"PL":46.5,"CPM":0.822803778631297},
  {"PL":47,"CPM":0.825299978256225},
  {"PL":47.5,"CPM":0.827803750922782},
  {"PL":48,"CPM":0.830299973487854},
  {"PL":48.5,"CPM":0.832803753381377},
  {"PL":49,"CPM":0.835300028324127},
  {"PL":49.5,"CPM":0.837803755931569},
  {"PL":50,"CPM":0.840300023555755},
  {"PL":50.5,"CPM":0.842803729034748},
  {"PL":51,"CPM":0.845300018787384},
  {"PL":51.5,"CPM":0.847803702398935},
  {"PL":52,"CPM":0.850300014019012},
  {"PL":52.5,"CPM":0.852803676019539},
  {"PL":53,"CPM":0.85530000925064},
  {"PL":53.5,"CPM":0.857803649892077},
  {"PL":54,"CPM":0.860300004482269},
  {"PL":54.5,"CPM":0.862803624012168},
  {"PL":55,"CPM":0.865299999713897},
  {"PL":55.5,"CPM":1}
  ];

// 火力・耐久・CPの計算
const multipliers = [1, 1/1.6, 1/1.6/1.6, 1.6, 1.6*1.6, 1/1.6/1.6/1.6, 1.6*1.6*1.6];
// 剣盾でキョダイマックスできる種族。GOでの実装状況には依存しない。
const gigantamax = new Set([
  '003','006','009','012','025','052','068','094','099','131','133','143',
  '569','809','812','815','818','823','826','834','839','841','842','844',
  '849','851','858','861','869','879','884','892'
]);
function defaultMove(no) {
  // ムゲンダイナもキョLv3として扱う。
  return (no === '890' || gigantamax.has(no)) ? 6 : 2;
}
const moves = [250,300,350,450,350,400,450,550];

function calculate(p, slot, cpm) {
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

// 現行の図鑑番号ベースの保存形式
function read(key, fallback = null) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { return false; }
}
const current = 'dmax.v2.current';

// 入力・表示・共有
const el = id => document.getElementById(id);
const labels = ['基準用','ポケモン1','ポケモン2'];
const keys = ['no','a','b','h','l','week','resist','move'];
const types = ['二重弱点','弱点','等倍','耐性','2重耐性','3重耐性'];
const fields = {
  a:['攻撃個体値'], b:['防御個体値'], h:['HP個体値'], l:['レベル'],
  week:['攻撃倍率',[4,3,0,1,2,5]], resist:['防御倍率',[2,1,0,3,4,6]],
  move:['技威力',moves.map((v,i)=>i)]
};
const panels = [];
let dex, levels, defaults, team, maxLevel;
const say = text => { el('notice').textContent = text; };
const kana = s => s.normalize('NFKC').trim().replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));

const ivLimit = no => no === '000' ? 999 : 15;
function valid(key,value,no) {
  if (key === 'no') return dex.has(value);
  if (key === 'l') return levels.has(value);
  const options = fields[key][1];
  return options ? options.includes(value) : Number.isInteger(value) && value>=0 && value<=ivLimit(no);
}
function validTeam(data) {
  return Array.isArray(data) && data.length===3 && data.every(slot=>slot && keys.every(k=>valid(k,slot[k],slot.no)));
}
function picture(p,size) {
  const img = new Image(size,size);
  img.alt = '';
  img.loading = 'lazy';
  img.onerror = () => img.hidden = true;
  img.src = 'img/' + encodeURIComponent(p.no) + '.png';
  return img;
}
function search(panel,i) {
  const input = panel.querySelector('input');
  const list = panel.querySelector('.list');
  function close() {
    list.replaceChildren();
    input.value = dex.get(team[i].no).name;
    input.setAttribute('aria-expanded','false');
  }
  function show() {
    const query = kana(input.value);
    list.replaceChildren();
    input.setAttribute('aria-expanded','true');
    for (const p of dex.values()) {
      if (!kana(p.name).includes(query)) continue;
      const button = document.createElement('button');
      button.append(picture(p,34),p.name);
      button.onclick = () => {
        if (team[i].no !== p.no) team[i].move = defaultMove(p.no);
        team[i].no = p.no;
        for (const key of ['a','b','h']) {
          team[i][key] = Math.min(team[i][key], ivLimit(p.no));
          panel.querySelector('[name='+key+']').value = team[i][key];
        }
        close();
        input.blur();
        update();
      };
      list.append(button);
    }
    list.scrollTop = 0;
    if (!list.childElementCount) list.textContent = '候補がありません';
  }
  input.onfocus = () => {input.value=''; show();};
  input.oninput = show;
  list.onmousedown = e => e.preventDefault();
  const box = input.parentElement;
  box.addEventListener('focusout', e => {
    if (!box.contains(e.relatedTarget)) close();
  });
  // フォーカスが移らない場所をタップした場合も確定済みの名前に戻す。
  function dismissOutside(e) {
    if (input.getAttribute('aria-expanded') !== 'true' || box.contains(e.target)) return;
    if (box.contains(document.activeElement)) document.activeElement.blur();
    close();
  }
  document.addEventListener('pointerdown', dismissOutside, true);
  document.addEventListener('click', dismissOutside, true);
  input.parentElement.onkeydown = e => {
    if (e.isComposing || e.keyCode===229) return;
    const items = [...list.children];
    if (e.key==='Escape') {e.preventDefault(); e.target.blur(); close();}
    if (e.key==='Enter' && e.target===input) {
      e.preventDefault();
      const match = items.find(b=>kana(b.textContent)===kana(input.value));
      if (match || items.length===1) (match || items[0]).click();
      else items[0]?.focus();
    }
    if (['ArrowDown','ArrowUp'].includes(e.key) && items.length) {
      e.preventDefault();
      const index = items.indexOf(e.target);
      items[(index + (e.key==='ArrowDown'?1:-1) + items.length)%items.length].focus();
    }
  };
}
function build(title,i) {
  const panel = document.createElement('section');
  panel.innerHTML = '<h2></h2><div class="search"><input type="search" autocomplete="off" role="combobox" aria-autocomplete="list"><div class="list"></div></div><div class="fields"></div><div class="error" role="alert"></div><div class="portrait"></div><div class="results"></div>';
  panel.querySelector('h2').textContent = title;
  const input = panel.querySelector('input');
  input.setAttribute('aria-label',title+'の名前検索');
  panel.querySelector('.list').id = 'choices'+i;
  input.setAttribute('aria-controls','choices'+i);
  input.setAttribute('aria-expanded','false');
  search(panel,i);
  for (const [key,[name,options]] of Object.entries(fields)) {
    if (key==='move') continue;
    const label = document.createElement('label');
    const field = document.createElement(options?'select':'input');
    field.name = key;
    field.setAttribute('aria-label',title+' '+name);
    if (options) {
      options.forEach((v,n)=>{
        field.add(new Option(types[n],v));
      });
    } else {
      const level = key==='l';
      Object.assign(field,{type:'number',min:level?1:0,max:level?maxLevel:15,step:level?0.5:1,required:true});
      field.inputMode = level?'decimal':'numeric';
      field.onblur = () => {
        if (!field.validity.valid) { field.value = team[i][key]; render(); }
      };
    }
    field.oninput = () => {
      if (field.validity.valid && valid(key,+field.value,team[i].no)) {
        team[i][key] = +field.value;
        update();
      } else render();
    };
    if (!options) {
      const delta = Number(field.step);
      const row = document.createElement('div');
      row.className = 'level-row';
      field.id = 'stat-'+key+'-'+i;
      label.htmlFor = field.id;
      label.textContent = name+'：';
      const step = document.createElement('div');
      step.className = 'level-step';
      function button(direction) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = direction<0?'−':'＋';
        b.setAttribute('aria-label', title+'の'+name+'を'+delta+(direction<0?'下げる':'上げる'));
        b.onclick = () => {
          const next = team[i][key] + direction*delta;
          if (!valid(key,next,team[i].no)) return;
          field.value = next;
          field.dispatchEvent(new Event('input',{bubbles:true}));
        };
        return b;
      }
      step.append(button(-1),field,button(1));
      row.append(label,step);
      panel.querySelector('.fields').append(row);
      continue;
    }
    label.append(name+'：',field);
    panel.querySelector('.fields').append(label);
  }
  const controls = panel.querySelector('.fields');
  controls.insertAdjacentHTML('beforeend',`
    <label class="move-toggle">キョダイ：<input type="checkbox" aria-label="${title}のキョダイマックス"></label>
    <div class="level-row">
      <label for="move-${i}">技レベル：</label>
      <div class="level-step move-step">
        <button type="button" aria-label="${title}の技レベルを下げる">−</button>
        <output id="move-${i}"></output>
        <button type="button" aria-label="${title}の技レベルを上げる">＋</button>
      </div>
    </div>`);
  controls.querySelector('.move-toggle input').onchange = event => {
    team[i].move = team[i].move%4 + (event.target.checked ? 4 : 0);
    update();
  };
  controls.querySelectorAll('.move-step button').forEach((button,n)=>{
    button.onclick = () => {
      team[i].move += n ? 1 : -1;
      update();
    };
  });
  el('columns').append(panel);
  panels.push(panel);
}
// Lv55まで、表示と同じ丸め後の火力指数を比較する（CPM=1の特殊レベルは除外）。
function firstAtLeast(slot, target) {
  const pokemon = dex.get(slot.no);
  for (let level=1; level<=55; level+=0.5) {
    const cpm = levels.get(level);
    if (cpm && calculate(pokemon, slot, cpm).a_index >= target) return level.toFixed(1);
  }
  return '未達';
}
function render() {
  const results = team.map(s=>calculate(dex.get(s.no),s,levels.get(s.l)));
  let baseValid = false;
  panels.forEach((panel,i)=>{
    const p = dex.get(team[i].no);
    const move = team[i].move;
    const level = move%4 + 1;
    panel.querySelector('.move-toggle input').checked = move>=4;
    panel.querySelector('.move-step output').value = 'Lv'+level;
    panel.querySelector('.move-step button:first-child').disabled = level===1;
    panel.querySelector('.move-step button:last-child').disabled = level===4;
    for (const field of panel.querySelectorAll('.level-step input')) {
      const key = field.name;
      if (key !== 'l') field.max = ivLimit(p.no);
      const delta = Number(field.step);
      field.previousElementSibling.disabled = !valid(key,team[i][key]-delta,p.no);
      field.nextElementSibling.disabled = !valid(key,team[i][key]+delta,p.no);
    }
    const face = panel.querySelector('.portrait');
    if (face.dataset.no!==p.no) {
      face.dataset.no = p.no;
      face.replaceChildren(picture(p,50),p.name);
    }
    const error = panel.querySelector('.error');
    const invalid = panel.querySelector('input:invalid');
    if (i===0) baseValid = !invalid;
    error.textContent = !invalid?'':invalid.name==='l'?'1～'+maxLevel+'を0.5刻みで入力':'個体値は0～'+ivLimit(p.no)+'の整数で入力';
    const r = results[i], base = results[0];
    const threshold = i===0 || !baseValid ? '—' : firstAtLeast(team[i],base.a_index);
    const ratio = baseValid ? Math.round(r.a_index/base.a_index*10000)/100 : null;
    function row(label,k,style='') {
      const diff = baseValid ? r[k]-base[k] : 0;
      const tag = diff>0?'up':diff<0?'down':'';
      const marker = diff>0?'▲':diff<0?'▼':'';
      const value = ['a_w','b_w'].includes(k) ? r[k].toFixed(2) : r[k];
      return '<div class="result-row '+style+'"><span>'+label+'</span>'+
        '<span class="mark '+tag+'">'+marker+'</span>'+
        '<span data-stat="'+k+'" class="'+tag+'">'+value+'</span>'+
        (k==='a_index' && ratio!==null?'<small>('+ratio+'%)</small>':'')+'</div>';
    }
    panel.querySelector('.results').innerHTML = invalid?'':[
      row('攻撃','a_w'), row('防御','b_w'), row('HP','h_w'), row('CP','cp'),
      row('火力指数','a_index','power'),
      '<div class="result-row threshold"><span>基準超えLv</span><span></span><span data-stat="threshold">'+threshold+'</span></div>',
      row('耐久指数','hb_index'),
      row('シールド','b_index'),
      ...[1,3,5,7,9].map(n=>row('壁'+n+'枚','b_'+n,n===1?'wall-start':''))
    ].join('');
  });
}
function apply(data) {
  team = structuredClone(data);
  panels.forEach((panel,i)=>{
    panel.querySelector('input').value = dex.get(team[i].no).name;
    panel.querySelectorAll('[name]').forEach(f=>f.value=team[i][f.name]);
  });
  render();
}
function update() {
  el('url').hidden = true;
  if (location.hash.startsWith('#v2=')) history.replaceState(null,'',location.pathname+location.search);
  say(write(current,team)?'':'このブラウザーでは入力内容を保存できません。');
  render();
}
function parseShared(hash) {
  const rows = hash.slice(4).split('~').map(row=>row.split(','));
  if (rows.length!==3 || rows.some(values=>values.length!==keys.length ||
      values.slice(1).some(value=>!/^\d+(?:\.\d+)?$/.test(value)))) return null;
  const data = rows.map(values=>Object.fromEntries(keys.map((k,j)=>[k,j?Number(values[j]):values[j]])));
  return validTeam(data) ? data : null;
}
function shared() {
  if (!location.hash.startsWith('#v2=')) return;
  const data = parseShared(location.hash);
  if (data) return data;
  say('共有条件を読み込めなかったため、保存済みの条件を表示します。');
}
function restoreSaved(previous) {
  return defaults.map((base,i)=>{
    const slot = previous?.[i];
    if (!slot || !dex.has(slot.no)) return {...base};
    return Object.fromEntries(keys.map(k=>{
      const fallback = k==='move' ? defaultMove(slot.no) : base[k];
      return [k,valid(k,slot[k],slot.no)?slot[k]:fallback];
    }));
  });
}
function actions() {
  el('swaps').querySelectorAll('[data-pair]').forEach(button=>button.onclick=()=>{
    const [a,b] = button.dataset.pair;
    [team[a],team[b]] = [team[b],team[a]];
    apply(team);
    update();
  });
  el('reset').onclick = ()=>{ apply(defaults); update(); };
  el('share').onclick = async ()=>{
    const url = location.href.split('#')[0]+'#v2='+team.map(s=>keys.map(k=>s[k]).join(',')).join('~');
    const box = el('url');
    box.hidden = false;
    box.value = url;
    box.select();
    try { await navigator.clipboard.writeText(url); say('共有URLをコピーしました。'); }
    catch { say('表示されたURLをコピーしてください。'); }
  };
}
async function json(path) {
  const response = await fetch(path,{cache:'no-cache'});
  if (!response.ok) throw Error(path);
  return response.json();
}
async function start() {
  const data = await json('pokemon.json');
  dex = new Map(data.map(p=>[p.no,p]));
  if (dex.size!==data.length) throw Error('図鑑番号の重複');
  levels = new Map(cpms.map(x=>[x.PL,x.CPM]));
  maxLevel = Math.max(...levels.keys());
  defaults = [3,1,2].map(n=>{
    const no = data.find(p=>p.flug===n).no;
    return {no,a:15,b:15,h:15,l:50,week:3,resist:0,move:defaultMove(no)};
  });
  labels.forEach(build);
  actions();
  function restore() {
    say('');
    const previous = read(current, defaults);
    const saved = restoreSaved(previous);
    const link = shared();
    apply(link || saved);
    if (link) say('共有された条件を表示中です。変更するとこの端末に保存されます。');
    else if (!write(current,saved)) say('このブラウザーでは自動保存できません。');
  }
  window.addEventListener('hashchange',restore);
  restore();
  el('app').hidden=false;
}
start().catch(error=>{ console.error(error); say('読み込みに失敗しました。再読み込みしてください。'); });
