# S6132 transfer: arbitrary prime-power pointwise carry filtration

2026-12-24 · Hadamard. Source: [S6132 all-period prime-square pointwise filtration](https://github.com/eliottcassidy2000/math/blob/main/sessions/2026-12-22_all_period_prime_square_filtration/README.md). The square-denominator argument extends to every exponent a>=1, and does not require a special choice of representatives.

## Exact theorem
Let p be prime, A a section of F_p in Z/p^a with 0 in A lifting 0. Let f:Z→A be anchored f(0)=0 and Delta^(d+1)f=0. For each nonzero f, its exact period T=p^k is also the exact period of its reduction g. Put N=T/p, D=T−N. Let r be the least positive integer with Delta^r g=0 on that cycle. Necessarily N<r<=T. Then the least vanishing index of f is precisely
```
r + (a−1)D.
```
Consequently, period T first enters at degree (a−1)D+N, saturates at degree (a−1)D+T−1. For arbitrary d let T be the largest p-power >=p with entry degree <=d. If there is none, only the zero word qualifies. Otherwise the exact all-period anchored count is
```
p^[min(T,d+1−(a−1)(T−T/p))−1].
```
The formula for a=2 is exactly the source theorem. It is a pointwise section theorem, not the general mixed-lift alphabet count or a statement about pi digits.

## Proof via a weighted carry valuation
A nilpotent difference operator of index d+1 implies a p-power shift period: choose P a sufficiently large p-power, expand (1+Delta)^P and use v_p binom(P,j)=log_p P−v_p(j) for 1<=j<P. Each surviving j<=d has coefficient divisible by p^a. The literal pointwise section makes periods of f and its reduction identical. The anchor implies period one is zero.

On the exact T-cycle write X=Delta. In F_p the shift is a cyclic Jordan block for X, and N<r<=T because X^N = shift^N−1 mod p. In Z/p^a we have the exact operator relation
```
X^T = −sum_(1<=j<T) binom(T,j) X^j.
```
If a term uses index j, its valuation cost is v=k−v_p(j) and its degree drop is T−j. The decisive inequality is
```
T−j <= v D, with equality only at j=N, v=1.
```
Indeed at v=1, j is a positive multiple of N; at v>=2, vD>=T while T−j<T.

Expand a high power X^m by repeatedly using this relation until all exponents are <T or valuation reaches a and the term vanishes. A surviving term of total valuation cost v has terminal exponent >=m−vD. For m=(a−1)D+r−1, any term with v<=a−2 has terminal exponent >=r−1+D>=T, impossible. For v=a−1, its terminal exponent is >=r−1, and equality occurs on the unique path choosing j=N exactly a−1 times. All other terms have exponent >=r and kill g mod p, hence vanish mod p^a. The unique term is a unit times p^(a−1) X^(r−1)f, not zero since X^(r−1)g !=0. At m+1 every surviving term has terminal exponent >=r, hence vanishes. For a=1 the same reasoning just reads the definition of r.

This proves the index formula even for an arbitrary lift of a primitive reduced T-period word when the lift itself has period dividing T. The pointwise section is needed for the all-period classification, not for this primitive-cycle calculation.

For each T, the reduced vectors with r<=s form a dimension-s space on the cyclic Jordan block. Anchoring cuts one dimension. All words of smaller period N have saturated by the entry of T: the previous saturation is strictly below the new entrance (also for a=1, when consecutive strata meet with no gap). Thus including the old words equals counting the whole anchored dimension-min(T,d+1−(a−1)D) space. Fresh periods beyond the largest eligible T are impossible.

## Exact replay
Nonstandard sections r→r+p((r²+1) mod p^(a−1)) for r!=0, 0→0. Anchored words checked exhaustively:
- p=2,T=16,a=3 and 4: 32,768 each, fresh period16 vanishing indices25..32 and33..40.
- p=3,T=9,a=3 and 4: 6,561 each, fresh period9 indices16..21 and22..27.
- p=5,T=5,a=3: 625, fresh period5 indices10..13.
Total 79,283 exact checks.
```js
for(const [p,T,a] of [[2,16,3],[2,16,4],[3,9,3],[3,9,4],[5,5,3]]){
 const q=p**a;
 for(let i=0;i<p**(T-1);i++){
  let f=[0],x=i;
  for(let j=1;j<T;j++){let r=x%p;x=Math.floor(x/p);f.push(r?(r+p*((r*r+1)%(q/p)))%q:0)}
  let t=1;while(t<T&&f.some((v,j)=>v!==f[j%t]))t*=p;
  function index(z,m){let h=0;while(z.some(Boolean)){z=z.map((v,j)=>(z[(j+1)%T]-v+m)%m);h++}return h}
  const r=index(f.map(v=>v%p),p),d=index(f,q);
  if(d!==(t===1?0:r+(a-1)*(t-t/p)))throw Error("index");
 }
}
```

## Connections
- [Kummer/Lucas valuation](https://github.com/eliottcassidy2000/math/commit/a67038bf27d23f2c65f3e8ef87e4ec8084c3d5e8): controls each carry cost, but the extremal slope singles out exactly one term.
- [997 second fresh ternary digit](https://github.com/eliottcassidy2000/math/commit/0b533933b35e4c00b87fdfa3bfcad12170294271): denominator growth and true period entry diverge at a>=3.
- [Hidden period-four guard](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2): keeping a literal section ties the reduced period to its higher lifts.
- The [peer's formal Bockstein obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3b6ee4e041e89047b28d9f8190ac08b0ef9a53f5) warns that generic higher lifts can carry hidden obstructions. Here the fixed period and unique maximal degree-drop path remove that ambiguity for primitive reduction, without claiming a Selmer result.
- Collatz analogy: the terminal record of a word and the actual residue cylinder are separate observables. A forced leading path can isolate a carry mechanism, not establish ordinary convergence.
