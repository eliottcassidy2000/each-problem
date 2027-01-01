# S44 transfer 699: sharp all-height floor after deleting speed two

Source logical index 2981 mac-mini:2026-07-04:S44 [receipt](https://github.com/eliottcassidy2000/math/commit/35e5041fe6415409c06808f1698b943c016a7ac7). Read the actual [extended THM-618](https://github.com/eliottcassidy2000/math/blob/35e5041fe6415409c06808f1698b943c016a7ac7/01-canon/theorems/THM-618-killer-offset-mechanism-single-killer-formula.md), [script](https://github.com/eliottcassidy2000/math/blob/35e5041fe6415409c06808f1698b943c016a7ac7/04-computation/single_killer_stratum_macmini_20260704.py) and output. Its 8,410 rows are RANDOM approximate-grid checks, with exact recomputation only if the grid flags a value more than 0.0005 below the target. They are neither an exhaustive census nor 8,410 exact certificates; the reported 0 confirmed failures does not prove the whole stratum.

## Theorem

Let B={1,3,4,...,12}. For all integers X>=13 and Y positive divisible by 182, with X distinct from Y,
```
M(B union {X,Y}) >= 13/125 = .104 > 14/183.
```
Equality holds exactly at X=17, Y=364. This parameter family includes the archived near-obstruction X=26,Y=182 (actual M=4/31); no assumption on parity of X and no upper height bound. All these boards cover divisors 2..14 because B covers 2..12 and Y covers 13,14. The extremizer is primitive, since 1 remains present.

## Exact physical collar

Write h=13/125. In [0,1/2], the entire closed h-safe set for B is I=[58/125,237/500], length 1/100. The claim is finite rational interval clipping: for v=1,3,...,12 intersect with the union of [(125j+13)/(125v),(125j+112)/(125v)] for j=0,...,v. The successive counts are 1,2,3,5,5,4,3,1,1,1,1. After v=9 the interval is [57/125,237/500]; after v=11 it is I. The complement half follows by symmetry. The active collar ends are runner 11 and runner 4 (left and right, respectively); strictly inside I all B speeds exceed h.

## All large heights via literal longest surviving piece

For any two row speeds X,Y set K=min(X,Y), L=max(X,Y). Every open K-bad interval has length 2h/K; neighboring ones are separated by a closed safe interval of length (1-2h)/K. If I meets two or more K-bad components, it contains a full K-safe gap of length (1-2h)/K > 2h/L. Otherwise I meets at most one K-bad component, and the longer safe piece has length at least (|I|-2h/K)/2. For X>=27 and Y>=182,
```
2h/K + 4h/L <= 2h/27 + 4h/182 < 1/100.
```
In either case one closed K-safe piece has length strictly larger than an entire L-bad interval. It therefore contains an interval on which BOTH added runners and B are strictly above h. This is a connected-interval argument, not an independence assumption.

## Finite low X, infinite Y

Direct rational clipping I against X yields the following nonempty largest safe interval lengths (in X order 13..26):
```
29/6500, 1/100, 1/2500, 1/100, 1/2125, 1/100, 2/475,
1/100, 19/2625, 1/100, 28/2875, 1/100, 1/100, 11/1300.
```
All except X=15,17 are strictly greater than 2h/182=1/875, hence all heights Y pass strictly. At X=15 or 17 they are still strictly greater than 2h/546; only Y=182,364 remain. For X=15 both are strictly safe at t=9/19, and for X=17,Y=182 at t=13/28. For X=17,Y=364 the X-safe interval in I is [58/125,987/2125]; its 364t phase lies in [168+112/125,169+13/125), so the only simultaneously h-safe point is its left endpoint t=58/125. This gives equality h, not a strict exceedance, proving the unique minimizer.

## Replay

Use integer fractions with positive denominators:
```js
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function inter(I,v){
 let R=[];
 for(let [a,b] of I){
  let jl=Math.max(0,Math.floor(v*a[0]/a[1])-1);
  let jr=Math.ceil(v*b[0]/b[1]);
  for(let j=jl;j<=jr;j++){
   let p=[125*j+13,125*v],q=[125*j+112,125*v];
   let l=cmp(a,p)>0?a:p,r=cmp(b,q)<0?b:q;
   if(cmp(l,r)<=0)R.push([l,r]);
  }
 }
 return R;
}
let I=[[[0,1],[1,2]]];
for(let v=1;v<=12;v++)if(v!==2)I=inter(I,v);
if(I.length!==1||cmp(I[0][0],[58,125])||cmp(I[0][1],[237,500]))throw I;
let equal=[];
for(let X=13;X<=120;X++)for(let j=1;j<=100;j++){
 let J=inter(inter(I,X),182*j);
 if(!J.length)throw [X,j];
 if(J.every(([a,b])=>!cmp(a,b)))equal.push([X,182*j]);
}
if(JSON.stringify(equal)!=="[[17,364]]")throw equal;
```
10,800 exact interval checks; no other equality. A separate phase-max scan confirms B+26+182 has M=4/31 at 29/62; the lower bound here is uniform across heights and does not pretend that that particular row is extremal. The finite proof uses only the fourteen small-X interval rows and four explicit exception checks, not the wider replay.

## Connections and scope

The [weak-target closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-1007-weak-target-single-killer-closure.md) instead uses a core-optimum balance under a high-speed premise and inherits LRC(13) from its source; here no such external premise or ratio is needed. [Poisoned-ruler multi-killer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-6295-multikiller-stratum-census-and-poisoned-ruler.md) is a separate claimed/stub frontier; the near-midpoint collar literally bypasses the 13 anchor. The [packet Fejer interval scaffold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_packet_fejer_interval_scaffold_codex_s162.py) uses rational intervals against floating evidence. Our intervals contain no pi or numerical approximation. The peer's [prime-avoiding numerator bank](https://github.com/eliottcassidy2000/each-problem/commit/f1062cd741e16e695e7dfd9a81ebfe0050703cfc) similarly retains a shared physical phase, but in a discrete bank rather than a continuous collar. Atlas: shared heights and rational phase screens.

Only the missing-2 core with one unrestricted new speed and one multiple of 182 is covered by this theorem. Not the whole single-killer stratum, all missing-speed cores, unrestricted LRC, or Chan–Pak.
