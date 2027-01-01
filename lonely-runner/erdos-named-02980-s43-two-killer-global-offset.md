# S43 transfer 698: global killer-offset theorem and exact two-killer floor

Source: logical 2980, mac-mini:2026-07-04:S43, [receipt](https://github.com/eliottcassidy2000/math/commit/818221eed823e92c9bf1a38a3759b14e9c9bb06d), [THM-618](https://github.com/eliottcassidy2000/math/blob/818221eed823e92c9bf1a38a3759b14e9c9bb06d/01-canon/theorems/THM-618-killer-offset-mechanism-single-killer-formula.md) and its actual Python replay read. The source obtains a local equioscillation and calls it global; the following argument supplies the missing global upper bound, eliminates the unnecessary divisibility condition by n, and gives a new two-killer classification.

Let B_q={1,...,q-1}, q>=3, and M(V)=max_t min_{v in V} ||vt||. Write c=1/(q+1).

## 1. Complete high collar of B_q

Every positive local maximum of the minimum of the finite triangular waves occurs at rational t=a/d (reduced), d<=2(q-1): either a wave cusp or a crossing of two opposite slopes. No constant affine piece occurs. The q points 0,t,...,(q-1)t are distinct at positive clearance, so d>=q. Their consecutive cyclic gaps are multiples of 1/d, and since d<2q at least one gap equals 1/d. The minimum of pairwise circular distances equals the minimum clearance of B_q. Thus every positive local maximum above c has d=q, necessarily a a unit, and height 1/q. Pigeonhole also gives the global upper bound 1/q.

For a unit a mod q let u be its inverse in 1,...,q-1. At t=a/q the two active speeds u and q-u have slopes +u and -(q-u). For any c<h<=1/q, the entire h-superlevel component about this point is exactly
```
[a/q-(1/q-h)/u, a/q+(1/q-h)/(q-u)].
```
Indeed on these brackets all other speeds start at distance >=2/q and move by at most (q-1)/(q(q+1)), hence stay above 1/q. The initially active waves stay in their stated branches on the descending side and do not dip below h on the opposite side (their displacement is <1/q; for q=3 the opposite-going wave may pass its half-integer but still stays above h). More explicitly in the left bracket the other active speed has fractional residue (q-1)/q -(q-u)delta, which lies between h and 1-h because it is <=(q-1)/q and >=(q-1)/q-(q-1)/(q(q+1))>=1/q; the right bracket is symmetric. At each endpoint the descending binder falls below h immediately outside. Every component has a local maximum, so this accounts for all high times. In particular |t-a/q|<=1/q-h. At h=c the same brackets are still safe, though other components can meet the boundary.

## 2. One killer, unrestricted height and residue

For X>=q, if q does not divide X, t=1/q gives M=1/q. Otherwise every h>c requires t=a/q +/- delta, delta<=1/q-h. Then ||Xt||=||X delta||<=X delta, giving h<=X(1/q-h), hence M<=X/[q(X+1)] (the latter >=c). At t=X/[q(X+1)] the q-1 core and killer are simultaneously safe, with both 1 and X binding; X/(q(X+1))<=1/q and delta=1/[q(X+1)]<=1/[q(q+1)]. Thus equality. This handles X=q as well. In particular the original n=14, q=13 divisibility-cover ladder minimum at X=182 is rigorous, not merely a local equioscillation.

## 3. Two named killers with nontrivial offsets

For distinct k,l with 2<=k<l, M(B_q union {qk,ql})>=c, all q>=3, all heights. In the one-sided physical collar t=(1-s)/q, 0<=s<=c, all B_q speeds are safe at c; the two added constraints are exactly ||ks||,||ls||>=c.

If l<=q, take s=c. If k>=q, the whole closed first safe interval J=[c/k,(1-c)/k] lies in [0,c]. Its length (1-2c)/k >= 2c/k >2c/l. If 2<=k<q<l, use J=[c/k,c], length c(1-1/k)>=c/2>=2c/l (l>=4). A connected interval of length at least 2c/l cannot be contained in a single open l-bad component of length 2c/l. Thus J contains a jointly safe point. The equality case is fine precisely because safety includes endpoints.

Consequently for every q>=3,
```
min_{1<=k<l} M(B_q union {qk,ql}) = q/[q(q+1)+1].
```
The unique minimizing unordered pair is {q,q(q+1)}. For k>=2 the proved lower bound c is strictly higher. For k=1 the base becomes B_(q+1), and part 2 with X=ql gives exact M=1/(q+1) when q+1 does not divide l; otherwise M=ql/[(q+1)(ql+1)], strictly increasing in l, minimal at l=q+1. For q=12 this gives 12/157 on 13-speed boards with 11 consecutive speeds and two distinct multiples of 12; it exceeds 14/183 even without imposing other covering conditions. q=13 gives 13/183 with 14 speeds, not the original 13-speed problem. Scaling every speed does not alter clearance.

There is also an exact small-dimensional read for the k>=2 case: maximize min((1-s)/q, ||ks||, ||ls||) on [0,c]. This equals M for the entire board: a value above c anywhere must lie in a unit collar of part 1, hence is bounded by the same one-sided read at s=q|t-a/q|, and every s in the indicated interval gives that read literally at t=(1-s)/q. The lower bound above handles equality c. No residue average is used.

## Independent exact checks

An integer replay (JavaScript, all arithmetic exact at tested sizes):
```js
function exact(V){
 let ds=new Set();
 for(let i=0;i<V.length;i++){
  ds.add(2*V[i]);
  for(let j=i+1;j<V.length;j++){ds.add(V[i]+V[j]);ds.add(V[j]-V[i]);}
 }
 let bn=0,bd=1;
 for(let d of ds)for(let a=1;a*2<=d;a++){
  let n=d;
  for(let v of V){let r=v*a%d;n=Math.min(n,r,d-r);}
  if(n*bd>bn*d){bn=n;bd=d;}
 }
 return [bn,bd];
}
for(let q=3;q<=18;q++){
 let B=Array.from({length:q-1},(_,i)=>i+1);
 for(let X=q;X<=14*q;X++){
  let [a,b]=exact(B.concat(X));
  let p=X%q?1:X,d=X%q?q:q*(X+1);
  if(a*d!==b*p)throw [q,X];
 }
 for(let k=1;k<=8;k++)for(let l=k+1;l<=12;l++){
  let [a,b]=exact(B.concat(q*k,q*l));
  if(a*(q*(q+1)+1)<b*q)throw [q,k,l];
  if(k>=2&&a*(q+1)<b)throw [q,k,l];
  if(k===1&&l===q+1&&a*(q*(q+1)+1)!==b*q)throw [q,k,l];
 }
}
```
2200 single and 960 two-killer full max-min scans passed. An independent integer interval test over q=3..40, 2<=k<=90, k<l<=100 gave 182628 joint-offset successes. The proof, not these finite scans, establishes all-height scope.

## Bridges and limits

- [Multiswap hostile local offset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_multiswap_killer_offset_check_opus_S71.py): a local peak alone is not global; part 1 gives the needed global exclusion only for the complete consecutive core.
- [Unit nullspace](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3260-lrc14-unit-equioscillation-nullspace.md): the active inverse residue chooses the physical collar slopes; residue zero kills the center, not all nearby times.
- [Mixed-radix phase orbit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2462-mixed-radix-root-phase-orbit-universality.md): actual integer lifts can realize incompatible local charts; here the two rows share the exact offset, so interval length beats independent phase averaging.
- The contemporaneous [fixed-chord collar method](https://github.com/eliottcassidy2000/each-problem/commit/d324b0b1cf8396e8fb186340c96a926dcf31100f) likewise converts a global extremum to a sharply bounded family of physical endpoint collars (different problem, not a logical implication).
- Atlas lens: rational-anchor phase screens and shared-height charts. No theorem for arbitrary nonconsecutive bases or three killer rows, no unrestricted LRC or Chan–Pak proof.
