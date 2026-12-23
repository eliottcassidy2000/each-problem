# The full-type exponential bound for bounded-feedback tournaments

**Theorem (sharp type exponent).** Let T be a strong tournament of order>=3, S a feedback vertex set (T−S transitive), and U a set of t>=1 base-chain vertices with identical orientations to **every** vertex of S. Then
[
H(T)\ge2^t+1.
]
This closes the explicit stronger-exponent question left in [S156](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/states/NOTE.md), which proved 2^ceil(t/2)+1 by selecting a median triangle. The resulting universal cutoff for H(T)≤X is
[
|V(T)\setminus S|\le2^{|S|}\lfloor\log_2(X-1)\rfloor,
]
improving the archived cutoff by a factor two. Sharpness of the type exponent holds for the directed triangle with one vertex replaced by t transitive twins. This is an all-size restriction, not an exact spectrum completeness argument.

## Proof: combine both median perspectives, including the shared pivot
A strong tournament has a directed triangle through each vertex: the in/out-neighbor sets of a specified vertex are both nonempty, and strongness gives an arc from its outneighbors to its inneighbors. Fix one orientation type U in the transitive ordered complement. If some vertex of U lies in a directed triangle with two S vertices, replacing that vertex by all of U is an induced cyclic triangle blow-up. Its Hamilton count is 2^t+1, since the block may split on either side of the two singleton vertices, and induced path extension is injective.

Assume no triangle through U uses two S vertices. Then every U vertex has a directed triangle using one S vertex and one other base vertex. The other base vertex cannot be in U, because identical incidence to the apex would preclude a directed triangle. A triangle at type vertex u earlier than base pivot w has directions u→w→a→u, a∈S. Every member of U before w participates in that same triangle, since it has the same orientation to a. This covers a prefix of U using one fixed apex and pivot. A triangle at u later than pivot z instead has z→u→b→z and covers a suffix of U, again using one fixed apex and pivot. The union of all such prefixes and suffixes covers every U member. Let P be a largest such prefix of size r, Suf a largest suffix of size s. If either covers U, the full triangle blow-up already proves the bound. Otherwise both exist, 0<r,s<t and r+s≥t. Choose a partition U=U_left⊔U_right into nonempty consecutive blocks with U_left inside P and U_right inside Suf (choose t−s≤|U_left|≤r).

The two apex vertices a,b are distinct, because a beats all U and all U beat b. If w≠z the two triangles expanded by U_left and U_right are vertex-disjoint. They have respectively 2^|U_left|+1 and 2^|U_right|+1 Hamilton paths. Disjoint path-word merging in tournaments gives H(T)≥their product>2^t+1: at any merge step append whichever current head beats the other, preserving old words as subsequences; an output recovers both inputs by restriction, and remaining vertices can then be inserted injectively. This is the exact disjoint product law, not multiplication of overlapping choices.

The **shared-base-pivot case w=z** is decisive. Because there is no triangle with two S vertices, a→b (otherwise a→U→b→a is a triangle). We have a→all U→b, a→b, and b→w→a. Every U member earlier than w beats w and every later member loses to it. Let U_before,U_after be these nonempty blocks, sizes p,q with p+q=t; maximal prefix and suffix are exactly these sides. On the induced vertices {a,b,w}∪U, deleting w leaves the transitive chain a,U_before,U_after,b. Relative to w its orientation word (1 means w beats chain vertex) is literally
[
1\,0^p\,1^q\,0.
]
By the exact one-apex inversion identity (S149, and the extremal-word calculation in the new S149 note), its count is (2^p+1)(2^q+1)>2^t+1. Equivalently count the two endpoint insertions and the sole 01 transition, plus inversion-weight contributions (2^p−1)+(2^q−1)+2^(p+q), obtaining the same result. This pays for the shared pivot without counting it twice. Thus both failure modes of the original median argument combine into a valid single construction. QED.

For a given feedback set S there are at most2^k orientation types, k=|S|. Each nonempty type t_i satisfies 2^t_i≤H−1≤X−1. Sum over all types to obtain the claimed cutoff. The singleton strong core is separate and trivial. This sharpens finite FVS spectrum search for every fixed k by reducing the maximum chain length by half. It does not assume orientation-type classes themselves are modules, does not prove a stronger exponent in total length independent of k, and does not imply positive density of the bounded-feedback family.

## Exact controls
All strong two-apex words of base lengths 1 through6 for fixed apex orientation (2928 strong labelled presentations) were checked by independent subset endpoint DP against **every** nonempty type size; all passed. Six presentations attain H=2^tmax+1. The shared-pivot family 1 0^p1^q0 has direct formula for all positive p,q, not merely a sampled boundary. The original counterexample to treating a type as a module remains valid; the argument uses induced triangles or a one-apex chain that actually has the required orientations.

## Archive transfers
- [S36 phase realization and curl recovery](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session36_information_curl_contexts_20261023/README.md): distinguish the recovered abstract phase from actual realizable incidence. Here same type is not global homogeneity; the two induced prefix/suffix triangles supply the actual incidences.
- [S68 aligned necklace phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session68_tournament_composition_classification_20261026/README.md): merging carriers requires their relative phase. Here shared pivot versus separate pivots is precisely the additional ownership flag, with the single-apex repair producing the correct joint count.
- [S100 selective Collatz integer sidecar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session100_selective_collatz_targets_20261029/README.md): preserving bounded source representatives is stronger than finite forbidden words. The analogue here is retaining native base-chain order rather than the multiset of orientation types; it is what lets us assemble the two intervals into a full-type proof.
- Euclid's S5907 [residual slot lattice and physical neutral witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798052259339369) emphasizes actual named incidences, not a scalar congruence. Our doubled-exponent repair likewise requires distinguishing a shared physical pivot before taking a product.

Next: exploit the same two-perspective covering trick across multiple orientation types, optimizing overlaps in S rather than using only the largest type. The single-type exponent is now resolved, but the optimal total chain-width bound and infinite prime lanes remain open.
