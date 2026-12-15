# Exactly 50 exceptions to the two-slope width-thirteen law

The [eventual all-scale law](https://github.com/eliottcassidy2000/math/blob/52f5588b54dda9aa81c4d32a224a393ca96c7d61/research/gilbreath-mod-five-sharp-width-eventual-all-scale-span-law.md) holds at every scale \(s\ge16017\), and this cutoff is sharp. In fact it fails at exactly the 50 scales below, and at every other scale its chosen sign word is the unique minimizer. The scope is wheel admissibility of the sharp-width mod-five tent, not occurrence in the consecutive-prime array.

1, 5, 7, 9, 11, 13, 14, 18, 19, 21, 25, 33, 45, 55, 65, 77, 91, 99, 112, 117, 121, 143, 154, 182, 198, 209, 231, 234, 247, 273, 275, 325, 429, 495, 585, 715, 847, 1001, 1232, 1287, 1456, 1573, 2002, 2574, 2717, 3003, 3575, 6435, 11011, 16016.

At the last exception \(s=16016=1001\cdot16\), word 812, shape sum 38, and minimum half-gap \(3\cdot1001\) give span 1,295,294. Word 87 has shape sum 31 but needs minimum half-gap \(12\cdot1001\), yielding 1,305,304. The last exception is therefore an actual gap between the two costs, not a tie.

## Divide out forced wheel content first

As in the atlas [CRT guard card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/dickson-consecutive-prime-packet-crt-guards.md), localized primes may be handled separately, but the resulting admissibility does not imply prime realization. Here the carrier is the signed tent plus its initial height, the mark is its wheel residue, and the projection discards precisely the primes at which the packet collapses to a point.

Write \(P=15015\), \(g=\gcd(s,P)\), \(H=P/g\), \(s=gt\). For every prime \(p\mid g\), the source rule forces \(p\mid m\). Hence \(m=gk\). At each remaining wheel, \(g\) is invertible, so admissibility tests only \((t,k)\) and the word modulo that prime. Equivalently, check whether the unit mask includes \(k/t\pmod p\). The cost after dividing by \(2g\) is \(tT_w+13k\). The lowest viable shape sum, with unique word \(u\), depends only on \(g\). The smallest admissible \(k_u\) depends only on \(t\bmod H\), and is at most \(H\).

Now a challenger pays at least \(t\) extra in shape sum and can gain at most \(13(k_u-1)\) by lowering the initial height. For each \(g\mid P\), it is therefore enough to check reduced scales up to \(13(\max k_u-1)\), maximizing over units modulo \(H\), including the trivial modulus. In this example all these reduced bounds are at most 338. In each finite comparison only \(k\) values whose cost does not already exceed the incumbent need testing. The test includes equality and therefore certifies uniqueness outside the exception list.

## Exact replay (JavaScript)

```js
const P=15015, ps=[3,5,7,11,13], inc=[0,1,2,3,4,5,5,4,3,2,1,0];
const good=(z,p,m)=>{
 let t=0,b=1;
 for (const v of z){t=(t+2*(m+v))%p;b|=1<<t;}
 return b!==(1<<p)-1;
};
const words=Array.from({length:1024},(_,w)=>{
 let z=[0], i=0;
 for(const t of inc)z.push(z.at(-1)+(t?((w>>i++&1)?t:-t):0));
 let min=Math.min(...z);z=z.map(v=>v-min);
 return {w,z,T:z.reduce((a,b)=>a+b), masks:ps.map(p=>Array.from({length:p},(_,m)=>good(z,p,m)).reduce((v,b,m)=>v|(b<<m),0))};
}).sort((a,b)=>a.T-b.T);
const lookup=ps.map(p=>Array.from({length:p},(_,s)=>Array.from({length:p},(_,m)=>s?1<<Array.from({length:p},(_,k)=>k).find(k=>k*s%p===m):0)));
const table=(s,w)=>ps.map((p,i)=>lookup[i][s%p].map((bit,m)=>s%p?Boolean(w.masks[i]&bit):m===0));
const minm=(s,w,b=P)=>{const t=table(s,w);if(t.some(row=>!row.some(Boolean)))return Infinity;for(let m=1;m<=b;m++)if(t.every((row,i)=>row[m%ps[i]]))return m;return Infinity;};
const sharp=s=>words.find(o=>o.w===(s%3?87:155));

const gcd=(a,b)=>b?gcd(b,a%b):a;
const exceptions=[], ties=[];
for(let g=1;g<=P;g++) if(P%g===0){
  const H=P/g, qs=ps.map((p,i)=>[p,i]).filter(([p])=>g%p!==0);
  const live=words.filter(w=>qs.every(([,i])=>w.masks[i]!==0));
  const ok=(t,w,k)=>qs.every(([p,i])=>(w.masks[i]&lookup[i][t%p][k%p])!==0);
  const u=sharp(g);
  if(live[0]!==u || (live[1]&&live[1].T<=u.T))throw Error("slope");
  const m=new Map();
  for(let r=1;r<=H;r++) if(gcd(r,H)===1) {
    let k=1;
    while(k<=H&&!ok(r,u,k))k++;
    if(k>H)throw Error("CRT");
    m.set(r%H,k);
  }
  const B=13*(Math.max(...m.values())-1);
  for(let t=1;t<=B;t++)if(gcd(t,H)===1){
    const orig=t*u.T+13*m.get(t%H);
    let best=orig, got=[[u.w,m.get(t%H)]];
    for(const w of live.slice(1)){
      if(t*w.T+13>best)break;
      for(let k=1;t*w.T+13*k<=best;k++)if(ok(t,w,k)){
        const z=t*w.T+13*k;
        if(z<best){best=z;got=[];}
        got.push([w.w,k]);break;
      }
    }
    if(best<orig)exceptions.push([g*t,2*g*best,2*g*orig,got]);
    else if(got.length>1)ties.push(g*t);
  }
}
exceptions.sort((a,b)=>a[0]-b[0]);
if(exceptions.length!==50||ties.length||
   JSON.stringify(exceptions.at(-1))!==JSON.stringify([16016,1295294,1305304,[[812,3]]]))throw Error("onset");
console.log(exceptions);
```
