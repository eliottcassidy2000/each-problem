# Transfer 2536 — shifted cover grid, exact overlap defect

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50740 and [the p0 unification reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/witness-floor-is-the-p0-wide-bound.md). S84 makes Bonferroni and D<=p0 explicit. The reflection's loose-thread interpretation of p0-D as an equality-only boundary is too narrow: it can contain open intervals.

Let q>=2, with a finite nonempty phase set on the circle, consecutive gap lengths g_1,...,g_k. Translate the q-sector grid by uniform r mod 1/q, define N(r) to be the number of empty sectors. Exact identities:
E_r N=q sum_i (g_i-1/q)_+.
A gap g_i>1/q supplies an interval of possible starts of length g_i-1/q on the circle; project each such interval onto the circle of circumference 1/q. The probability of at least one empty sector is q times the length of the union of these projected intervals. 
Proof: a sector [s,s+1/q) is empty iff its start s falls strictly after one phase and sufficiently before the next (endpoints irrelevant to averaged measures). Summing sector-start indicators gives the first identity by translation invariance. Modulo 1/q identifies all q start sites and gives the union formula. If a gap exceeds 2/q, the projected interval fills the grid-origin circle. Singleton and q=2 also work.
In particular, putting g=max g_i, the empty-sector probability lies between min(1,qg-1)_+ and min(1,q sum_i(g_i-1/q)_+). The lower bound can be strict due to separated projected windows. This is an exact geometric extension of D<=p0, no independence.

Counterexample to the equality-only description: E={0,1,...,q-1}, slow phase x in (1/q,1/(q-1)). Every phase jx lies in sector j (since jx<(j+1)/q for j<=q-1), but g>=x>1/q. Thus the original anchored p0-D has at least this open interval of length 1/(q(q-1)). At q=7 this is 1/42, not a tie locus. More generally near x=a/q, gcd(a,q)=1, x in (a/q,a/q+1/[q(q-1)]), every j retains its distinct sector; the largest gap is strictly >1/q outside the finite equal-spacing locus. Hence p0-D>=phi(q)/[q(q-1)] for the q-point progression. This is a lower bound on slack, not the whole p0 (extra intervals can occur).
The union formula also gives a more precise joint witness: on G_P integrate the translated-grid union measure, which is positive iff the strict global gap witness has positive measure. The anchored cover alone can overestimate dense mass by a set of positive measure. At the pointwise level the witness can be read by the *average* translated empty count, then thresholded; no need to assign arbitrary grid shifts to a physical runner. It is still a relaxed slow-phase event; transfer 2535 supplies only a sufficient finite-height bridge.

## Archive connections
- https://github.com/eliottcassidy2000/math/commit/a8aad070a318cb7f0dc1e6c3186e5c9b93d4e4d0 — Cherry-tree floor's adaptive triples motivate retaining overlap rather than multiplying individual gap probabilities.
- https://github.com/eliottcassidy2000/math/commit/e4ad39445968046133630f78d8fef5346c534883 — Realizability versus additive energy: occupancy cannot be read solely from a scalar correlation.
- https://github.com/eliottcassidy2000/math/commit/18eab1100e1a484445efe7b276eea2211b6dee77 — Ruler shortfall suggests measuring actual intervals of slack.
Peer Parmenides' multiplier-voltage compiler distinguishes actual cycle length from quotient labels; here shifted gap starts must be projected as intervals, not counted as independent sectors. No LRC(14) solution claimed.

Exact discrete replay: 550 coprime collar/site checks for q=3..14, and 4416 equally spaced grid-point sets / sector parameters (Q=3..25,q=2..7,32 binary site masks). For L=lcm(Q,q), average over starts (r+1/2)/L, 0<=r<L/q. Sum of empty counts must equal sum_i max(0,g_i-L/q) in integer L-units; all checks passed.
