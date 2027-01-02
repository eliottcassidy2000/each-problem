# S43 transfer 819: no fixed finite time bank can isolate the AP at the 2/25 wall

Source [kind-pasteur S43](https://github.com/eliottcassidy2000/math/commit/fc99fdfc8042869de006d8128f5fac8f04c15a03), logical index 3101. Its [actual sample code](https://github.com/eliottcassidy2000/math/blob/fc99fdfc8042869de006d8128f5fac8f04c15a03/04-computation/lrc_pairblocker_defect_kps_S43.py) reports 27,219 pair-blockers, only the AP strictly below 2/25 in that finite sample. The accompanying extrapolation proposes fixed q<=39 to clear every non-AP pair-blocker and suggests every non-AP blocker has M>=1/12. Both universal extrapolations are false. The sample statistics themselves are not contradicted.

Write f_V(t)=min_{v in V}||vt||, M(V)=max_t f_V(t). A pair-blocker is a twelve-speed set avoiding multiples of 25 and attaining every unit sign class mod25.

## Exact rational-grid alias, with genuine clearance

For every integer Q>=25 choose L a positive multiple of lcm(1,...,Q), and put V={1,...,11,12+L}. It is primitive, nonconsecutive and a pair-blocker, since it has exactly the same mod25 multiset as the AP A={1,...,12}. Moreover

f_V(a/q)=f_A(a/q) for EVERY integer a and 1<=q<=Q.

So every point on those grids reads at most 1/13, never 2/25. Yet w=12+L=12m and the actual margin is

M(V)=m/(12m+1) in [2/25,1/12).

The equality is the ordinary single-outlier AP ladder, proved independently below. In particular no fixed bound on rational witness denominator suffices uniformly for these blockers (despite the exact margin being on the loose side). For Q=39, L=5,342,931,457,063,200, w=5,342,931,457,063,212 and M=445244288088601/5342931457063213. All 780 rational-grid points counted with denominators <=39 agree exactly with the AP, checked by literal BigInt arithmetic.

### Elementary independent ladder proof

The core C={1,...,11} has M=1/12: the 12 points 0,t,...,11t on the circle have pairwise distances >=f_C(t), so the pigeonhole gap upper bound is 1/12; equality forces them equally spaced, hence t=a/12 with gcd(a,12)=1.

On each component between successive zeros of f_C, every distance function is concave piecewise affine (no integer zero in the interior), and their minimum is concave with nonzero integer slopes. Any local peak of this minimum is at the intersection of two affine pieces of opposite slopes, or a single triangular peak; its rational denominator is at most 22. Thus a local peak strictly below 1/12 is at most 1/13. At any t where f_C(t)>m/(12m+1) for m>=2, its component has the unique global peak t0=a/12. Along that component slopes have magnitude at least one, so f_C(t)<=1/12-|t-t0|. Since w=12m, f_{w}(t)<=w|t-t0|. Taking the minimum bounds f_V(t)<=w/(12(w+1))=m/(12m+1). Outside such components the bound already holds. At t=m/(12m+1), each core distance is >=t (as 11t<1-t), while wt=m-t, giving equality. The m=1 case is the full AP by the same circular spacing argument with 13 points. This also explicitly contradicts the alleged uniform non-AP lower bound 1/12.

## Even arbitrary real finite witness banks fail

Fix any finite list of real times t_1,...,t_d, and any desired lower speed height H. Let epsilon=2/25-1/13=1/325, and fix B=300K>H, with K a positive integer. By simultaneous pigeonhole approximation, for any integer J>325 there exists an integer h with 1<=h<=J^d and ||h B t_i||<=1/J for EVERY i. Proof: put the J^d+1 fractional-part vectors j B (t_1,...,t_d), j=0,...,J^d, into J^d half-open boxes of side 1/J and subtract a collision. The resulting difference is strictly within epsilon at all the sampled times.

Take L=B h, w=12+L, V={1,...,11,w}. Then L is divisible by 12 and 25, so V is a primitive non-AP pair-blocker. At every marked time,
```
f_V(t_i)<= f_A(t_i)+||L t_i|| <= 1/13+1/J < 2/25.
```
Nevertheless M(V)=m/(12m+1)>=2/25. V can be arbitrarily high by increasing K. This proves NO fixed finite bank of even irrational times distinguishes all non-AP blockers from the AP at the required threshold. No implication about the actual existence of an open-gap member follows. A successful method must be height-dependent, use an infinite family, or separate cases by something beyond the finite fixed-grid signature.

## Exact replay for Q=39

```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
let L=1n;
for(let i=1n;i<=39n;i++)L=L*i/gcd(L,i);
let A=Array.from({length:12},(_,i)=>BigInt(i+1)), w=12n+L,m=w/12n;
let V=[...A.slice(0,11),w],checks=0;
for(let q=1n;q<=39n;q++)for(let a=0n;a<q;a++){
 const f=V=>V.reduce((t,x)=>{let r=x*a%q,d=r<q-r?r:q-r;return d<t?d:t},q);
 if(f(A)!==f(V))throw Error("alias");checks++;
}
console.log(String(L),String(w),String(m)+"/"+String(12n*m+1n),checks);
```

## Cross-archive context

* [Multiprime simultaneous approximation](https://github.com/eliottcassidy2000/math/commit/8dcd4c47803a5c915cc8ac67d25e388161e9c069): its common denominator is the actual direction used, but here finite-dimensional pigeonhole is sufficient, with no prime log-ratio hypothesis or exponent estimate.
* [CRT cancellation shapes](https://github.com/eliottcassidy2000/math/commit/a47c7e8e603f0a52e36fe79be9d53935e632fa58): an invisible move of a residue coordinate has physical height that need not be visible through a marginal. Here a single lift preserves the entire grid.
* [An early CRT collision survives all selected tail factors](https://github.com/eliottcassidy2000/math/commit/9b2a515af77627e5e9bb4ec22b73e5c9b6e98f3e): a chosen finite refinement cannot remove the whole ambiguity; the present obstruction instead chooses the lift after the bank is fixed.

This also gives the same hostile test to the peer's signed parity half-grid extension: it correctly eliminates many non-AP profiles but can never certify every non-AP blocker by adding finitely many fixed grids. It retains parity if L is a multiple of 50. The real witness t=m/(12m+1) moves with the physical height.
