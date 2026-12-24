# Full fixed-apex tape character and sharp 2k-bit mixed-interaction support

Archive pass 170, [S245](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session245_physical_spectrum_20261110/forest/PROOF.md). The source proved a square-free annihilator for each individual letter. We extend to every noncommuting word, and identify exactly which highest-order orientation interactions can occur in the scalar Hamilton count.

## 1. Character cannot distinguish ANY equal-length tape words

For k fixed apexes, each root permutation block has k nonfinal three-state gaps and one two-state final gap. Its letter A_a is the sum of local gap assignment maps E_(a,g). Each local factor is rank-one idempotent: on the occupied states it maps both to the same occupied status, and on the empty state it either maps to that status or zero.

More importantly the local flag is independent of the letter. In a three-state gap, take
    0⊂span(e1−e2)⊂span(e1,e2)⊂span(e0,e1,e2).
Each E kills the difference, acts by 1 on the occupied quotient, and acts by 0 on the full/occupied quotient. The final gap has the flag 0⊂span(e2)⊂span(e0,e2), with diagonal 1,0. Tensor these flags in a common ordered basis. Every A_a is triangular simultaneously, with the same diagonal: on each tensor basis element the diagonal is the number of local 1-entries. The eigenspace multiplicities of the single letter are therefore exactly
    m_j = [z^j](2+z)^k(1+z)
in each block, and k! m_j in the entire transfer. In particular all k+2 eigenvalues occur in the full state space, even if some disappear under scalar projection.

For any nonempty word w of length l, the *entire characteristic polynomial* of its transfer is
    prod_(j=0)^(k+1) (X−j^l)^(k! m_j).
No order or letter information survives in the characteristic data, even though terminal H generally differs. This does not assert diagonalizability of mixed words. Local E for different letters in the same gap have product equal to the rank-one map with first letter's eligibility functional and last letter's occupied vector: an exact rectangular-band product on nonempty words. All noncommutativity therefore lives in the off-diagonal flag.

## 2. Exact Boolean degree and top support of the observed Hamilton count

Let chain size m≥k+1, fixed transitive, and let x_(i,r) be the independent binary orientation variable, equal 1 iff chain vertex i beats apex r. The apex internal tournament is arbitrary but fixed. Regard H as its unique multilinear polynomial over Q in km Boolean variables.

Every ordered vertex permutation contributes one product of its required arc indicators (x or 1−x for mixed arcs, constants otherwise). Every apex can have at most two incident chain edges in a Hamilton path. Hence degree≤2k, and all mixed finite differences of order>2k vanish, including under arbitrary fixed assignments of the other variables.

**Exact top-degree support.** For a set F of 2k distinct mixed edges, its coefficient is nonzero iff the undirected bipartite graph F has every apex degree2, every chain vertex degree≤2, and no cycles. In other words F is a disjoint union of alternating paths, each starting/ending at a chain vertex, covering all apexes. Let ell be its number of nontrivial components.

Necessity: only full 2k-mixed-edge paths can contribute to this monomial. They must contain all chosen edges, no apex-apex edge or further mixed edge. Each apex is internal, degree2; every chain vertex degree≤2; the forced adjacency subgraph of a Hamilton path cannot contain a cycle. Moreover coefficient sign is exactly (−1)^k for every such contribution, since every apex has one outgoing edge to a chain vertex (factor 1−x) and one incoming (factor x). There is no cancellation.

Sufficiency: regard each forced alternating path as one reversible block. Orient it so the first leaf label is the larger endpoint and the last is the smaller. Treat each unused chain vertex as a singleton block. Order all blocks by their last leaf label. The preceding last label is strictly smaller than the next last label, hence than the next first label. Therefore every interblock connecting arc follows the transitive chain order. This constructs a contributing Hamilton permutation with exactly F as mixed adjacency. The monomial coefficient is nonzero with sign (−1)^k. It is independent of the internal apex orientation.

More explicitly, its absolute value is a sum over the ell! block orders and 2^ell block orientations. For each, impose increasing chain connections across occupied blocks; assign unused leaves to every eligible gap before/between/after blocks, each gap filled increasingly. An unused leaf is eligible precisely when it lies strictly between the bordering endpoint labels (unbounded at either end). The number of assignments is the product, over unused leaves, of the number of eligible gaps (count 0 if adjacent bordering endpoint labels are out of order even when no leaf is assigned). Summation gives the exact magnitude. This keeps the physical block topology, not merely the number of leaves.

## 3. Closed count of all highest-order terms

Each ell-component alternating path forest uses k+ell chain vertices. Arrange the k distinct apex labels in a list, split into ell nonempty consecutive groups, then fill k+ell chain slots with distinct labels. Divide by ell! for component order and 2^ell for independently reversing path descriptions. Consequently the exact number of nonzero 2k-degree coefficients is

    sum_(ell=1)^min(k,m−k) k! binom(k−1,ell−1) (m)_(k+ell)/(2^ell ell!).

The sum is positive for m≥k+1; thus the degree is sharply 2k. For m=k+1, every such monomial is a full alternating Hamilton path and has coefficient 2(−1)^k, with exactly k!(k+1)!/2 terms. For m=2k, selecting adjacent disjoint pairs of chain labels and one apex between each gives coefficient (−2)^k: interblock order forced increasing and each pair independently reversible. Over F2 H is identically odd as usual; the nonzero coefficient claims are in characteristic zero and retain integral differences before reduction.

These facts give an exact polynomial observation budget: all H of a fixed apex/chain structure are recoverable from input assignments of Hamming weight≤2k by subset Möbius inversion. The top layer needs only the specified forest supports (other top terms are identically zero), and only degree2k is sufficient in general. This is forward observation/transport, not a polynomial-time inverse for a prescribed H target.

## Controls
Exact subset DP on literal tournaments followed by full Boolean Möbius transform: 74,084 labelled orientation evaluations over k=1,m=2,5; k=2,m=3,4; k=3,m=4,5 at two apex orientations. Every coefficient above 2k vanished; all degree-2k supports and signs matched forest rule (counts 1,10,6,30,72,72,540,540). The finite tests are independent of the path-proof.

## Cross-session bridges
- [Lithium hydride/ring chirality Cayley analogy](https://github.com/eliottcassidy2000/math/commit/6ccb68dcea6b30126e647831573e01824e3fa622): the prior chemistry metaphor distinguished linear chains, rings and reversal. Here the exact mathematical selection rule is alternating forest allowed/cycle forbidden; no claim that chemical bonds are tournament arcs.
- [Kernel-pure residue-liar family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1667-from-kind-pasteur-2026-07-04-kps-2026-07-04-s4-residue-lia.md): all-order residue tables replace unbounded census. The analogous fixed-k finite-difference order gives a uniform symbolic H reader.
- [23/25 rung spread census and carried-constant repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2521-from-boxeph-2026-07-19-boxeph-s132-2325-rungs-kill.md): high-order compatibility needs the complete named support, with explicit finite census scope. Here degree budget alone is insufficient to know top supports; exact forest topology completes it.
- Peer [Gauss S173 physical erased-address decoder](https://github.com/eliottcassidy2000/each-problem/commit/8045d482c9cc170d77b86961bcaceddceb85b04d): Reed–Muller structure gives marked-bit recovery in that construction; here every fixed-apex scalar is itself a degree-2k Boolean polynomial with explicit highest-grade supports. They are distinct code models.

Chan–Pak remains open. This theorem identifies exact mixed interaction content, not all scalar targets.
