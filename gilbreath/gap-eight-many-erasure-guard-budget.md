# The cap-eight composite guard has an exact many-erasure law

For each of the six cap-eight extremizers, keep the full forced wheel through 23, and do not erase parity. The [one-erasure result](https://github.com/eliottcassidy2000/math/blob/8dba0706df8d5281516997216892455d5a5772e1/research/gilbreath-cap-eight-minimum-backup-crt-guard-primes.md) gives additional costs 17,18,17,17,18,17. Here a certificate surviving t−1 erased odd primes needs t distinct odd-divisor witnesses at each omitted even site. The answer for t=3 is **59 additional primes on all six templates**. For every t≥4 the exact answer is **62t−128** on templates 1,3,4,6 and **62t−129** on templates 2,5.

There are 62 omitted even sites in the collars and interior, with 104 old incidences in each template and at most three on a site. For p>23 a shared new check must divide an even difference of size at most 204, so p≤102. It can choose just one residue group, avoiding all marked offsets. All primes in (23,102] have at least one shared group. Let M_p be the largest group size. In the singleton baseline a shared check saves at most M_p−1; summing gives 24 or 25. Above 102 all new checks are singleton and can be assigned independently to any site.

Attaining that total saving requires selecting one maximum group at every small additional prime with no site oversupplied. At t=4 this is feasible on all six templates, so it remains feasible at every higher t. At t=3, the minimal loss from this ideal saving is (1,2,1,1,2,1); adding it to 186−104−(24 or 25) gives 59. To compute the minimal loss, keep the number of remaining useful incidences at each named even site. Taking a group with u currently useful entries spends M_p−u of the loss budget; skipping it spends M_p−1. A group with fewer than two useful entries can be skipped, since the singleton alternative is at least as good and it never takes capacity away from later checks. This calculation neither asserts a prime run nor makes the augmented guards automatic; the exact cost is for strengthening the CRT start progression. For t≥4 one can in fact take the first 62t−128 or 62t−129 primes above 23: all 17 sharing slots are used, and every later prime can serve every singleton.

## Exact JS replay
```js
const T=[[0,2,6,8,12,20,26,30,32,36,42,48,50,56,60,68,72,78,86,90,92,98,102,110,116,120,126,132,138,140,146,152,156,158,162,168,170,176,182,186,188],[0,2,6,8,12,20,26,30,32,36,42,48,50,56,60,68,72,78,86,92,98,102,110,116,120,126,132,138,140,146,152,156,158,162,168,170,176,180,182,186,188],[0,2,6,12,20,26,30,32,36,42,48,50,56,60,68,72,78,86,90,92,98,102,110,116,120,126,132,138,140,146,152,156,158,162,168,170,176,180,182,186,188],[0,2,6,8,12,18,20,26,30,32,36,42,48,50,56,62,68,72,78,86,90,96,98,102,110,116,120,128,132,138,140,146,152,156,158,162,168,176,182,186,188],[0,2,6,8,12,18,20,26,30,32,36,42,48,50,56,62,68,72,78,86,90,96,102,110,116,120,128,132,138,140,146,152,156,158,162,168,176,180,182,186,188],[0,2,6,12,18,20,26,30,32,36,42,48,50,56,62,68,72,78,86,90,96,98,102,110,116,120,128,132,138,140,146,152,156,158,162,168,176,180,182,186,188]];
const P=[3,5,7,11,13,17,19,23],X=[133257821,203708201,74549171,148543511,19384481,89834861];
const mod=(a,p)=>(a%p+p)%p;
const ps=Array.from({length:79},(_,i)=>i+24)
  .filter(p=>Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d));
const solve=function solve({O,old,G,adv,oldsum},t,B){
 const max=c=>Math.max(...c.map(g=>g.length));
 const H=G.slice().sort((a,b)=>a[1].filter(g=>g.length===max(a[1])).length-b[1].filter(g=>g.length===max(b[1])).length);
 let cap=old.map(x=>Math.max(t-x,0)),calls=0;
 function go(i,k){
   ++calls;if(i===H.length)return [];
   const [p,C]=H[i],M=max(C);
   for(const g of C){
     const use=g.filter(j=>cap[j]>0),d=M-use.length;if(d>k||use.length<2)continue;
     use.forEach(j=>cap[j]--);const a=go(i+1,k-d);use.forEach(j=>cap[j]++);
     if(a)return [[p,g.map(j=>O[j])],...a];
   }
   if(k>=M-1)return go(i+1,k-M+1);
   return null;
 }
 return {a:go(0,B),calls};
};
for(let i=0;i<T.length;i++){
  const w=T[i],O=Array.from({length:103},(_,j)=>2*j-8).filter(x=>!w.includes(x));
  const old=O.map(x=>P.filter(p=>(X[i]+x)%p===0).length),G=[];
  for(const p of ps){
    const c=Array.from({length:p},()=>[]), mark=new Set(w.map(x=>mod(x,p)));
    O.forEach((x,j)=>{const r=mod(x,p);if(!mark.has(r))c[r].push(j);});
    const shared=c.filter(x=>x.length>=2);
    if(shared.length)G.push([p,shared]);
  }
  const adv=G.reduce((a,[p,c])=>a+Math.max(...c.map(g=>g.length))-1,0);
  const oldsum=old.reduce((a,b)=>a+b,0), d={O,old,G,adv,oldsum};
  const loss=[1,2,1,1,2,1][i];
  if(O.length!==62||oldsum!==104||Math.max(...old)>3||G.length!==17||
     62*3-104-adv+loss!==59||solve(d,3,loss-1).a||
     !solve(d,3,loss).a||!solve(d,4,0).a)throw Error("guard replay");
}
```
