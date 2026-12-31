# The least spare sum gives the exact grid margin without searching over margins

Take the specific mover bank V={1,…,k−1,k+1}, k≥3, as in the [clock/shell counterexample](https://github.com/eliottcassidy2000/proven-conjectures/commit/a3584afb3b41a384d72440f6b54c385a16578758). For W grid sites set s=W mod k and define M_k(0)=0. For 1≤s<k define M_k(s) as the minimum of
```
(k+1)s, (k−1)(k−s),
c u, (k−c)(k−u) for all units 2≤c≤k−2, where u=(c^(-1)s) mod k.
```
Whenever W>(k+1)M_k(s), the exact largest integer clearance on the W-grid is
```
q_* = (W−M_k(s))/k.
```
Here the real clearance on the circle is q_*/W. This makes one minimization over at most k−1 phases, with no descent through candidate margins. If there is an interior unit c then M_k(s)≤c(k−c) uniformly in s; otherwise the two end phases still give M_k(s)≤(k²−1)/2.

## Two-gap chart and minimization

For a proposed integer clearance q with S=W−kq in [0,q), k points 0,j,…,(k−1)j mod W have every gap between q and q+S<2q. Translating by j replaces 0 by kj, unless the point set is invariant. The inserted point must split the merged gap left by 0, of width at least 2q. Label the insertion by the removed rank. Translation therefore acts on ranks by a fixed shift a, and consecutive orbit indices have rank increment a; the k orbit points are distinct, so a is a unit mod k. In the invariant case the same rank law holds directly.

Let c=a^(-1) mod k in [1,k−1]. Adjacent ranks are joined by index increments c or c−k. Put Delta=kj−aW. Their two gap lengths are q+y and q+x with
```
Delta=y−x,       S=cx+(k−c)y.
```
This follows either by summing gaps or by substituting cj=(ca W+cDelta)/k and (c−k)j into the congruences. Each rank gap is the unique congruent length in [q,q+S]. Conversely nonnegative integer (x,y) satisfying this relation give integer j=a q+(aS+y−x)/k. For the k ranks in order, place the corresponding orbit indices t_r=cr mod k, 0≤t_r<k. Their adjacent differences mod W are the displayed positive gaps, and their sum is W (x occurs c times and y occurs k−c times). They therefore trace precisely the required cyclic order. The rank-a position j lies in [a q,a q+S].

For the outsider, (k+1)j≡j+Delta mod W. Since |Delta|≤S<q, every interior phase 2≤a≤k−2 automatically passes. For a=1 the expression is q+2y−x (and is in (0,W)); its clearance condition is x≤2y, the upper side being automatic for k≥3. Reflection treats a=k−1.

Any relevant spare S is congruent to s modulo k. In an interior phase let d=x−y, so d≡c^(-1)s=u mod k. If d≥0 the least possible spare at this fixed d is c d, taking y=0. If d≤0 it is (k−c)(−d), taking x=0. Test the two nearest signed representatives u,u−k. At the end phase c=1, nonnegativity and x≤2y require y≥|d|; choosing equality gives minimum (k+1)d for d≥0 or (k−1)(−d) for d≤0. This proves the specified minimum M_k(s). Under the stated width guard, q_* is itself in the two-gap regime, and any higher integer clearance would also be in that regime but have smaller allowed spare. Negative spares are impossible by packing the k gaps.

## Prime-power simplification

If k=p^a≥3, the answer on every grid in the above regime loses **exactly one tick** from floor(W/k) iff the positive residual s is a power of p (include 1), and otherwise loses none. Indeed if s is not a p-power then c=s/gcd(s,k)>1 is an admissible interior index and x=gcd(s,k),y=0 attain spare s, except c=k−1 where the end pair x=0,y=1 attains it. For a p-power s<k, the only divisor of s coprime to k is 1. Since S=s<k, both x,y cannot be positive in the interior equation, so no interior phase can attain s; an end phase would require y=0 and violate x≤2y. For s=1 the end minimum k+1 attains the next residue. For s>1 use c=1+k/s, x=s,y=0 to attain s+k; c is a unit and interior except k=4,s=2, where the reflected end gives 6. This proves the one-tick assertion. Sufficient uniformly in s is W>(k+1)(k+k/p).

Three archive lenses: [repunit Beatty extremizers](https://github.com/eliottcassidy2000/math/commit/6e66f2257cafcb8f1df2ad19e328cfbc978a2a78) keep the ordered lifts instead of the continuous envelope; the [QR/NQR section-free failure](https://github.com/eliottcassidy2000/math/commit/f4e715252e5c7f7ed738e9f101ce41c40abff2a1) distinguishes a full unit-class test from a preferred witness class; [canonical totient erasures](https://github.com/eliottcassidy2000/math/commit/2ad3a8dfa9bd961e9425d13cd60106f212e4d) motivate retaining actual divisor support before discarding the remaining phase.

## Replay

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function bank(k,s){
 let best=Math.min((k+1)*s,(k-1)*(k-s));
 for(let a=2;a<=k-2;a++)if(gcd(a,k)===1){
  let c=1;while(a*c%k!==1)c++;
  let d=a*s%k;
  best=Math.min(best,c*d,(k-c)*(k-d));
 }return best;
}
function table(K){let out=[];for(let k=3;k<=K;k++){
 let max=0,arg=0;for(let s=1;s<k;s++){let b=bank(k,s);if(b>max){max=b;arg=s;}}
 out.push([k,max,arg,max/k]);}return out;
}
let checked=0;
for(let k=3;k<=24;k++)for(let W=k;W<=Math.min(700,3*k*k);W++){
 const S=bank(k,W%k),q=(W-S)/k;if(q<=S)continue;let best=0;
 for(let t=0;t<W;t++){let x=W;for(let j=1;j<=k+1;j++)if(j!==k){let a=(t*j)%W;x=Math.min(x,a,W-a);}if(x>best)best=x;}
 if(q!==best)throw Error(JSON.stringify({k,W,q,best}));checked++;
}
console.log(checked); // 6071
```
