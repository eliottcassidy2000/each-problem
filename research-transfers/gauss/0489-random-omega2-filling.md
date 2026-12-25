# Transfer 489 — random degree-two filling ratio and rare nonlive arcs

Source [Kind-Pasteur S44's dimensional simplex/filling observations](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67179-L67199).

## Exact dimension (either path convention)

Let C be the number of directed triangles, M the number of arcs contained in no directed triangle, N=binom(n,2), T=binom(n,3). Then
```
dim Ω₂ = T + 2C − N + M.
```
There are T+2C allowed 2-paths, because a transitive triple has one and a cycle has three. Each forbidden 1-face (x,y) with y→x appears as the middle deletion of some allowed x→z→y iff the arc y→x lies on a directed triangle. Distinct such rows have disjoint column supports, so the forbidden matrix has rank N−M over every field and admits an integral unit-pivot basis. This explains why the triangle count and score do not generally determine the filling dimension: they miss M.

## Exact uniform random-tournament moments

Set q=3/4, p=q^(n−2), s=(5/8)^(n−3)/2 + (1/2)^(n−3)/4, and d=(3/8)(9/16)^(n−4). For n≥4,
```
E M = Np
Var M = Np(1−p) + 6T(s−p²) + 6 binom(n,4)(d−p²)
Cov(C,M) = −N[(n−2)p/4 + (n−2)(n−3)q^(n−4)/64]
E Ω₂ = 3T/2 − N + Np
Var Ω₂ = 3T/4 + Var M + 4 Cov(C,M).
```
At n=3 use the same formulas with nonexistent pair categories omitted. Proof:
- Fix an arc a→b. Every other vertex independently fails to complete a directed triangle with probability 3/4. This gives p.
- Two arcs with one shared endpoint have same or opposite directions there, each probability 1/2. In the same case the triple is necessarily transitive, and each outside vertex has 5 of 8 allowed incidence words. In the opposite case the triple must have its third edge fixed, probability 1/2, and each outside vertex has 4 of 8 legal words. Hence s.
- Two disjoint arcs have a 2×2 cross-bit matrix monotone in opposite directions; there are 6 legal matrices of 16. Outside vertices contribute (3/4)^2 each. Hence d.
- Triangle indicators have pairwise independence, including a shared arc, by conditioning on the shared orientation. Thus Var C=3T/16. A triangle containing the tested arc is incompatible with its being nonlive. If exactly one endpoint is shared, cyclic orientation makes exactly one of the two remaining triangle sites require an extra edge restriction, giving joint probability q^(n−4)/8. Subtract p/4=q^(n−4)·9/64 to obtain −q^(n−4)/64. If disjoint, internal triangle edges are independent of all nonlive-arc constraints. Count incidences to get the stated covariance.
- Sum covariances and use the dimension identity.

Exhaustive checks over 8, 64, 1,024, 32,768 labelled orientations at n=3,4,5,6 agree exactly; means 0.75,3.375,9.21875,19.74609375; variances 0.1875,0.234375,0.2490234375,0.9853363037109375.

## Limit and rare-event structure

With probability 1−O(n²q^n), no arc is nonlive. Therefore Ω₂ is exactly T+2C−N on that event. In fact P(M>0)~Np and P(M=1)~Np: the two-arc formulas show E binom(M,2)=o(E M), and the first two Bonferroni inequalities suffice. Conditional on a named arc a→b being nonlive, the (n−2) incidence words are independent uniform among the three transitive choices. The score gap is
```
d⁺(a)−d⁺(b)=1+Bin(n−2,1/3).
```
Thus the rare missing-row event itself has a linear typical degree gap.

The filling ratio Ω₂/T tends in probability to 3/2 (not 1). Its centered fluctuations, divided by sqrt(3T/4), tend to standard Gaussian. Here is a self-contained cumulant argument: write centered C as a quadratic Walsh sum with coefficients ±1/4 on all unordered pairs of edge signs that share a vertex (one term for each of the three wedges of each triple). For cumulant order r, a term can survive only if its edge-sign dependency graph is connected and every involved sign has even total multiplicity. The latter follows from the joint-cumulant partition formula and independence; every partition has a block with an odd occurrence of any sign having odd total multiplicity. The graph of r wedges has at most r sign vertices. There are O(n²) choices of a first sign and O(n) adjacent choices for each further sign, hence O_r(n^(r+1)) surviving ordered configurations. Each joint cumulant is bounded by a constant depending only on r. After normalizing by Var(C)^(r/2)=Θ(n^(3r/2)), cumulants of order r≥3 vanish as O_r(n^(1−r/2)). The first two are 0,1. The method of moments proves the Gaussian limit, and the exponentially rare M correction does not affect it.

## Deterministic side note

A nonlive arc a→b is precisely a strict containment of closed out-neighborhoods N⁺[b]⊂N⁺[a], since it forbids b→z→a. Thus M is the comparable-pair count of a literal partial order. Global maximization of Ω₂ requires balancing this comparability term and the score variance; it is not the triangle maximum alone. For example at n7 the maximal Ω₂=T+8=43 occurs on the C3 substitution of transitive shores (2,2,3), while regular boards give T+7=42. At n8 two maximizing classes have Ω₂=T+15=71 but different C and M. This finite observation is separate from the random law.

## Archive roots

- [Doubly balanced trace lemma](https://github.com/eliottcassidy2000/math/commit/f5ea6d198eb904a842eaeceb80b94d3b30341423): dependency support makes mixed moments vanish, not mere scalar count.
- [Moser unit-spine tournament supplement](https://github.com/eliottcassidy2000/math/commit/36b3f60f957b8bc5060520f993ca81d1e1766034): literal missing arcs play the role of the physical forbidden rows.
- [Seven creative metagraph metrics](https://github.com/eliottcassidy2000/math/commit/987e006cff0165dd193b4fab2ebfe5bea1f9d183): the typical and maximal geometry separate.
- [Littlewood's random circulant fourth-mode Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/4464c9296890dc0d7d39f54e54a5b08a0c41d48e) similarly controls the contraction/connected support, but the ordinary independent-arc degree-two filling variable has a simpler quadratic chaos.

This concerns the chain group Ω₂, not its homology H₂; no H₂ vanishing or general higher-degree asymptotic is asserted.
