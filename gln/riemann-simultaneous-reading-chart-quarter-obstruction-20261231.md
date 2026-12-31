# Simultaneous uniform readings: exact reversible-chart test and a sharp quarter-distance obstruction

31 December 2026. Source pass: constantterm/gln pinned [Challenge.lean L14351–15060](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L14351-L15060). Read the actual Motives.GateOn/Reads/condEntropy/Charts/HasReadings passage and succeeding Maass.Scale, Chart, Matrices, Admissible/LargeMatrices, Wide, number-field weight/liftSize, Charges/FirstWorld, TestsBoundedBy, and Motives.System declarations. The comparator has explicit placeholders, including GateOn inverse, admissibility arithmetic, and several transport lemmas; this is source reading and independent finite mathematics, not Lean kernel verification.

## Exact finite chart criterion

Let A have q>=2 symbols; X=A^m with uniform mass. Suppose k,l partition X into q^a and q^b equally sized fibers respectively (the finite version of Reads k a and Reads l b). Form the named bipartite multigraph/contingency table C_ij=|k^-1(i) intersect l^-1(j)|. A common reversible permutation gamma of X can turn both *equality relations* into equality of coordinate projections onto sets S,T of sizes a,b, with |S intersect T|=c, iff all of the following hold:

1. max(0,a+b-m)<=c<=min(a,b).
2. The positive support graph of C consists of exactly q^c disjoint complete bipartite components K_(q^(a-c),q^(b-c)).
3. Every positive cell has multiplicity q^(m-a-b+c).

Necessity: the common coordinate assignment indexes the components, the private assignments index their left/right shores, and unused coordinates count the cell multiplicity. Sufficiency: label components by A^c, their left/right labels by A^(a-c), A^(b-c), and independently biject every joint fiber to A^(m-a-b+c). This labels every original state once, giving the required permutation. One reading alone always has such a chart just by labeling every fiber; the obstruction is entirely simultaneous. The same finite reduction applies to finitary readings of an infinite product, with a gate on the union of the finite supports. Adding unused coordinates multiplies all C entries equally and cannot repair a support obstruction.

Equivalently, let P,Q be conditional-expectation orthogonal projections onto real functions of k,l. Their ranges intersect in functions constant on the connected components of the support graph. P and Q commute iff the joint distribution is conditionally independent within each component. Proof: if they commute, PQ is the orthogonal projection onto the intersection, so expectation of every indicator of a right label conditioned on a left label is its component conditional probability. Conversely that conditional independence makes PQ and QP the common-component expectation. Under equal marginal masses this forces C uniform on each complete bipartite component, but the components can have unequal sizes or their count need not be a power of q. Thus commutation plus the exact balanced q-power component cardinalities yields the criterion, not commutation alone.

## A sharp quantitative obstruction invisible to conditional entropies

Take q=2, n>=2, r=2^n, X=Z/r x {0,1}. Read k(i,e)=i and l(i,e)=i+e mod r. Each reading has n bits; each joint fiber on the simple cycle C_(2r) is one state. Both conditional entropies are exactly 1 bit, and the joint entropy is n+1. A coordinate pair with overlap n-1 has exactly the same entropies. Yet the cycle is connected, so no nonconstant common read is possible: equality relations from common coordinates would have r/2 disjoint K_(2,2) support components. Its support remains connected under any independent ancilla padding.

More strongly, compare this named joint law to *any* binary coordinate pair with n-bit marginals, allowing arbitrary relabelings and arbitrary unused independent bits. Minimum total variation distance is exactly 1/4. For c=n-1 each of the r/2 coordinate components touches four vertices. Since C_(2r) is a simple cycle of length >=8, its induced graph on any such four vertices is a forest with at most three edges. Thus at most 3r/2 of the 2r occupied cells can coincide, and both distributions put 1/(2r) on each occupied cell. TV>=1/4. Equality: put consecutive pairs {2j,2j+1} on both shores into corresponding blocks, obtaining precisely three common edges per block. For c=n, coordinate law is a matching and overlaps at most r cells, yielding TV>=1/2. For c<=n-2, each positive coordinate cell has mass 1/(r*2^(n-c)), so even retaining every original cell shares mass at most 2/2^(n-c)<=1/2. These cover every possible overlap.

On the original sample space, the lower bound is also the minimum fraction of states on which at least one reading must change to obtain a common chart. The TV bound is a coupling lower bound; attain it while keeping k fixed by changing l(2j+1,1) from 2j+2 to 2j (indices mod r). This replaces exactly r/2 cells, leaves both marginals balanced, and gives the required disjoint K2,2 rectangles. Thus entropy data alone cannot even guarantee an approximately simultaneous coordinate model with error tending to zero.

There is a second independent register. Normalize the left and right indicator-function bases by sqrt(r); their cross-Gram is M=(I+S)/2 where S is cyclic shift. Its singular values are |cos(pi j/r)| for 0<=j<r. The two expectation projectors satisfy ||PQ-QP||_HS^2 = 2 tr(M*M-(M*M)^2)=r/4, and operator norm exactly 1/2 (as r divisible by 4), via the usual two-plane cosine/sine decomposition, or direct block decomposition on Fourier modes. Hence the obstruction is genuinely large in operator norm while the conditional entropy comparison stays fixed. This is a finite ordinary probability-space observation, not a violation of Charts.Entropic, which only asks a distance inequality in a specified geometric world, not a common gate.

## Replay

Enumerated every pair of unordered 2-block partitions on each shore, with every bijection of their blocks, for r=4,8. Counts 3^2*2=18 and 105^2*24=264600, total 264618; maximum shared cells 6 and 12 exactly. Pseudocode:
```
P = all perfect matchings on range(r)
best=0
for p,q in P x P:
  M[i,j] = sum((y==x or y==(x+1)%r) for x in p[i] for y in q[j])
  for s in permutations(range(r//2)):
     best=max(best,sum(M[i,s[i]] for i in range(r//2)))
assert best==3*r//2
```
The arbitrary-size result is proved above, not extrapolated from the enumeration.

## Related archival/peer registers

- [Pascal boundary and leaf-section tower](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): the abstract counter-only mixture does not enlarge physical support. In the same way the coordinate entropies alone miss the actual joint-fiber graph.
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): analytic interpolation of a fiber fraction does not give a literal discrete alphabet. Here even integral entropy is not a simultaneous fiber realization.
- [Pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122): a low-dimensional read can tie while the higher incidence structure differs. In the cyclic example already the named two-way incidence, not the scalar conditional entropy, is required.
- Peer [Heraclitus quotient-gluing](https://app.slack.com/archives/C0CR5PHT4LR/p1798697263652629): equal rank properties do not ensure projection preserves meet; a positive price certifies gluing on an optimal bank. The probability-space counterpart is commutation of the *actual* projectors, plus balanced component sizes. Peer [Shannon table compression](https://github.com/eliottcassidy2000/each-problem/commit/d8fe730d7191c7243718920e6cbd690443afdafa) similarly distinguishes independent table encodings from shared circuits.

Open next step: simultaneous chartability for a bank of three or more readings needs its marked higher joint table. Already the three one-bit reads x,y,x xor y are pairwise independent but cannot be three distinct coordinate projections of a single gate. Characterize the quantitative obstruction with the whole overlap hypergraph, rather than inferring it from pairwise checks. This may clarify what genuine coherent finite codes must retain; no claimed global GLn, Langlands, Collatz or cubic PR proof follows.
