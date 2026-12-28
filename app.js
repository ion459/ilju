(function(){
var R=IljuRel,E=IljuEngine,W=ILJU_W,BLOG='https://blog.naver.com/ion459',$=function(i){return document.getElementById(i)},me=null,door='fam',DOORS=['fam','fri','lov','col','bos','sub'];
var hj=function(i){return R.S[i%10]+R.Z[i%12]},ko=function(i){return R.SK[i%10]+R.ZK[i%12]};
function el(t,a,k){var e=document.createElement(t);for(var x in a||{})x==='text'?e.textContent=a[x]:x==='cls'?e.className=a[x]:x==='on'?e.addEventListener('click',a[x]):e.setAttribute(x,a[x]);(k||[]).forEach(function(c){e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e}
var KEY=[1412251251],WEEK=6048e5,OPEN=false;
function fnv(t){for(var x=2166136261,i=0;i<t.length;i++)x=Math.imul(x^t.charCodeAt(i),16777619);return x>>>0}
function box(k,v){for(var i=0;i<2;i++)try{var b=i?sessionStorage:localStorage;if(v===undefined){var g=b.getItem(k);if(g)return g}else{b.setItem(k,v);return}}catch(e){}return null}
function enter(){var k=/[?&]k=([\w-]+)/.exec(location.search),t=+box('ilju_open');OPEN=!!(k&&KEY.indexOf(fnv(k[1]))>=0)||OPEN||t>0&&Math.abs(Date.now()-t)<WEEK;if(OPEN)box('ilju_open',String(Date.now()));
  if(k)try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}}
function blogTo(i){return i!=null&&ILJU_POST[i]||ILJU_DOOR||BLOG}
function clear(n){while(n.firstChild)n.removeChild(n.firstChild)}
var bat=function(w){return(w.charCodeAt(w.length-1)-0xAC00)%28>0},iga=function(w){return w+(bat(w)?'이':'가')};
function gz(i){return el('span',{},[el('span',{cls:'c'+((i%10)>>1),text:R.S[i%10]}),el('span',{cls:'c'+R.bEl[i%12],text:R.Z[i%12]})])}
var PLACE=[['서울·경기·인천',[['서울',126.98],['인천',126.71],['수원',127.03],['고양·파주',126.8],['성남·용인',127.15],['평택',127.11],['의정부·양주',127.05]]],['강원',[['춘천',127.73],['원주',127.95],['강릉',128.9],['속초',128.59],['동해·삼척',129.13],['태백',128.99],['철원',127.31]]],['충청',[['대전',127.38],['세종',127.29],['청주',127.49],['충주',127.93],['제천',128.19],['천안·아산',127.1],['서산·태안',126.45],['보령',126.61]]],['전라',[['광주',126.85],['전주',127.15],['군산',126.74],['익산',126.96],['남원',127.39],['목포',126.39],['순천',127.49],['여수',127.66],['해남·완도',126.6]]],['경상',[['대구',128.6],['부산',129.08],['울산',129.31],['포항',129.36],['경주',129.22],['안동',128.73],['구미·김천',128.34],['상주·문경',128.17],['창원·마산',128.68],['진주',128.11],['거제·통영',128.6],['울릉도',130.9]]],['제주',[['제주',126.53],['서귀포',126.56]]],['그 밖',[['백령도',124.7],['북한 평양',125.75],['북한 함흥',127.54]]]];
enter();
PLACE.forEach(function(g){var o=el('optgroup',{label:g[0]});g[1].forEach(function(p){o.appendChild(el('option',{value:p[0]+'|'+p[1],text:p[0]}))});$('place').appendChild(o)});
$('place').appendChild(el('option',{value:'?',text:'모르겠습니다'}));$('place').appendChild(el('option',{value:'x',text:'해외'}));
$('place').addEventListener('change',function(){$('place').parentNode.className='place'});
var num=function(i){var v=$(i).value.trim();return/^\d+$/.test(v)?+v:NaN};
function cal(){return document.querySelector('input[name=cal]:checked').value}
function leapbox(){var ok=cal()==='l'&&E.leapOf(num('y'))===num('m')&&num('m')>0;$('leapbox').hidden=!ok;if(!ok)$('leap').checked=false}
['y','m'].forEach(function(i){$(i).addEventListener('input',leapbox)});document.querySelectorAll('input[name=cal]').forEach(function(r){r.addEventListener('change',leapbox)});
$('nt').addEventListener('change',function(){['h','mi'].forEach(function(i){$(i).disabled=$('nt').checked;if($('nt').checked)$(i).value=''})});
$('form').addEventListener('submit',function(ev){ev.preventDefault();var err=function(s){$('err').textContent=s;};err('');
  ['pick','chart'].forEach(function(i){$(i).hidden=true});
  var y=num('y'),m=num('m'),d=num('d'),nt=$('nt').checked,h=null,mi=0;
  if(!(y>=1921&&y<=2030))return err('태어난 해는 1921년부터 2030년까지 네 자리로 적어 주세요.');
  if(!(m>=1&&m<=12&&d>=1&&d<=31))return err('월과 일을 다시 확인해 주세요.');
  if(!nt){h=num('h');mi=$('mi').value.trim()===''?0:num('mi');if(!(h>=0&&h<=23&&mi>=0&&mi<=59))return err('태어난 시각을 0~23시, 0~59분으로 적거나 "시각을 모릅니다"를 눌러 주세요.')}
  var pv=$('place').value,place=pv.indexOf('|')>0?{n:pv.split('|')[0],lon:+pv.split('|')[1]}:null;$('place').parentNode.className='place';
  if(pv==='x')return err('해외에서 태어난 분은 아직 계산하지 못합니다. 이미 일주를 안다면 위의 "바로 고르기"를 눌러 주세요.');
  if(cal()==='l'){var s=E.lunarToSolar(y,m,d,$('leap').checked);if(!s)return err('음력 달력에 없는 날짜입니다. 월과 일을 다시 확인해 주세요.');y=s.y;m=s.m;d=s.d}
  var r=E.calc(y,m,d,h,mi,place);if(r.error==='gap')return err('서머타임이 시작되며 건너뛴 시각입니다. 시각을 다시 확인해 주세요.');if(r.error)return err('달력에 없는 날짜입니다. 다시 확인해 주세요.');
  if(r.ask&&pv===''){$('place').parentNode.className='place need';$('place').focus();return err('태어난 곳에 따라 일주가 달라지는 시각입니다. 태어난 곳을 골라 주세요. 모르면 "모르겠습니다"를 고르세요.')}
  if(r.cands.length===1)return show(r.cands[0].p,r);
  var p=$('pick');clear(p);p.hidden=false;p.appendChild(el('p',{},[el('b',{text:r.unknown?'태어난 시각에 따라 결과가 달라지는 날입니다.':r.edge?'하루가 바뀌는 때(자시)에 태어나셨습니다. 보는 기준에 따라 일주가 갈립니다.':'경계에 있는 시각이라 결과가 둘 이상입니다.'}),(r.edge?' 카드를 둘 다 읽어 보고 더 나다운 쪽을 골라 보세요.':' 맞는 쪽을 골라 주세요.')+(r.unknown?' 잘 모르겠다면 맨 위가 가장 넓은 시간대입니다.':'')]));
  r.cands.forEach(function(c){p.appendChild(el('button',{type:'button',cls:'btn',on:function(){p.hidden=true;show(c.p,r)}},[el('span',{text:ko(c.p.day)+'일주 '+hj(c.p.day)}),el('small',{text:c.why+(r.cands.some(function(o){return o!==c&&o.p.day===c.p.day})?' ('+ko(c.p.year)+'년 '+ko(c.p.month)+'월)':'')})]))});
  p.scrollIntoView({behavior:'smooth',block:'center'});
});
function show(p,r){var c=$('chart');clear(c);c.hidden=false;
  c.appendChild(el('div',{cls:'pillars'},[['시',p.hour],['일 (일주)',p.day],['월',p.month],['해',p.year]].map(function(x,i){return el('div',{cls:i===1?'me':''},[el('small',{text:x[0]}),x[1]==null?el('b',{cls:'c3',text:'모름'}):el('b',{cls:'hj'},[el('span',{cls:'c'+((x[1]%10)>>1),text:R.S[x[1]%10]}),el('br'),el('span',{cls:'c'+R.bEl[x[1]%12],text:R.Z[x[1]%12]})]),el('small',{text:x[1]==null?'':ko(x[1])})])})));
  (r.notes||[]).forEach(function(n){c.appendChild(el('p',{cls:'memo',text:n}))});setMe(p.day,true)}
function setMe(i,scroll){me=i;$('pa').value=i;var x=ILJU[i],c=$('card');clear(c);$('cardsec').hidden=$('recsec').hidden=false;
  var pic=el('img',{cls:'pic',alt:ko(i)+'일주 카드. '+x.k+'. '+x.t.join(' ')+' 강점 '+x.s+' 주의할 점 '+x.c+' 대하는 법 '+x.h,width:1080,height:1350});
  blobOf(i).then(function(b){if(me===i)pic.src=URL.createObjectURL(b)});
  c.appendChild(pic);c.appendChild(el('div',{cls:'acts mid'},[el('button',{type:'button',cls:'btn ink',text:'카드 보내기',on:function(){send(blobOf(i),ko(i)+'일주','나는 '+ko(i)+'일주래. 너는 어떤 일주야?',c.querySelector('.done'))}})]));c.appendChild(el('p',{cls:'done',role:'status'}));c.appendChild(toBlog(i));
  c.appendChild(el('div',{cls:'detail'},[el('h3',{text:ko(i)+'일주 카드 크게 읽기'}),el('p',{text:x.t.join(' ')}),
   el('dl',{},[el('dt',{text:'강점'}),el('dd',{text:x.s}),el('dt',{text:'주의할 점'}),el('dd',{text:x.c}),el('dt',{text:'대하는 법'}),el('dd',{text:x.h})]),
   el('p',{cls:'basis',text:'어떤 글자에서 읽었나: '+x.b.join(' · ')})]));
  rec();pair();if(scroll)$('cardsec').scrollIntoView({behavior:'smooth'})}
function toBlog(i){var open=ILJU_POST[i]||Date.now()>=Date.UTC(2027,0,1,9,30),k=ko(i)+'일주';
  return el('a',{cls:'toblog',href:blogTo(i),target:'_blank',rel:'noopener',referrerpolicy:'origin'},[el('b',{text:open?k+' 이야기, 블로그에서 더 읽기':'블로그에서 일주 이야기 읽기'}),
   el('span',{text:open?'일상 장면, 옛 책의 구절, 심리학·데이터·AI의 눈으로 다시 본 '+k+'입니다.':'예순 가지 일주 이야기를 새해 첫날까지 모두 올립니다. '+k+' 글이 아직 없다면 먼저 올라온 글부터 읽어 보세요.'})])}
function why(a,b){var r=R.of(a,b),s={hap:'천간이 합을 이루고,',chung:'천간이 서로를 깨우고,',same:'천간이 같고,',sib:'같은 '+R.EL[(a%10)>>1]+' 기운이고,',gen:r.s.from==='a'?'내가 북돋아 주고,':'나를 북돋아 주고,',ctl:r.s.from==='a'?'내가 다잡아 주고,':'나를 다잡아 주고,'}[r.s.t];
  var k=r.b.includes('same')?'지지가 같아 생활의 결이 닮았습니다.':r.b.includes('yuk')?'지지는 육합으로 맞물립니다.':r.b.includes('sam')?'지지는 같은 목표를 향합니다.':r.b.includes('bang')?'지지는 같은 계절에 있습니다.':r.ta*r.tb<0?'계절의 온도가 달라 서로에게 새롭습니다.':'지지는 서로의 거리를 지켜 줍니다.';
  if(r.b.includes('hae')&&!r.b.includes('bang')||r.b.includes('pa')&&!r.b.includes('yuk'))k='지지는 가끔 다시 맞춰 볼 일이 생깁니다.';return s+' '+k}
function rec(){if(me===null)return;var b=$('rec');clear(b);ILJU_REC[me][door].forEach(function(j,t){var w=ILJU_TYPE[door][t];
  b.appendChild(el('button',{type:'button',on:function(){$('pb').value=j;pair();$('pairsec').scrollIntoView({behavior:'smooth'})}},[el('span',{cls:'hj'},[gz(j),el('small',{text:ko(j)})]),el('span',{},[el('strong',{text:w[0]}),' · '+w[1],el('p',{text:why(me,j)})])]))})}
function setDoor(d){door=d;document.querySelectorAll('.doors button').forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-d')===d)});rec();pair()}
document.querySelectorAll('.doors').forEach(function(box){DOORS.forEach(function(d){box.appendChild(el('button',{type:'button','data-d':d,'aria-pressed':d===door,text:ILJU_REL[d].n,on:function(){setDoor(d)}}))})});
function result(a,b,d){d=d||door;var r=R.of(a,b),D=ILJU_REL[d],g=((((b%10)>>1)-((a%10)>>1))+5)%5,G=D.g[g],na=ko(a),nb=ko(b);if(na===nb){na='나';nb='상대'}
  var f=function(t){return t.replace('{ss}',R.S[a%10]+R.S[b%10]).replace('{bb}',a%12===b%12?R.Z[a%12]:R.Z[a%12]+R.Z[b%12])};
  var B=function(k){return D.w?Object.assign({},W.branch[k],ILJU_WORK[k]):W.branch[k]};
  var order=['chung','yuk','sam','hyeong','hae','pa','same','bang'],k=order.filter(function(x){return r.b.includes(x)})[0]||'none',s=W.stem[r.s.t],z=B(k);
  var hard=['chung','hyeong','hae','pa'].filter(function(x){return r.b.includes(x)})[0],H=hard&&B(hard);
  var t=[s.tone,z.tone].filter(function(x,i,A){return x&&A.indexOf(x)===i});
  var za=a%12,zb=b%12,weak=k==='sam'&&[0,3,6,9].indexOf(za)<0&&[0,3,6,9].indexOf(zb)<0;
  var o={tone:t,lines:[G[0]],tips:[typeof G[1]==='string'?G[1]:G[1][(a%2)!==(b%2)?0:1],f(z.tip)],fr:H?f(H.fr):G[2],fix:H?f(H.fix):G[3],group:g};
  if(r.s.t==='hap')o.lines.push(f(D.w?ILJU_WORK.hap:s.line));if(r.s.t==='chung')o.lines.push(f(s.line));
  o.lines.push(f(weak?W.samweak:z.line));
  if(hard&&hard!==k)o.lines.push(f(H.line).replace('지지가','다만 지지에는').replace(/ (형|파|해)입니다\. /,' $1도 있습니다. '));
  if(za===zb&&[4,6,9,11].indexOf(za)>=0)o.lines.push(f(W.self));
  if(r.ta*r.tb<0)o.lines.push(W.temp.mix.replace('{c}',r.ta<0?na:nb).replace('{w}',r.ta<0?nb:na));
  var V=ILJU_LIFE[D.w?1:0][k];if(k==='sam')V=V[[2,8,5,11].indexOf(zb)>=0?0:[0,3,6,9].indexOf(zb)>=0?1:2];if(k==='none')V=V[((R.bEl[zb]-R.bEl[za])+5)%5];
  o.head=G[0].split('. ')[0].replace(/\.$/,'')+'. '+V;o.card=[f(z.tip),ILJU[b].h];return o}
function gate(a){var p=ILJU_POST[a]?ko(a)+'일주 글에서 열기':'블로그에서 열기';
  return el('div',{cls:'gate'},[el('b',{text:'나머지는 블로그에서 열립니다'}),el('p',{text:'블로그 글 속의 일주 페이지 링크를 누르면 카드 전체가 열립니다. 카카오톡으로 보낼 수도 있습니다.'}),
   el('a',{cls:'go',href:blogTo(a),target:'_blank',rel:'noopener',referrerpolicy:'origin',text:p}),el('small',{text:'한 번 열면 이 기기에서 7일 동안 그대로 쓸 수 있습니다.'})])}
function pair(){var a=+$('pa').value,b=+$('pb').value,x=$('pair');clear(x);if($('pa').value===''||$('pb').value==='')return;var o=result(a,b),D=ILJU_REL[door],d=door,key=[a,b,d].join();x.setAttribute('data-k',key);
  var pic=el('img',{cls:'pic',width:1080,height:1350,alt:ko(a)+'일주와 '+ko(b)+'일주가 '+D.n+' 만나면. '+o.head+(OPEN?' '+o.card.join(' ')+' '+o.fr+' '+o.fix:'')}),job=toBlob(drawPair(a,b,d,!OPEN)),done=el('p',{cls:'done',role:'status'});
  job.then(function(f){if(x.getAttribute('data-k')===key)pic.src=URL.createObjectURL(f)});
  x.appendChild(el('div',{cls:'acts'}));x.appendChild(pic);
  if(!OPEN)return void x.appendChild(gate(a));
  x.appendChild(el('div',{cls:'acts mid'},[el('button',{type:'button',cls:'btn ink',text:'두 사람 카드 보내기',on:function(){send(job,ko(a)+'_'+ko(b)+'_'+D.n,D.w?'우리 둘이 함께 일하면 이런 사이라고 하네요. 어떻게 생각하세요?':'우리 둘이 이런 사이래 ㅎㅎ 어떻게 생각해?',done)}})]));x.appendChild(done);
  x.appendChild(el('details',{cls:'pairbox'},[el('summary',{text:'글로 자세히 읽기'}),el('div',{cls:'hj'},[gz(a),' · ',gz(b)]),el('p',{cls:'tone'},['살펴볼 결 '].concat(o.tone.map(function(t){return el('span',{text:t})}))),el('p',{cls:'memo',text:W.hint}),el('p',{cls:'who',text:D.who})].concat(o.lines.map(function(l){return el('p',{text:l})}),
   [el('h3',{text:'잘 지내기 위한 세 가지'}),el('ol',{},o.tips.map(function(t){return el('li',{text:t})}).concat([el('li',{},[el('b',{text:'나를 대할 때: '}),ILJU[a].h,el('br'),el('b',{text:'상대를 대할 때: '}),ILJU[b].h])])),
   el('h3',{text:'부딪히기 쉬운 지점과 푸는 법'}),el('p',{text:o.fr}),el('p',{text:'→ '+o.fix}),
   D.w?el('p',{cls:'worknote',text:ILJU_WORKNOTE}):''])));
  x.appendChild(toBlog(b))}
var LONG=true,UP={30:50,50:85,6:50,41:50,10:25,21:25,56:25,53:35},EC=['#91A88B','#C98B80','#BBA174','#A8ADB5','#829BB5'],EK=['#26734d','#b23427','#8a6414','#59606b','#23507f'],PAPER='#FFFBF2';
function load(src){return new Promise(function(ok){var m=new Image();m.onload=function(){ok(m)};m.onerror=function(){ok(null)};m.src=src})}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function drawCard(i,full){if(full===undefined)full=LONG;var x=ILJU[i],e=(i%10)>>1;
  return Promise.all([load('img/'+(i<10?'0':'')+i+'.webp'),load('seal.png')].concat(document.fonts?[['700 48px CardKo','가'],['400 32px CardKo','가'],['700 80px CardHan','甲']].map(function(q){return document.fonts.load(q[0],q[1]).catch(function(){})}):[])).then(function(m){
  var c=el('canvas',{width:1080,height:1350}),g=c.getContext('2d'),X=51.5,Y=51.5,W0=977,H0=1247,KO='CardKo,"Nanum Myeongjo","Noto Serif KR",serif',HN='CardHan,"Noto Serif KR","Noto Serif CJK KR",serif';
  g.fillStyle='#fff';g.fillRect(0,0,1080,1350);rr(g,32,32,1016,1286,16);g.fillStyle=PAPER;g.fill();
  g.save();rr(g,X,Y,W0,H0,8);g.clip();
  if(m[0])g.drawImage(m[0],X,Y-(full?UP[i]||0:0),W0,W0);else{var w=g.createLinearGradient(0,Y,0,Y+W0);w.addColorStop(0,EC[e]);w.addColorStop(1,PAPER);g.globalAlpha=.45;g.fillStyle=w;g.fillRect(X,Y,W0,W0);g.globalAlpha=1}
  var f0=full?500:640,f1=full?650:W0-60,f=g.createLinearGradient(0,Y+f0,0,Y+f1);f.addColorStop(0,'rgba(255,251,242,0)');f.addColorStop(.55,'rgba(255,251,242,.82)');f.addColorStop(1,PAPER);g.fillStyle=f;g.fillRect(X,Y+f0,W0,H0-f0);g.restore();
  rr(g,32,32,1016,1286,16);g.lineWidth=3;g.strokeStyle=EC[e];g.stroke();rr(g,X,Y,W0,H0,8);g.lineWidth=1.5;g.globalAlpha=.65;g.stroke();g.globalAlpha=1;
  g.textAlign='left';g.textBaseline='alphabetic';var y=full?752:985,ha=R.S[i%10],hb=R.Z[i%12],kn=ko(i)+'일주';
  g.font='700 88px '+HN;var wa=g.measureText(ha).width,wb=g.measureText(hb).width;g.font='700 50px '+KO;var wk=g.measureText(kn).width,x0=(1080-wa-wb-24-wk)/2;
  g.fillStyle=EK[e];g.font='700 88px '+HN;g.fillText(ha,x0,y);g.fillStyle=EK[R.bEl[i%12]];g.fillText(hb,x0+wa,y);g.fillStyle='#2b2a27';g.font='700 50px '+KO;g.fillText(kn,x0+wa+wb+24,y-8);
  var brk=function(s,w){var L=[''],k=0;s.split(' ').forEach(function(q){if(L[k]&&g.measureText(L[k]+' '+q).width>w){k++;L[k]=''}L[k]+=(L[k]?' ':'')+q});return L},bal=function(s,w){var n=brk(s,w).length,v=w;while(n>1&&v>w*.5&&brk(s,v-10).length===n)v-=10;return brk(s,v)};
  if(full){g.textAlign='center';g.font='700 42px '+KO;g.fillStyle='#4a4740';g.fillText(x.k,540,y+64);
   g.font='400 32px '+KO;var T=bal(x.t.join(' '),790);g.font='400 31px '+KO;var IT=[['강점',x.s],['주의할 점',x.c],['대하는 법',x.h]].map(function(q){return[q[0],bal(q[1],620)]}),n=IT.reduce(function(v,q){return v+q[1].length},0);
   var top=y+88,bot=1220,free=bot-top-T.length*44-n*42,gp=Math.min(20,Math.max(8,free/5)),yy=top+(free-gp*4)/2+32;
   g.font='400 32px '+KO;T.forEach(function(l){g.fillText(l,540,yy);yy+=44});yy+=gp-24;
   g.strokeStyle=EC[e];g.globalAlpha=.7;g.lineWidth=1.5;g.beginPath();g.moveTo(480,yy);g.lineTo(600,yy);g.stroke();g.globalAlpha=1;yy+=gp+28;
   g.textAlign='left';IT.forEach(function(q){g.font='700 29px '+KO;g.fillStyle=EK[e];g.fillText(q[0],140,yy);g.font='400 31px '+KO;g.fillStyle='#3d3a34';q[1].forEach(function(l){g.fillText(l,322,yy);yy+=42});yy+=gp});window.__fit=[i,free,T.length,n,yy];g.textAlign='center'}
  else{g.textAlign='center';g.font='700 44px '+KO;g.fillStyle='#4a4740';g.fillText(x.k,540,y+80);
  g.font='400 38px '+KO;g.fillStyle='#4a4740';var L=[''],k=0;x.t[0].split(' ').forEach(function(q){if(g.measureText(L[k]+' '+q).width>800){k++;L[k]=''}L[k]+=(L[k]?' ':'')+q});L.forEach(function(l,n){g.fillText(l,540,y+(L.length>1?142:150)+n*50)});}
  g.font='400 26px '+KO;g.fillStyle='#7A7568';g.fillText('일주의 상징으로 읽는 성향 이야기',540,1262);
  g.font='400 11px '+KO;g.fillStyle='#8a8172';g.fillText('blog.naver.com/ion459',540,1311);
  g.font='700 42px '+KO;if(m[1])g.drawImage(m[1],540+g.measureText(x.k).width/2+14,y+26,46,46);
  return c})}
function foot(g,e){g.textAlign='center';g.font='700 31px '+KO1;g.fillStyle=EK[e];g.fillText('나는 어떤 일주일까?',540,1242);g.font='400 28px '+KO1;g.fillStyle='#6d6759';g.fillText('blog.naver.com/ion459',540,1279)}
function drawPair(a,b,d,peek){var o=result(a,b,d),D=ILJU_REL[d],e=(a%10)>>1,e2=(b%10)>>1,im=function(i){return load('img/'+(i<10?'0':'')+i+'.webp')};
  return Promise.all([im(a),im(b),load('seal.png'),fonts()]).then(function(m){
  var c=el('canvas',{width:1080,height:1350}),g=c.getContext('2d');
  g.fillStyle='#fff';g.fillRect(0,0,1080,1350);rr(g,32,32,1016,1286,16);g.fillStyle=PAPER;g.fill();
  var gr=g.createLinearGradient(32,0,1048,0);gr.addColorStop(0,EC[e]);gr.addColorStop(1,EC[e2]);
  g.lineWidth=3;g.strokeStyle=gr;g.stroke();rr(g,51.5,51.5,977,1247,8);g.lineWidth=1.5;g.globalAlpha=.65;g.stroke();g.globalAlpha=1;
  g.textBaseline='alphabetic';g.textAlign='center';
  var T=D.n+' 만나면';g.font='700 44px '+KO1;g.fillStyle='#2b2a27';var tw=g.measureText(T).width;g.fillText(T,540-28,122);if(m[2])g.drawImage(m[2],540-28+tw/2+14,84,46,46);
  var S=452,SH=340,GX=[76,552],GY=150;[[a,e,m[0]],[b,e2,m[1]]].forEach(function(p,n){var x=GX[n],i=p[0];
    g.save();rr(g,x,GY,S,SH,24);g.clip();if(p[2]){var w=p[2].width;g.drawImage(p[2],0,Math.min((UP[i]||0)/977*w,w*(1-SH/S)),w,w*SH/S,x,GY,S,SH)}else{g.fillStyle=EC[p[1]];g.globalAlpha=.4;g.fillRect(x,GY,S,SH)}g.restore();
    rr(g,x,GY,S,SH,24);g.lineWidth=3;g.strokeStyle=EC[p[1]];g.stroke();
    var ha=R.S[i%10],hb=R.Z[i%12],k=ko(i)+'일주',cx=x+S/2;g.textAlign='left';g.font='700 48px '+HN1;var wa=g.measureText(ha).width,wb=g.measureText(hb).width;g.font='700 34px '+KO1;var wk=g.measureText(k).width,x0=cx-(wa+wb+14+wk)/2;
    g.font='700 48px '+HN1;g.fillStyle=EK[p[1]];g.fillText(ha,x0,GY+SH+58);g.fillStyle=EK[R.bEl[i%12]];g.fillText(hb,x0+wa,GY+SH+58);g.fillStyle='#2b2a27';g.font='700 34px '+KO1;g.fillText(k,x0+wa+wb+14,GY+SH+54);
    g.textAlign='center';g.font='400 27px '+KO1;g.fillStyle='#4a4740';g.fillText(ILJU[i].k,cx,GY+SH+98);
    var who=n?'상대':'나';g.font='700 25px '+KO1;var ww=g.measureText(who).width+30;rr(g,x+16,GY+16,ww,42,21);g.fillStyle='rgba(255,251,242,.94)';g.fill();g.fillStyle='#2b2a27';g.fillText(who,x+16+ww/2,GY+46)});
  var H=null,hs=42;for(;;hs-=2){g.font='700 '+hs+'px '+KO1;H=bal(g,o.head,880);if(H.length<=2||hs<=32)break}
  var rows=[['해 보기',o.card[0]],['대하는 법',o.card[1]],['부딪힐 때',o.fr],['푸는 법',o.fix]],fs=38,lh=50,L,n,top=GY+SH+98,bot=1200;
  for(;;fs-=1){g.font='400 '+fs+'px '+KO1;lh=Math.round(fs*1.32);L=rows.map(function(q){return[q[0],bal(g,q[1],724)]});n=L.reduce(function(v,q){return v+q[1].length},0);
    if(top+34+H.length*(hs+12)+24+n*lh+3*12<=bot||fs<=26)break}
  var used=H.length*(hs+12)+n*lh,gap=Math.min(26,(bot-top-used)/6.2),y=top+gap*1.25+hs;
  g.textAlign='center';g.font='700 '+hs+'px '+KO1;g.fillStyle='#2b2a27';H.forEach(function(l){g.fillText(l,540,y);y+=hs+12});
  var cut=Math.round(y-hs+8);y+=gap*1.1+fs-hs;g.textAlign='left';L.forEach(function(q){if(q[0]){g.font='700 '+(fs-2)+'px '+KO1;g.fillStyle=EK[e];g.fillText(q[0],88,y)}g.font='400 '+fs+'px '+KO1;g.fillStyle='#2b2a27';q[1].forEach(function(l){g.fillText(l,262,y);y+=lh});y+=gap*.8});
  window.__pfit=[a,b,d,H.length,hs,fs,n,Math.round(y-gap*.8-lh),Math.round(gap*10)/10];
  if(peek){var hh=1204-cut,s1=el('canvas',{width:44,height:Math.round(hh/22)}),q1=s1.getContext('2d');q1.imageSmoothingQuality='high';q1.drawImage(c,56,cut,968,hh,0,0,s1.width,s1.height);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.fillStyle=PAPER;g.fillRect(56,cut,968,hh);g.drawImage(s1,0,0,s1.width,s1.height,56,cut,968,hh)}
  foot(g,e);return c})}
var KO1='CardKo,CardHan,"Nanum Myeongjo","Noto Serif KR",serif',HN1='CardHan,"Noto Serif KR","Noto Serif CJK KR",serif';
function brk(g,s,w){var L=[''],k=0;s.split(' ').forEach(function(q){if(L[k]&&g.measureText(L[k]+' '+q).width>w){k++;L[k]=''}L[k]+=(L[k]?' ':'')+q});return L}
function bal(g,s,w){var n=brk(g,s,w).length,v=w;while(n>1&&v>w*.5&&brk(g,s,v-10).length===n)v-=10;return brk(g,s,v)}
function fonts(){return document.fonts?Promise.all([['700 48px CardKo','가'],['400 32px CardKo','가'],['700 80px CardHan','甲']].map(function(q){return document.fonts.load(q[0],q[1]).catch(function(){})})):Promise.resolve()}
function toBlob(p){return p.then(function(c){return new Promise(function(ok){c.toBlob(ok,'image/jpeg',.93)})})}
var KEEP={};function blobOf(i){return KEEP[i]||(KEEP[i]=toBlob(drawCard(i)))}
function toPng(b){return new Promise(function(ok,no){var m=new Image(),u=URL.createObjectURL(b);m.onload=function(){var c=el('canvas',{width:m.naturalWidth,height:m.naturalHeight});c.getContext('2d').drawImage(m,0,0);URL.revokeObjectURL(u);c.toBlob(ok,'image/png')};m.onerror=no;m.src=u})}
function copyText(t){return navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(function(){return true},function(){return false}):Promise.resolve(false)}
function send(job,name,say,done){var msg=say+'\n'+BLOG,touch=matchMedia('(pointer:coarse)').matches,NOTE=' 함께 보낼 한마디와 블로그 주소도 복사해 두었습니다. 대화창에 붙여 넣어 보세요.';
  if(!touch){var hand=function(){done.textContent='위의 카드 그림을 마우스 오른쪽 버튼으로 눌러 복사한 다음, 카카오톡 대화창에 붙여 넣어 주세요.'};
    if(!(navigator.clipboard&&navigator.clipboard.write&&window.ClipboardItem))return hand();
    return navigator.clipboard.write([new ClipboardItem({'image/png':job.then(toPng)})]).then(function(){done.textContent='카드를 복사했습니다. 카카오톡 대화창에서 Ctrl+V(맥은 ⌘V)로 붙여 넣어 보내세요. ';
      var q=el('button',{type:'button',cls:'say',text:'한마디와 블로그 주소도 복사하기',on:function(){copyText(msg).then(function(ok){q.textContent=ok?'한마디를 복사했습니다. 대화창에 붙여 넣으세요':'복사하지 못했습니다'})}});done.appendChild(q)},hand)}
  var cp=copyText(msg),hold=function(){return cp.then(function(ok){done.textContent='위의 카드 그림을 길게 누르면 카카오톡으로 보낼 수 있습니다.'+(ok?NOTE:'')})};
  return job.then(function(b){var f=window.File?new File([b],name+'.jpg',{type:'image/jpeg'}):null;
    if(!(f&&navigator.canShare&&navigator.canShare({files:[f]})))return hold();
    return navigator.share({files:[f]}).then(function(){return cp.then(function(ok){done.textContent='카드를 보냈습니다.'+(ok?NOTE:'')})},function(e){if(e&&e.name==='AbortError')done.textContent='';else return hold()})})}
var ORD=[];for(var a=0;a<10;a++)for(var b=a%2;b<12;b+=2)ORD.push((6*a-5*b+60)%60);
['pa','pb'].forEach(function(s){$(s).appendChild(el('option',{value:'',text:'고르기'}));for(var g=0;g<10;g++){var o=el('optgroup',{label:R.SK[g]+' '+R.S[g]});ORD.slice(g*6,g*6+6).forEach(function(i){o.appendChild(el('option',{value:i,text:ko(i)+' '+hj(i)}))});$(s).appendChild(o)}$(s).addEventListener('change',pair)});
ORD.forEach(function(i){$('grid').appendChild(el('button',{type:'button',text:ko(i),on:function(){$('chart').hidden=$('pick').hidden=true;setMe(i,true)}}))});
var q=/^#p=(\d+)-(\d+)(?:-(\w+))?$/.exec(location.hash);if(q&&q[1]<60&&q[2]<60){$('pa').value=+q[1];$('pb').value=+q[2];setDoor(DOORS.indexOf(q[3])<0?'fri':q[3]);$('pairsec').scrollIntoView()}
function wake(){if(OPEN)return;enter();if(OPEN)pair()}
addEventListener('storage',wake);addEventListener('focus',wake);document.addEventListener('visibilitychange',function(){if(!document.hidden)wake()});
if(location.hostname==='127.0.0.1'){window.IljuDraw=drawCard;window.IljuDrawPair=drawPair;window.IljuPair=result}
})();
