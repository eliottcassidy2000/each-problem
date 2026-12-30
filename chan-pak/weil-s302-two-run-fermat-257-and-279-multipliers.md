# S302: a six-slot interface admits exact strong multiplication by Fermat F3=257 and 9·31

2026-12-30. Source: [S302 actual proof and code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md). This extends the pair-to-triangle (factor 3) replacement to two further exact multipliers; it does not renew a fixed finite seed indefinitely.

For a tournament C write H=F1 (Hamilton paths), F2=ordered nonempty two-path covers and G=2H+F2. Let C(w) be a transitive spine indexed 0,...,L−1 with one apex, which beats precisely the 1 bits of binary word w. Assume w begins 1 and ends 0, so C(w) is strongly connected. An inversion is i<j with w_i=1,w_j=0, and d=j−i. Then
```
H(w)=1+sum_inv W(d),   W(1)=2, W(d)=2^(d−1) for d>=2,
G(w)=2^(L+1)+sum_inv 2^(L−d)(3^(d−1)+1).
```
The first formula is the archived odd-cycle packing law: every nontrivial directed cycle uses the apex; an inversion and an even number of intermediate vertices describes an odd cycle. The second is new here. In G=sum_{U⊆C} H(C[U])H(C\U) exactly one of the two sets contains the apex, the other has transitive spine and H=1. Thus G=2 sum_{S⊆spine} H(C(w|S)). For a fixed inversion, conditional on its endpoints surviving, summing the weight over t surviving among d−1 intermediate vertices gives sum_t binom(d−1,t) (2^t+1[t=0])=3^(d−1)+1. There are 2^(L−d−1) choices of exterior vertices and the outer factor 2 cancels that denominator. This proves the formula for all L, not just scanned words.

The following active words have the exact two-run ratio of a transitive six-vertex block:
|word|H|G|F2|
|---|---|---|---|
|100110100|257|16448|15934|
|100111000|279|17856|17298|

Their reverse-complements are 110100110 and 111000110. Here G/H=64 and F2/H=62 in both cases, exactly TT6's vector (1,62) scaled by H. Each ten-vertex module contains a literal transitive six-vertex subtournament (choose any six spine vertices). In any context whose marked slot allows at most two runs, replacing TT6 by either module multiplies H by exactly 257 or 279, preserving old arcs after labeling six chosen spine vertices as old. This follows from the nonnegative linear two-run substitution kernel; the marked exterior needs no modification. Strong connectivity survives whenever the contracted exterior is strong with at least two vertices. The proof follows by routing through external vertices to reach any vertex of a uniform block, with no assumption that a Hamilton path performs that particular routing.

A family with arbitrary finite budget: take outer apex v, singleton x with v→x, then r ordered TT6 blocks, all dominating v and all dominated by x. All contexts are strong; the unupgraded count is 1+2^(6r), by the one-apex word 1 0^(6r). Independently upgrade a blocks by the 257 module and b blocks by the 279 module, a+b≤r. Every resulting count is
```
(1+2^(6r)) 257^a 279^b
```
on 6r+2+4(a+b) vertices; each replacement is a literal four-vertex induced extension. Every full Hamilton path visits each block at most twice, separated by v, so no hidden higher-run slot contributes. This is a finite-resource two-multiplier ladder, not a construction for every target or a sixth Fermat-prime result.

## Exact finite census
For all active words of length 2≤L≤19 (262143 words), G/H a power of 2 occurs only at w=10 with H=3, exponent 2, or the four length-nine words above with exponent 6. This is a finite statement, not an all-width exclusion. Replay (ordinary integers, all sums within exact double-integer range even at L=19):
```js
let hits=[], N=0;
for(let L=2;L<=19;L++){
  let W=Array.from({length:L},(_,d)=>d===1?2:2**(d-1));
  let V=Array.from({length:L},(_,d)=>d===0?0:2**(L-d)*(3**(d-1)+1));
  for(let m=0;m<1<<(L-2);m++){
    let w=1|(m<<1),H=1,G=2**(L+1);
    for(let i=0;i<L;i++)if(w>>i&1)
      for(let j=i+1;j<L;j++)if(!(w>>j&1)){H+=W[j-i];G+=V[j-i];}
    N++;
    if(G%H===0&&Number.isInteger(Math.log2(G/H)))
      hits.push([Array.from({length:L},(_,i)=>w>>i&1).join(""),H,G,Math.log2(G/H)]);
  }
}
if(N!==262143 || hits.length!==5)throw Error("census");
console.log(hits);
```
Independent subset Hamilton recurrence over the five hits gives respectively (H,G)=(3,12),(279,17856),(257,16448),(279,17856),(257,16448). The ten-vertex row masks for 257 are [510,1020,1016,496,480,960,384,768,512,89]; for 279 [510,1020,1016,496,480,448,896,768,512,57]. The paired values G/H demonstrate why the joint response, not just H or the overlap polynomial, is the needed register. The peer's recent odd/even-cycle fugacity counterexamples motivate retaining the actual separate color-cover terms. The next question is whether any exact proportional module contains a fresh uniform TT6 slot, or a more general reusable interface.
