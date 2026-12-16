/* Family Life: ระบบธีมสีของทั้งเว็บ ใช้ร่วมกันทุกหน้า
   ธีมเริ่มต้นตั้งในไฟล์ theme-config.js (โหลดไฟล์นั้นก่อนไฟล์นี้)
   ปุ่มเปิดแผงตั้งค่า: ปุ่ม id="gear" หรือปุ่มที่มี data-gear */
(function(){
  var root=document.documentElement;
  var code=null, copied=null;
  var PANEL_HTML="<div class=\"scrim\" id=\"scrim\" hidden></div>\n<aside class=\"panel\" id=\"panel\" aria-label=\"ธีมสีเว็บไซต์\" hidden>\n  <div class=\"ph\"><h3>ธีมสีเว็บไซต์</h3><button class=\"x\" id=\"pclose\" aria-label=\"ปิด\">&times;</button></div>\n  <div class=\"pb\">\n    <section><h4>ธีมสำเร็จรูป</h4><div class=\"chips\" id=\"presets\"></div></section>\n    <section><h4>สีหลัก 2 สี <small>กดเลือกช่องสีก่อน แล้วกดสีที่ต้องการ</small></h4><div class=\"slots\" id=\"slotP\"></div><p class=\"hint\" id=\"hintP\"></p><div class=\"row\" id=\"rowP\"></div></section>\n    <section><h4>สีรอง 3 สี <small>กดเลือกช่องสีก่อน แล้วกดสีที่ต้องการ</small></h4><div class=\"slots\" id=\"slotS\"></div><p class=\"hint\" id=\"hintS\"></p><div class=\"row\" id=\"rowS\"></div></section>\n    <section><h4>สีเน้น <small>ช่วยบรรยายและเน้นคำ</small></h4>\n      <label class=\"acc-row\"><input type=\"color\" id=\"cMark\"><span>ไฮไลต์ประโยคสำคัญ</span></label>\n      <label class=\"acc-row\"><input type=\"color\" id=\"cGood\"><span>ผลลัพธ์ / เงินที่ได้</span></label>\n      <label class=\"acc-row\"><input type=\"color\" id=\"cEmph\"><span>คำและตัวเลขที่ต้องจำ</span></label>\n    </section>\n    <section><h4>พื้นหลัง</h4><div class=\"chips\" id=\"bgs\">\n      <button class=\"chip\" data-bg=\"white\">ขาว</button><button class=\"chip\" data-bg=\"cream\">ครีม</button></div></section>\n    <section class=\"foot\">\n      <button class=\"chip\" id=\"reset\">กลับไปใช้ธีมของเว็บ</button>\n      <p class=\"tip\">สีที่เลือกตรงนี้จะใช้เฉพาะในเครื่องนี้ ถ้าอยากให้ทุกคนเห็น ให้คัดลอกค่าด้านล่างไปใส่ในไฟล์ theme-config.js แทนบรรทัด defaultTheme</p>\n      <textarea id=\"code\" readonly rows=\"3\" aria-label=\"ค่าสีสำหรับแอดมิน\"></textarea>\n      <button class=\"chip\" id=\"copy\">คัดลอกค่าสี</button> <span class=\"tip\" id=\"copied\"></span>\n    </section>\n  </div>\n</aside>";
  var cfg=window.FL_THEME||{};
  // ---------- colours ----------
  var PRESETS={
    gold:{name:'ทอง',primary:'#b5841f',primary2:'#d9452b',secondary:'#14a3a0',secondary2:'#3fa9f5',secondary3:'#ff7a6b',background:'cream'},
    blue:{name:'น้ำเงิน',primary:'#2050b0',primary2:'#e0343a',secondary:'#f5a623',secondary2:'#2e9e4f',secondary3:'#3fa9f5'},
    emerald:{name:'เขียวมรกต',primary:'#0f8a63',primary2:'#0ea5c6',secondary:'#f5a623',secondary2:'#ff7a6b',secondary3:'#8b5cf6'},
    orange:{name:'ส้ม',primary:'#e85f17',primary2:'#f5a623',secondary:'#2f80ed',secondary2:'#14a3a0',secondary3:'#ec4899'},
    red:{name:'แดง Family Life',primary:'#be1e2d',primary2:'#e85f17',secondary:'#f5a623',secondary2:'#14a3a0',secondary3:'#3fa9f5'},
    peach:{name:'พาสเทลพีช',primary:'#ff9a7a',primary2:'#f48fb1',secondary:'#5fd0b8',secondary2:'#6cc4f0',secondary3:'#ffd166',highlight:'#ffe58a'},
    lavender:{name:'พาสเทลลาเวนเดอร์',primary:'#a78bfa',primary2:'#f48fb1',secondary:'#6cc4f0',secondary2:'#5fd0b8',secondary3:'#ffd166',highlight:'#ffe58a'},
    sakura:{name:'พาสเทลชมพู',primary:'#f48fb1',primary2:'#ff9a7a',secondary:'#8fd19e',secondary2:'#6cc4f0',secondary3:'#c3a6ff',highlight:'#ffe58a',background:'cream'},
    christmas:{name:'คริสต์มาส',primary:'#b3202a',primary2:'#1e7a44',secondary:'#d4a017',secondary2:'#2e9e4f',secondary3:'#e57373',highlight:'#f2c14e',result:'#1e7a44',emphasis:'#b8860b',background:'cream'}
  };
  var ACC={highlight:'#ffd84a',result:'#1e9e5a',emphasis:'#d32f2f',background:'white'};
  var KEYS=['primary','primary2','secondary','secondary2','secondary3','highlight','result','emphasis','background'];
  var PASTEL=['#ff9a7a','#f48fb1','#a78bfa','#6cc4f0','#5fd0b8','#8fd19e','#ffd166','#ffb86b','#c3a6ff'];
  var PRIMS={'สีสด':['#b5841f','#be1e2d','#e0343a','#d9452b','#e85f17','#2050b0','#0f8a63','#1e7a44','#0ea5c6','#7c4dff','#e91e63','#2b2b2b'],'พาสเทล':PASTEL};
  var SECS={'สีสด':['#14a3a0','#3fa9f5','#2f80ed','#2e9e4f','#f5a623','#d4a017','#ff7a6b','#f2665c','#ec4899','#8b5cf6','#06b6d4','#ff8a3d'],'พาสเทล':PASTEL};
  var SLOTS={P:[['primary','สีหลัก 1','โลโก้ หัวข้อใหญ่ ปุ่ม และส่วนของ "คุณ"'],['primary2','สีหลัก 2','หัวข้อย่อย เส้นขีดใต้หัวข้อ และลำดับขั้นตอน']],
             S:[['secondary','สีรอง 1','หัวตาราง และส่วนของ "ทีมงาน"'],['secondary2','สีรอง 2','ป้ายตัวเลขและป้ายชื่อในแผนภาพ'],['secondary3','สีรอง 3','ไอคอน ลูกศร และพื้นตกแต่ง']]};
  var active={P:'primary',S:'secondary'};
  var NEUTRAL={white:{bg:'#ffffff',bg2:'#f5f5f7',card:'#ffffff',line:'#e6e3e1',ink:'#1c1a19',grey:'#66615e'},
               cream:{bg:'#fbf7ee',bg2:'#f3eada',card:'#fffdf8',line:'#e9ddc7',ink:'#2b2218',grey:'#776a5b'}};
  function rgb(h){h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');var n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255]}
  function hex(a){return '#'+a.map(function(v){v=Math.max(0,Math.min(255,Math.round(v)));return ('0'+v.toString(16)).slice(-2)}).join('')}
  function mix(a,b,t){var x=rgb(a),y=rgb(b);return hex(x.map(function(v,i){return v+(y[i]-v)*t}))}
  function lum(h){return rgb(h).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}).reduce(function(s,v,i){return s+v*[.2126,.7152,.0722][i]},0)}
  function con(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
  function hsl(h){var a=rgb(h).map(function(v){return v/255}),mx=Math.max.apply(0,a),mn=Math.min.apply(0,a),l=(mx+mn)/2,d=mx-mn,H=0,S=0;
    if(d){S=d/(1-Math.abs(2*l-1));H=mx===a[0]?((a[1]-a[2])/d+6)%6:mx===a[1]?(a[2]-a[0])/d+2:(a[0]-a[1])/d+4}return [H*60,S,l]}
  function fromHsl(H,S,L){var C=(1-Math.abs(2*L-1))*S,X=C*(1-Math.abs(H/60%2-1)),m=L-C/2,r=[[C,X,0],[X,C,0],[0,C,X],[0,X,C],[X,0,C],[C,0,X]][Math.floor(H/60)%6];return hex(r.map(function(v){return (v+m)*255}))}
  function readable(c,bg,min){var h=hsl(c),k=0;while(con(c,bg)<min&&k<30){h[2]=Math.max(0,h[2]-.025);h[1]=Math.min(1,h[1]+.01);c=fromHsl(h[0],h[1],h[2]);k++}return c}
  function onCol(c){return con('#ffffff',c)>=3?'#ffffff':'#1b1b1b'}
  function onBest(c){return con('#ffffff',c)>=con('#1b1b1b',c)?'#ffffff':'#1b1b1b'}
  function full(t){t=t||{};var g=PRESETS.gold,o={};
    o.primary=t.primary||g.primary; o.primary2=t.primary2||o.primary;
    o.secondary=t.secondary||g.secondary; o.secondary2=t.secondary2||o.secondary; o.secondary3=t.secondary3||o.secondary2;
    ['highlight','result','emphasis','background'].forEach(function(k){o[k]=t[k]||ACC[k]});return o}
  function resolve(x){return typeof x==='string'?(PRESETS[x]||PRESETS.gold):(x||PRESETS.gold)}
  var current=null;
  function apply(t){
    t=full(t); current=t;
    var dark=root.getAttribute('data-theme')==='dark', n=NEUTRAL[t.background]||NEUTRAL.white, v={};
    if(!dark){ v['--bg']=n.bg;v['--bg2']=n.bg2;v['--card']=n.card;v['--line']=n.line;v['--ink']=n.ink;v['--grey']=n.grey; }
    var base=dark?'#1c1f26':n.card;
    v['--fill']=t.primary; v['--fill2']=t.secondary;
    v['--acc']=dark?mix(t.primary,'#ffffff',.45):readable(t.primary,base,4.5);
    v['--sl']=dark?mix(t.secondary,'#ffffff',.55):readable(t.secondary,base,3);
    v['--soft']=dark?mix(t.primary,'#1c1f26',.82):mix(t.primary,'#ffffff',.88);
    v['--soft2']=dark?mix(t.secondary,'#1c1f26',.8):mix(t.secondary,'#ffffff',.88);
    function role(f,a,sf,on,c,min){v[f]=c;v[sf]=dark?mix(c,'#1c1f26',.8):mix(c,'#ffffff',.86);v[a]=dark?mix(c,'#ffffff',.5):readable(c,v[sf],min);if(on)v[on]=onBest(c)}
    role('--fillB','--accB','--softB','--onB',t.primary2,4.5);
    role('--fillC','--slC','--softC','--onC',t.secondary2,4.5);
    role('--fillD','--slD','--softD',null,t.secondary3,3);
    v['--mark']=t.highlight; v['--markSoft']=dark?mix(t.highlight,'#1c1f26',.75):mix(t.highlight,'#ffffff',.7);
    v['--good']=t.result; v['--emph']=dark?mix(t.emphasis,'#ffffff',.3):readable(t.emphasis,base,4.5);
    v['--on1']=onCol(t.primary); v['--on2']=onBest(t.secondary); v['--onGood']=onCol(t.result);
    ['--bg','--bg2','--card','--line','--ink','--grey'].forEach(function(k){root.style.removeProperty(k)});
    Object.keys(v).forEach(function(k){root.style.setProperty(k,v[k])});
    syncPanel();
  }
  new MutationObserver(function(){apply(current)}).observe(root,{attributes:true,attributeFilter:['data-theme']});

  // ---------- which theme the admin wants now ----------
  function md(d){return ('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function inRange(t,a,b){return a<=b?(t>=a&&t<=b):(t>=a||t<=b)}
  var today=md(new Date()), event=null;
  (cfg.events||[]).forEach(function(e){ if(!event&&e.theme&&inRange(today,e.from,e.to)) event=e; });
  var adminTheme=full(resolve(event?event.theme:(cfg.defaultTheme||'gold')));
  var adminKey=JSON.stringify(adminTheme);
  // a person's own colours hold until the admin changes the site theme
  function save(){try{localStorage.setItem('fl-theme',JSON.stringify({theme:current,base:adminKey}))}catch(e){}}
  var saved=null; try{saved=JSON.parse(localStorage.getItem('fl-theme')||'null')}catch(e){}
  function setup(){
  // ---------- settings panel ----------
  if(!document.getElementById('panel'))document.body.insertAdjacentHTML('beforeend',PANEL_HTML);
  var gears=[].slice.call(document.querySelectorAll('#gear,[data-gear]')), gear=gears[0], panel=document.getElementById('panel'), scrim=document.getElementById('scrim');
  function openP(on){panel.hidden=!on;scrim.hidden=!on;gears.forEach(function(g){g.setAttribute('aria-expanded',on?'true':'false')});if(on)document.getElementById('pclose').focus();else if(gear)gear.focus()}
  gears.forEach(function(g){g.onclick=function(){gear=g;openP(panel.hidden)}}); scrim.onclick=function(){openP(false)};
  document.getElementById('pclose').onclick=function(){openP(false)};
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden)openP(false)});
  var showEv=cfg.showEventThemesInPicker!==false, evNames=(cfg.events||[]).map(function(e){return e.theme});
  var pre=document.getElementById('presets');
  Object.keys(PRESETS).forEach(function(k){
    if(evNames.indexOf(k)>-1&&!showEv&&!(event&&event.theme===k))return;
    var p=PRESETS[k],b=document.createElement('button');b.className='chip';b.dataset.k=k;
    var f=full(p);b.innerHTML='<i class="st" style="background:linear-gradient(90deg,'+f.primary+' 0 30%,'+f.primary2+' 30% 50%,'+f.secondary+' 50% 67%,'+f.secondary2+' 67% 84%,'+f.secondary3+' 84%)"></i>'+p.name;
    b.onclick=function(){apply(p);save()};pre.appendChild(b);
  });
  function row(id,groups,grp,label){
    var r=document.getElementById(id), sb=document.getElementById('slot'+grp);
    SLOTS[grp].forEach(function(sl){var b=document.createElement('button');b.className='slot';b.dataset.k=sl[0];b.innerHTML='<i></i>'+sl[1];
      b.onclick=function(){active[grp]=sl[0];syncPanel()};sb.appendChild(b)});
    Object.keys(groups).forEach(function(g){var gl=document.createElement('span');gl.className='grp';gl.textContent=g;r.appendChild(gl);
    groups[g].forEach(function(c){var b=document.createElement('button');b.className='dotc';b.style.background=c;b.dataset.c=c;b.setAttribute('aria-label',label+' '+c);
      b.onclick=function(){var t=full(current);t[active[grp]]=c;apply(t);save()};r.appendChild(b)})});
    var l=document.createElement('label'),i=document.createElement('input');i.type='color';i.setAttribute('aria-label',label+' เลือกเอง');
    i.oninput=function(){var t=full(current);t[active[grp]]=i.value;apply(t)}; i.onchange=save;
    l.appendChild(i);l.appendChild(document.createTextNode('เลือกเอง'));r.appendChild(l);
  }
  row('rowP',PRIMS,'P','สีหลัก'); row('rowS',SECS,'S','สีรอง');
  [['cMark','highlight'],['cGood','result'],['cEmph','emphasis']].forEach(function(a){var i=document.getElementById(a[0]);
    i.oninput=function(){var t=full(current);t[a[1]]=i.value;apply(t)}; i.onchange=save;});
  [].forEach.call(document.querySelectorAll('#bgs .chip'),function(b){b.onclick=function(){var t=full(current);t.background=b.dataset.bg;apply(t);save()}});
  document.getElementById('reset').onclick=function(){try{localStorage.removeItem('fl-theme')}catch(e){}apply(adminTheme)};
  code=document.getElementById('code'); copied=document.getElementById('copied');
  document.getElementById('copy').onclick=function(){
    code.select(); var ok=false;
    try{ if(navigator.clipboard){navigator.clipboard.writeText(code.value).then(function(){copied.textContent='คัดลอกแล้ว'},function(){copied.textContent='เลือกข้อความไว้แล้ว กดคัดลอกเองได้เลย'});return} ok=document.execCommand('copy') }catch(e){}
    copied.textContent=ok?'คัดลอกแล้ว':'เลือกข้อความไว้แล้ว กดคัดลอกเองได้เลย';
  };
    syncPanel();
  }
  function syncPanel(){
    if(!current||!code)return;
    ['P','S'].forEach(function(g){var k=active[g];
      [].forEach.call(document.querySelectorAll('#slot'+g+' .slot'),function(b){b.firstChild.style.background=current[b.dataset.k];b.setAttribute('aria-pressed',b.dataset.k===k?'true':'false')});
      SLOTS[g].forEach(function(sl){if(sl[0]===k)document.getElementById('hint'+g).textContent=sl[1]+' ใช้กับ: '+sl[2]});
      [].forEach.call(document.querySelectorAll('#row'+g+' .dotc'),function(b){b.setAttribute('aria-pressed',b.dataset.c===current[k]?'true':'false')});
      var ci=document.querySelector('#row'+g+' input[type=color]'); if(ci)ci.value=current[k];});
    document.getElementById('cMark').value=current.highlight;document.getElementById('cGood').value=current.result;document.getElementById('cEmph').value=current.emphasis;
    [].forEach.call(document.querySelectorAll('#bgs .chip'),function(b){b.setAttribute('aria-pressed',b.dataset.bg===current.background?'true':'false')});
    [].forEach.call(document.querySelectorAll('#presets .chip'),function(b){var p=full(PRESETS[b.dataset.k]);b.setAttribute('aria-pressed',JSON.stringify(p)===JSON.stringify(current)?'true':'false')});
    var o={};KEYS.forEach(function(k){o[k]=current[k]});code.value='defaultTheme: '+JSON.stringify(o).replace(/,"/g,', "')+',';
  }
  apply(saved&&saved.base===adminKey&&saved.theme?saved.theme:adminTheme);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
