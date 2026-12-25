# Multiple named tournament roots: Burnside deficit and two-endpoint Walsh support

Transfer 641–643 from March 20 [S5](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3), [S6](https://github.com/eliottcassidy2000/math/commit/ae6e292a77c3c2d8e3b1d971f4797f1562926888), [S7](https://github.com/eliottcassidy2000/math/commit/2fec57d227b113cdc216d5cb03b3bf9e78260252) ([manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L643-L645)). S5 counts rooted orbits; S6 keeps odd cycle types rather than just the total; S7 organizes the exact first activation by cycle count. This note extends the first two ideas to ordered tuples of roots, and the last to one additional position mark in the related Walsh observable. They do not identify the stabilizer and Walsh filtrations with each other.

## Ordered roots and the first nontrivial layer

Let T(n) count unlabeled orders, P_k(n) count classes with k ordered distinct roots and (x)_k be falling factorial. For an all-odd permutation cycle type λ, let s be the number of moved vertices, z_λ its centralizer size, and e_λ the number of orbits on unordered pairs. Then
```
(n)_k T(n) − P_k(n) = Σ_(all odd λ) [(n)_k−(n−s)_k] 2^e_λ / z_λ.
```
Indeed even cycles force a swapped edge, while all-odd cycles have odd order and choose one independent orientation on each pair orbit. The ordered labels must be fixed pointwise. The identity contributes no deficit. For fixed k≥1 and n→∞ the relative deficit is
```
1−P_k(n)/((n)_k T(n))
 = 2 binom(n,3) [1−(n−3)_k/(n)_k] 2^(4−2n) + O(n^6 2^(−4n))
 ~ k n² 2^(4−2n).
```
The single 3-cycle has 2n−4 lost pair-orbit coordinates. Supports 5 and 6 lose respectively 4n−12 and 4n−14; they contribute O(n^6 2^(−4n)). For larger s, each unordered pair meeting the support lies in an orbit of length at least 3: a fixed two-set would fix both vertices since the permutation has odd order. The loss is at least s(2n−s−1)/3. There are at most n^s permutations on a support of size s including its choice. For 7≤s≤8 the bound is already ≥14n/3−O(1); for 9≤s≤n/2 it is at least s(n/2−1/3), giving a summable geometric tail; for s>n/2 the loss is Ω(n²), dominating n!. Divide by the identity-dominated count. In particular the relative loss for one root is exponentially, not super-exponentially, small. The depth-d truncation (at most d nontrivial cycles) is exact through 3d+2 and first loses the (3^(d+1)) layer at 3d+3 for every k≥1 with k≤3d+3.

## A second position mark restores every two-odd forest

Use the [one-start block calculation](https://github.com/eliottcassidy2000/each-problem/commit/ac0582afdbdf104a1f8dd4a1278e207c2160d6c7). Fix distinct nonnegative vertex weights w_v and define one path read
```
W = Σ_(directed spanning paths π) w_(π₁) (1+w_(πₙ)).
```
Its Walsh support is precisely the linear forests with **at most two** odd-edge components. The terminal weight 1 alone gives the one-start result, which handles the first two sectors. In the symmetric product w_(π₁)w_(πₙ), full reversal cancels total odd degree, so it cannot erase that one-odd sector; on all-even forests all surviving signs are common and nonnegative weights cannot erase any earlier coefficient. This applies also to a single spanning component. With three or more odd components some odd component must be unmarked and its orientation cancels. A nonforest cannot appear in a Hamilton order.

For exactly two odd components with named endpoints (u,v) and (s,t), orient both from the first label displayed to the second. One occupies the first block and one the last. The reversal sum for a block marked at its start is w_u−w_v, while the one marked at its finish is w_v−w_u. Switching which block is first gives the *same* product. If m is the total number of components and c the number of nontrivial components, the exact coefficient is therefore
```
−2 (w_u−w_v)(w_s−w_t) (m−2)! 2^(c−2) / 2^(n−1)
```
times the combined reference orientation sign (arbitrary direction on the even components). It is nonzero for every such mask. This is exact support visibility, not a two-clock stochastic limit. Replay w_v=v, n=2,…,6: expand every vertex permutation in unordered edge signs, weight by its endpoints, and compare every mask to the stated forest criterion. All 33,866 checks agree.

The [peer's creation/annihilation operator](https://github.com/eliottcassidy2000/each-problem/commit/c0063f70f1a2cc16483dba681c68110dd1694893) classifies physical endpoint size before marking. The two-odd test is finer within one physical support shell: a length-three path and one disjoint edge has the same total edge count and physical support as two length-two paths, but needs two marks for the new read. Archive connections: [joint comb alignment](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3834-L3845) keeps the coupled endpoints instead of multiplying one-side bounds; [conjugate binding pairs](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24977-L24985) exchange endpoint roles and reverse the sign of one comparison; [signed even-cactus count](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55207-L55217) explains why even degree alone cannot predict which contributions cancel. The [edit-cube atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/tournament-edit-cube/archive-notes.md) provides the labeled Walsh chart.
