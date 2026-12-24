(function(){
var R=IljuRel,E=IljuEngine,W=ILJU_W,BLOG='https://blog.naver.com/ion459',$=function(i){return document.getElementById(i)},me=null,door='fam',DOORS=['fam','fri','lov','col','bos','sub'];
var hj=function(i){return R.S[i%10]+R.Z[i%12]},ko=function(i){return R.SK[i%10]+R.ZK[i%12]};
function el(t,a,k){var e=document.createElement(t);for(var x in a||{})x==='text'?e.textContent=a[x]:x==='cls'?e.className=a[x]:x==='on'?e.addEventListener('click',a[x]):e.setAttribute(x,a[x]);(k||[]).forEach(function(c){e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e}
function clear(n){while(n.firstChild)n.removeChild(n.firstChild)}
var bat=function(w){return(w.charCodeAt(w.length-1)-0xAC00)%28>0},iga=function(w){return w+(bat(w)?'이':'가')};
function gz(i){return el('span',{},[el('span',{cls:'c'+((i%10)>>1),text:R.S[i%10]}),el('span',{cls:'c'+R.bEl[i%12],text:R.Z[i%12]})])}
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
  if(cal()==='l'){var s=E.lunarToSolar(y,m,d,$('leap').checked);if(!s)return err('음력 달력에 없는 날짜입니다. 월과 일을 다시 확인해 주세요.');y=s.y;m=s.m;d=s.d}
  var r=E.calc(y,m,d,h,mi);if(r.error==='gap')return err('서머타임이 시작되며 건너뛴 시각입니다. 시각을 다시 확인해 주세요.');if(r.error)return err('달력에 없는 날짜입니다. 다시 확인해 주세요.');
  if(r.cands.length===1)return show(r.cands[0].p,r);
  var p=$('pick');clear(p);p.hidden=false;p.appendChild(el('p',{},[el('b',{text:r.unknown?'태어난 시각에 따라 결과가 달라지는 날입니다.':'경계에 있는 시각이라 결과가 둘 이상입니다.'}),' 맞는 쪽을 골라 주세요.'+(r.unknown?' 잘 모르겠다면 맨 위가 가장 넓은 시간대입니다.':'')]));
  r.cands.forEach(function(c){p.appendChild(el('button',{type:'button',cls:'btn',on:function(){p.hidden=true;show(c.p,r)}},[el('span',{text:ko(c.p.day)+'일주 '+hj(c.p.day)}),el('small',{text:c.why+(r.cands.some(function(o){return o!==c&&o.p.day===c.p.day})?' ('+ko(c.p.year)+'년 '+ko(c.p.month)+'월)':'')})]))});
  p.scrollIntoView({behavior:'smooth',block:'center'});
});
function show(p,r){var c=$('chart');clear(c);c.hidden=false;
  c.appendChild(el('div',{cls:'pillars'},[['시',p.hour],['일 (일주)',p.day],['월',p.month],['해',p.year]].map(function(x,i){return el('div',{cls:i===1?'me':''},[el('small',{text:x[0]}),x[1]==null?el('b',{cls:'c3',text:'모름'}):el('b',{cls:'hj'},[el('span',{cls:'c'+((x[1]%10)>>1),text:R.S[x[1]%10]}),el('br'),el('span',{cls:'c'+R.bEl[x[1]%12],text:R.Z[x[1]%12]})]),el('small',{text:x[1]==null?'':ko(x[1])})])})));
  (r.notes||[]).forEach(function(n){c.appendChild(el('p',{cls:'memo',text:n}))});setMe(p.day,true)}
function setMe(i,scroll){me=i;$('pa').value=i;var x=ILJU[i],c=$('card');clear(c);$('cardsec').hidden=$('recsec').hidden=false;
  var pic=el('img',{cls:'pic',alt:ko(i)+'일주 카드. '+x.k+'. '+x.t.join(' ')+' 강점 '+x.s+' 주의할 점 '+x.c+' 대하는 법 '+x.h,width:1080,height:1350});
  blobOf(i).then(function(b){if(me===i)pic.src=URL.createObjectURL(b)});
  c.appendChild(pic);c.appendChild(el('div',{cls:'acts mid'},[el('button',{type:'button',cls:'btn red',text:'카드 보내기 · 저장',on:function(){save(i)}})]));
  c.appendChild(el('div',{cls:'detail'},[el('h3',{text:ko(i)+'일주 카드 크게 읽기'}),el('p',{text:x.t.join(' ')}),
   el('dl',{},[el('dt',{text:'강점'}),el('dd',{text:x.s}),el('dt',{text:'주의할 점'}),el('dd',{text:x.c}),el('dt',{text:'대하는 법'}),el('dd',{text:x.h})]),
   el('p',{cls:'basis',text:'어떤 글자에서 읽었나: '+x.b.join(' · ')}),
   el('div',{cls:'acts'},[el('a',{cls:'btn',href:ILJU_POST[i]||BLOG,target:'_blank',rel:'noopener',text:ILJU_POST[i]?ko(i)+'일주 전문 읽기':'전문 연재 예정 · 블로그 보기'})])]));
  rec();pair();if(scroll)$('cardsec').scrollIntoView({behavior:'smooth'})}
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
  return o}
function pair(){var a=+$('pa').value,b=+$('pb').value,x=$('pair');clear(x);if($('pa').value===''||$('pb').value==='')return;var o=result(a,b);
  x.appendChild(el('div',{cls:'pairbox'},[el('div',{cls:'hj'},[gz(a),' · ',gz(b)]),el('p',{cls:'tone'},['살펴볼 결 '].concat(o.tone.map(function(t){return el('span',{text:t})}))),el('p',{cls:'memo',text:W.hint}),el('p',{cls:'who',text:ILJU_REL[door].who})].concat(o.lines.map(function(l){return el('p',{text:l})}),
   [el('h3',{text:'잘 지내기 위한 세 가지'}),el('ol',{},o.tips.map(function(t){return el('li',{text:t})}).concat([el('li',{},[el('b',{text:'나를 대할 때: '}),ILJU[a].h,el('br'),el('b',{text:'상대를 대할 때: '}),ILJU[b].h])])),
   el('h3',{text:'부딪히기 쉬운 지점과 푸는 법'}),el('p',{text:o.fr}),el('p',{text:'→ '+o.fix}),
   ILJU_REL[door].w?el('p',{cls:'worknote',text:ILJU_WORKNOTE}):'',
   el('div',{cls:'acts'},[el('button',{type:'button',cls:'btn',text:'이 결과 링크 복사',on:function(e){var u=location.href.split('#')[0]+'#p='+a+'-'+b+'-'+door,t=e.target,ok=function(){t.textContent='복사했습니다';setTimeout(function(){t.textContent='이 결과 링크 복사'},1800)};
     navigator.clipboard?navigator.clipboard.writeText(u).then(ok,function(){prompt2(x,u)}):prompt2(x,u)}})])])))}
function prompt2(x,u){x.appendChild(el('p',{cls:'memo',text:u}))}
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
function blobOf(i,full){return drawCard(i,full).then(function(c){return new Promise(function(ok){c.toBlob(ok,'image/png')})})}
function save(i,btn){var name=ko(i)+'일주'+'.png';blobOf(i).then(function(b){var f=window.File?new File([b],name,{type:'image/png'}):null;
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})&&matchMedia('(pointer:coarse)').matches)return navigator.share({files:[f]}).catch(function(){});
  var a=el('a',{href:URL.createObjectURL(b),download:name});document.body.appendChild(a);a.click();a.remove()})}
['pa','pb'].forEach(function(s){$(s).appendChild(el('option',{value:'',text:'고르기'}));for(var i=0;i<60;i++)$(s).appendChild(el('option',{value:i,text:ko(i)+' '+hj(i)}));$(s).addEventListener('change',pair)});
for(var i=0;i<60;i++)(function(i){$('grid').appendChild(el('button',{type:'button',text:ko(i),on:function(){$('chart').hidden=$('pick').hidden=true;setMe(i,true)}}))})(i);
var q=/^#p=(\d+)-(\d+)(?:-(\w+))?$/.exec(location.hash);if(q&&q[1]<60&&q[2]<60){$('pa').value=+q[1];$('pb').value=+q[2];setDoor(DOORS.indexOf(q[3])<0?'fri':q[3]);$('pairsec').scrollIntoView()}
window.IljuDraw=drawCard;window.IljuPair=result;
})();
