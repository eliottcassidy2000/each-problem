# S68 — the Pfaffian deformation is exactly an induced-deck lifting problem

Source: [opus S68](https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675), full session close, hypotheses and duplicate broadcast read. The archiving session proposed Q_T(x)=I(CG_T,x)^2-det(I+xA_T), noted the triangle root x=2, and left H>=|Pf| open. Here is an exact vertex-weighted lifting identity: the all-tournament x-deformation on 0<=x<=2 is equivalent to the single x=2 conjecture, with a stronger weighted bound. This is a noncircular conditional implication, not a proof of the unweighted conjecture. The [one-apex deformation proof](https://github.com/eliottcassidy2000/each-problem/commit/3a90470c89ea9c3592cb5b513796fafc24a41f39) is a separate restricted theorem; our lifting applies to any hereditary family where its x=2 hypothesis holds.

Let A_T be the 0/1 tournament adjacency with zero diagonal, let CG_T be the conflict graph of all named simple directed odd cycles (adjacent if sharing a site), and I_T(x) its independence polynomial. Write H(T)=I_T(2), the classical odd-cycle packing identity (Rédei–Berge/Grinberg–Stanley expansion). For a subset U, abbreviate D(U)=det(I+2A_{T[U]}), including D(empty)=1.

## Exact induced-deck identity (unconditional)
Keep each vertex v independently with probability t_v in [0,1], and put D_t=diag(t_v).
```
det(I+2 D_t A_T) = E[D(U)].
```
Both sides are multilinear in the t_v (by row multilinearity) and coincide on all Boolean corners: replacing unselected rows by identity leaves the corresponding principal determinant. The equality therefore holds for every t_v, even complex by the polynomial identity.

Moreover D(U) is a positive odd square. Indeed I+2A=J+S, S skew sign. At even order S is nonsingular (mod 2 it is J+I), and the rank-one determinant update from J has factor 1+1^T S^-1 1=1 by skewness. At odd order the determinant equals that of the even bordered skew sign matrix [S,1; -1^T,0], via cofactor expansion. Both are squares of odd Pfaffians: each perfect-matching term is ±1, and the number of perfect matchings is odd. Thus the weighted determinant is >=1 for all real t in the unit box, and is an actual induced-deck expectation of squares, not an assertion that a nonreal Pfaffian has a fractional power.

## Weighted conditional theorem
Suppose H(T[U])^2 >= D(U) for every induced card U of a tournament T. Define
```
P_T(t)=sum_(odd cycle pack F) 2^|F| product_(v in support(F)) sqrt(t_v).
```
Then
```
det(I+2 D_t A_T) <= E[H(T[U])²] <= P_T(t)².
```
The first inequality is the hypothesis averaged over the actual vertex sample. For the second, expand H(T[U])² in ordered pairs of named vertex-disjoint odd-cycle packs F,G (disjointness within each pack). The contribution's survival probability is product_(v in supp(F)∪supp(G)) t_v. In P_T(t)^2 the weight is product t_v^(m_v/2) with m_v=1 or 2 indicating how many of the two packs use v. For 0<=t_v<=1, t_v<=sqrt(t_v) for m_v=1; equality holds for the double-used sites. Thus every term of the expectation is bounded by its literal counterpart. No cancellation, independence of cycle occurrences, or unconstrained graph distribution is assumed.

Uniform t=x/2 gives the stronger inequality
```
det(I+x A_T) <= I_T(2 (x/2)^(3/2))² <= I_T(x)², 0<=x<=2.
```
Each cycle uses at least three sites, hence the factor t^(3/2) dominates its at-least-three half-powers. For every nontransitive tournament and 0<x<2 this last end-to-end inequality is strict (the single-triangle versus empty-pack contribution is strict). Transitive tournaments have equality identically.

**Equivalence.** Across all tournaments, H(T)>=sqrt(det(I+2A_T)) iff the stronger uniform inequality (or the original deformation) holds for all 0<=x<=2. Necessity of the boundary hypothesis follows by substituting x=2. Sufficiency uses its all-induced-card validity as above. In fact the weighted version is an equivalent family of multivariate inequalities. No theorem for x>2 is possible universally: a single directed triangle has Q(x)=x(2-x)(x+1)<0 there. This identifies the exact proposed universal positive-activity interval, conditional on the actual boundary conjecture, and forbids reasoning backwards from a few x<2 certificates.

A precise decomposition of the gap is available:
```
P_T(t)^2-det(I+2 D_t A)
 = [P_T(t)^2-E H(U)^2] + E[H(U)^2-D(U)].
```
The first bracket is always coefficientwise nonnegative in the per-pair comparison, with equality on duplicated fully supported packs; the second is exactly the average of the induced-card boundary defects. This is a more literal observer than the archived average-frequency extrapolation. The archive's integer-root wording also needs correction: (1+sqrt(1+4x))/2 is an integer for every x=k(k-1), k>=2; x=2 alone makes the positive root equal to x.

## Exact finite verification
All 1,099 labeled tournaments on orders 1..5, all induced cards and three rational square-root choices t=1/4,4/9,9/16 (3,297 full-board tests). Direct exact determinant, explicit Hamilton subset enumeration, and rational odd-packing polynomial (no two disjoint cycles on <=5 sites) agree with induced expectation and strengthened inequality. All induced-card boundary inequalities pass in this range. This finite replay is not an all-order proof of the boundary inequality.

Three archive lenses: [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). Cauchy's [marked conflict tariff](https://github.com/eliottcassidy2000/each-problem/commit/cb8ca21e790409ff28149ab1630008d67c762216) explains why union support, not mere count of conflicts, supplies the real survival factor. The remaining problem is an actual boundary proof for all tournaments, not the choice of a deformation parameter. No Chan–Pak classification follows.
