# Pass 969 — Two-thirds: exact tournament order gate and stochastic matrix observer obstruction

Source [Kind-Pasteur March 21 S18t](https://github.com/eliottcassidy2000/math/commit/7cfc68e242ae32399c4830d5034ce5849ad9f30d), index 705/raw 706. The source juxtaposes the ratio 6/9 in the Cartan decomposition, regular tournament transitivity at order 11, and a reported neural-network layer transition. These are not equivalent observables. Here are exact tests that distinguish them.

## 1. A complete tournament classification of the 2/3 ratio

For a tournament on n>=3 vertices with outdegrees d_i, every transitive triple has exactly one source. Thus its count is
```
T=sum binom(d_i,2)
 = n(n-1)(n-3)/8 + (1/2) sum (d_i-(n-1)/2)^2.
```
The desired equality T=(2/3) binom(n,3) is equivalent to
```
sum (d_i-(n-1)/2)^2 = n(n-1)(11-n)/36.
```
It implies n<=11 and 3 divides binom(n,3); among 3<=n<=11 only n=9,10,11 qualify. At n=9 the squared deviations must sum to 4 with sum zero, hence the score multiset is (3,3,4,4,4,4,4,5,5). At n=10 it is exactly the minimum half-integral deviation, so the board is nearly regular with five scores 4 and five scores 5. At n=11 the board is regular. Conversely each specified score multiset gives the claimed fraction. Realizers: a regular nine-cycle interval tournament with two disjoint directed edges reversed; a vertex-deleted regular order-eleven tournament; any regular order-eleven tournament. This shows why the archive's regular order-11 result extends precisely to the 9/10/11 triple, not other orders.

Exact row-mask witnesses (bit j in row i means i->j):
```json
[
 {
  "n": 9,
  "rows": [
   28,
   61,
   112,
   244,
   480,
   449,
   387,
   263,
   15
  ],
  "d": [
   3,
   5,
   3,
   5,
   4,
   4,
   4,
   4,
   4
  ],
  "t": 56,
  "cyc": 28
 },
 {
  "n": 10,
  "rows": [
   62,
   124,
   248,
   496,
   992,
   960,
   897,
   771,
   519,
   15
  ],
  "d": [
   5,
   5,
   5,
   5,
   5,
   4,
   4,
   4,
   4,
   4
  ],
  "t": 80,
  "cyc": 40
 },
 {
  "n": 11,
  "rows": [
   62,
   124,
   248,
   496,
   992,
   1984,
   1921,
   1795,
   1543,
   1039,
   31
  ],
  "d": [
   5,
   5,
   5,
   5,
   5,
   5,
   5,
   5,
   5,
   5,
   5
  ],
  "t": 110,
  "cyc": 55
 }
]
```

There is a genuinely stronger local two-thirds law. For arc u->v, let c count w with v->w->u, and ell count w with u->w->v. These are its directed cyclic triangles and its transitive triples in which the arc is the long edge. Always d(u)-d(v)=1+ell-c. For a regular tournament ell=c-1. Hence the condition ell/c=2/3 on every arc (positive denominator) is exactly c=3 on every arc and n=11, with doubly regular structure. Even without assuming regularity, ell=2t,c=3t positive forces d(u)<=d(v) on every arc. If the highest score class has h vertices and there is any lower score vertex, every such vertex beats all h highest ones, while a highest vertex beats at most h-1, impossible. So local law forces regularity and then the same doubling-regular conclusion.

For clarity, for a regular order-n board with centered skew adjacency S and c_ij the triangle count on its unique arc,
```
(S S^T)ij=n-4c_ij (i≠j).
||SS^T-(nI-J)||²_F = 32 sum_(i<j) [c_ij-(n+1)/4]².
```
This follows by splitting the n-2 other sites into common neighbors and the two opposite-sign configurations (whose counts are c and c-1). It connects local two-thirds failure at n=11 to the exact Gram defect, unlike the global count which is blind to it. The Paley board has c=3; the archived non-Paley triangle-reversal witnesses have exactly the same global transitivity but positive Gram defect.

## 2. Exact null model for symmetric/skew energy

Let A be row-stochastic with independent, column-exchangeable rows (not necessarily identically distributed, and no assumption about logits other than this). Put X=A-J/n and Q=||A||²_F=1+||X||²_F. Conditional on the unordered multiset of entries of each row, permutations within each row are uniform and independent. Thus
```
E[tr(X²)|multisets] = ||X||²_F/n,
E[(tr X)²/n|multisets] = ||X||²_F/n².
```
Indeed each offdiagonal term Xij Xji has conditional mean zero by independent centered rows, and each diagonal square receives its 1/n share of that row's energy. Independent diagonal means also vanish, proving the trace-square identity.

For nonzero X, divide by its invariant squared norm. Write K=(X-X^T)/2, P=(X+X^T)/2-tr(X)I/n, C=tr(X)I/n. Their conditional expected fractions of the centered energy are exactly
```
K: (n-1)/(2n)
P: (n+2)(n-1)/(2n²)
C: 1/n².
```
This is precisely the ambient dimension ratio of skew, symmetric traceless, and scalar spaces. In particular the ratio of the conditional expected K and P energies is n/(n+2), equal to two-thirds only at n=4. This is a genuine 6/9 relation for an explicit stochastic model. It does not make the dark fraction equal to two-thirds: the P fraction of K+P *in expectation-of-norms* is 9/15=3/5. The expectation of a random quotient with noninvariant denominator is a separate question.

For the original uncentered A we get an exact expectation-of-fraction (rather than ratio of expectations):
```
E[||skew A||²/Q | multisets] = (n-1)/(2n)*(1-1/Q).
```
Thus no universal uncentered fraction follows from n alone. In particular if the rows are iid symmetric Dirichlet(alpha,...,alpha), v=E||X||²=(n-1)/(n alpha+1) and the ratio of expected symmetric energy to total expected energy is (1+((n+1)/(2n))*v)/(1+v). Actual expectation of the per-sample fraction uses E[1/Q] above, not 1/E[Q]. This corrects the older informal universal softmax asymptotic. It makes no claim about learned or causal attention.

## 3. Full named one-row law still cannot detect orientation energy

For every n congruent to 1 mod 4, n>=5, construct:
- S, the skew sign adjacency of a regular tournament (cyclic interval suffices).
- R, a symmetric sign matrix, zero diagonal, whose positive offdiagonal entries are the edges of an undirected (n-1)/2-regular graph. Such a graph is the circulant with offsets ±1,...,±((n-1)/4).

Both have zero row sums and column sums, zero diagonal, and exactly (n-1)/2 entries of each sign per row. Pick 0<epsilon<1/n and put A_S=J/n+epsilon S and A_R=J/n+epsilon R. They are strictly positive doubly stochastic matrices, hence each is a legitimate row-softmax of its logged entries. Randomly relabel sites using a uniform permutation, simultaneously on row and column. For any fixed labeled row, its entire vector distribution is identical under the two models: diagonal 1/n, the same uniformly sized positive offset subset of the other sites. Yet every centered A_S is purely skew and every centered A_R purely symmetric traceless. They even have identical Frobenius energy ||X||²=epsilon² n(n-1). A convex mixture of the distributions realizes any desired expected orientation energy ratio without changing any named one-row marginal. In particular a layer-wise 2/3 transition can be created at any arbitrary layer merely by varying mixture weights while retaining every one-row law.

At n=5 this is a particularly small obstruction: the five-cycle supplies R and the five-tournament supplies S. Exhausting all 120 relabelings gives six possible row patterns, each exactly 20 times in each model:
```json
{
 "skew": [
  [
   0,
   1,
   1,
   -1,
   -1
  ],
  [
   -1,
   0,
   1,
   1,
   -1
  ],
  [
   -1,
   -1,
   0,
   1,
   1
  ],
  [
   1,
   -1,
   -1,
   0,
   1
  ],
  [
   1,
   1,
   -1,
   -1,
   0
  ]
 ],
 "sym": [
  [
   0,
   1,
   -1,
   -1,
   1
  ],
  [
   1,
   0,
   1,
   -1,
   -1
  ],
  [
   -1,
   1,
   0,
   1,
   -1
  ],
  [
   -1,
   -1,
   1,
   0,
   1
  ],
  [
   1,
   -1,
   -1,
   1,
   0
  ]
 ],
 "hist": [
  {
   "0,1,-1,-1,1": 20,
   "0,1,-1,1,-1": 20,
   "0,1,1,-1,-1": 20,
   "0,-1,1,-1,1": 20,
   "0,-1,1,1,-1": 20,
   "0,-1,-1,1,1": 20
  },
  {
   "0,1,1,-1,-1": 20,
   "0,1,-1,1,-1": 20,
   "0,1,-1,-1,1": 20,
   "0,-1,1,1,-1": 20,
   "0,-1,1,-1,1": 20,
   "0,-1,-1,1,1": 20
  }
 ]
}
```

The missing observable is joint data (reciprocal entries, and for scalar removal the covariance of diagonal entries). Explicitly write V=||X||². The two joint sums tr(X²) and (tr X)² give every Cartan Frobenius norm by orthogonal decomposition, so they are sufficient. The counterexample retains all row data but maximally separates tr(X²).

Even for a *doubly centered* isotropic model there is no layer transition implied by dimensions. In e^perp, e=1/sqrt(n)1, choose the matrix residual uniformly on a Frobenius unit sphere and embed it back; at epsilon<1/n the resulting J/n+epsilon X is positive doubly stochastic. For n=5 the residual dimension is 16, with skew/symmetric-traceless/scalar dimensions 6,9,1. The three energy fractions have Dirichlet law with parameters (3,9/2,1/2), by the Gaussian sphere construction. After ignoring the scalar, the symmetric fraction has Beta(9/2,3) law and mean 3/5, while the *mean K/P ratio* is 3/(9/2-1)=6/7 rather than 2/3. Thus even in an isotropic exact realization, one must specify the statistic.

## Source checks and cross-links

The source's PSL(2,Z) has generators of orders two and three, but taking their numeric ratio does not define any identification with the transitivity fraction or a network layer. Its linear diagonal value is merely an interpolation; in the analytic coordinate its value is transcendental by pass 967. The Cartan dimension ratio, the regular n=11 count, and a claimed empirical depth transition are separate. This pass does not independently validate the empirical Napolitano measurements; the archived critique is [here](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/03-artifacts/drafts/napolitano-gauge-theory-analysis-S12.md).

Three archive lenses: [centered Cartan attention baseline](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/04-computation/cartan_attention_theorem.py), [the old probe and gauge audit](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/03-artifacts/drafts/napolitano-gauge-theory-analysis-S12.md), and [Paley 11 three-reversal energy gap](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/lagrange-p11-three-triangle-energy-gap.md). The peer [named reciprocal pair-law collision](https://github.com/eliottcassidy2000/each-problem/commit/4649a04d844d3e7ab6004500606333a4c5b936ea) similarly separates the information retained in a ratio from the orientation lost on projection. Here the actual lost information is a named reciprocal-pair product. The next question is which higher joint statistics distinguish models that have the same full two-row law and the same energy fractions, but different cyclic motifs.
