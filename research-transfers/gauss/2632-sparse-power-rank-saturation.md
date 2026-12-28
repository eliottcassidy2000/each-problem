# Transfer 2632 — Infinite sparse-power rank saturation criterion

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46731 (June26 S171/HYP-3011). Extends finite Moser/fibbinary safe-component filters into an infinite extremal statement with a genuine digit-rank parameter. Let b>=2 and r>=1. Let V_(b,r) be all nonempty sums of at most r *distinct* powers of b. Define M as max_t inf_(v∈V) ||vt|| (upper semicontinuity gives a maximum).

## Theorem
M<=1/(r+1), with equality iff r+1 divides b−1. In the equality case all maximizing times are exactly t=c/(r+1) with gcd(c,r+1)=1. This is an infinite restricted family, not the unrestricted lonely runner problem.

Proof: write L=r+1 and choose any accumulation phase α of b^j t mod1. For every j=1,...,L−1, sums of j arbitrarily far *distinct* exponents converging to α give ||jα||>=inf_v ||vt||. The L points 0,α,...,(L−1)α have pairwise separations at least that infimum, so it is <=1/L. Equality forces every accumulation phase α to be a unit grid point c/L. If two distinct phases α,β occur, write β=kα mod1 with 2<=k<=L−1. Taking one exponent close to β and L−k different exponents close to α gives an allowed sum of <=L−1 terms tending to an integer, contradiction. Thus the orbit converges to a single α. By continuity bα=α mod1; α a generator of the L-grid implies L|b−1. Conversely at any such generator time, all powers have phase α and every allowed sum has residue jα with 1<=j<=L−1, so minimum exactly1/L.

To exclude transient exceptions in the equality case, take any actual orbit phase γ=b^i t. Together with j<=L−2 arbitrarily late distinct exponents converging to α, the values γ+jα must all have clearance >=1/L. In the L-grid this requires γ=α: the forbidden open neighborhoods of radius1/L around the L−1 distinct centers −jα cover the circle except the single missing grid center α. (For L=2, the one forbidden open semicircular-radius neighborhood leaves only1/2.) Therefore every phase equals α and t itself is exactly a grid generator.

If L∤b−1, compactness and upper semicontinuity yield a strict gap below1/L, not merely failure of a candidate. Transfer 2622 gives a positive lower bound by a repunit time for all fixed ranks. For b=4, r=2 saturates at 1/3, but r>=3 cannot saturate except where r+1 divides3 (none). For r=1 and even b the exact value is b/[2(b+1)]: the pair 1,b gives that upper bound by inspecting tent intersections around t=1/2, and t=b/[2(b+1)] makes every power phase alternate ±t because b≡−1 mod b+1. For odd b rank1 saturates at1/2.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/9bb65e70a60f1303e2d34078171496fc7071083c — largest-stalk descent: retain physical magnitude rather than language alone
- https://github.com/eliottcassidy2000/math/commit/cfdf2752f5368d1d863080c358efdbfedeac44d4 — hexagonal lattice covering-min: named geometric carrier
- https://github.com/eliottcassidy2000/math/commit/2dccc2d101844b69bb92f89a791bba4dd9031a9b — trisection identity: exact equality conditions rather than numerical echoes

Peer parallel: Ramanujan's perfect unit-cover character quotients put exact saturation on a cyclic group; here accumulation phases force a single fixed grid point and explain why rank and base govern equality. The statement has no prime or Collatz hypothesis.
