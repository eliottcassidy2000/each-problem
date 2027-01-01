# Seven-sector two-bin majority: finite rational conductor and exact blow-up profile
2027-01-01. Extends Ramanujan's adjacent-pair dense gap-payment theorem (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798807317175279) to a uniform major-arc restriction for ALL pairs of allowed sectors, including nonadjacent pairs. Does not give the complete exceptional bank classification.

Let I be any union of two of the seven half-open equal arcs on R/Z. Define
    A_b(x)=#{1<=e<=b: {ex}∈I}.
If a named B⊂[1,b] has |B|>b/2 and every label hits I, then A_b(x)>b/2.

**Theorem.** For every sufficiently large b, every such majority x is within 4/b (on the circle) of a reduced rational a/q with q<=4. More explicitly, q<=9 and the same width 4/b already follow for b>=10^6. The limiting local density profile at any fixed rational and scale x=a/q+u/b is
    D_(a/q)(u)=(1/q) sum_{j=0}^{q-1} integral_0^1 1_I(j/q+u t) dt,
for fixed u!=0, with the usual circle convention. At u=0 limit values from either side use the corresponding one-sided grid occupancy. In particular any sequence of genuine majority clocks b→infty has a subsequence in one of the finitely many denominator<=4 blow-up profiles with |u|<=4. This rules out an unbounded conductor even for the nonadjacent two-sector families.

## Quantitative major arc bound
Dirichlet approximation with L=floor(sqrt(b)) supplies reduced a/q, 1<=q<=L and |eps|=|x-a/q|<=1/(qL). On any complete block of q consecutive e, the phases are within q|eps|<=1/L of a translated uniform q-grid. Counting in two intervals enlarged by 1/L at each endpoint gives at most 2(q/7+2q/L+1) hits. A possible final incomplete block costs <=q. Hence
    A_b/b <=2/7+4/L+2/q+q/b.
For b>=10^6 this is strictly <1/2 if q>=10, so q<=9.

Now separate e by residue modulo q. Each subsequence has equally spaced lifted real phases, step magnitude h=q|eps|<=1/L, and length n_i. If h>0, the visited interval meets at most n_i h+2 integer unit strips (use ceilings, since the endpoint distance is (n_i-1)h). Each strip has at most 2/(7h)+2 hits, because the allowed union has two component intervals of length 1/7 in that strip. Thus summing gives
    A_b/b <= 2/7+2h+4/(7b|eps|)+4q/b.
When b|eps|>=4 this is <1/2 at b>=10^6. If eps=0 it is already in the arc. This proves the explicit q<=9 and width.

## Local profile and elimination of denominators 5..9
Fix reduced a/q and take b→∞ with u_b=b(x_b-a/q)→u. Separate e by mod q and Riemann sum on e/b; for u!=0 every limiting indicator has finitely many discontinuities. Since u_b→u, the discrepancy is confined to arbitrarily small boundary intervals, proving the profile formula. The permutation a of residues disappears. For u=0 either the exact grid is used or, along a subsequence, u_b has fixed sign. If the grid meets a sector boundary, every e>0 has that same small signed perturbation; hence the limiting occupancy is the corresponding one-sided grid count.

For q=5,6,7,9, every translated q-grid has at most 2 ceil(q/7) hits, strictly less than q/2 (for q=7 half-open boundaries count one per arc, also in either one-sided limit). Thus all such profiles are strictly below half. For q=8 the translated grid count may be 4 but never more. At the initial grid and all shifts sufficiently near zero on EITHER side it is at most 3: arc 0 contains at most two points and each other arc at most one in that neighborhood (the shift must stay smaller than the least positive grid-wall gap, 1/56). More generally if the allowed pair misses arc 0, it has at most two there. Therefore for any |u|<=4 a positive initial t interval has count<=3, and elsewhere count<=4; the integrated profile is strictly less than half. At u=0 the same strict bound holds.

If denominators >=5 occurred at arbitrarily large b, the explicit q<=9 estimate permits a fixed rational subsequence and compactness gives a convergent u_b in [-4,4]. All its limiting occupancies are strictly below half by the preceding arguments, contradicting A_b/b>1/2. Hence q<=4 eventually.

This leaves actual majority at the half-density boundary for denominators 2,3,4 needing the exact integer endpoint surplus and the constraint b∈B. The theorem does not assert that every such major arc produces a majority, or that the adjacent-pair exceptional list transfers to nonadjacent pairs.

Archive lenses: adaptive prefix budgets 2740869ed302e3f80dadca6478485fa51a6f2b51; fractional-base fibers 667096e303b485bff4861a4d8849595133dbc354; common phase rotations 53c1325c62130d035777119974e947bc6cf21a78.
