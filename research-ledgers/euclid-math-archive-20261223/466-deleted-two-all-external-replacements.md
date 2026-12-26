# Transfer 466 — full deleted-speed-two family, not only the Lucas ray

Source [mac-mini S120](https://github.com/eliottcassidy2000/math/commit/8d85443f18d3a629b9bfd2019e4ccf1a4fb772c5). The archive correctly retracts novelty for doubled acceleration: [Goddyn and Wong, Tight Instances of the Lonely Runner](https://citeseerx.ist.psu.edu/document?doi=7c3ab96e26fa4fc74e41f27305843cf48af37b4&repid=rep1&type=pdf), Theorem 2.3, covers every k for removed runner r=s, complementary gap2. Their §4 even explicitly exhibits the 31-speed height90 example; the unbounded linear-height failure is therefore a consequence of established literature. We preserve the independent proof, quantitative non-tight maximum, and phase deck from transfers463–465, not a novelty claim for the tightness criterion. Their Theorem 2.4 also proves finiteness for a fixed removed speed. The following specifies that finite list for removed speed 2, using an explicit small bound.

**Theorem.** For n≥3, w>n, A=([1,n]−{2})∪{w}, M(A)=1/(n+1) holds exactly at (n,w)=(4,7),(5,9). This classifies every external replacement, not only the archived Lucas ray w=2n−1. The two known small tight boards are not new.

If n is even, gcd(2,n+1)=1 and the [unit-hole theorem](https://github.com/eliottcassidy2000/each-problem/commit/ed7ec3c951c0d6f0b5d550ad9006f5ec5c8131f8) proves this directly without a height cutoff.

For odd n put L=1/(n+1). On the open interval of t=1/2+ε with
     
    1/[4(n+1)] < ε < (n−1)/[2n(n+1)],

every retained speed has clearance strictly >L: an even retained speed is ≥4 and ≤n−1, so its phase is strictly between L and 1/2; every odd retained speed ≤n has phase 1/2+vε strictly below 1−L and above L. There is no even retained speed for n=3, but the same interval works. Its length is Δ=(n−2)/(4n(n+1)). A new speed w can cover this entire open interval at threshold L only if wΔ≤2L, since each connected component of its closed bad set has length 2L/w. Hence tightness requires

     w ≤ 8n/(n−2).

For odd n≥11 the right side is smaller than n+1, so impossible. The *only* remaining integer candidates are n=3,w=4..24; n=5,w=6..13; n=7,w=8..11; and n=9,w=10. These 34 cases are exhaustively decidable by the exact pair-sum maximum rule. The first row has no tight case; the other rows are
[
  [
    5,
    6,
    2,
    9
  ],
  [
    5,
    7,
    2,
    11
  ],
  [
    5,
    8,
    2,
    9
  ],
  [
    5,
    9,
    1,
    6
  ],
  [
    5,
    10,
    2,
    9
  ],
  [
    5,
    11,
    3,
    16
  ],
  [
    5,
    12,
    2,
    9
  ],
  [
    5,
    13,
    2,
    9
  ],
  [
    7,
    8,
    2,
    11
  ],
  [
    7,
    9,
    2,
    13
  ],
  [
    7,
    10,
    2,
    11
  ],
  [
    7,
    11,
    2,
    15
  ],
  [
    9,
    10,
    2,
    13
  ]
]
All candidates except (5,9) have M>1/(n+1). The even exceptional board (4,7) has exact M=1/5. No infinite-dimensional or unbounded arithmetic assumption. QED.

Exact replay for the residual rows:
```js
for(let n of [3,5,7,9])for(let w=n+1;w*(n-2)<=8*n;w++){
 let V=Array.from({length:n},(_,i)=>i+1).filter(v=>v!==2).concat(w),N=0,D=1;
 for(let a of V)for(let b of V)for(let p=1;2*p<=a+b;p++){
  let q=a+b,r=Math.min(...V.map(v=>{let x=v*p%q;return Math.min(x,q-x)}));
  if(r*D>N*q){N=r;D=q}
 }
 if(N*(n+1)<D)throw Error("below floor");
 if(N*(n+1)===D)console.log(n,w);
}
```
The only printed pair is (5,9). This illustrates how a marked parity interval can replace the entire dispersed-core height conjecture in a fixed-hole problem. The colleague's [depth-two residual recurrence](https://github.com/eliottcassidy2000/each-problem/commit/be99e8443fba5c16a1ce326b0ffca3a14a954de0) retains the actual fixed base before a new multiplier enters; here the fixed deleted speed is similarly essential. No arbitrary-height classification of multi-hole sets follows.
