(function(g){
var T=g.ILJU_T||require('./tables.js'),SEOUL=126.98,D0=Date.UTC(1920,0,1);
var terms=[T.t0];for(var i=0;i<T.t.length;i+=3)terms.push(terms[terms.length-1]+42000+parseInt(T.t.substr(i,3),36));
var mod=function(a,b){return((a%b)+b)%b};
function wall(y,m,d,h,mi){return Math.round((Date.UTC(y,m-1,d,h||0,mi||0)-D0)/60000)}
function offAt(u){var o=T.tz[0][1];for(var i=0;i<T.tz.length&&T.tz[i][0]<=u;i++)o=T.tz[i][1];return o}
function toUTC(w){var c=[600,570,540,510].map(function(o){return w-o}).filter(function(u,i){return offAt(u)===[600,570,540,510][i]});return{list:c,utc:c.length?Math.min.apply(0,c):null}}
function sixty(s,b){return mod(6*s-5*b,60)}
function eot(u){var d=new Date(D0+u*60000),n=(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-Date.UTC(d.getUTCFullYear(),0,1))/864e5+1,B=2*Math.PI*(n-81)/364;return 9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B)}
function lmtOf(lon){return Math.round((lon==null?SEOUL:lon)*4)}
function fromUTC(u,LMT){if(LMT==null)LMT=lmtOf();
  var lo=0,hi=terms.length-1;while(lo<hi){var m=(lo+hi+1)>>1;if(terms[m]<=u)lo=m;else hi=m-1}
  var k=lo,Y=1920+Math.floor((k-1)/12),yi=mod(Y-4,60),mo=mod(k-1,12);
  var mi=sixty(mod((yi%10)*2+2+mo,10),mod(mo+2,12));
  var sol=u+LMT,dayN=Math.floor((sol+60)/1440),di=mod(dayN+2422325+49,60);
  var hb=mod(Math.floor((mod(sol,1440)+60)/120),12),hi2=sixty(mod((di%10)*2+hb,10),hb);
  return{year:yi,month:mi,day:di,hour:hi2,sol:mod(sol,1440),near:Math.min(u-terms[k],(terms[k+1]||1e12)-u),y:Y}
}
function lunarToSolar(y,m,d,leap){
  var r=T.l[y-T.ly0];if(!r)return null;if(leap&&r[1]!==m)return null;
  var idx=m-1+((r[1]&&(m>r[1]||(leap&&m===r[1])))?1:0),n=r[0];
  for(var i=0;i<idx;i++)n+=29+ +r[2][i];if(d<1||d>29+ +r[2][idx])return null;
  var t=new Date(D0+(n+d-1)*864e5);return{y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate()}
}
function validSolar(y,m,d){var t=new Date(Date.UTC(y,m-1,d));return t.getUTCFullYear()===y&&t.getUTCMonth()===m-1&&t.getUTCDate()===d}
function calc(y,m,d,h,mi,place){
  if(y<1921||y>2030||!validSolar(y,m,d))return{error:'date'};
  var notes=[],out=[],seen={},L=lmtOf(place&&place.lon),nm=place?place.n:'서울';
  var f=function(t){t=mod(Math.round(t),1440);return('0'+Math.floor(t/60)).slice(-2)+':'+('0'+t%60).slice(-2)};
  var say=function(t){t=mod(Math.round(t),1440);var H=Math.floor(t/60),M=t%60;return(H===0?'밤 12시':H<6?'새벽 '+H+'시':H<12?'아침 '+H+'시':H===12?'낮 12시':H<18?'오후 '+(H-12)+'시':(H<21?'저녁 ':'밤 ')+(H-12)+'시')+(M?' '+M+'분':'')};
  function add(p,why,known){var k=[p.year,p.month,p.day,known?p.hour:''].join();if(seen[k])return;seen[k]=1;out.push({p:{year:p.year,month:p.month,day:p.day,hour:known?p.hour:null},why:why})}
  if(h==null){
    var w0=wall(y,m,d,0,0),step=[];for(var t=0;t<1440;t++){var q=toUTC(w0+t);if(q.utc!=null)step.push([t,fromUTC(q.utc,L)])}
    var groups=[];step.forEach(function(s){var k=[s[1].year,s[1].month,s[1].day].join(),g=groups[groups.length-1];if(g&&g.k===k)g.b=s[0];else groups.push({k:k,a:s[0],b:s[0],p:s[1]})});
    groups.sort(function(a,b){return(b.b-b.a)-(a.b-a.a)});
    groups.forEach(function(g){add(g.p,groups.length>1?f(g.a)+'~'+f(g.b)+' 출생이면':'',false)});
    return{cands:out,unknown:true,notes:notes}
  }
  var q=toUTC(wall(y,m,d,h,mi));if(q.utc==null)return{error:'gap'};
  var off=offAt(q.utc),std=off===600?540:off===570?510:off,E=eot(q.utc);
  if(q.list.length>1)notes.push('서머타임이 끝나 두 번 있었던 시각입니다. 앞 시각으로 계산했습니다.');
  if(off===600||off===570)notes.push('서머타임 기간이라 한 시간을 되돌려 계산했습니다.');
  else if(off===510)notes.push('표준시가 지금보다 30분 늦던 시기라 그만큼 보정했습니다.');
  var p=fromUTC(q.utc,L),W=q.utc+off;add(p,'',true);
  var day0=Math.floor((q.utc+L+60)/1440),R=[
    {k:'mean',n:day0},
    {k:'true',n:Math.floor((q.utc+L+E+60)/1440)},
    {k:'clock',n:Math.floor((q.utc+std+60)/1440)},
    {k:'mid',n:Math.floor((q.utc+L)/1440)}],edge=R.some(function(r){return r.n!==day0});
  var zs=1380-L+off;
  if(edge){
    var why={true:'해의 실제 위치(진태양시)로 재면',clock:'시계로 밤 11시부터 다음 날로 보면',mid:'자정에 날이 바뀐다고 보면'},by={};
    R.slice(1).forEach(function(r){if(r.n!==day0)(by[r.n]=by[r.n]||[]).push(why[r.k])});
    out[0].why='이 페이지의 기준. '+nm+'의 자시('+say(zs)+')부터 다음 날로 보면';
    Object.keys(by).forEach(function(n){var late=+n<day0,di=mod(p.day+(+n-day0),60),hr=late?p.hour:sixty(mod((di%10)*2,10),0);
      add({year:p.year,month:p.month,day:di,hour:hr},by[n].join(' · '),true)});
  }
  var ask=!place&&Math.floor((q.utc+497+60)/1440)!==Math.floor((q.utc+524+60)/1440);
  var into=mod(p.sol+60,120),gap=Math.min(into,120-into);
  if(!edge&&gap<=16){var Z='자축인묘진사오미신유술해',hb=mod(Math.floor((p.sol+60)/120),12),nb=mod(hb+(into<60?-1:1),12);
    if(!((hb===0&&nb===11)||(hb===11&&nb===0)))notes.push('태어난 시각이 '+Z[hb]+'시와 '+Z[nb]+'시의 경계에서 '+(gap<1?'1분도 안 되는':gap+'분')+' 거리입니다. 시주는 옆 칸일 수도 있습니다. 일주는 달라지지 않습니다.')}
  if(place)notes.push(nm+'의 해를 기준으로 시계보다 '+Math.abs(std-L)+'분 '+(std>=L?'늦게':'빠르게')+' 맞추어 계산했습니다.');
  if(p.near<=20){var a=fromUTC(q.utc-21,L),b=fromUTC(q.utc+21,L);[a,b].forEach(function(x){add({year:x.year,month:x.month,day:p.day,hour:p.hour},'절기가 바뀌는 시각 바로 앞뒤라서',true)})}
  return{cands:out,notes:notes,edge:edge,ask:ask,zasi:say(zs),place:nm}
}
g.IljuEngine={calc:calc,lunarToSolar:lunarToSolar,leapOf:function(y){var r=T.l[y-T.ly0];return r?r[1]:0},fromUTC:fromUTC,toUTC:toUTC,wall:wall,terms:terms,eot:eot,lmtOf:lmtOf};
if(typeof module!=='undefined')module.exports=g.IljuEngine;
})(typeof window!=='undefined'?window:globalThis);
