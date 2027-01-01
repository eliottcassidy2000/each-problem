# Exact deletion polynomial and smallest robust bottom-degree class of a reducible tournament

**Proved, integral ordinary GLMY path homology.** Combine [Weil's integral triangle-quotient classifier](https://github.com/eliottcassidy2000/proven-conjectures/commit/44ccd1dbffa522ec8108c16ad75dcd0dae293dfc), [Parmenides's carousel substitution classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798767935616729), and [Shannon's integral ordinal-join complex](https://github.com/eliottcassidy2000/each-problem/commit/05e6dc82fb1581015c21eb52f5ca0b23fdcc93a6). Liu's actual [Theorems 3.8 and 4.1](https://arxiv.org/pdf/1207.0237#page=16) justify the prime-quotient step: prime D4-free tournaments of order≥3 are cyclic intervals, and strong prime tournaments are triangle-connected. Internal fiber triangles are dead in a nontrivial substitution and every cross-fiber cyclic triangle is a lift of a coarse one. Thus H1=Z occurs precisely for blow-ups of odd carousels C_(2k+1), k≥1, with arbitrary nonempty tournament fibers. Otherwise H1=0.

## 1. Exact survivor polynomial for H1

Write w_i for fiber sizes, N=Σw_i, cyclic indices i mod 2k+1, and T_i=Σ_{j=1}^k w_(i+j). Mark retained vertices by y. The ordinary polynomial counting induced vertex sets whose inclusion carries a nonzero class into parent H1 is

R_w(y) = (1+y)^N − 1 − Σ_i [(1+y)^(w_i)−1](1+y)^T_i.

Proof: a cross-fiber cyclic triangle is a primitive generator of the parent integral H1. If the retained coarse support contains one, that actual cycle lifts and maps to the generator, so the child's H1 maps isomorphically (the integral classifier bounds its rank and excludes torsion). If not, every retained triangle lies inside a fiber and maps to zero. Any nonempty transitive coarse support has a unique source i. Its other occupied fibers are precisely some subset of the k forward neighbors of i; these form a transitive interval. This counts each killing card once, including arbitrary nonempty choices in source i, arbitrary choices in those k fibers, and no others. Add the empty card separately. This gives the polynomial without enumerating 2^N cards. In particular the fewest deletions to kill the inclusion is D=N−max_i(w_i+T_i), as in Parmenides's tariff. For a uniform singleton carousel, [y^j]R=binom(2k+1,j)−(2k+1)binom(k,j−1) for j≥1, with the customary zero for j−1>k.

## 2. All bottom-degree classes for arbitrary ordered SCC count

Let T have r strongly connected components C_1,...,C_r, in their unique ordinal order. Every nonempty tournament has zero reduced H0. The integral chain complex of an ordinal join is the degree-shifted augmented tensor product: split the literal allowed path into its ordered component runs; the forbidden-face constraints are internal to precisely one run. The previous integral proof supplies the direct-summand kernel justification. Hence the first possible reduced homology degree is 2r−1, all lower degrees vanish, and

H_(2r−1)(T;Z) ≅ ⊗_(i=1)^r H1(C_i;Z).

This follows from the ordinary free-chain Künneth theorem and no lower-degree homology, so no Tor can contribute in this bottom degree. Thus the group is Z iff every component is a carousel blow-up; otherwise zero. In particular H2 vanishes for every nonstrong tournament, and among those with r≥2, H3 is nonzero exactly for two carousel-blow-up SCCs. This makes no claim about H2 of strong tournaments or higher-degree strong homology.

Suppose each factor has H1=Z. For an arbitrary retained vertex set, if a whole component is missing, the inclusion factors through the join of the retained components and one vertex from that missing component (all other components may be left as original if desired, but the missing factor is a singleton). Its reduced homology is zero by augmented contraction of the singleton factor. If every component survives nonemptily, naturality of the tensor decomposition and bottom-degree Künneth make the original map the tensor of the H1 inclusions. A nonzero map is consequently always an integral isomorphism in degree 2r−1. The complete retention polynomial is precisely

R_T(y)=∏_(i=1)^r R_(w^(i))(y).

A coefficient counts all labeled deletion cards at that retained size carrying a primitive generator; no field-specific rank inference. The smallest killing deletion size is min_i D_i. These conclusions persist over each field by the same degree and exact integral triangle quotient.

## 3. Sharp size for a d-deletion-robust class (all r,d)

For r≥1 and d≥0, among tournaments having r components and nonzero H_(2r−1), require every deletion of at most d vertices to carry an isomorphism in this degree. The minimum total number of vertices is exactly

N_min(r,d)=r(2d+3).

Moreover the minimizing tournament is uniquely the ordinal sum of r copies of the unweighted cyclic interval tournament of order 2d+3 (up to isomorphism).

Proof: in one component of size N_i with 2k+1 coarse fibers, its k+1 consecutive windows have mean total size ((k+1)/(2k+1))N_i. Therefore D_i=N_i−max window size≤(k/(2k+1))N_i<N_i/2. If D_i≥d+1 then N_i≥2d+3. At equality N_i=2d+3 the coarse order cannot be smaller: since max window≥N_i/2+N_i/[2(2k+1)], any smaller coarse order makes the max strictly greater than d+2, so D_i≤d. Thus every fiber must be a singleton and the coarse order equals N_i. Such a carousel has D_i=k=d+1, attaining the bound. Summing over the components gives the formula and uniqueness. In particular the earlier ten-vertex good-vertex-free reducible witness is the unique minimal case r=2,d=1, and the general degree 2r−1 phenomenon is not a strong-tournament counterexample.

## Archive integration
The archived [S45 forbidden 2-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md) explicitly keeps the forbidden endpoint marks. [S46 good-vertex rule](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-104-from-kind-pasteur-2026-03-09-kind-pasteur-s46-beta3--1.md) fails at the reducible witness; its full higher bottom-degree family now has a sharp minimum. [S47 hereditary inclusion](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md) motivates counting maps rather than merely child Betti numbers. The peer's cyclotomic physical-hole erasure distance is a parallel: the least deletion comes from an actual missing marked support, not solely from dimensions.