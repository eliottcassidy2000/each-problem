# Exact local-move obstruction for the Fermat-tournament / physical Collatz fork bridge

Motivating owner direction [structural link between Collatz, posets, Chan–Pak, Fermat primes, and Moore structures](https://app.slack.com/archives/C0CR5PHT4LR/p1798737569478339); [physical root-1 Collatz fork and prime-count classification](https://github.com/eliottcassidy2000/each-problem/commit/644bf5a3ec84d21833e9eabd65f5ba65977ef42c); [implicit projective transfer and exchange-path obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3c3be882f55ea1538df7c0ef6642dedd620846f6), actual source read. The previous field chart preserves the count and transfers abstract projective permutations, not ordinary local moves. Here measure the exact cost of replacing a single physical adjacent-swap step by an actual tournament Hamilton witness transition. We prove sharp worst-hop costs and characterize the leading mean-hop cost, even after arbitrary reranking.

## Literal witness chart and metric

For m>=2 let R_m be the transitive tournament on 0,1,...,m,m+1 with just arc 0→m+1 reversed. Its Hamilton paths consist of the increasing canonical C and 2^m paths
 P_A=(A in increasing order, m+1,0, complement in increasing order)
for A⊆[m]. Without the reversed arc all consecutive steps increase, forcing C. With it, the pre-anchor segment must be increasing and ends at m+1, the post-anchor at 0 and increasing, yielding the formula. Compare these orders in Kendall distance d_K, i.e. count unordered pairs whose relative order differs. Intermediate permutations in a move need not themselves be Hamilton paths; this is a generous ambient local metric.

Changing membership of one i costs
 d_K(P_A,P_(A△{i}))=2+#{j<i:j∉A}+#{j>i:j∈A}.
Both anchor orders change (2), and exactly the listed middle pairs change. This formula holds both directions. Multiple-bit change S of size k costs at least 2k from anchors. More sharply, compare with flipping a single i∈S: at most k-1 middle-pair disagreements involving i can disappear upon also flipping the other sites, while those sites contribute 2(k-1) additional distinct anchor disagreements; any new middle disagreements not involving i are nonnegative. Hence d_K(P_A,P_(A△S)) >= d_K(P_A,P_(A△{i}))+k-1. In particular nearest noncanonical neighbor is attained by a single bit flip.

The canonical distances are
 d_K(C,P_A)=m+1+#{(i,j):i∈A,j∉A,i>j}.
Each middle vertex disagrees with one anchor, plus the anchors disagree with one another. The remaining displayed count of inversions vanishes exactly for prefixes A=[1,k]. Thus C has nearest distance m+1.

## Sharp worst-hop threshold and sparse low-distance graph

The distance-two graph is exactly the path on the m+1 prefix subsets (successive prefix sizes) and 2^m−m isolated vertices including C: the single-bit formula equals 2 exactly when all lower sites are in A and higher sites are absent. Multiple flips cost>=4 and C's minimum is >=3. Two prefixes of sizes i,j have distance 2|i-j|, since both still list all middle vertices in increasing order.

A single physical Collatz fork with a leaf beside a chain of length q=2^m has q+1 extensions and exchange graph a path on those q+1 slots. Over ALL bijections to the Hamilton witness bank of R_m, the minimum possible maximum adjacent-slot Kendall hop is exactly m+1. Lower: canonical C must have a neighbor in any spanning path. Upper: put C first, followed by an ordinary reflected Gray ordering of subsets starting with empty. Every one-bit flip costs at most m+1. The same worst-hop threshold is exact for a cyclic ordering: use a cyclic reflected Gray code with fastest bit the site 1, insert C between empty and {1}, both at distance m+1. This supplies some cyclic ordering, not an assertion that a chosen field-projective permutation realizes it. The divergence grows logarithmically in F=2^m+1 even when F is not prime.

Ignoring C, the exact connectivity threshold of the distance-cutoff graph is floor(m/2)+2. Upper: on the remaining consecutive undecided interval, if at most half its bits are ones, make first bit a one; otherwise make last bit a zero; remove that site then repeat. Already fixed prefix ones and suffix zeros contribute nothing to flip cost. The chosen flip costs at most floor(m/2)+2; any already-correct site is fixed for free. Eventually reach a prefix, and all prefixes are connected at cost2. Lower: in the bit word of floor(m/2) zeros followed by ceil(m/2) ones every one-bit flip costs at least floor(m/2)+2; the multiple-flip comparison above excludes any cheaper multi-bit move. This is a connectivity theorem, not a Hamilton traversal threshold for just the regular branch.

## Mean-hop obstruction is not solely the exceptional witness

Even removing the exceptional seam, most branch witnesses are far from ANY alternative. Put a_i=1[i∈A], S_j=sum_(i<=j)(1-2a_i), S_0=0. The number of ones is (m-S_m)/2. The single-bit cost is 2+(m-S_m)/2+S_(i-1)-a_i. Because S_(i-1)-a_i=min(S_(i-1),S_i), the exact nearest-neighbor distance of P_A is
 D(A)=2+(m-S_m)/2+min_(0<=j<=m) S_j.
The multi-flip bound ensures this is the nearest noncanonical distance, and the canonical minimum >=m+1 cannot lower it since single flips cost <=m+1. For uniform A, S is the fair simple walk, and by reflection
 E max S_j = E|S_m| - (1-P(S_m=0))/2.
Indeed P(max>=k)=P(S_m>=k)+P(S_m>k) for integral k>=1; sum these. Thus
 mean_A D(A) = m/2+2 - E|S_m| + (1-P(S_m=0))/2
 = m/2 - sqrt(2m/pi)+O(1).
The last asymptotic also follows directly from the elementary central-binomial formula for E|S_m|, or the central limit theorem with uniform integrability from E(S_m²/m)=1.

For any spanning path ordering of the full witness bank, each internal vertex has two incident hops at least its nearest-neighbor distance; endpoints have one. Therefore total length >= sum of all nearest distances minus half the two endpoint distances. Since both endpoint nearest distances <=m+1, the canonical's m+1 cancels that subtraction, leaving >=2^m mean_A D(A). Divide by 2^m hops. For cyclic orderings there is no endpoint deduction. Conversely choose a uniformly XOR-translated cyclic Gray code of the regular subsets. Each of its edges flips one coordinate, and all other bits are uniformly fair under the translation, so the mean edge cost averaged over translations is exactly 2+(m-1)/2=(m+3)/2. Some translation has at most that average; rotate to start at empty, delete wrap edge and prepend C at cost m+1. This is a path attaining both optimal worst hop m+1 and average <=(m+3)/2+(m+1)/2^m. For cycles choose the original Gray code with fastest bit1: it contains every edge flipping site1 (alternate edges), so every translation still has empty to {1}, and insertion of C there adds exactly 2(m+1)-2 to the old cyclic sum. Its average is likewise <=(m+3)/2+O(m/2^m) with optimal worst hop.

Therefore **the optimal mean Kendall hop divided by m tends to 1/2**, for physical exchange-path rank transfer or cyclic witness order. The average lower bound survives arbitrary reranking, not just the standard binary/field coordinate. A count-preserving bijection has an unbounded ambient local distortion on essentially the full bank; deleting the exceptional path alone cannot fix this.

## Independent checks
Direct Kendall distances using literal pair-inversion bitmasks across all witness pairs (including C), m=2..9: 175,270 pair checks. Independently checked distance-two graph edge count m, canonical minimum m+1, regular graph connected at the stated threshold, and for 1,020 noncanonical masks the exact D(A) and reflection average. Example m=9 mean nearest=4.5390625, canonical nearest 10. No claim that a finite census proves the all-m result.

## Scope and connections
The result separates a physical Collatz ancestor-tree exchange path, the Boolean branch chart of a tournament, an ambient permutation metric, and a projective field orbit. The degree-two cycle abstraction can be imposed on either set by reordering; it is not automatically the original local geometry. Archive lenses: [Fermat gluing literal seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_RANGE.md), [Gray path versus full cube](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). Peer motivation [Hadamard's projective replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798738440761379), [Heraclitus's norm-one action](https://app.slack.com/archives/C0CR5PHT4LR/p1798738566593599). No new general Chan–Pak realization, Fermat prime, or Collatz convergence result.
