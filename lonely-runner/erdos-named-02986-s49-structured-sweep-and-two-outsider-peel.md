# S49: an all-height two-outsider peel and corrected structured census

Source: [S49](https://github.com/eliottcassidy2000/math/commit/5e14bd9d43e3d2622adeac7a09da120dfb749362), including the actual sweep code in its diff. The source tests five finite families with a compression cutoff. Its 1,568 primitive rows include duplicates; the actual number of distinct primitive bases is 1,526. Its closed-danger merger loses singleton safe components; [S48 extension](https://github.com/eliottcassidy2000/each-problem/commit/fc4a10812184c58e878d290a3ba5fba8d8b521f7) supplied the positive-width strict-escape test. We can remove the cutoff entirely on the structured loose families, and remove the base height cutoff for F1.

## All-height two-outsider peel

Fix 0<h<1/4 and a closed interval I of length L on which the core has clearance at least h. Suppose x<y are two positive outsider speeds. If their two closed bad combs cover I, then L<=2h/x+4h/y.

Indeed if I intersects two distinct teeth of the x-comb, the complete gap between two consecutive such teeth lies in I and must be covered by a single y-tooth (use the open gap and take its closure). But its length (1-2h)/x exceeds 2h/y, impossible as h<1/4 and y>x. Otherwise the x-comb intersects at most one tooth in I, leaving at most two intervals. Each must lie in a single y-tooth. Charge the one x-tooth at most 2h/x and each remaining interval at most 2h/y. This proves the inequality. The argument also works for a core open-safe interior and closed endpoints. If the inequality fails, there is a jointly strictly safe interior point.

For C={1,...,11}, h=1/13, use I=[1/13,12/143], length 1/143. Every interior is strictly core-safe. The inequality fails for x>=66 since y>x. More generally C={1,...,q-2}, h=1/q, q>=5, gives x>=6(q-2) as sufficient, independently of y.

For x=12,...,65 the finite endpoint compiler from the S48 note gives 54 rows. Exactly x=12 has no positive-width interval (the standard AP). All other rows have largest finite y cutoff at most 70; not one multiple satisfying the exact missing-modulus pins lies strictly above x and at or below its own cutoff. Thus for any 12<=x<y with x!=12, if C union {x,y} covers 2,...,14, then M>1/13. The x=12 case requires 182|y, excluded by compression. This closes the F1 family for every height of BOTH outsiders, not merely x<=60. The conclusion is only for this named core, not arbitrary eleven-speed cores.

## Structured replay, with duplicate and singleton registers

Use the actual loops in the source (F2 x,y<=30; F3 x<=27; F4 x,y<=35; F5 x<=39). They generate 1,578 rows: 1,536 distinct bases, 1,526 primitive. Of the primitive bases exactly one is degenerate at 1/13: {1,...,12}. The other 1,525 have positive-length intervals. Removing the external 13b ceiling and applying their actual longest-component cutoff leaves 277 candidate pairs. Maximum finite cutoff is 88. Exactly one pair covers ALL positive-width components even weakly: B={2,4,...,22,13}, w=24. Adding the singleton sites to the test eliminates this pair as well, so none strictly kills the full safe set. More directly its completed board is 2{1,...,12} union {13}, whose maximum is exactly 1/13 by the [dilated AP argmax bank](https://github.com/eliottcassidy2000/each-problem/commit/ed155bae67f678174038409104977a66472914fe). Thus the only loose primitive pair not certified strictly above 1/13 is precisely this equality case. The ten nonprimitive bases have been left separate here; no false all-height statement for arbitrary nonprimitive completions. For the sole tight AP, a covering completion of height >12 necessitates 182|w; this violates compression.

## Reproducible certificate

The following JS uses integer ratios (integer products are bounded well below 2^53 in these finite banks). It reproduces the independently run census. For the general interval theorem no code is needed.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],
  max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
const R=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
function clip(B){
 let I=[[[0,1],[1,2]]];
 for(const v of B){
  let T=[];
  for(const [a,b] of I)
   for(let k=Math.max(0,Math.floor(v*a[0]/a[1])-1);
       k<=Math.floor(v*b[0]/b[1])+1;k++){
    const A=max(a,[13*k+1,13*v]), Z=min(b,[13*k+12,13*v]);
    if(cmp(A,Z)<=0)T.push([A,Z]);
   }
  I=T;if(!I.length)break;
 }
 return I;
}
function covered(I,w){
 return I.every(([a,b])=>{
  const k=Math.floor((2*w*a[0]+a[1])/(2*a[1]));
  return 13*Math.abs(w*a[0]-k*a[1])<=a[1] &&
         13*Math.abs(w*b[0]-k*b[1])<=b[1];
 });
}
function sweep(S){
 let seen=new Set(), C={rows:S.length,unique:0,primitives:0,nonprim:0,
  empty:[],degenerate:[],tested:0,weak:[],allweak:[],maxcap:0};
 for(const B of S){
  const key=B.join();if(seen.has(key))continue;seen.add(key);C.unique++;
  const g=B.reduce(gcd);if(g>1){C.nonprim++;continue}C.primitives++;
  let p=1;for(let q=2;q<=14;q++)if(!B.some(v=>v%q===0))p=lcm(p,q);
  const I0=clip(B),I=I0.filter(([a,b])=>cmp(a,b)<0);
  if(!I0.length)C.empty.push(B);
  if(!I.length){C.degenerate.push(B);continue;}
  let W=[0,1];
  for(const [a,b] of I){
   const w=[b[0]*a[1]-a[0]*b[1],b[1]*a[1]];
   if(cmp(w,W)>0)W=w;
  }
  const cap=Math.floor(2*W[1]/(13*W[0]));
  C.maxcap=Math.max(C.maxcap,cap);
  for(let w=p*Math.ceil((B.at(-1)+1)/p);w<=cap;w+=p){
   C.tested++;
   if(covered(I,w)){C.weak.push([B,w]);if(covered(I0,w))C.allweak.push([B,w]);}
  }
 }
 return C;
}
let S=[];
for(let x=12;x<=60;x++)S.push([...R(1,11),x]);
for(let x=12;x<=30;x++)for(let y=x+1;y<=30;y++)S.push([...R(1,10),x,y]);
for(let a=1;a<=13;a++)for(let b=a+1;b<=13;b++)for(let x=14;x<=27;x++)
 S.push([...R(1,13).filter(v=>v!==a&&v!==b),x]);
for(let x=15;x<=35;x++)for(let y=x+1;y<=35;y++)S.push([...R(5,14),x,y]);
for(const d of [2,3])for(let x=1;x<=39;x++){
 const B=R(1,11).map(i=>d*i);
 if(!B.includes(x))S.push([...B,x].sort((a,b)=>a-b));
}
console.log(sweep(S));
console.log(sweep(R(12,65).map(x=>[...R(1,11),x])));
```

## Cross-register lenses

[Marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) keeps the actual simultaneous congruence, not an independent count.
[Joint switch legality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md) separates local legality from one compatible global choice.
[Fixed short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) suggests retaining the exceptional fiber instead of averaging it.
The contemporaneous valuation-resolved Collatz budget similarly pays the same physical clock once, not in two independent ranges. Here the gap between successive comb teeth gives the needed joint-address obstruction.

The unrestricted loose-base problem remains; in particular a finite structured census plus a peel that assumes the target threshold for a smaller subfamily is not a universal induction.
