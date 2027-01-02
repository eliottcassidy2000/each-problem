# Transfer 808: the two-perturbation AP family has no open 13-runner gap at ANY spacing

Source: kind-pasteur 2026-07-06 S32, logical record 3090, [frozen receipt](https://github.com/eliottcassidy2000/math/commit/6f81a3d1330e3b8f1d4aeb23e242ed79a9a163c5). Read the [reflection](https://github.com/eliottcassidy2000/math/blob/6f81a3d1330e3b8f1d4aeb23e242ed79a9a163c5/07-reflections/structure-times-width-the-window-is-too-narrow-at-n13-kps-S32.md), source Python and both literal outputs. The first census covers 5,407 patterns (d=1..7), the second reports 143,654. Neither establishes an unbounded generalized-AP theorem. The claim that all one-point replacements jump to 1/12 is false if distant replacements are allowed: {1,..,11,24} has M=2/25. This note closes the actual first source program's family at every spacing.

## Exact theorem

Let d≥1 be an integer. Take v_i=1+id+δ_i, i=0,...,11, where at most two δ_i are nonzero and each lies in {-2,-1,1,2}. Require positive distinct speeds. Then either the set is {1,...,12} (in which case M=1/13), or M>2/25. This assertion does not assume primitive structure (the finite cases turn out all primitive).

Write c_i=1+δ_i, so |c_i|≤3. On the ideal two-clock torus use coordinates x,y and phases c_i x+i y. A finite 120×120 grid suffices: for each of the 1,015 legal perturbation masks (excluding negative shifts of i=0), there is a grid point (x,y)=(X/120,Y/120) whose twelve phases have circle distance at least 17/120. The minimum of the best grid distances is exactly 17/120 for the mask δ_2=δ_6=-1, with witness (X,Y)=(18,17). This is a finite integer comparison, not numerical optimization.

For arbitrary positive d choose integer r nearest dx-y. Put t=(r+y)/d. Then d t≡y mod 1 and |t−x|≤1/(2d); hence ||v_i t||≥17/120−3/(2d). For d≥25,
17/120−3/(2d)≥49/600>2/25. No upper extent on d is needed.

For 1≤d≤24 replay all masks exactly. 1,698 invalid nonpositive or repeated-speed rows are discarded, leaving 22,662; all have gcd1. 22,640 have a strict rational witness, and 22 are permutations of {1,...,12}. The latter's M=1/13 follows by the pigeonhole principle on the thirteen circle points 0,t,...,12t and t=1/13. For the other rows a denominator ≤2max(v) suffices to find the strict witness (the replay does not rely on an enumerated actual maximum). Thus all spacings are proved by an exact finite certificate.

The proof controls bounded coordinate changes along a base starting at 1, not arbitrary starting term a, arbitrary additional defect values, or every generalized AP. The ideal phase representation retains both clocks. In particular a finite-spacing census is not silently extrapolated to an infinite family.

## Exact replay (JavaScript, no external dependencies)

```js
const Q=120, ds=[-2,-1,1,2], P=[];
for(let i=0;i<12;i++)for(let d of ds)if(i||d>0)P.push([[i,d]]);
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let d of ds)for(let e of ds)if(i||d>0)P.push([[i,d],[j,e]]);
P.push([]);
const dist=(r,q)=>{r=(r%q+q)%q;return Math.min(r,q-r)};
const best=P.map(()=>[0,0,0]);
for(let x=0;x<Q;x++)for(let y=0;y<Q;y++){
 let a=Array.from({length:12},(_,i)=>[dist(x+i*y,Q),i]).sort((a,b)=>a[0]-b[0]);
 for(let n=0;n<P.length;n++){
  const p=P[n]; let b=a.find(z=>!p.some(w=>w[0]===z[1]))[0];
  for(let [i,dl] of p)b=Math.min(b,dist((1+dl)*x+i*y,Q));
  if(b>best[n][0])best[n]=[b,x,y];
 }
}
if(P.length!==1015||Math.min(...best.map(x=>x[0]))!==17)throw Error("grid");
const gcd=(a,b)=>b?gcd(b,a%b):a;
let seen=0,invalid=0,strict=0,ap=0;
for(let d=1;d<25;d++)for(let i=0;i<P.length;i++){
 let v=Array.from({length:12},(_,j)=>1+j*d);
 for(let [j,e] of P[i])v[j]+=e;
 if(v.some(x=>x<=0)||new Set(v).size!==12){invalid++;continue}
 if(v.reduce(gcd)!==1)throw Error("nonprimitive");
 seen++;
 let [b,x,y]=best[i],den=Q*d,num=Q*Math.round((d*x-y)/Q)+y;
 const good=(a,q)=>25*Math.min(...v.map(w=>dist(w*a,q)))>2*q;
 if(good(num,den)){strict++;continue}
 let H=Math.max(...v),fin=false;
 for(let q=2;q<=2*H&&!fin;q++)for(let a=1;a<=q/2;a++)if(good(a,q)){fin=true;break}
 if(fin){strict++;continue}
 if(v.slice().sort((a,b)=>a-b).some((w,j)=>w!==j+1))throw Error("unresolved");
 ap++;
}
if([seen,invalid,strict,ap].join()!=="22662,1698,22640,22")throw Error("coverage");
```

Archive lenses (methodological, not assumptions): [two-root precision classes](https://github.com/eliottcassidy2000/math/commit/753116cc9d98c3e91f71a750f44c8306f3da4e9d) distinguish common clocks from the extra-bit stall; [exact progression folds](https://github.com/eliottcassidy2000/math/commit/0baba769757cec940c861d932f0c8b1ac1954012) preserve holes before merging residue pieces; [Pell square delayed lift](https://github.com/eliottcassidy2000/math/commit/8cbe801a47a75d4252a65e59696523b2e9b30c7c) keeps the observable's actual period rather than the state period. The team's recent all-height arbitrary replacement bound for the unshifted AP and periodic primitive oscillation argument concern wider defect values at d=1; this independent chart trades that freedom for arbitrary base spacing.
