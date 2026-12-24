# S296 transfer: endpoint phases and optimal blue deletion-card banks

Source [S296 mask and gluing law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session296_multicore_metagraph_20261113/metagraph/PROOF.md). The [peer's internal-noise extension](https://github.com/eliottcassidy2000/each-problem/commit/bb344a3b7402f39cee8235d429469952ac8cac82) gives exact distance for internal cards and an orbit formula for blue. We add the two end deletions with their intrinsic unoriented alphabet (no genuine shortcut phase), and evaluate the blue optimization explicitly.

## Exact mixed-bank distances, n>=6

Normalize an upper line by setting chord 1n to zero. Let B be any nonempty set of distinct deletion positions, t=|B|, I=B minus the two ends, i=|I|. Every internal card uses the genuine shortcut phase; it may report either the oriented lower frame (type o) or only its lower line (type p). Each end deletion reports the lower complement line, since both upper phases are admissible. A noncorner chord e={a,b}, b-a>=2, has literal blind set M(e)=B intersect {a,b} for type o; for type p additionally include the midpoint if b-a=2. If an alphabet mixes o and p internally, include midpoint only when that particular internal card is type p. End cards omit their incident chords as always.

For all upper lines the exact distance is

    d_all(B)=min(i, t-max_e |M(e)|).

For blue lines (reflection fixed on each endpoint), let O run over noncorner reflection orbits, and M(O)=intersection over e in O of M(e). Then

    d_blue(B)=min(i, t-max_O |M(O)|).

Proof. Two lines differ by a nonempty normalized support D, which in blue is a union of reflection orbits. The corner difference is zero. An internal card agrees iff every chord it sees has difference zero. The endpoint card agrees iff all its visible free-edge differences are equal (possibly all ones), because its own phase is forgotten. If no internal card agrees then distance >=i. Toggling every noncorner coordinate attains i: both end cards are blind by complement, every internal card sees a changed coordinate. This toggle is also blue. If at least one internal card agrees, then any agreeing endpoint must agree with phase zero. Indeed the two cards share free chords on n-2 surviving vertices, at least four vertices. At least three nonconsecutive pairs occur there, and the phase-only internal card removes at most one shortcut; the corner is already absent from the endpoint. Thus at least one common coordinate enforces phase zero. All agreeing cards therefore lie in the intersection of literal blind sets of the changed chords. A single chord attains the largest literal blindness; in blue a single orbit attains the largest orbit blindness. Such a toggle cannot have any extra all-one endpoint agreement if an internal card is blind, by the argument just given; in any event that can only lower its distance, so the lower bound and both attaining upper bounds give the displayed minima. QED.

An end card is never literally blind to an entire noncorner blue orbit: reflection ensures some orbit member avoids that end. Hence its only possible blind phase in blue is complement. It adds robustness but cannot by itself distinguish the all-orbits toggle.

## Optimal distances among t distinct deletion positions

For arbitrary lines, oriented internal cards give maximum 0 for t=1, 1 for t=2 (adjacent positions), and t-2 for t>=3. Phase-only cards give 0 for t=1; for t>=2 the maximum is t-2 if t<=n-floor(n/3) and t-3 otherwise. This follows exactly as in the internal result, now with n positions: a triple of consecutive deletions jointly misses its length-two chord, while all pairs other than the two ends alone have a blind chord when phase-only. A triple-free bank is obtained with the periodic 110 pattern and final up-to-two sites; disjoint triples prove optimality. The bound i in the mixed formula is compatible (i>=t-2). End phases cannot be treated as oriented cards under a made-up upper normalization.

For blue put N=n-2 and call a symmetric internal pair {j,n+1-j}. The exact maximum literal blindness among orbits is as follows, for any I:
- n even, o: 0 when I is contained in the central adjacent pair; 2 if I contains a noncentral symmetric pair; 1 otherwise.
- n odd, o: 0 when I empty; 2 if I contains a symmetric pair; 1 otherwise.
- n even, p: 0 when I empty; 2 if I contains a symmetric pair (including central adjacent pair); 1 otherwise.
- n odd, p: 0 when I empty; 3 if I contains the central consecutive triple; 2 if I contains a symmetric pair or at least two sites of the central triple; 1 otherwise.

To verify: for o a reflection-fixed chord misses its two endpoints, and a nonfixed orbit can have common endpoints only at the center when n odd. At n even the central pair is adjacent, not a free fixed chord, and neither central site can be blind to an entire orbit. For p only length-two chords add a midpoint. A fixed such chord exists exactly across the center of odd n, and misses its central triple. Two reflected nonfixed length-two chords have overlapping triples of size two only at the even central pair, or size one at the odd center. Other orbits have only the older shared-endpoint possibilities. This lists every case, and the stated orbits give witnesses.

For t=1,...,n let D(t) be the optimal blue distance over mixed positions but with a common choice o or p for internal cards.

| n, type | maximum D(t) |
|---|---|
| even, o | t for t<=2; t-1 for 3<=t<=n/2+1; t-2 thereafter |
| odd, o | t-1 for 1<=t<=(n+1)/2; t-2 thereafter |
| even, p | t-1 for 1<=t<=n/2; t-2 thereafter |
| odd, p | t-1 for 1<=t<=(n-1)/2; t-2 for (n-1)/2<t<n; n-3 at t=n |

The proof is a capacity count. Within the internal sites, maximum size with blindness<=1 is N/2+1 for even o (both central sites and one of each other pair), (N+1)/2 for odd o (center and one per pair), N/2 for even p (one per pair), and (N-1)/2 for odd p (one of central triple and one of every outer pair). At most one endpoint can be included to reach distance t-1, because i>=t-1 is necessary. Adding one end to a maximum blindness-one bank attains this bound, and subsets fill every smaller t. The maximum blindness-zero bank consists of the two even-o central cards only. Beyond these ranges choose both ends and t-2 internal cards; in odd p avoid the whole central triple until all n positions are required. These choices attain t-2, except full odd-p bank forced blindness three. The capacity bounds exclude any larger distance. QED.

For f adversarial card substitutions and e known erasures, use delta=2f+e+1 and choose the smallest t with D(t)>=delta. This is the exact distinct-card budget, not a bit budget or a repeated-query result. For example every even-order blue line is determined by *one* central oriented deletion card, and the two central oriented cards give distance two. For odd order, the extra unobserved center prevents this. At n=8 the blue oriented maximum distance vector is 1,2,2,3,4,4,5,6, while arbitrary lines have 0,1,1,2,3,4,5,6. The gain is exact at small marked banks, not an isomorphism-node reconstruction.

## Replay

For n=6,7 enumerate every normalized difference support for arbitrary lines, and for n=6,7,8 every union of blue reflection orbits. Generate the agreeing cards with literal equality on internal reads and equal-or-complement on endpoint reads. For each of all nonempty deletion banks compare minimum distance with the formulas, both internal alphabets. All 1270 bank/sector/alphabet cases pass. The proof covers n>=6.

## Three archived leads and a peer

- [Lucas/Cassini split and inert clock](https://github.com/eliottcassidy2000/math/commit/1baf8ab20b2e546404908e74bd056f3eea397f2f): the distinction between split and unsplit carriers suggests examining fixed versus paired reflection coordinates separately; no claim about the prime chain is imported.
- [Pinned opposite witness pair](https://github.com/eliottcassidy2000/math/commit/036fafa96eeba0c4123102c2d4733e34d7707ac4): a shared constraint pins a local phase instead of allowing independent perturbation; the common surviving chord does exactly this here.
- [S143 signed grid half-turn](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S143.md): fixed and paired coordinates of a reflection yield a finer register than a scalar norm. Our orbit capacities come from literal free-edge coordinates, not a magic-square construction.
- [Peer's marked gap-diagonal covariance](https://github.com/eliottcassidy2000/each-problem/commit/d9884532745ada8f9e5c93eb491dd5429b2f218d) similarly retains overlap between named chords; here overlap fixes the exact observability distance rather than an asymptotic covariance.

Open: arbitrary proper mask errors with several shortcut phases, optimal adaptive queries, and passage to converse-merged isomorphism nodes. No Hamilton-count spectrum or Chan–Pak claim.
