# The hexagonal wheel's marked Hamilton cut: exact small deck and all-order expectation

Archive pass 807 (index 543, Opus March 16 S90bu), [source](https://github.com/eliottcassidy2000/math/commit/9785815b6a8e744c01aa4f66780a8a99dfd8b272). The original attempted to explain the forbidden H=7 by a sixfold rim and a center. Here is a precise, different geometric statement. The all-order omissions 7 and 21 are inherited known background, not proved by a wheel; see [THM-1370](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-1370-h-spectrum-omits-7-21-all-n.md) and [Chan–Pak context](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf).

## 1. Literal directed-wheel insertion
Prescribe a directed rim cycle of length n≥3 and a center with a named binary spoke word x∈{0,1}^n, x_i=1 meaning center→i. Let s count the cyclic adjacent rises 0→1 (equally, falls 1→0), equivalently half the number of alternations. Completion of the rim chords is arbitrary. Cutting the rim cycle at any of its n edges gives a Hamilton path on the rim. Insert the center either at the first/last position if the relevant spoke permits it, or internally at any unresected 0→1 edge. Over all n cuts there are exactly n endpoint insertions and (n−1)s internal insertions, hence
H(T)≥n+(n−1)s.
The choices give distinct paths: deleting the center recovers the cut rim path, and the center position is visible. The same statement can be summed over all rim Hamilton cycles, since deleting the center recovers a unique rim path that closes to the prescribed cycle. This is an injective named-path lower certificate. It is not a universal bound on all tournaments without the stated rim and spoke mark.

For a six-rim with alternating spokes the first bound is 21, but that is only a *subset* of the path count. An arbitrary tournament cannot have a nonidentity even-order automorphism (an involution swaps two vertices and would reverse their edge), so full sixfold rotational tournament symmetry is impossible. The Paley tournament of order seven has 189 Hamilton paths and ordinary automorphism group of order 21, not 42; the latter is the automorphism/converse group. A pure directed cycle on n vertices has n Hamilton paths. These correct the archival claims; no hyperbolic-geometry derivation of 7 or 21 follows.

## 2. Exact seven-vertex wheel completion census

Use rim 0→1→...→5→0 and center 6. The nine free chord pairs in mask order are
[[0,2],[0,3],[0,4],[1,3],[1,4],[1,5],[2,4],[2,5],[3,5]].
Set bit i=1 to orient the listed pair forward, 0 backward. For each of 64 spoke patterns there are exactly 512 chord completions. Quotient spoke words by rotation and reversal combined with bit complement (converse plus reflection preserves the directed rim). The resulting nine representatives and their number of equivalent words are below. Bit 0 corresponds to vertex 0. Min/max multiplicities refer to the fixed representative and the 512 labeled chord completions.

| spoke word | orbit size | s | min H | max H | #min | #max | mean H |
|---|---:|---:|---:|---:|---:|---:|---:|
| 000000 | 2 | 0 | 15 | 45 | 12 | 20 | 16896/512 |
| 000001 | 12 | 1 | 25 | 129 | 1 | 3 | 40960/512 |
| 000011 | 12 | 1 | 25 | 159 | 1 | 4 | 54336/512 |
| 000101 | 12 | 2 | 41 | 159 | 2 | 7 | 56320/512 |
| 000111 | 6 | 1 | 27 | 175 | 3 | 1 | 59008/512 |
| 001001 | 6 | 2 | 51 | 159 | 2 | 6 | 55680/512 |
| 001011 | 6 | 2 | 41 | 189 | 1 | 1 | 60352/512 |
| 001101 | 6 | 2 | 49 | 175 | 2 | 1 | 60352/512 |
| 010101 | 2 | 3 | 67 | 189 | 3 | 2 | 62976/512 |

The nine masks exhaust 64×512 completions modulo the declared transformations. The alternating case has three minimizers (chord masks 11,448,511), H=67, and two maximizers (227,398), H=189. Thus even full alternation does not determine H. The alternating mean is 123, but the minimum is far above the 21 paths certified by the rim insertion. Every mixed-spoke completion here is strong, and its H≥25; the all-zero/all-one spokes leave a strongly connected rim but not a strongly connected full tournament. The two two-run configurations 001011 and 001101 have the same average yet min 41 versus 49. The distinction is in their full chord coupling.

For the extra symmetry C₃ acting by i→i+2 mod6, the alternating wheel has only eight possible completions; its H multiset is 129,129,135,135,171,171,189,189. No order-six automorphism is being assumed. For the 512 alternating completions the full H histogram is {"67":3,"69":3,"75":6,"77":12,"81":6,"87":3,"91":18,"93":3,"95":6,"99":21,"101":24,"103":12,"109":6,"111":36,"113":18,"115":30,"117":39,"123":30,"129":35,"131":6,"133":3,"135":14,"137":30,"139":15,"141":21,"143":30,"145":6,"147":3,"151":6,"153":21,"155":6,"157":3,"159":33,"171":2,"189":2}.

Exact proof by subset DP: for every mask, initialize d({v},v)=1, and for every nonempty S and j∈S put d(S,j)=sum_{i∈S−j, i→j}d(S−j,i), then sum d(all,j). Replay evaluated 4608 distinct representative completions (plus 512 independent alternating checks). All entries are small exact integers. This proves the finite table without extrapolating to general H spectra.

## 3. The expected spoke cut is quadratic

Condition on the directed perimeter and choose each remaining rim chord independently with probability 1/2. By the [one-apex odd-cycle weighted-cut identity](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/hadamard-single-apex-hamilton-cut-paley-quartic-20261223.md), for a fixed rim tournament, H(T+x)=H(T)+2 sum w_ij x_i(1−x_j), where w_ij counts odd-edge paths weighted by the Hamilton count of the complement. Rotation symmetry of the *distribution*, even if each tournament lacks it, makes weighted row/column totals equal in expectation. Therefore the mean increment is an undirected circulant cut with positive weights E(w_ij+w_ji).

At n=6 the uniform spoke mean is 33; a singleton has mean 80, a pair of cyclic distance 1,2,3 has mean 106⅛,110,108¾. Hence weights of the three unordered pair types are respectively 167/16,17/2,73/8 (by half the difference between twice the singleton increment and the paired increment). The floor and ceiling of the full H distribution are NOT functions of this mean read; the preceding table is an exact witness.

## 4. All-order stability of the mean: balance dominates the perimeter

Let N=n+1, a=sum x_i. For the random completion with fixed directed perimeter and x, uniformly over all spoke words,
E H(T)/(N!/2^(N−1)) = [4a(n−a)+2n]/[n(n+1)] + O(1/n).
In particular for a/n→α the limit is 4α(1−α). The leading term is *identical* to the ensemble with only the spokes fixed and all rim arcs random. Shape-sensitive perimeter effects are lower order. This does not make the maximizing chord realization typical, nor distinguish all finite words of a given balance.

Proof: write the ordinary Hamilton indicator for a permutation as 2^{-(N−1)} prod(1+S_{ij}), with S the skew sign adjacency (±1 off-diagonal). Expanding and averaging leaves only sets of fixed edges. A usable selected edge set is a vertex-disjoint union of paths. The two possible traversals of an individual selected block cancel if its length is odd, and otherwise contribute twice the product along one traversal. Thus a forest of b nonempty even-edge blocks with k total edges has normalized absolute coefficient at most 2^b/(N)_k, where (N)_k=N!/(N−k)! (collapse each block to one vertex). For k≤N−1, (N)_k≥(N/e)^k: the geometric mean of the largest k of 1,…,N exceeds that of all N and log N!≥∫₁ᴺ log x dx≥N log N−N. Bound each block by weight 2(e/N)^length and ignore disjointness only in the upper estimate.

A block away from the center lies entirely on the fixed rim. For each positive even length there are at most n rim segments, so the sum of their weights is O(n/N²)=O(1/n). Total weight of sets of such blocks is bounded by exp(O(1/n)); for a nonempty set it is O(1/n). A block containing the center either has one spoke (at most 2n choices of endpoint and direction at each prescribed length, minimum length two), or two spokes (at most 4n²(k+1) choices of endpoints, directions and two rim segment lengths at length k). In the latter case the pure two-spoke wedge is treated separately; every other even block of that kind has k≥4. Thus all center blocks other than the pure wedge have total weight O(1/n), by geometric summation for N sufficiently large. Multiplying by the rim-block bound preserves O(1/n), including the contribution of a pure wedge accompanied by at least one rim block, since total pure wedge weight is O(1). No selected forest has two distinct blocks containing the center. This gives a uniform O(1/n) bound for the total absolute contribution of all forests using at least one rim edge.

It remains only the empty forest and the pure center wedge. With s_i=2x_i−1, the length-two center path sign is −s_i s_j, if i,j are the distinct rim endpoints. Their exact normalized sum is −2 sum_{i<j}s_i s_j/(N(N−1))=(n−(2a−n)^2)/(n(n+1)). Add the empty value 1 to obtain the claimed formula. This is an expectation over random chord orientations, not a deterministic tail bound or a Chan–Pak coverage argument.

## Cross-links

- [Prime hexagon Petersen flag atlas](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/prime_hexagon_petersen_flag_atlas_20261209/README.md): the center/spoke/rim flags here must be marked before sampling completions; their incidence is not the whole tournament.
- [Paley–Monster bridge](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session32_square_monster_20261023/paley/PALEY_MONSTER_BRIDGE.md): 21 ordinary symmetries, 42 including converse. The wheel allows C₃, not a sixfold order-preserving symmetry.
- [Score permutohedron](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/session211/score-permutohedron/README.md): score projection can lose microscopic orientation. The average cut read here loses the exact finite extremes even at fixed spoke balance and number of rises.
- [Peer two-block address quotient](https://github.com/eliottcassidy2000/each-problem/commit/cb1fa9220b309f1032c10bd3fc746d46cf7b370d) separates exact named address matches from scalar counts. Our insertion lower bound counts only paths with a particular marked rim parent, whereas the full path census counts all chords. No claim about the digital-product asymptotic follows.

## 5. First perimeter coefficient (uniform strengthening)

In fact if δ=(2a−n)/n, the all-order normalized expectation is
(1−δ²)+(3−δ²)/n+O(1/n²).
The first perimeter contribution alone is 2(1−δ²)/n+O(1/n²). To see this, classify the absolute weight estimate above one power further. Two or more separate rim blocks cost O(n⁻²), as do pure wedges accompanied by at least two rim blocks. Single rim blocks of length ≥4 cost O(n⁻³). A one-spoke center block of length two cancels in the signed sum, since each rim vertex has precisely one incoming and one outgoing prescribed perimeter edge: the two traversals starting from the center have opposite signs. One-spoke length ≥4 is O(n⁻³); if accompanied by other rim blocks, even the length-two case costs O(n⁻²). Two-spoke length ≥4 is O(n⁻²). Only two additional structures contribute to order 1/n:
1. One perimeter block of length two, whose two edges are directed consistently, contributes exactly 2n/(N)_2=2/(n+1).
2. A pure center wedge disjoint from a perimeter block on three successive rim vertices B contributes 4/(N)_4 times −s_i s_j, summed over pairs i<j outside B and over B. Denote d=sum s_i and d_B=sum_{i∈B}s_i. This signed sum is [n(n−3)−n d²+6d²−sum_B d_B²]/2, since sum_B d_B=3d. The contribution is −2 d²/n³+O(n⁻²) uniformly (|d|≤n, |d_B|≤3).
Combining these two terms with the exact baseline from section 4 proves the strengthened expansion, even when the spoke mask is wholly unbalanced. In particular shape information at fixed a cannot enter before order n⁻². No approximation of the deterministic spectrum is implied.

Next test: the order n⁻² dependence on spoke autocorrelations, or a sharp deterministic lower bound for alternating 2m-rim completions. The present proof deliberately separates the averaged balance law, the finite exact 67 threshold, and the general open spectrum.
