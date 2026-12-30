# The folded n-clock cap union and exact all-multiple test (S593)

Source [S593](https://github.com/eliottcassidy2000/math/commit/1cc3d0a44bac9523a2448182339b35f1d0034a68), and its historical [HYP-2140](https://github.com/eliottcassidy2000/math/blob/1cc3d0a44bac9523a2448182339b35f1d0034a68/05-knowledge/hypotheses/HYP-2140-lrc-dual-pigeonhole-cap-face.md). S593 tests each n-clock cell separately against cap capacity 2/n² when the missing runner speed is nw. We can combine the cells without paying for independent cap locations, using their shared phase.

Fix a base S' of n−2 positive speeds and let G={t mod1: ||ut||>1/n for every u in S'}. Write F=π(G), the union of every n-clock section translated into [0,1/n), where π(t)=t mod1/n. Let D_w={s mod1/n: ||nw s||≤1/n}. For every integer w≥1,
    G ⊂ {t: ||nw t||≤1/n} iff F⊂D_w.
This holds pointwise because nw(t−π(t)) is an integer. Hence strict looseness (>1/n at some time) is equivalent to a point of F outside D_w.

Each D_w has normalized (ordinary t-length) mass 2/n²; the same cap allocation is repeated across all cells. Consequently if |F|>2/n² the base excludes *every* speed nw, even though no single cell might exceed its own cap. The folded mass is at least the maximum single-cell load and may be nearly n times larger. This is a strict strengthening of the cell-cap test. It is not a union bound over independent events: the union preserves the shared phase.

For the remaining nonempty F, let δ be the length of its largest circular connected open component. Then every true cover satisfies
    w≤ floor(2/(n² δ)).
Indeed every connected component must fit in one cap of length 2/(n²w), since the latter has disjoint caps if n≥3. Endpoint touching in a rational interval partition affects neither the bound nor inclusion in a closed D_w. There is an exact finite test at each survivor w. Split circular intervals at 0 to ordinary components (a,b)⊂[0,1/n], then inclusion in a single lifted cap is equivalent to
    ceil(nw b−1/n) ≤ floor(nw a+1/n).
This checks integer centers, not arbitrary translations. If every piece passes, it is a cover of the closure and thus F; conversely any genuine cover has that integer bound on every piece. A seam component can be treated as two pieces for the inclusion test and one circular interval for the width bound.

In integer coordinates Q=n*l where l=lcm(S'), safe endpoints and folded endpoints are exact integers. For a folded piece (A,B) the equivalent condition is
    ceil((n w B−l)/(n l)) ≤ floor((n w A+l)/(n l)).
Actually the direct multiplication nw*(B/Q)=wB/l, so both numerator and denominator as displayed follow by bringing ±1/n over common denominator n l. All finite checks can use integer arithmetic.

## First deterministic sample, separate from the historical Python RNG

For each n=6,8,10,12,14 sample 2500 base sets of size n−2 from [1,n+9], excluding multiples of n, with a reproducible in-place shuffle initialized by the 32-bit seed 593. The integer interval construction uses the complement of the union of all closed danger caps for S'; singleton boundary differences have no positive measure and cannot create an open safe component. The remaining under-fold bases are tested for every w in the exact finite range.

    n   single-cell  additional folded   below both  all w excluded there  true cover
    6      748              1726              26              25              1
    8     1659               838               3               3              0
    10    2192               308               0               0              0
    12    2328               172               0               0              0
    14    2451                49               0               0              0

The single surviving sample at n=6 is S'={2,4,8,10}, w=1: adding v=6 is precisely the doubled AP, nonprimitive. Example of strict aggregate improvement at n=6: S'={1,7,9,10} has maximum single-cell safe mass 7/135<1/18, but folded mass 13/105>1/18, ruling out all multiples. (These fractions follow from exact grid endpoint sums.)

Replay:

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function merge(ivs){ivs.sort((a,b)=>a[0]-b[0]);let out=[];for(let [a,b] of ivs){let last=out.at(-1);if(last&&a<=last[1])last[1]=Math.max(b,last[1]);else out.push([a,b])}return out}
function calc(sp,n){let l=sp.reduce((a,b)=>a/gcd(a,b)*b,1),Q=n*l;let bad=[];
 for(let u of sp){let d=l/u;for(let k=0;k<=u;k++)bad.push([Math.max(0,(n*k-1)*d),Math.min(Q,(n*k+1)*d)])}
 let m=merge(bad),g=[],z=0;for(let [a,b] of m){if(a>z)g.push([z,a]);z=Math.max(z,b)}if(z<Q)g.push([z,Q]);
 let loads=Array(n).fill(0),fold=[];
 for(let[a,b]of g)for(let r=Math.floor(a/l);r<=Math.min(n-1,Math.floor(b/l));r++){
  let u=Math.max(a,r*l)-r*l,v=Math.min(b,(r+1)*l)-r*l;if(v>u){loads[r]+=v-u;fold.push([u,v])}}
 let merged=merge(fold),mass=merged.reduce((s,[a,b])=>s+b-a,0),max=Math.max(...loads);
 let width=Math.max(0,...merged.map(([a,b])=>b-a));
 if(merged.length>1&&merged[0][0]===0&&merged.at(-1)[1]===l)width=Math.max(width,merged[0][1]+l-merged.at(-1)[0]);
 return {Q,l,merged,mass,max,width};
}
function floorDiv(a,b){let q=a/b;if(a<0n&&a%b)q--;return q}
let seed=593;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
let rows=[];
for(let n of [6,8,10,12,14]){
 let total=2500,cell=0,fold=0,under=0,allw=0,allowed=0;
 for(let k=0;k<total;k++){
 let pool=Array.from({length:n+9},(_,i)=>i+1).filter(x=>x%n!==0);
 for(let i=pool.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 let sp=pool.slice(0,n-2).sort((a,b)=>a-b),q=calc(sp,n);
 if(q.max*n>2*q.l){cell++;continue}if(q.mass*n>2*q.l){fold++;continue}under++;
 if(q.width===0)throw Error("empty folded safe set");
 let wmax=Math.floor((2*q.l)/(n*q.width)),okay=[];
 for(let w=1;w<=wmax;w++){
  const l=BigInt(q.l),N=BigInt(n),W=BigInt(w),den=N*l;
  if(q.merged.every(([a,b])=> -floorDiv(l-N*W*BigInt(b),den)<=floorDiv(N*W*BigInt(a)+l,den)))okay.push(w);
 }
 if(okay.length){allowed++;console.log({n,sp,okay})}else allw++;
 }rows.push({n,total,cell,fold,under,allw,allowed});
}
console.log(rows);
```

Any merging of intervals merely sharing a boundary is safe here: D_w is closed, so cover of two adjacent open pieces is equivalent to cover of their joined closure. The lattice arithmetic in the sample has Q below 2^53; the center test uses BigInt.

## Scope

The theorem is exact for each fixed base and excludes all multiples at once when its folded set is large enough. The sample does not prove that all unbounded bases have large folded mass, nor that Cprime holds unrestricted. In particular the existence of a finite fixed-base w cutoff must not be confused with a finite global speed bound.
