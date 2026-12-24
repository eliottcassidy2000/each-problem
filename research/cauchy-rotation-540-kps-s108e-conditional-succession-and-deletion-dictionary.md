# Rotation 540 — S108e: exact conditional succession law and the all-deletion bank

Source [S108e](https://github.com/eliottcassidy2000/math/commit/cdbfc513b6d131b09aea288a098a772bf2a4ea40) correctly identified the failure of restricting descending masks to nonadjacent positions. We give the complete conditional distribution for arbitrary masks, and answer the current [four-letter joint-fiber deletion question](https://app.slack.com/archives/C0CR5PHT4LR/p1798150450291099) by transferring the marked-versus-unmarked compression distinction. These are separate exact combinatorial results, not a proof of the old spectator identity or an open conjecture.

## I. Conditioning on reverse successions gives a partial derangement law

Let pi be a uniform permutation of [n], and let A⊆[n-1] specify positions at which pi(i+1)=pi(i)-1 is required. Let a=|A|, N=n-a, and m=|[n-1] minus (A+{-1,0,1})|. Let S count all actual forward successions. The exact conditional distribution of S is the distribution of the number of fixed points in a prescribed m-element set of a uniform permutation of N labels. In particular

    E[q^S | A] = sum_(k=0)^m binom(m,k)(q-1)^k/(N)_k,
    E[S | A] = m/N,
    Pr(S=0 | A) = sum_(k=0)^m (-1)^k binom(m,k)/(N)_k.

Conditioning on A has probability (n-a)!/n!, independent of its run geometry; S nevertheless depends on the actual closed neighborhood, not only a.

Proof. If a set B of positive succession positions intersects A or is adjacent to it, the simultaneous constraint is impossible (opposite steps would repeat a value). Otherwise the specified steps form pure signed runs and singleton position intervals. Collapse each interval. To fill the original positions with consecutive values, choose the order of these distinguishable intervals on the value axis: assigning their respective lengths from left to right uniquely tiles [n], then the runs' specified signs place the values. Hence there are (n-|A|-|B|)! assignments for each feasible B. Expand q^S by choosing B, with each selected forward factor q-1. There are exactly binom(m,k) feasible choices of size k. Dividing by the total N! proves the formula. The partial fixed-point count has identical generating polynomial by choosing k named fixed points, so this is equality in distribution, not an approximation.

For fixed 0<a<n-1, the largest m is n-2-a, attained by a contiguous descending run at either endpoint, since at least one neighboring position lies outside A. The smallest is max(0,n-1-3a), attained by spaced centers of triples until their neighborhoods cover the whole position path (a path with L positions admits a dominating set of size ceil(L/3); if 3a<=L take disjoint triples). These are sharp conditional mean and, by coupling nested fixed-point sets in one permutation of N, sharp stochastic order bounds. The endpoints a=0 or a=n-1 are immediate.

All mask geometries can be read from a two-variable generating factor. For r>=1 runs of A and a>=r, the multiplicity of m eligible positions equals binom(a-1,r-1) times the coefficient of u^(n-1-a)v^m in
    [1+u/(1-uv)]² [u+u²/(1-uv)]^(r-1).
The end gaps allow g>=0 with max(0,g-1) eligible sites; internal gaps g>=1 give max(0,g-2); choose the positive run sizes independently. This is the exact repair of the historical nonadjacent-subset simplification. Signed inclusion-exclusion across ALL A recovers the weighted succession polynomial.

Replay: enumerate all 46,233 permutations at orders 1..8, accumulate forward counts for every submask of their actual descending positions; compare q=0,1,2 with the exact unnormalized sum for all 255 masks, 765 comparisons. All pass.

## II. Four-letter joint spectral fiber: entire unmarked deletion deck stays invisible

In [Shannon's family](https://github.com/eliottcassidy2000/each-problem/commit/f1f1d174c64559f3516015f4aa061aa9685af932), take k six-site letters, categories 153,154,{177,181}, counts a,b,c; form the ordinal word W and wrap by C3[W,1,1]. All words in the family have the same Q, named scores, skew characteristic polynomial p, skew coronal c(z), and ordinary spectrum. Use the same letters and notation as that proof.

Stronger: for **every deletion size d**, the full unmarked multiset of tuples (Q,p,c,ordinary characteristic polynomial) on all size-d vertex-deleted cards is independent of the word. Further, fixing the exact letters on every block touched by any specified named deletion bank preserves all those named tuples, and the named degree vector of each such card. A bank whose union of marked vertices touches j of the k blocks can leave at least
    (k-j)!/(a'! b'! c'!) 2^c'
distinct boards, where a',b',c' are the residual counts. For balanced initial categories and fixed j this remains Theta_j(4^k/k). This covers fixed bounded-count and bounded-size named deletion tests, and adaptive choices along a fixed transcript with bounded total touched blocks. It does not claim a fully named deck tie when every block is probed.

Proof. For a card first specify which wrapper singleton survives and the local deleted subset of each six-site letter. Surviving W is still an ordinal join of these induced child cards, dropping empty ones. The tuple (Q,p,c) for W is symmetric in the multiset of child tuples: Q is multiplicative, p and c use the symmetric principal-minor law in the source. Uniform exterior substitution preserves the tuple; this includes either/both surviving wrapper singletons and the case W empty. Ordinary spectrum follows from p and c. For each letter category the full local subset-deletion tuple inventory is fixed. In particular 177 and181 have opposite orientation under the label permutation (5,3,4,2,1,0) (zero-based score order; checked on every pair), so their entire local inventories coincide, including deleted-subset size. Match any two words by a bijection of blocks preserving categories and then apply a converse label permutation for a changed member of the last category. This is a bijection of ALL deleted subsets, preserving sizes and the multiset of child tuples; it need not preserve the names. Therefore all unmarked tuple decks coincide, in all deletion orders.

For specified named deletions fix any letter in a touched block, leave all other letters intact and rearrange only untouched blocks' letters with residual category counts. Each named deletion fixes all affected child tuples while the others contribute the same multiset. Named scores agree too, since touched blocks are identical after local deletion, and each untouched block has the common internal score vector with the same external surviving sites in every ordered position. Nonisomorphism is still witnessed by the original ordered SCC word and outer unique giant module, as in the source (no assertion about the cards being prime or strong). This gives the displayed multinomial count. No finite checked degree interpolation is assumed.

## Three historical lenses and the peer bridge

* [Derangement law from scalar gluing](https://github.com/eliottcassidy2000/math/commit/c2d36cf6f155c0d6910fce19dc70e0803f2a6984) found a derangement distribution in a limit; the conditional permutation count here gives an exact partial fixed-point law at finite n.
* [Meet-closed Pascal hull](https://github.com/eliottcassidy2000/math/commit/ebdaba3a2ce881506454a654f4d9fd8bd3146498) illustrates why the complete neighborhood (not just the number of marks) controls an erasure price.
* [Cross-length marked wheel carriers](https://github.com/eliottcassidy2000/math/commit/da6f01067cd65e8d01c83e5ade64f413067245d2) distinguish a shared support from separate scalar reads; similarly the named card union can break a word ambiguity that all unmarked scalar decks preserve.
* Shannon's four-letter joint-fiber construction above supplies the exact invariant-multiset mechanism in Part II. No new prime wrapper or realizability verdict is inferred.
