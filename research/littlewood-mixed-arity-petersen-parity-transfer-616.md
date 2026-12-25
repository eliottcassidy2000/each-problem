# Mixed-arity operad: all Catalan columns, polygon matching fibers and exact binary fractal

Transfer 616/5413, index 352, [Opus March 14 S81](https://github.com/eliottcassidy2000/math/commit/1c6cd7737fa1bdb611c720e3950099d686f591ef), avoiding ambiguous duplicate HYP numbers. S81 explicitly asks to prove the t=1 column, extend all columns, and explain the Petersen count. We do this and derive a new exact parity law for the complete arity bank.

## Exact columns and root marks

Let T(n,t) count plane trees with n leaves and t ternary internal vertices, all other internal vertices binary. Degree sum forces b=n−1−2t, and V=2n−1−t total vertices. A depth-first outdegree word has steps −1,1,2 with sum −1. Exactly one cyclic shift has all intermediate partial sums nonnegative; the sum −1 also prevents any nontrivial period. By the standard [cycle lemma](https://www.dmg.tuwien.ac.at/stufler/doc/lec/2020rantree.pdf#page=24), T(n,t)=V^−1 multinomial(V;n,b,t), i.e.
T(n,t)=(2n−t−2)!/[n! (n−1−2t)! t!].
This is valid for 0≤t≤floor((n−1)/2), zero otherwise. At t=1 it is C(2n−3,n−3); all higher columns are equally explicit. A separate recursive GF convolution checked 210 entries through n=28.

For n>1 remove root. The remaining ordered forest has exactly two or three components; the generalized cycle lemma for forest word count (r/V' times multinomial) immediately gives root probabilities
P(binary | n,t)=2b/(V−1), P(ternary | n,t)=3t/(V−1).
Their sum is one because b+2t=n−1. This explains why the five mixed trees at n=4 split 2 binary-root and 3 ternary-root, whereas the five pure binary trees all have binary roots. It is not a 7-versus-3 decomposition of the K5 pair labels.

Using Y=x+Y²+uY³, critical τ at u=1 is 1/3 and ρ=5/27. Standard square-root singularity yields T(n) ~ sqrt(ρ/2)/(2sqrtπ) (27/5)^n n^(−3/2), since d²x/dY²=−4. For u near 1, τ solves 2τ+3uτ²=1, ρ=τ−τ²−uτ³, and the exponential moment generating term is (ρ(1)/ρ(u))^n. Log derivatives give E[t]=n/5+O(1) and Var(t)=9n/100+O(1); indeed τ'=-1/12, log derivative of mean coefficient uτ³/ρ is 1−3/4+1/5=9/20 at 1. The analytic square-root expansion is uniform near u=1, with nonzero variance, so the centered count scaled by sqrt(n) tends to N(0,9/100). Also ternary-root fraction tends to 1/3 either by the marked root rule or the singular coefficient of Y³. These statements are for uniform *plane* trees, not unlabeled nonplanar ones.

## Polygon chart and exact fiber

Use [Stanley's polygon-dissection correspondence](https://www-math.mit.edu/~rstan/papers/hip.pdf#page=4): mark one side of a convex (n+1)-gon and take rooted planar dual. Binary and ternary vertices correspond to triangles and quadrilaterals. A dissection with t quadrilaterals has exactly 2^t triangulation refinements, by independently choosing one of the two diagonals in each quadrilateral. Conversely a triangulation with t nonincident dual-tree edges marked (a matching on its internal triangle adjacency tree) contracts exactly to such a dissection. Consequently the sum of t-matching counts over all triangulations is 2^t T(n,t). At t=1 this also counts C_(n−1)(n−2), proving the S81 column by an independent double count. The disjointness condition is essential: adjacent deleted edges create a pentagon, outside the binary-ternary operad.

**Literal Petersen chart:** n=4 gives five pentagon triangulations (fans at vertices i) and five one-diagonal dissections. Label the first by the opposite boundary side {i+2,i+3} mod5, the second by its unique diagonal pair. These use all ten pairs, and the identification commutes with every dihedral symmetry of the pentagon. Pull back disjointness of pairs: this is exactly Petersen KG(5,2). It is NOT the ordinary associahedron refinement graph, whose incidence edges join a triangulation to its two retained diagonal cuts and form a 10-cycle. In the Petersen graph the opposite side is disjoint from just one diagonal, {i−1,i+1}, which is not a cut of the fan. This is a concrete compatibility-vs-refinement distinction, with a canonical D5 chart but no automatic S5 action on the geometric pentagon.

## New binary fractal: complete arity bank

For q=2^r≥4 let A_q(n) count ordered plane trees with all internal arities in {2,...,q−1}, n leaves. The unweighted GF A satisfies A=x+Σ_{j=2}^{q−1}A^j. Over F2 multiply by 1+A and telescope:
x(1+A)=A+A^q,
so (1+x)A=x+A(x^q).
Writing a_n=A_q(n) mod2 and a_0=0 gives
a_n=a_(n−1)+[n=1]+[q|n]a_(n/q), n≥1.
Thus a_1,...,a_(q−1)=1 and, for m≥1, a_(qm+s)=b_m for every 0≤s<q, with b_m=1+Σ_(j=1)^m a_j. The q even block sums vanish except for the first block. For m=qk+r, k≥1, that prefix sum is 1+(r+1)b_k mod2, giving
b_(qk+r)=[r even] b_k, b_m=[m even] for 1≤m<q.
Therefore a_n=1 precisely when:
- 1≤n<q; or
- in the base-q representation of n, the leading digit is nonzero even, and every digit except the last is even. The last is arbitrary.

At q=4 this says leading digit 2 and interior digits 0 or 2, with unrestricted last digit. This is a digitwise fractal, not just a mod-2 recurrence. The number of odd terms in 0≤n<q^k is exactly
(q−1)+q(q/2−1)Σ_(j=0)^(k−2)(q/2)^j = q(q/2)^(k−1)−1.
For binary/ternary trees, q=4: 3,7,15,31,..., or 2^(k+1)−1. More generally exponent log_q(q/2)=1−1/r. The pure root marking and parity are different observers.

The full mixed column also has an exact binary valuation from factorials:
v2 T(n,t)=s2(n)+s2(n−1−2t)+s2(t)−s2(2n−t−2)−1
(with s2 digit sum); summing columns can cancel. This is a direct bitwise analogue of the archive's Rule 90/Pascal boundary, not a proof of Rule 30 or Gilbreath.

## Independent parity replay

The checks below use ordinary convolution mod2, not the derived radix recurrence, for n≤160 at q=4,8,16; then verify complete block populations through k=4 (3,7,15,31; 7,31,127,511; 15,127,1023,8191 respectively).

```js
function parity(n,q){
 if(n===0)return 0;if(n<q)return 1;
 let u=Math.floor(n/q);
 while(u>=q){if(u%2)return 0;u=Math.floor(u/q)}
 return +(u%2===0);
}
for(let q of [4,8,16]){
 let N=160,a=new Uint8Array(N+1);
 let p=Array.from({length:q},()=>new Uint8Array(N+1));
 a[1]=p[1][1]=1;
 for(let n=2;n<=N;n++){
  for(let k=2;k<q;k++){
   let x=0;for(let j=1;j<n;j++)x^=a[j]&p[k-1][n-j];
   p[k][n]=x;a[n]^=x;
  }
  p[1][n]=a[n];if(a[n]!==parity(n,q))throw Error(q+','+n);
 }
 for(let k=1;k<=4;k++){
  let count=0;for(let n=0;n<q**k;n++)count+=parity(n,q);
  if(count!==q*(q/2)**(k-1)-1)throw Error('count');
 }
}
```

For unordered trees, the Pólya equation replaces products by symmetric-power cycle indices:
B=x+(B²+B(x²))/2+(B³+3BB(x²)+2B(x³))/6.
The plane-row formula and parity proof do not transfer as stated.

## Cross-archive lenses and guardrails

- [Angry Bird Catalan/Sierpiński six-phase tail](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/shannon-angry-bird-catalan-sierpinski-six-phase-two-adic-tail.md) separates a ternary phase from binary Pascal marks; here multiplication straightens the complete arity bank to a Frobenius radix rule.
- [Unavoidable tournament palette multivariate Catalan](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/nemenyi-poveda-unavoidable-tournament-palette-multivariate-catalan-gaussian-waiting-decoder.md) is another literal ordered-tree enumerator; here disjoint deleted diagonals are the actual fiber.
- [Transcendental tournament bases](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/04-computation/transcendental_tournament_bases.py) warns that numerical growth bases are not structural identities; 27/5 here follows from the GF, not a Hamilton-count universe.
- Peer [full-packet Pascal observer](https://github.com/eliottcassidy2000/each-problem/commit/71574e2875bbb1d110fceef2859d5ed687318d59) also separates exact radix dynamics from selected physical Collatz trajectories. Prior [Kneser core](https://github.com/eliottcassidy2000/each-problem/commit/cbb293be34adbafcf8af0b938d3dc331fe62d518) and peer [two-extra Fano residual](https://github.com/eliottcassidy2000/each-problem/commit/bdba55b4551f28c765ab091c85c53381d3582777) keep explicit ground-pair geometry, just as the pentagon chart does.
- The old third forbidden Hamilton value 63 is already refuted. The monoid zeta at 2 really equals 3/2 by two geometric series; the reciprocal is 2/3, not a 4/3 frequency ratio without an octave factor. These numerical identities do not establish a universal operad equivalence.

Next: parity of a proper subset of arities, and 2-adic lifts of the complete arity Frobenius law. No full Collatz/Gilbreath/Chan–Pak proof.
