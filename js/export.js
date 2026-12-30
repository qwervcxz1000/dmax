// Snapshot the rendered values before waiting for icons to load.
function snapshot(panel, full) {
  const value = key => panel.querySelector('[name="'+key+'"]').value;
  const type = key => panel.querySelector('[name="'+key+'"]').selectedOptions[0].text;
  const rows = [];
  for (const row of panel.querySelectorAll('.result-row')) {
    const stat = row.querySelector('[data-stat]');
    rows.push({
      label: row.firstElementChild.textContent,
      value: stat.textContent,
      direction: row.children[1].textContent,
      ratio: row.querySelector('small')?.textContent,
      key: stat.dataset.stat
    });
    if (!full && stat.dataset.stat === 'threshold') break;
  }
  const face = panel.querySelector('.portrait');
  return {
    name: face.textContent,
    src: face.querySelector('img').src,
    title: panel.querySelector('h2').textContent,
    settings: [
      'Lv'+value('l'),
      ['a','b','h'].map(value).join(' / '),
      type('week')+' / '+type('resist'),
      (panel.querySelector('.move-toggle input').checked?'キョダイ':'通常')+' '+panel.querySelector('output').value
    ],
    rows
  };
}

async function draw(cols) {
  const labels = ['レベル','個体値（攻 / 防 / HP）','倍率（攻 / 防）','技レベル'];
  const left = 192, width = 268, header = 94, step = 38;
  const canvas = document.createElement('canvas');
  const w = left + width * cols.length;
  const h = header + step * (labels.length + cols[0].rows.length);
  canvas.width = w*2;
  canvas.height = h*2;
  const ctx = canvas.getContext('2d');
  ctx.scale(2,2);
  const ink = '#163950';
  function rect(x,y,a,b,color) {
    ctx.fillStyle = color;
    ctx.fillRect(x,y,a,b);
  }
  function text(str,x,y,size=18,bold=false,color=ink,align='center',limit=width-16) {
    ctx.fillStyle = color;
    ctx.font = (bold?'bold ':'')+size+'px "Noto Sans JP","Yu Gothic",sans-serif';
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(str,x,y,limit);
  }
  rect(0,0,w,h,'white');
  rect(0,0,w,header,'#244f68');
  text('マックスバトル',left/2,34,18,true,'white');
  text('ステータス比較',left/2,61,16,false,'#c8e9fc');
  const icons = await Promise.all(cols.map(async col=>{
    const img = new Image();
    img.src = col.src;
    try { await img.decode(); return img; } catch { return null; }
  }));
  cols.forEach((col,i)=>{
    const x = left+i*width;
    if (i) rect(x,0,width,header,'#365d79');
    if (icons[i]) {
      ctx.fillStyle = "#f0f6fa";
      ctx.beginPath();
      ctx.arc(x+41,47,34,0,2*Math.PI);
      ctx.fill();
      ctx.drawImage(icons[i],x+13,19,56,56);
    }
    text(col.title,x+164,28,15,false,'#cfebff');
    text(col.name,x+164,59,21,true,'white','center',186);
  });
  const rows = cols[0].rows;
  [...labels,...rows.map(r=>r.label)].forEach((label,index)=>{
    const k = index-labels.length;
    const y = header + index*step;
    const strong = ['a_index','hb_index'].includes(rows[k]?.key);
    rect(0,y,w,step,strong?'#cfe9f6':index%2?'#f0f6fa':'#fff');
    text(label,16,y+step/2,labels.includes(label)?15:17,strong,ink,'left',left-24);
    cols.forEach((col,i)=>{
      const x = left+(i+0.5)*width;
      if (k<0) return text(col.settings[index],x,y+step/2,17);
      const r = col.rows[k];
      const color = r.direction==='▲'?'#006842':r.direction==='▼'?'#af3923':ink;
      text([r.direction,r.value,r.ratio].filter(Boolean).join(' '),x,y+step/2,18,strong,color);
    });
  });
  cols.forEach((_,i)=>rect(left+i*width,0,1,h,'#b6ceda'));
  return new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
}

const buttons = document.querySelectorAll('[data-export]');
const message = document.getElementById('export-message');
const target = document.createElement('select');
target.add(new Option('3体すべて','all'));
target.add(new Option('2体（基準＋1）','1'));
target.add(new Option('2体（基準＋2）','2'));
const label = document.createElement('label');
label.append('保存対象 ',target);
buttons[0].before(label);
for (const button of buttons) button.onclick = async () => {
  const full = button.dataset.export==='full';
  const panels = [...document.querySelectorAll('#columns section')]
    .filter((_,i)=>target.value==='all' || i===0 || i===Number(target.value));
  if (panels.length!==(target.value==='all'?3:2) || panels.some(p=>!p.querySelector('.power') || p.querySelector('input:invalid'))) {
    message.textContent = '入力欄と計算結果をご確認ください。';
    return;
  }
  buttons.forEach(b=>b.disabled=true);
  message.textContent = '';
  try {
    const cols = panels.map(p=>snapshot(p,full));
    const blob = await draw(cols);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'dmax-'+(full?'full':'power')+'-'+Date.now()+'.png';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),60000);
  } catch {
    message.textContent = '画像を保存できませんでした。再読み込みしてお試しください。';
  } finally {
    buttons.forEach(b=>b.disabled=false);
  }
};
