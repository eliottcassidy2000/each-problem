# Exact missed-label laws for four sharp-tent wheels

A width parameter \(q\) gives a sharp tent with two ramps of step magnitudes \(1,\ldots,q\), an equal-gap tie at each end, and one central shared half-gap. Fix a wheel modulus \(P\) and a scale coprime to \(P\). Minimize over the entire sign word, entrance and translation. Let \(D_P(q)\) be the least possible number of **distinct label positions** nonunit mod \(P\). The exact eventual law is \(D_P(q+P)=D_P(q)+c\), with the following sharp onset (the least q from which no exceptions to this recurrence remain):

| Wheel P | Increment c | Sharp onset | Last width with no misses | Full state repeats up to additive constant |
|---:|---:|---:|---:|---:|
| 105 | 8 | 175 | 31 | 315 → 420 |
| 165 | 8 | 409 | 50 | 495 → 660 |
| 195 | 6 | 162 | 134 | 390 → 585 |
| 231 | 4 | 456 | 139 | 693 → 924 |

The replay computes every finite initial value and gives the correction on every residue. Thus at wheel 105 the exact eventual leading miss count is \((8/105)q\), with a bounded periodic correction. This is about wheel feasibility on one list of designated positions, not prime occurrence.

## Prices on a rising frontier

Normalize by the unit scale. State \((v,t)\) records the current half-gap and ending label modulo P. The initial charge sums the three bad-label indicators at \(t,t-2v,t-4v\), corresponding to the first two equal gaps. On rising move \(j\), the new state \((v,t)\) comes from either \((v-j,t-2v)\) or \((v+j,t-2v)\). Keep the cheaper history and add the cost of \(t\). This preserves the entire common sign-word constraint across the wheel, not separate histories at its prime factors.

For a seam ending at \((v,t)\), the negated reverse half ends at \((v,2v-t)\). Both halves read both labels adjacent to the shared gap, so subtract each of their bad-label indicators once. The cost at this seam is exactly the sum of the two individually optimal half costs minus these two charges. Conversely matching seams glue, and the finite signed gap profile can be lifted to positive gaps by adding a sufficiently large multiple of P to the common base gap. This is the same geometric overlap as the [zero-miss bitset transfer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/reflected-central-gap-bitset-transfer.md). Unlike a disjoint zero-free-block bound, it retains the joint state even when misses occur.

Since increments repeat mod P and min-plus updates commute with adding a constant, a full state vector that repeats up to a constant at times \(q_0,q_0+P\) does so forever. The two-half cost then increments by twice that constant. At P=105,165,195,231 the one-half constants are respectively 4,4,3,2. Scanning the finitely many scalar transitions before the proven repetition gives the sharp scalar onsets in the table, which may precede the full-state proof. The [growing missed-label obstruction](https://github.com/eliottcassidy2000/math/blob/f82b368e06c46a30ee5a75ec771dc402806bb3ef/research/gilbreath_seven_prime_wheel_linear_defect_budget_20261215.md) treats a different, larger wheel family and gives lower bounds, not these exact minima.

## Exact replay

```js
function minmiss(ps,nCycles=20){
 const P=ps.reduce((a,b)=>a*b,1),bad=Uint8Array.from({length:P},(_,t)=>+ps.some(p=>t%p===0));
 let F=new Int16Array(P*P),G=new Int16Array(P*P),Pprev=null,prevq=0,prevmin=0, table=[], ret=null;
 for(let v=0;v<P;v++)for(let t=0;t<P;t++)F[v*P+t]=bad[t]+bad[(t-2*v+2*P)%P]+bad[(t-4*v+4*P)%P];
 for(let q=1;q<=nCycles*P;q++){
  const h=q%P;let m=32767,c=32767;
  for(let v=0;v<P;v++){
   let a=v+h,b=v-h;if(a>=P)a-=P;if(b<0)b+=P;a*=P;b*=P;
   let x=v*P,t=(2*v)%P;
   for(let z=0;z<P;z++){
    let j=F[a+z]<F[b+z]?F[a+z]:F[b+z];j+=bad[t];
    G[x+t]=j;if(j<m)m=j;
    if(++t===P)t=0;
   }
  }
  for(let v=0;v<P;v++){
   let t=2*v%P,x=v*P;
   for(let z=0;z<P;z++){
    const y=G[x+z]+G[x+t]-bad[z]-bad[t];
    if(y<c)c=y;if(--t<0)t=P-1;
   }
  }
  table.push(c);
  if(q%P===0){
   if(Pprev&&G.every((v,i)=>v-m===Pprev[i])){
    ret={old:prevq,new:q,W:m-prevmin,C:c,min:m};break;
   }
   Pprev=G.map(v=>v-m);prevq=q;prevmin=m;
  }
  [G,F]=[F,G];
 }
 return {P,ret,table};
}
for(const [ps,onset,zero,W,rep] of [
 [[3,5,7],175,31,4,420],[[3,5,11],409,50,4,660],
 [[3,5,13],162,134,3,585],[[3,7,11],456,139,2,924],
]){
 const r=minmiss(ps,8);
 const misses=r.table.flatMap((x,i)=>i+r.P<r.table.length&&r.table[i+r.P]!==x+2*W?[i+1]:[]);
 if(!r.ret||r.ret.new!==rep||r.ret.W!==W||(misses.at(-1)??0)+1!==onset||
    r.table.flatMap((x,i)=>x===0?[i+1]:[]).at(-1)!==zero)throw Error(ps);
 console.log(r.P,r.ret,onset);
}
```
