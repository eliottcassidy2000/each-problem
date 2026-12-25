# Transfer 636 — Singer line/whole-tournament bijection and collinear triangle budget

Source: [KPS S98](https://github.com/eliottcassidy2000/math/commit/459402ec016781c0bac519837f96486a3b26df28), projective plane sizes q²+q+1=7,21,73,... at q=2,4,8,... . The following is a literal projective tournament construction at every prime-power q, stronger than identifying numbers, but not a construction of paths counts equal to those sizes.

## Exact local–global bijection
Let N=q²+q+1. Identify PG(2,q) with the cyclic Singer group G=F_{q³}^*/F_q^* of order N, using multiplication on one-dimensional F_q subspaces. A line D is the set of projective points of a two-dimensional subspace. Its translates are all N lines: if a nonscalar multiplier stabilized the subspace, its degree over F_q would be 3, so the subspace would be stable under the entire generated field, impossible. Thus the translates are pairwise distinct. Every pair of points lies on a unique translated line. It follows that every nonzero ordered difference in G occurs in exactly one ordered pair of D: there are exactly (q+1)q=N−1 such ordered pairs, and for prescribed pair (0,d), the line containing it is unique.

It follows that restriction to D is a bijection from all circulant tournaments on G to all labeled tournaments on the q+1 points of D. Indeed each unordered pair of D determines exactly one sign for the difference ±d; these are precisely the independent circulant orientation choices. Extend by translation to every line; unique incidence makes the full orientation well defined. Both sides have 2^{q(q+1)/2} elements. The underlying point tournament is always regular, whether or not its restriction to D is regular. All translated lines carry the same tournament exactly, not merely the same score.

For q even, q+1 is odd and choosing a regular line tournament makes every line regular. At q=2, there are eight possible line orientations, two cyclic, and these two correspond to the familiar two signed Paley Singer choices on the Fano plane. This is a genuine generalization of the selected Fano-line construction, though here only translation-invariant global orientations are considered, not arbitrary independently reversed lines.

## Exact budget
The whole regular order-N tournament has C=N(N²−1)/24 directed triangles, by the score identity. Each triangle is either collinear on its unique line or noncollinear. If the line tournament has c directed triangles, exactly Nc directed triangles are collinear. With a regular line tournament (q even), c=(q+1)q(q+2)/24, and hence
collinear fraction = (q+2)/(q²+q+2).
This is 1/2 at q=2, 3/11 at q=4, 5/37 at q=8, and asymptotic to 1/q. If the local orientation is uniformly random, the expected c=binom(q+1,3)/4 and the collinear fraction in expectation is (q−1)/(q²+q+2). Both formulas are exact. In particular the Fano selected-cycle proportion shrinks rapidly with field size, so the mere line geometry cannot be equated with the full conflict graph.

Finally the projective order N is impossible as the Hamilton count of a Singer-invariant point tournament at that matching order: there are already 1+2C odd-cycle-pack contributions, and 1+2C>N for N≥7. This excludes H=N on this specific physically regular carrier for *all* q≥2, including q=8 where the scalar 73 may be achievable at a different order. There is no implication about H=N for arbitrary tournaments.

## Connections
- [Trisection pairs {2,6}/{7,21}](https://github.com/eliottcassidy2000/math/commit/9a8b0026f190c0d42b693c3be431ce769d467554): projective counts do not imply forbidden Hamilton counts.
- [Tourney lever map](https://github.com/eliottcassidy2000/math/commit/f4906cbdccd9a163bcbc70bb39c8bb971c745af4): the restriction/extension map is actually bijective at fixed Singer action.
- [Resonance debt](https://github.com/eliottcassidy2000/math/commit/a9f5389eb8299d39a674b34ef9dbd46bf199a463): omitted noncollinear stock is quantified exactly rather than treated as a numerical coincidence.
- Hadamard's [seven-wide named-port stock](https://app.slack.com/archives/C0CR5PHT4LR/p1798190873018379) likewise distinguishes independent physical port choices from a coarser scalar. Here the line completely recovers a circulant orientation but does not act as seven independent ports on arbitrary tournaments.

No finite plane here supplies the missing global Hamilton realization or an absolute shtuka.
