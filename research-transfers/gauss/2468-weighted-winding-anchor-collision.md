# Transfer 2468 — the weighted winding spectrum loses the anchor

Source: https://github.com/eliottcassidy2000/math/commit/8d036a6657412bb847c13cde40f996b2b90c6cb9 (kps 2026-06-22 S41). The archived spectrum is the distribution of isomorphism types of tournaments on the moving speeds, without the stationary zero runner. Keep the distinction between that unmarked object and a stationary-runner metric.

## Theorem (exact, all sizes)
For n≥2, let V={1,...,n} and W={1,3,...,2n−1}. At every phase t off the finitely many ties, the named winding board of W is exactly the board of V at 2t mod 1. Indeed (w_i−w_j)t=2(i−j)t. Doubling preserves Haar measure, so the two weighted class spectra are exactly the same, even the distribution of the full named board. All tie conventions depending only on the difference and labels are also preserved. Both families are primitive.

Nevertheless the stationary clearance M(V)=max_t min_{v∈V}||vt|| equals 1/(n+1), whereas M(W)=1/2. For the first claim use the n+1 points 0,t,...,nt on the circle: their least gap is at most 1/(n+1), and its difference equals kt modulo 1 for 1≤k≤n. Equality at t=1/(n+1). For the second use t=1/2 and the universal upper bound 1/2. At n=13 this is a literal 1/14 vs 1/2 collision, with *all* weighted isomorphism classes equal. The strongest equality holds for any progression a+di after normalizing its step; if gcd(a,d)=1, the phase t=j/d gives clearance at least floor(d/2)/d by choosing aj≡floor(d/2) mod d. 

Thus the archived claim tightness is a spectrum-set property requires a stationary/metric decoration; a denominator attached to the optimizer is extra information, not a function of the moving tournament spectrum. This does not refute a decorated-spectrum theorem or LRC. In the angle-erasure theorem of Littlewood (https://github.com/eliottcassidy2000/each-problem/commit/983ef570188e4a88c42d70e7124197cdb9046c2a), scored named sites are what identify the giant orientation; here the missing datum is the distinguished stationary site, not another scalar statistic.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/86ecee3a9f8905020478ad0f402c81c1e7e077c1 — floor-tight transversal target: equality and positive clearance cannot be determined from a proxy without its anchor
- https://github.com/eliottcassidy2000/math/commit/1b7cd42dbb7faa75e4f876155f376653378b2d60 — transitive blue-line geometry: phase-isomorphism collapses many named positions
- https://github.com/eliottcassidy2000/math/commit/8355084978223782c65c3b776ce2db94106188e8 — clean pair-sum rulers: marking a denominator retains the absolute scale that the spectrum loses
