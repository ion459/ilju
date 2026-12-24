(function(g){
var S='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥',SK='갑을병정무기경신임계',ZK='자축인묘진사오미신유술해',EL='목화토금수';
var bEl=[4,2,0,0,2,1,1,2,3,3,2,4],temp=[-1,-1,1,1,0,1,1,1,0,-1,0,-1];
var mod=function(a,b){return((a%b)+b)%b},pr=function(a,b){return a<b?a+','+b:b+','+a};
var HYEONG={'0,3':1,'2,5':1,'5,8':1,'2,8':1,'1,10':1,'7,10':1,'1,7':1},SELF={4:1,6:1,9:1,11:1};
function stem(a,b){var d=mod(b-a,10),ea=a>>1,eb=b>>1,e=mod(eb-ea,5);
  if(d===5)return{t:'hap'};if(Math.abs(a-b)===6)return{t:'chung',ctl:mod(ea-eb,5)===3?'a':'b'};
  if(d===0)return{t:'same'};if(e===0)return{t:'sib'};
  if(e===1)return{t:'gen',from:'a'};if(e===4)return{t:'gen',from:'b'};
  return{t:'ctl',from:e===2?'a':'b',mix:(a%2)!==(b%2)}}
function branch(a,b){var r=[],s=a+b,d=mod(a-b,12);
  if(a===b)r.push('same');if(d===6)r.push('chung');if(s%12===1)r.push('yuk');if(a!==b&&d%4===0)r.push('sam');
  if(HYEONG[pr(a,b)])r.push('hyeong');if(s%12===7)r.push('hae');if((d===3||d===9)&&s%4===1)r.push('pa');
  if(a!==b&&Math.floor(mod(a-2,12)/3)===Math.floor(mod(b-2,12)/3))r.push('bang');return r}
g.IljuRel={S:S,Z:Z,SK:SK,ZK:ZK,EL:EL,bEl:bEl,temp:temp,stem:stem,branch:branch,
  of:function(a,b){return{s:stem(a%10,b%10),b:branch(a%12,b%12),ta:temp[a%12],tb:temp[b%12]}}};
if(typeof module!=='undefined')module.exports=g.IljuRel;
})(typeof window!=='undefined'?window:globalThis);
