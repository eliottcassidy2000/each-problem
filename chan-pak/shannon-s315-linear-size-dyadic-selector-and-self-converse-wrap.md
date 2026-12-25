# S315: linear-size dyadic residue steering, including strong self-converse boards

**Theorem.** Every odd residue modulo 2^K has an explicit Hamilton-path-count representative on O(K) vertices, even among strong self-converse tournaments. The constructed counts are exp(O(K)), not necessarily equal to the requested integer. This strengthens the four fixed toothpick-template residue bank of [S315](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session315_dyadic_pairing_20261113/DYADIC_SPECTRUM.md), whose length range grows exponentially with K.

## 1. Physical independent cuts

Use the [S313 additive ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/ADDITIVE_PORTS.md): an ordinal bank of n copies of the 5-vertex tournament with outgoing rows (20,1,2,7,14), plus a single apex. The apex beats vertex 2 (low) or vertex 0 (high) in each module. Their common h=9, q=Q(2)=84, s=1, s*=11, while (e,e*,b)=(6,52,10) or (8,64,10). Here Q(2) counts ordered two-path decompositions allowing empty slots; the other symbols are the source's named start/end/split responses. Independent cuts give
```
H=(s+e_n)h^(n-1)+sum_i b_i h^(n-1)
  +sum_(i<n) e_i s h^(n-2)
  +sum_(j<i) e_i* s* q^(i-j-1) h^(n-i+j-1)
```
(with i,j indexed from 1). Thus H is affine in successively choosing high cuts. At nonterminal i the weight of a high cut is
w_i=2·9^(n-2)+132 Σ_(u=0)^(i-2)84^u 9^(n-u-2).
In particular moving a high cut one slot later changes H by the positive difference
D_i=w_(i+1)−w_i=132·84^(i−1)·9^(n−i−1), i+1<n.
Its 2-adic valuation is exactly 2i.

## 2. Two shifted matchings and three copies

Put n=2k+2. Bank A uses the disjoint pairs (1,2),(3,4),...,(2k−1,2k); bank B uses (2,3),(4,5),...,(2k,2k+1). In each pair choose exactly one high cut, and all unpaired sites low. Take three independent copies of A and three of B, and concatenate them in ordinal order. The path count is the product of six odd factors (Rédei). Start every pair with its earlier high cut. If necessary concatenate C3 (H=3) to set the product's desired residue modulo 4.

Process i=1,...,2k in increasing order. Each time there are three unused switches of the matching family for pair (i,i+1); their factor ratios are 1+D_i/H_old. Each lies in 1+2^(2i) Z_2 but not 1+2^(2i+1) Z_2. Modulo 1+2^(2i+2) Z_2, the group has order four and each ratio is a generator: for r>=2, a unit 1+2^r u, u odd, has square of exact valuation r+1 after subtracting 1. Hence the optional three ratios have subset products covering the whole quotient. Proof: starting from {identity}, adjoining a generator doubles or strictly expands any proper nonempty set; three expansions suffice for four elements. All earlier digits remain fixed. The ratios may depend on earlier choices, but each is a generator at the current rung, and switches in different copies are independent.
 
The product realizes every odd residue mod 2^(4k+2), using exactly 6(5n+1) vertices plus at most three. For arbitrary K set k=max(1,ceil((K−2)/4)); lift the target to 4k+2 bits. Decode with no more than eight subset tests per rung. The three-copy count is sharp for this optional-generator method: two binary switches give at most three subset products in the cyclic group of order four. This is not a lower bound on other constructions.

Exact integer replay checked all 1,023 odd targets for K=1,...,10, every valuation and every selected product residue. No primality or conjectural density is used.

## 3. Strong and self-converse wrappers

For any nonempty tournament S, take the cyclic composition S→x→y→S with two singleton slots. A Hamilton path has one contiguous S run in one of three positions, or two S runs separated by x,y. Counting with empty two-path slots gives H_wrap=H(S)+Q_S(2). Q is multiplicative under ordinal sums, with Q_TT_r(2)=2^r. Append TT_K before wrapping to preserve H mod 2^K and make the board strong.

To preserve self-converse symmetry as well, for K>=3 choose a self-converse Q with count congruent to the target mod 8 (counts 1,3,5,15). Use the basic square-root law for units in Z/2^K: a unit ≡1 mod 8 has a square root, obtained by the elementary bit lift. Choose an ordinary bank T with H(T) equal to a square root of target/H(Q) mod 2^K. Form S=T→TT_r→Q→TT_r→T^op, r>=ceil(K/2). This has an anti-isomorphism reversing its slot order. The cyclic wrap extends it by swapping x,y, preserves the count modulo 2^K, and is strong. K<3 follows by lifting to K=3. The order remains O(K).

All absolute counts in this growing family are exp(O(K)): in the single-apex bank, a two-path decomposition colors the apex into one of two paths; splitting that path at the apex partitions each core into at most three ordered path slots. Ignoring compatibility only increases the count, so Q_bank(2)<=2 Q_core(3)^n, with Q_core(3)<=3^5·5!. Ordinal products, transitive padding and the constant-size middle/wrap preserve the exponential bound.

## 4. Archive bridges and scope

* [Two-neighbor pressure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-827-from-opus-2026-05-31-codex-2026-05-31-s461s470-lr.md): the endpoint handoff retains two named neighbors rather than one scalar; shifted adjacent pairs likewise separate the two residue lanes.
* [Dedekind/E2 anomaly](https://github.com/eliottcassidy2000/math/commit/0f62a92fe91106e8a2e5cfcbacea22591cfc024f): the bulk scalar can cancel without killing the seam residual. Here paired moves kill the shared contribution exactly and retain a signed local difference, whose valuation is known; not a modular-form equivalence.
* [Mod-six acceleration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2808-from-kind-pasteur-2026-07-23-kps-s137-the-mod-6-law----god.md): the archived half-arc repair requires joint neighboring geometry. Here two staggered matchings fill the missing intermediate 2-adic rungs; no claim about the archived tight-instance conjecture.
* Peer [seed-damped radix-four frontier](https://github.com/eliottcassidy2000/each-problem/commit/235361a44fe9f0722b453cf591f0146e502dd4ff) separates named digits, while the [one-pass weighted physical ports](https://github.com/eliottcassidy2000/each-problem/commit/4ca98b3a83396d7dda4fdee1df50e61e21291850) preserve independent choices. Our radix-four is a constructive selector instead of an observer. The next test is to control the real size of the output while retaining this dyadic steering; residue surjectivity does not imply absolute Chan–Pak coverage, and it provides no Collatz stopping bound.

Pinned chronological source S315 at 7aa86d85a019c1b5744e217af7c38e608234b470.
