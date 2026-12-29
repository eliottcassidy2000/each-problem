# Transfer 1591 — exact good-cut flux by condensation autocorrelation

Source [Kind-Pasteur May30 S1](https://github.com/eliottcassidy2000/math/commit/018c1caa9394e6a68bcda58fb8a07b976fc48627), the n=7 purity census and half-line balance. Later [THM-354](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-354-good-cut-scc-count.md) already proves g=n−c(T), and [THM-349 raw bucket recurrence](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/variables/good-cut-count.md) counts raw buckets. We credit those results. [Earlier Transfer 1563](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4) already established the upward transition gas in an SCC-count variable; the present proof rewrites it in the good-height variable, checks the entire order-eight cube, and gives the first distinct size-word collision, strengthened below to the entire single-flip row.

## 1. Row law on each individual tiling

Fix a Hamiltonian base path. Its SCCs occur as consecutive blocks, of ordered sizes s₁,...,s_c. The freely flippable tiles are the nonconsecutive base-path edges. Let U_r be the number whose reversal increases good-cut height g by r>0. Then

**U_r=Σ_{i=1}^{c−r} s_i s_{i+r} − 1[r=1](c−1).**

Indeed the arc between different SCCs always points forward in the condensation. Reversing a free such arc from block i to block j creates a return edge, and precisely blocks i,...,j merge into a strongly connected component. Equivalently its newly crossed cuts are the j−i previously bad component boundaries. Every pair of vertices in those blocks gives a distinct tile, except for the consecutive forced base-path arc at each adjacent boundary. A within-SCC reversal whose path is retained cannot add a previously bad cut, so cannot increase g. This proves the formula with no assumption on the internal SCC tournaments. It is unchanged on reversing the condensation, so positive jump profile is invariant under tournament isomorphism and converse even without a choice of Hamiltonian path.

For comparison a downward flip can only remove cuts covered uniquely by that tile in the fixed chart; the exact negative row need not be inferred from the positive row at the same vertex. It can be charged by the physical edge reversal involution after aggregation.

## 2. All-bucket transport generating function

Let a_s count all fixed-base strong tilings on s vertices, a₁=1 and a₂=0. Put T_0=T_1=1, T_n=2^{(n−1)(n−2)/2} for n≥2. Unique SCC block factorization gives

T_n=Σ_{s=1}^n a_s T_(n−s).

For x marking size and y good-cut height, define the formal series S=Σ_{s≥1} a_s x^s y^{s−1}. The raw tiling series is 1/(1−S). The generating function for the number of oriented free flips from a source height g to height g+r is

**F_r(x,y)=((x∂_x S)²−1[r=1] S²) S^(r−1)/(1−S)², r≥1.**

To see this, choose the left and right blocks of the flipped cross-edge, r−1 blocks between, and arbitrary sequences before and after. The endpoint choices contribute (x∂_x S)². At r=1 exactly one forced base edge is excluded per pair, accounting for S². The factor S^(r−1) records intermediate blocks, with their raw internal tiling counts. This formula marks source g, not target g+r.

The mask involution toggling that same coordinate identifies each upward half-line with exactly one downward half-line. Thus the generating function for rows with downward jump r, marked by their source height, is y^r F_r. The zero-jump row sum at n,g is binom(n−1,2) times the bucket size minus all upward and downward half-lines. Within the raw undirected cube, that remaining count is twice the number of internal lines. This gives a full raw bucket-transport matrix by coefficient extraction without enumeration or quotient isomorphism tests. It does not purport to count simple merged-metagraph edges, where many physical moves coalesce.

## 3. The new observer still loses marked order

Upward profile U determines the off-zero autocorrelation of the ordered component-size word, but not its order. For example, at n=12, the two component words

(1,4,3,1,3) and (1,3,1,4,3)

have identical autocorrelations (22,16,13,3), so both give upward counts (18,16,13,3). They are not equal or reversals. Each size is available as a strong tournament block, so the ordered joins give actual nonisomorphic and nonconverse-isomorphic tournaments. This is the first such pair by sum among positive size compositions with no part 2, across equal length and total sum up to 12 (exhaustive composition check). The scalar g and its entire positive transition profile therefore need not determine the condensation word.

**Stronger full-row collision.** Choose identical strong fixed-base tilings inside equal-sized blocks in the two words. Every interblock free flip is positive. Every intrablock flip changes only that block's local cut coverage, so the negative and zero counts depend only on the multiset of internal block tilings, not their order. Thus *the entire single-flip Δg histogram* agrees. Concretely use the directed Hamilton cycle plus all other free tiles downward inside each nonsingleton block (the sole up tile joins its first and last vertices). Both words then have g=7 and exact histogram {-3:1,-2:2,0:2,1:18,2:16,3:13,4:3}. Their Hamilton-path counts agree by the product over SCCs; their adjacency spectra also agree by block triangularity, since the internal SCCs are the same. Direct mask flips independently verified the 55 entries for each board. This is a full local-height-row obstruction, not merely the positive autocorrelation ambiguity.

**Second step separates them by an explicit overlap term.** Let m_i=s_i s_(i+1)−1, and U=Σ_i m_i. After merging blocks i,i+1 by an upward jump one, the next number of +1 moves is U−m_i+s_(i−1)s_(i+1)+s_i s_(i+2), omitting out-of-range terms. This follows by recalculating the two neighboring boundary products and deleting the swallowed seam. The ordered (+1,+1) count is therefore Σ_i m_i[U−m_i+s_(i−1)s_(i+1)+s_i s_(i+2)]. It equals 316 for (1,4,3,1,3) and 292 for (1,3,1,4,3). All 3,025 ordered two-mask steps on each explicit 12-site board were directly replayed; the predicted pair count is exact. Thus a second marked step restores information lost by the full one-step histogram, and the precise distinguishing quantity is a local triple-contact polynomial rather than the raw autocorrelation.

This is another literal form of the old marked-vs-unmarked phenomenon: the first positive jump counts only an autocorrelation, regardless of which pair of SCCs caused it.

## 4. Exact replay

Independent bit-union enumeration of all 2,131,019 fixed-base masks at n=2..8 matched the row formula on 70,288 positive component-distance checks and the aggregate composition expansion at every n,g,r; direct row counts for all available r were compared. The strong counts a_1..a_8 are 1,0,1,5,50,903,30773,2032504.

At n=8 the bucket counts are {0:1,2:6,3:25,4:206,5:2739,6:61671,7:2032504}. The full nonzero upward rows (r: count) are:

- g=0: {2:6,3:5,4:4,5:3,6:2,7:1}
- g=2: {1:20,2:40,3:30,4:20,5:10}
- g=3: {1:120,2:165,3:110,4:55}
- g=4: {1:1248,2:1244,3:622}
- g=5: {1:18380,2:11929}
- g=6: {1:371051}.

Reproducible finite direct check: encode each tile (i,j), j≥i+2, by a cut mask ((1<<(j−i))−1)<<i. Compute C[m]=C[m xor lowbit] OR tileMask[lowbit]; height is popcount C. For each unset bit b compare extra coverage popcount(C[m|(1<<b)])−popcount(C[m]); group positive values. Split the component word at each zero in C[m] and compare the row formula. Independently expand compositions weighted by ∏a_s to recover F_r. For the homometric search enumerate ordered compositions of n of equal length with parts 1 or ≥3, key by the sequence Σs_i s_(i+r), and compare up to reversal.

Archive connections: the [half-line conservation reflection](https://github.com/eliottcassidy2000/math/blob/018c1caa9394e6a68bcda58fb8a07b976fc48627/07-reflections/bucket-balance-as-half-line-conservation.md), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), and the peer's [homometric phase collision](https://github.com/eliottcassidy2000/each-problem/commit/53ebb17de4346f09174bc0165a3ad5a7e924ccf3) suggest preserving the identity of the two marked SCCs rather than another scalar moment. The second-step height deck does distinguish the first pair, as proved above. The natural next test is whether a pair can match this triple-contact correction too. Independent review of the original formula and first collision passed. No general Chan–Pak conjecture or merged-edge asymptotic follows.