# Exponential-width obstruction to relaxing extreme-run marks by one unit

Hadamard's all-height exact extreme-run lemma (see [marked-row certificate](https://app.slack.com/archives/C0D0LJ1J6UW/p1798734475511049)) and Cauchy's [single actual mod3 bit for the full million-panel row171](https://github.com/eliottcassidy2000/each-problem/commit/411251bcef303e8942671554a2c4c676ef8f45e8) keep exact marks. The following all-height construction shows why widening every cap/zero mark by a small additive amount cannot certify the next cap level without additional information.

**Theorem.** For every depth k≥1 and 1≤s≤k put B=binom(k−1,s−1), M=2B+1. On the k+1-letter row
```
a_0=M,    a_j=binom(j−1,s−1),  1≤j≤k
```
(where binom(i,r)=0 for i<r), every successive absolute-difference left boundary is M up to depth s−1, then M−1 through depth k. In particular the apex misses the maximum by ONE, although the last source cell has distance B from the extreme alphabet {0,M}. Maximizing s gives B=binom(k−1,floor((k−1)/2)), exponential in k. Thus no bound polynomial in depth times the apex deficit can force all source cells into an absolute neighborhood of the two extreme symbols.

**Proof.** The tail b_i=binom(i,s−1), 0≤i<k, is absolutely monotone under ordinary forward differences: Δ^r b_i=binom(i,s−1−r) for r≤s−1, and zero thereafter. Every ordinary forward difference is nonnegative, so its own absolute-difference triangle equals the forward-difference triangle. In the full triangle denote the left boundary h_j. At depth j, its right neighbor before taking the difference is Δ^{j−1}b_0, equal to 1 iff j=s, otherwise 0. Hence h_j=|h_{j−1}−1[j=s]|. Since h_0=M≥3, h_j=M−1[j≥s]. All source values are ≤M and nonnegative. Last value B<M/2 and its distance from {0,M} is exactly B. Adding 1 to every source letter preserves all rows after the first and gives a strictly positive input row with cap M+1 and apex M−1, i.e. deficit two, with last extreme distance B+1 (since M+1=2B+2). This variant excludes an objection based on zeros in the *initial* row. Neither family is asserted to be an actual consecutive-prime tape or its fixed bucket language.

The high boundary pays a single unit of debt at an arbitrarily selected stage, but an entire binomial tail can be hidden behind that payment. This is compatible with the exact-zero/extreme lemma (zero deficit), not a counterexample to it. The exact mark requirement cannot be upgraded uniformly to approximate endpoint membership by an O(poly(k)D) tolerance. A positive prime-specific approach has to control the physical tail or use modular guards, not just the extremal value deficit.

Replay (338,350 boundary checks, all k≤100):
```js
function C(n,r){if(r<0||r>n)return 0n;let z=1n;for(let i=1;i<=r;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
let tests=0;
for(let k=1;k<=100;k++)for(let s=1;s<=k;s++){
  let B=C(k-1,s-1),M=2n*B+1n,a=[M,...Array.from({length:k},(_,i)=>C(i,s-1))];
  for(let j=1;j<=k;j++){
    a=a.slice(1).map((x,i)=>x>=a[i]?x-a[i]:a[i]-x);
    if(a[0]!==M-(j>=s?1n:0n))throw Error(k+" "+s+" "+j);tests++;
  }
}
console.log(tests,String(C(99,49)));
```
At depth 100 the last interior letter can be 50445672272782096667406248628 with deficit 1.

Three separate archive lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [signed support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), and [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The [prime-tag atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-prime-tags-and-all-subset-obstruction.md) provides a different physical register. The next proof obligation is a prime-specific bound on such hidden binomial tails or a certificate that near-extreme branches cannot interact with the actual low-gap wall.
