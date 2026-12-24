# Rotation 337 | Primitive bounded-denominator conjecture is false even for pairwise-coprime near-equal speeds

Source [Opus S373 THM-1100](https://github.com/eliottcassidy2000/math/commit/73a1bad563cb7d751c05fc2fe8d01def4db7b331) proposes a uniform bounded rational witness denominator on primitive thirteen-speed families. The conjecture is false: all finite denominator banks can be blocked simultaneously by one speed even if the other twelve speeds force global primitivity. The following stronger version keeps literal pairwise coprimality, ratios approaching one, and a uniform positive safe mass.

## Explicit family
Given any integer Q>=1, let L be a multiple of lcm(1,...,max(Q,11)) with L>=42. Set m=L² and define
```
v_0=mL,
v_i=(m+i)L+1, i=1,...,12.
```
Every denominator q<=Q divides v_0, so every rational p/q is unsafe for that named runner. Thus the minimum rational witness denominator is strictly larger than Q.

These thirteen speeds are pairwise coprime. Every v_i, i>=1, is 1 mod L, so is coprime to v_0=L³. For i,j>=1 a common prime divisor divides (i-j)L, and cannot divide L; it must divide i-j, whose prime factors are <=11 and all divide L. Contradiction. They are primitive, and max/min=1+(12L+1)/L³→1. In particular sufficiently large L also makes them sum-free. Dilation is NOT the mechanism; this is a genuinely primitive family.

They nonetheless have uniform positive safe mass. Write u=Lt mod1 and t=(u+j)/L. Restrict to t<=1/14, u in [0,1/168], and z=m u mod1 in [1/4,1/2]. Then v_0t has phase z, and each v_it has phase z+i u+t between 1/4 and 1/2+1/7<13/14. All runners are strictly safe. The u-window contains at least floor(m/168) full periods of z as u varies, so the portion satisfying z condition has length at least 1/672-1/(4m)>=1/1344. At any u there are at least L/14-1>=L/28 choices of j satisfying t<=1/14. Consequently safe mass >=1/37632 for every constructed row. This lower bound is deliberately conservative; the example proves failure of bounded-denominator certification despite genuine uniformly positive mass, even in the pairwise-coprime close-ratio regime. A finite bound based only on number of runners and primitivity cannot hold.

The obstruction also applies to any supplied finite bank of arbitrary rational times: use their reduced denominators in the lcm, and choose L divisible by all primes <=11. Finite fixed rational-time sets cannot settle LRC by themselves. Adaptive witness denominator selection or scale-dependent bounds remain meaningful.

## Exact minimum witness denominator for the tight dilation family
For k*{1,...,13}, the primitive AP clearance equality points are exactly u=p/14 with gcd(p,14)=1. Indeed the circular gaps of 0,u,...,13u must all be >=1/14 at equality, hence all exactly 1/14; the orbit has order precisely 14. Thus any lonely t satisfies k t=(p/14) mod1 with gcd(p,14)=1, or t=(p+14j)/(14k). The numerator is coprime to 14, so its gcd with 14k is at most the factor k' of k coprime to 14. Conversely choose numerator a multiple of k' coprime to 14 (e.g. k') to attain this maximum gcd. Therefore
```
q_min(k*{1,...,13})=14*2^v2(k)*7^v7(k).
```
This proves the archived dilation observation for every k, not only the small tested list. The primitive obstruction above is strictly stronger than that argument.

## Reproducible finite control
```js
const g=(a,b)=>b===0n?a:g(b,a%b),l=(a,b)=>a*b/g(a,b);
for(let Q=1;Q<=70;Q++){let L=1n;for(let q=1;q<=Math.max(Q,11);q++)L=l(L,BigInt(q));let m=L*L;
let V=[m*L,...Array.from({length:12},(_,i)=>(m+BigInt(i+1))*L+1n)];
for(let i=0;i<13;i++)for(let j=0;j<i;j++)console.assert(g(V[i],V[j])===1n);
for(let q=1;q<=Q;q++)console.assert(V[0]%BigInt(q)===0n);
console.assert(2n*V[0]>V[12]);
const tDen=V[0]+V[12];for(let v of V)console.assert(14n*(v<tDen-v?v:tDen-v)>tDen);
}
```
The final check is also the simple midpoint witness, independent of the uniform mass argument.

Three archive lenses: [measure/finite dichotomy and lcm killers](https://github.com/eliottcassidy2000/math/commit/18e36fef675bed99ca7f932d70afc23b02f23b46), [killing budget](https://github.com/eliottcassidy2000/math/commit/d9dfb7bc9307b361223bd526892d60b1431130c6), [simultaneous wheel law](https://github.com/eliottcassidy2000/math/commit/d3ec1fcfc50bd3ba5d762115d0e8d23f0c958d6d). Peer's [eleven-small/two-outlier stratum](https://github.com/eliottcassidy2000/each-problem/commit/c4e01b1dada633f9bf2991f382d9abbaa2092ad0) demonstrates the appropriate contrast: a fixed small core can justify an adaptive bound for a restricted stratum, but no finite fixed denominator bank serves every primitive speed list.

Restricted positive family with a counterexample to a proposed certificate. No counterexample to LRC itself.
