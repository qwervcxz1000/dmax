import {calculate, moves} from './calculator.js';
import {read, write, migrate, current} from './storage.js';

const el = id => document.getElementById(id);
const labels = ['基準用','ポケモン1','ポケモン2'];
const keys = ['no','a','b','h','l','week','resist','move'];
const types = ['二重弱点','弱点','等倍','耐性','2重耐性','3重耐性'];
const fields = {
  a:['攻個体値'], b:['防個体値'], h:['HP個体値'], l:['レベル'],
  week:['攻撃倍率',[4,3,0,1,2,5]], resist:['防御倍率',[2,1,0,3,4,6]],
  move:['技威力',moves.map((v,i)=>i)]
};
const panels = [];
let dex, levels, defaults, team, maxLevel;
const say = text => { el('notice').textContent = text; };
const kana = s => s.normalize('NFKC').trim().replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));

function valid(key,value) {
  if (key === 'no') return dex.has(value);
  if (key === 'l') return levels.has(value);
  const options = fields[key][1];
  return options ? options.includes(value) : Number.isInteger(value) && value>=0 && value<=15;
}
function validTeam(data) {
  return Array.isArray(data) && data.length===3 && data.every(slot=>slot && keys.every(k=>valid(k,slot[k])));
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
        team[i].no = p.no;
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
    const label = document.createElement('label');
    const field = document.createElement(options?'select':'input');
    field.name = key;
    field.setAttribute('aria-label',title+' '+name);
    if (options) {
      options.forEach((v,n)=>{
        const text = key==='move' ? moves[v]+' '+(v<4?'通常':'キョ')+'Lv'+(v%4+1) : types[n];
        field.add(new Option(text,v));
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
      if (field.validity.valid && valid(key,+field.value)) {
        team[i][key] = +field.value;
        update();
      } else render();
    };
    if (key==='l') {
      const row = document.createElement('div');
      row.className = 'level-row';
      field.id = 'level-'+i;
      label.htmlFor = field.id;
      label.textContent = name+'：';
      const step = document.createElement('div');
      step.className = 'level-step';
      function button(direction) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = direction<0?'−':'＋';
        b.setAttribute('aria-label', title+'のレベルを0.5'+(direction<0?'下げる':'上げる'));
        b.onclick = () => {
          const next = team[i].l + direction*0.5;
          if (!levels.has(next)) return;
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
  el('columns').append(panel);
  panels.push(panel);
}
// 通常の強化範囲で、表示と同じ丸め後の火力指数を比較する。
function firstAbove(slot, target) {
  const pokemon = dex.get(slot.no);
  for (let level=1; level<=50; level+=0.5) {
    const cpm = levels.get(level);
    if (cpm && calculate(pokemon, slot, cpm).a_index > target) return level.toFixed(1);
  }
  return '未達';
}
function render() {
  const results = team.map(s=>calculate(dex.get(s.no),s,levels.get(s.l)));
  panels.forEach((panel,i)=>{
    const p = dex.get(team[i].no);
    const [minus,plus] = panel.querySelectorAll('.level-step button');
    minus.disabled = !levels.has(team[i].l - 0.5);
    plus.disabled = !levels.has(team[i].l + 0.5);
    const face = panel.querySelector('.portrait');
    if (face.dataset.no!==p.no) {
      face.dataset.no = p.no;
      face.replaceChildren(picture(p,50),p.name);
    }
    const error = panel.querySelector('.error');
    const invalid = panel.querySelector('input:invalid');
    error.textContent = !invalid?'':invalid.name==='l'?'1～'+maxLevel+'を0.5刻みで入力':'個体値は0～15の整数で入力';
    const r = results[i], base = results[0];
    const threshold = i===0 || panels[0].querySelector('input:invalid') ? '—' : firstAbove(team[i],base.a_index);
    const ratio = Math.round(r.a_index/base.a_index*10000)/100;
    function row(label,k,style='') {
      const diff = r[k]-base[k];
      const tag = diff>0?'up':diff<0?'down':'';
      const marker = diff>0?'▲':diff<0?'▼':'';
      const value = ['a_w','b_w'].includes(k) ? r[k].toFixed(2) : r[k];
      return '<div class="result-row '+style+'"><span>'+label+'</span>'+
        '<span class="mark '+tag+'">'+marker+'</span>'+
        '<span data-stat="'+k+'" class="'+tag+'">'+value+'</span>'+
        (k==='a_index'?'<small>('+ratio+'%)</small>':'')+'</div>';
    }
    panel.querySelector('.results').innerHTML = invalid?'':[
      row('攻','a_w'), row('防','b_w'), row('HP','h_w'), row('CP','cp'),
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
function shared() {
  if (!location.hash.startsWith('#v2=')) return;
  const data = location.hash.slice(4).split('~').map(row=>{
    const values = row.split(',');
    return Object.fromEntries(keys.map((k,j)=>[k,j?Number(values[j]):values[j]]));
  });
  if (validTeam(data)) return data;
  say('共有条件を読み込めなかったため、保存済みの条件を表示します。');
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
  const [data,cpms] = await Promise.all([json('pokemon.json'),json('data/cpm.json')]);
  dex = new Map(data.map(p=>[p.no,p]));
  if (dex.size!==data.length) throw Error('図鑑番号の重複');
  levels = new Map(cpms.map(x=>[x.PL,x.CPM]));
  maxLevel = Math.max(...levels.keys());
  defaults = [3,1,2].map(n=>({no:data.find(p=>p.flug===n).no,a:15,b:15,h:15,l:50,week:3,resist:0,move:6}));
  labels.forEach(build);
  actions();
  function restore() {
    say('');
    const previous = read(current) ?? migrate(defaults);
    const saved = defaults.map((base,i)=>Object.fromEntries(keys.map(k=>{
      const value = previous[i]?.[k];
      return [k,valid(k,value)?value:base[k]];
    })));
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
