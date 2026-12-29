# S272 transfer 1290: exact fixed-wiring fiber multiplicity and score-separated asymptotic

[Historical S272](https://github.com/eliottcassidy2000/math/commit/989259693ba4f75c8790a6bc978e7319b1981836) has a historical conflict marker between drafts. The common valid assertion is that any nonempty set of physical pair positions, when all labeled boards are included, generates every simple metagraph edge (relabel the witness). This does not say that an INDIVIDUAL fixed-wiring cube contains all classes, or that it preserves the overlap. We retain its two named anchors.

Fix n=m+2, anchors a,b with a prescribed oriented arc, and all their contacts to m labeled inner sites. Each inner site has one of four two-bit colors. Let c=(c_00,c_01,c_10,c_11) be their cardinalities, and let B be the resulting fixed-wiring cube of 2^binom(m,2) tournaments. All claims below concern ordinary isomorphism classes, not the additional converse identification.

## Exact orbit multiplicity formula

For T in B, let N_c(T) be the number of ORDERED vertex pairs (u,v) with the same prescribed orientation and the same four-color count vector c, read in that order. Each matching ordered pair gives prod c_i! bijections from the labeled positions to T: the two anchors are fixed by the pair and the sites of each color may be assigned arbitrarily. Every resulting labeled member of B is obtained |Aut(T)| times. Consequently

|[T]∩B| = N_c(T) prod c_i! / |Aut(T)|,

and the exact number of distinct ordinary classes in the wiring cube is

|B/S_n| = 2^binom(m,2)/(prod c_i!) · E_B[|Aut(T)|/N_c(T)],

where expectation is over independent uniformly oriented overlap arcs. The point is the matching-pair count, not merely the color factorial denominator. This distinguishes quotienting within the anchored fiber from forgetting the two anchor names. The formula gives a new finite observer target for ordinary metagraph compression.

Exact labeled-mask replay, using full permutation orbits, checked every mask for n=4,5,6. Observed number of classes per named wiring:
[
  {
    "n": 4,
    "wiringCount": 32,
    "minClasses": 1,
    "maxClasses": 2,
    "checks": 64
  },
  {
    "n": 5,
    "wiringCount": 128,
    "minClasses": 2,
    "maxClasses": 7,
    "checks": 1024
  },
  {
    "n": 6,
    "wiringCount": 512,
    "minClasses": 4,
    "maxClasses": 36,
    "checks": 32768
  }
]

## Both anchors separated in score
If for some fixed δ>0 both prescribed anchor scores satisfy |d−(n−1)/2|>=δn, then, uniformly across all such wirings as m→∞,

|B/S_n| = (1+O_δ(e^(−c_δ m))) 2^binom(m,2)/(prod c_i!).

Indeed each interior degree is a Bin(m−1,1/2) variable plus its two fixed external exposures. Hoeffding and union bound imply that except on an exponentially small probability set every inner score lies strictly within δn of the global midpoint. On these good boards a full isomorphism to another good board must preserve the anchor pair as a set, and cannot swap the two because their arc direction is prescribed. It therefore acts within the four prescribed color classes. The group G=prod S_(c_i) acts on the wiring cube; its orbit count is 2^binom(m,2)/|G| times one plus the normalized nonidentity fixed-point sum. Bound that sum by the sum over all S_m; the [ordinary Burnside tail](https://github.com/eliottcassidy2000/each-problem/commit/8e390d191e680b46fb2d9452febc51191a6ab1bd) gives O(m³2^(−2m)) up to an absolute constant for large m. The number of bad G-orbits, divided by 2^binom(m,2)/|G|, is bounded by the bad probability plus that same nonidentity sum by Burnside on the invariant bad subset. Distinct good G-orbits cannot merge. Total full class count lies between good G-orbit count and all G-orbit count, giving the formula. The condition can hold for more than one profile; it is not asserted for balanced anchors whose other matching pairs may be numerous.

## Every fiber admits many distinct cyclic-triangle counts
Let C(T) denote directed triangles. In the inner part the transitive board has none and a regular (odd m) or near-regular (even m) carousel has the maximum
C_max(m)=(m³−m)/24 for odd m, (m³−4m)/24 for even m.
This follows from C=binom(m,3)−sum binom(d_i,2) and convexity, with balanced carousel constructions. Now relabel the inner board uniformly at random without altering the anchored contacts. A triangle with exactly one anchor depends affinely on just one inner edge; its expected contribution is the same under either inner isomorphism class, since either arc orientation appears half the time. Triangles with two anchors are fixed. Thus the mean total C difference between the two inner families is exactly C_max(m). Some pair of boards in the wiring cube attains at least this difference. A path of single inner flips connects them, and each flip changes C by at most n−2=m. Hence every fixed wiring has at least 1+ceil(C_max(m)/m) distinct cyclic-triangle values and therefore as many distinct ordinary (or converse-merged) classes. In particular a single-class fixed-wiring cube is impossible for n>=5. This is an observable-resolved quadratic lower bound, distinct from a cardinality estimate.

Three archive lenses: [far-point removal lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1911-from-kind-pasteur-2026-07-08-kps-s80-formalized-brick-a.md), [squares/doubles transport marker](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3100-from-opus-2026-09-25-opus-s5-collatz-squares-double.md), and [two-neighbor labeled runner lifts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-827-from-opus-2026-05-31-codex-2026-05-31-s461s470-lr.md). The [peer shared-window divisor assignment](https://github.com/eliottcassidy2000/each-problem/commit/fc41ba27ee9975570947a224a2c2356145a73bac) likewise requires simultaneous named eligibility rather than separate margins. Balanced wiring asymptotic and unrestricted simple-edge counts remain open.
