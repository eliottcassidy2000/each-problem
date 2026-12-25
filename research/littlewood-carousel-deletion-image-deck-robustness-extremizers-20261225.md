# Exact multideletion H1 image deck and extremal robustness of positive carousels

Transfer 435/5413 index 171: [Opus March 9 S51m](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8). The archive refutes the 3+β1 bound and observes at least n−2 positive single-deletion cards when the parent H1=Z. We extend the [single-deletion rank classification](https://github.com/eliottcassidy2000/each-problem/commit/6efd1686629e0dbbe5b52e39796b12766fefcb10) to the entire named multideletion image deck, then count the maximally robust parents exactly.

## All named deletion maps

In the intrinsic carousel presentation of an H1-positive parent T ([integral classification](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712)), let the r=2k+1 nonempty slots have sizes s_i and total n. For each surviving set U of physical vertices, its inclusion map H1(T[U];Z)→H1(T;Z) has image Z exactly when the occupied outer slots contain a directed triangle. In that case the map is a primitive isomorphism. Indeed that triangle lifts to a live generator in both complexes: any remaining vertex is mixed to the outer triangle and the parent live component cannot become marked in an induced subgraph. If no outer directed triangle survives and two or more slots remain, the outer support is transitive and any internal cyclic triangle is killed by a surviving outside vertex. If precisely one slot remains, its internal H1 may survive but the inclusion is zero, since any internal cycle is killed in the parent. This is why Betti counts alone are not the image deck.

A nonempty outer support is transitive iff it lies in a block of k+1 consecutive slots: its transitive source must beat every other occupied slot. Equivalently it has one cyclic clockwise gap of length at least k+1; that gap is unique because r=2k+1. For a singleton take the gap length r. Thus its first occupied site after that gap is a unique mark i, and any other occupied site is among i+1,...,i+k.

Let F(z) count image-zero surviving sets by size, including empty. The unique first mark gives
```
F(z)=1+sum_i ((1+z)^s_i -1)(1+z)^(s_(i+1)+...+s_(i+k)).
```
Writing w_i=s_i+...+s_(i+k-1) for k-window sums, complementing windows gives the smaller histogram form
```
F(z)=1+sum_i [(1+z)^(n-w_i) -(1+z)^w_i].
```
Therefore the actual image-positive deck polynomial is (1+z)^n−F(z). The ordinary child H1-positive polynomial differs from the image-positive polynomial by precisely the sum of the H1-positive subset polynomials inside individual slots. It is not in general the same deck. The unmarked image deck is exactly equivalent to the antisymmetric histogram h_{n-t}−h_t of the k-window sums (expand in powers of 1+z); it does not a priori recover their cyclic order. Under independent deletions with probability p, the image-loss probability is p^n+sum_i(p^{w_i}−p^{n−w_i}).

## Sharp first failure and extremizers

The minimum number δ of physical deletions killing the image is exactly min_i w_i. Every image-zero surviving set is contained in a block of k+1 outer slots, and deleting its complementary k slots achieves image zero. At exactly δ deletions the failures are precisely entire minimum-weight k-slot windows; their number is the multiplicity of the minimum in the window histogram. In particular C3[M,2,2] and C5[M,1,1,1,1] with M>2 have the same δ=2 but respectively two and three first-failure cards. (These are two distinct types in [Ramanujan's third H1 rarity shell](https://github.com/eliottcassidy2000/each-problem/commit/a3e2c66d6f6accf05101bd0bd56356da5546237b).)

For fixed n,r the maximum δ is floor(kn/r) by the mean k-window weight. It is attained by the mechanical size sequence s_i=floor((i+1)n/r)−floor(i n/r); every k-window then has weight floor(kn/r) or ceil(kn/r), including the wrapped ones. Over all odd r≥3, the sharp maximum is floor((n−1)/2), attained by r=n at odd n, and r=n−1 with one double slot at even n. At n odd, equality requires r=n (since kn/r=n/2−n/(2r)), so the only extremizing class is the regular carousel, with (n−1)! labeled tournaments.

There is a much richer even-order equality family, with an exact count. Put n=2m≥4. To attain δ=m−1, every slot has size at most 2: the two disjoint k-windows excluding any slot each weigh at least m−1. Write d=n−r=2j+1 for the number of double slots (odd and at most r). Subtract the baseline size k from every window: each k-window must contain at least j double slots, since m−1−k=j.

This condition is equivalent to the d double-slot positions inducing a regular tournament in the outer carousel. At any double position, its two opposite disjoint k-windows cover exactly d−1 other double slots; hence both contain j. Conversely, regularity of the marked subset means that in its circular list the antipode of each mark lies in the gap between its jth and (j+1)st successors. The circular merged list of marks and antipodes therefore alternates. At any starting physical position, the moving open semicircle contains either j or j+1 marks: beginning just after a mark it has j, and the only intervening changes are an antipode entering and then a mark leaving. All k-windows thus have at least j double positions. This gives the full fixed-r equality classification, with arbitrary internal orientations on each double slot.

Count the regular marked d-subsets. Double the outer circle to 2r evenly spaced addresses: a physical mark is at even address 2i, its antipode at 2i+r (odd). Select d representatives in the first half [0,r), with their antipodal partners forced. The merged sequence alternates exactly when this chosen increasing subsequence has alternating parity (d odd ensures the boundary joins alternate automatically). If it starts even, write positions i+2a_i, i=0,...,d−1, with 0≤a_i≤k−j nondecreasing. Count binom(k+j+1,2j+1). If it starts odd, use i+1+2a_i with upper limit k−j−1, count binom(k+j,2j+1). Consequently at r+d=n=2m, the number of distinct ordered size vectors is
```
binom(m,d)+binom(m-1,d) = (r/d) binom(m-1,d-1).
```
Over all possible d odd≤m the sum is 3·2^(m−2). Each size vector has exactly n! labeled placements including internal orientations: each double slot contributes 2 orientations canceling its 2! denominator. Divide by the r cyclic rotations, because the carousel slot decomposition and directed cycle order are intrinsic. The exact total labeled count of even maximal-robustness parents is therefore
```
n! sum_(d odd≤m) binom(m,d)/m = 2^m (n−1)!.
```
There is no assumption of uniformly balanced slots in this equality proof. The doubling patterns are precisely the regular marked outer supports.

## Replay

All 502 slot compositions of n=3..10 (347,480 actual physical subsets) checked against the image-zero polynomial, minimum threshold and first-failure count. Ordered even extremizer counts at n=4,6,...,20 are 3,6,12,24,48,96,192,384,768, and every fixed-r count agrees with the binomial formula.
```js
function compositions(n,r){if(r===1)return n>=1?[[n]]:[];let P=[];for(let a=1;a<=n-r+1;a++)for(let t of compositions(n-a,r-1))P.push([a,...t]);return P;}
function choose(n,k){if(k<0||k>n)return 0;let c=1;for(let i=1;i<=k;i++)c=c*(n-i+1)/i;return Math.round(c);}
function verify(s){let r=s.length,k=(r-1)/2,n=s.reduce((a,b)=>a+b,0),slot=s.flatMap((t,i)=>Array(t).fill(i)),W=s.map((_,i)=>Array.from({length:k},(_,j)=>s[(i+j)%r]).reduce((a,b)=>a+b,0)),bad=Array(n+1).fill(0),pop=0;
function arc(a,b){return (b-a+r)%r<=k;}
let cyclic=Array(1<<r).fill(false);
for(let mask=0;mask<1<<r;mask++)for(let a=0;a<r;a++)if(mask>>a&1)for(let b=a+1;b<r;b++)if(mask>>b&1)for(let c=b+1;c<r;c++)if((mask>>c&1)&&arc(a,b)===arc(b,c)&&arc(b,c)===arc(c,a))cyclic[mask]=true;
for(let x=0;x<1<<n;x++){let M=0,j=0;for(let i=0;i<n;i++)if(x>>i&1){M|=1<<slot[i];j++;}if(!cyclic[M])bad[j]++;pop++;}
let pred=Array.from({length:n+1},(_,j)=>(j===0?1:0)+W.reduce((z,w)=>z+choose(n-w,j)-choose(w,j),0));
if(bad.some((v,i)=>v!==pred[i]))throw Error(JSON.stringify({s,bad,pred}));
let delta=Math.min(...W),f=bad[n-delta];if(f!==W.filter(w=>w===delta).length||bad.slice(n-delta+1).some(v=>v))throw Error('threshold');return {pop,delta,f};}
function scan(n){let count=0,checks=0,max=0,types=[];for(let r=3;r<=n;r+=2)for(let s of compositions(n,r)){let a=verify(s);count++;checks+=a.pop;max=Math.max(max,a.delta);if(a.delta===Math.floor((n-1)/2))types.push(s);}
if(n>=3&&max!==Math.floor((n-1)/2))throw Error('max');return {n,count,checks,max,extremalOrdered:types.length};}
function extreme(n){let cnt=0,boards=0n;for(let r=3;r<=n;r+=2){let k=(r-1)/2,d=n-r,A=0;for(let s of compositions(n,r)){let W=s.map((_,i)=>Array.from({length:k},(_,j)=>s[(i+j)%r]).reduce((a,b)=>a+b,0));if(Math.min(...W)===Math.floor((n-1)/2)){A++;if(n%2===0&&s.some(x=>x>2))throw Error('size');}}if(n%2===0&&d<=r&&A!==choose(n/2,d)+choose(n/2-1,d))throw Error(JSON.stringify({n,r,d,A}));cnt+=A;}if(n%2===0&&cnt!==3*2**(n/2-2))throw Error('sum');return {n,cnt};}
console.log(Array.from({length:8},(_,i)=>scan(i+3)));
console.log(Array.from({length:9},(_,i)=>extreme(4+2*i)));
```

## Archive and peer lenses

- [Carousel rotation margin budget](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/research/nemenyi-crypto-note-001-carousel-rotation-margin-budget.md) likewise prices protection via literal integer multiplicities.
- [Low carousel moments and hidden rank gap](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/05-knowledge/results/shannon_carousel_low_moment_reconstruction_and_sharp_rank_gap_20261212.md) highlights the distinction between a window histogram and its ordering. Here the full scalar deletion image polynomial itself loses complementary histogram matches.
- [Cyclic-triple composition](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/05-knowledge/results/cyclictriple_composition_20261026/check.py) supplies the literal odd-carousel carrier.
- The [unique large-gap cycle-support count](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) marks a support; here the same gap identifies exactly which deletion destroys the homology image. The [third rare-event shell](https://github.com/eliottcassidy2000/each-problem/commit/a3e2c66d6f6accf05101bd0bd56356da5546237b) splits at the two/three-card distinction above.

Next: determine when the antisymmetric window histogram identifies the complete size pattern, and characterize coefficientwise optimal robustness (not just maximum first-failure threshold). No corresponding higher path-homology statement is claimed.
