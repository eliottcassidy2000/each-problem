# S8: endpoint-aware interval certificates and the exact AP boundary failure

Transfer 593/5399; index 2875, mac-mini:2026-07-02:S8. Actual [RatIntervals.lean source diff](https://github.com/eliottcassidy2000/math/commit/2fedadd9375d624fd460134191546860d71f0d8e) read. The receipt literally contains unresolved HEAD/other-branch conflict markers in the Lean file, so the historical reported green build is not verified at this pin. The two source branches present useful membership lemmas. In the mac-mini branch raw RI is a list, len sums positive widths without normalizing, inter is a pairwise flatMap, and comb is an untranslated/unwrapped list of v intervals. The author explicitly leaves overlapping-list measure agreement downstream. There are TWO distinct obligations, semantic multiplicity and endpoint sidedness. The latter can flip the final LRC Boolean answer while every overlap moment remains exact.

## Sharp boundary example at every AP order

Let n>=3 and speeds 1,...,n-1 at the closed lonely criterion ||vt||>=1/n. The actual entire safe set on the circle consists of exactly phi(n) points t=a/n with gcd(a,n)=1.

Proof: the n points 0,t,...,(n-1)t have all pairwise circular distances >=1/n by the hypothesized criterion applied to their nonzero index differences. They are distinct, so their n successive circular gaps are each >=1/n; since those gaps sum to 1, every gap equals 1/n. The presence of 0 makes them the full nth grid; t=a/n is a generator, i.e. gcd(a,n)=1. Conversely a generator makes every nonzero residue distance >=1/n.

Now replace each actual open danger band (-1/n,1/n) with the half-open band [-1/n,1/n) modulo one, as in a half-open interval presentation. All previously strictly dangerous points stay dangerous. At every unit a/n there is a speed v with va=-1 mod n, so this band includes its lower endpoint and deletes the only possible safe point. Therefore the half-open danger union covers the ENTIRE circle, yet the real closed lonely criterion holds. Using the opposite half-open convention only replaces the disappearing owner by va=+1. For n=14 the actual witnesses are 1,3,5,9,11,13 divided by 14; the half-open Boolean result is false. This is not a measure approximation error: the two unions and every corresponding finite intersection differ by only finitely many points, so all their positive-length interval moments are unchanged.

## One sweep that retains length AND literal boundary flags

For finitely many named families of rational intervals (including periodic combs), first cut every circular interval at 0 into rational line intervals on [0,1]. Preserve endpoint inclusion flags, with the common circle point 0=1 read once; a zero-width closed singleton is separately tagged. A width greater than the circumference covers the circle; at width exactly one, the included endpoints determine whether the seam itself is missing. Otherwise ordinary clipping/splitting is exact. For combs with radius r<1/2 this is just one- or two-piece wrapping. The source's raw comb length 2r cannot itself certify circular membership: at v=1, r=1/14, phi=0 the raw [-r,r) clipped to [0,1) has length r, whereas wrapping gives two pieces of total length 2r.

Sweep all distinct endpoints in order. Maintain integer multiplicity m_i in each named family on the preceding open cell. At a breakpoint x:
* on the singleton x, subtract ending intervals with right endpoint open, retain ending intervals with right endpoint closed, add starting intervals with left endpoint closed, and add pure singletons at x;
* on the following open cell, remove ALL ending intervals, add ALL starting positive-width intervals, and omit pure singletons. Count only families with positive m_i.

This gives exact semantic active mask at every singleton and on every open cell. At circle seam initialize from the wrapped interval pieces by evaluating its preceding/following cells and singleton membership, not by treating both copies of the seam as different points. Thus the safe set is exactly the union of open cells and singleton labels with empty active mask. A nonempty point cell is a legitimate rational witness even if every open cell is covered. For source half-open lists, ordinary right-continuous membership is the special case of this rule; the point flags add no irrational arithmetic.

There is also an exact simultaneous length/moment interface. If C_k is the combined open-cell length with exactly k active families, then for every d,

    S_d = sum_{|J|=d} length(intersection of all families in J)
        = sum_{k>=d} binom(k,d) C_k.

Both sides count d-subsets of the same named active mask on each open cell; boundaries have zero length. All S_d (and the safe measure C_0) are recovered by a single endpoint sweep plus the binomial transform, no enumeration of d-subsets necessary. The named intersection length for any subset is read by summing exactly the cells where its mask is included; its point set requires the separate marked singleton flags. Integer per-family multiplicity is used only to maintain semantic positivity.

## When raw length is legally semantic

For two raw interval lists A,B on a line, the source pairwise inter list has multiplicity m_A(x)m_B(x) on open cells, so its raw len is the integral of that product, not necessarily the measure of the semantic intersection. Equality holds iff on every positive-length cell where both are present, m_A=m_B=1. Generalize to an arbitrary finite family by multiplying all the multiplicities: equality holds iff every factor is 1 where the product is positive on positive-length cells. In particular pairwise interior-disjoint lists are stable under iterated intersections (discard empty clips); arbitrary overlapping lists are not. Example A=[0,1/2) twice, B=[0,1/2) once gives raw inter len 1 but union length 1/2. The sweep design above accepts even overlapping input without overcounting. The singleton semantics are independent of this equality condition.

Together these two results repair the interface between the historical len lemmas, rational interval operations and the closed pointwise lonely theorem. The implementation is an elementary exact algorithm: sort O(E) rational endpoints, maintain active multiplicities/family count during O(E) updates, allocate O(n) histogram, then O(n^2) binomial transform. Explicitly materializing every active mask can cost O(nE); witness detection and histogram need only active count. This is not a new Lean implementation/build or a full LRC proof. In particular no length-only anti-covering certificate can detect the tight AP boundary witness above.

## Archive and peer links

- [Fixed-weight four-site Gram witnesses](https://github.com/eliottcassidy2000/math/commit/3de4c0522c4bca7044c34b5fce310d6f7cb37d07): a count on a marked fiber must preserve which atoms activate, not just total weight. The sweep keeps active labels, not raw multiplicities.
- [Vitali fibers and marked overlap](https://github.com/eliottcassidy2000/math/commit/207a6160bdf90e8bbce43a092cd8f57739631803): equal quotient sizes can conceal named differences; here every length deck is blind to the singleton flags.
- [Fold-class pigeonhole clearing theorem](https://github.com/eliottcassidy2000/math/commit/c338d9789112227298e3079690f00ce9aa8ac8cf): exact integer band edges determine whether a witness is strict or boundary. The equality case above has both signed residue-one owners and distinguishes endpoint conventions.
- Peer bridge: [Littlewood's C=27 approaching/receding owner tube criterion](https://github.com/eliottcassidy2000/proven-conjectures/commit/95573afa8d9f6589cbdd068619bb46949d77b1dd) explicitly retains which side of a tick is binding. Our point mask is the exact interval-list version of that distinction, including equality; no tick-histogram or moment-only criterion can recover it.
