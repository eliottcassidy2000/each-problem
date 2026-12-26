# Every Hamilton/triangle CRT cell occurs at each sufficiently large strong order

Transfer 731/5413, Kind-Pasteur S116n4 ([source](https://github.com/eliottcassidy2000/math/commit/b5b5f63552ceade2a0f34e074b8820fb157d8f6c)). The old cuboid-floor argument tries to characterize the integer Hamilton-count holes 7 and 21 by H mod 42 and a purported mismatch with directed-triangle count mod 3. It silently replaces a graded odd-cycle-packing quantity by (H−1)/2, which is not the actual triangle count. Here is a strong all-order obstruction to *any* such modular sieve.

**Theorem.** For every N≥34, every odd residue h mod 42 and every residue c mod 21 occur simultaneously as H(T), c3(T) on a strongly connected labeled tournament of order exactly N. This addresses modular reachability only. It does not realize H=7 or H=21 themselves, or settle the Chan–Pak spectrum.

## 1. A two-slot wrapper with a variable transitive shore

For a nonempty tournament A put H(A) = Hamilton path count and Q(A) = ordered two-path cover count allowing empty slots. Both multiply under ordinal join, as already established in the [ordinal reagents archive](https://github.com/eliottcassidy2000/math/blob/63a6ea27508ae3fd3d2051748c5079fb669fbdd1/05-knowledge/results/chanpak_fork_curvature_20261123/ORDINAL-REAGENTS.md). The directed-triangle count adds under ordinal joins.

For interior A of order n and transitive r-vertex shore X, wrap cyclically X→A→z→X, where z is a singleton. It is strongly connected. A Hamilton path avoiding z→X must start in X, traverse A, end at z, and contributes H(A). A path using z→X splits X into a first slot (possibly empty) and a nonempty second slot. There are 2^r−1 ways to split X. The A slots may both be arbitrary complementary subsets, except that when the first X slot is nonempty the first A slot must be nonempty to connect it to z. Thus the return-using part is (2^r−1)Q(A)−(2^r−2)H(A). In total,

    H(W_r(A))=(3−2^r)H(A)+(2^r−1)Q(A),
    c3(W_r(A))=rn+c3(A).

The latter follows since all new cyclic triples choose one vertex in each cyclic shore. The old r=1 wrapper is the [Fermat orbit transfer](https://github.com/eliottcassidy2000/each-problem/commit/e252247933c87fd57d765bc3fcca5caa6cf2e155); r=2 gives the important alternative −H+3Q, avoiding a forced mod-3 zero that can occur with r=1.

## 2. Normalized unit group and a three-core basis

Modulo 21, normalize an interior core of size s by (a,b,c)=(H,Q·2^(−s),c3). Ordinal joining multiplies a,b and adds c; appending a singleton is exactly the identity in these normalized coordinates while increasing size. The following unit stock (mask in lexicographic arc pairs, bit 1 i→j) has a=b mod 3:

- 4 | 4 | 5 | 32 | 2 | 5 | 2
- 5 | 12 | 11 | 100 | 4 | 11 | 11
- 5 | 41 | 13 | 104 | 4 | 13 | 19
- 6 | 20 | 19 | 256 | 5 | 19 | 4
- 6 | 24 | 23 | 296 | 6 | 2 | 2
- 6 | 81 | 23 | 272 | 5 | 2 | 20
- 6 | 89 | 25 | 304 | 6 | 4 | 10
- 6 | 144 | 37 | 352 | 6 | 16 | 16
- 6 | 146 | 31 | 328 | 6 | 10 | 13
- 6 | 148 | 37 | 376 | 7 | 16 | 19
- 6 | 153 | 29 | 320 | 6 | 8 | 5
- 6 | 280 | 41 | 416 | 8 | 20 | 17
- 6 | 344 | 43 | 424 | 8 | 1 | 4

Columns are size | mask | H | Q | c3 | a | b.

They generate precisely G={(a,b,c): a,b units mod21, a=b mod3, c∈Z/21}, of order 12²·21/2=1512. In fact three cores suffice: masks 4 at order4, 41 at order5, and 20 at order6, normalized triples (5,2,2),(13,19,4),(19,4,5). To prove generation, use the common sign mod3, discrete logs base3 mod7 of a and b, and c. Then G≃C2×C6×C6×C21. Their 2-primary coordinate rows are (1,1,0),(0,1,1),(0,1,0), of full rank. Their 3-primary rows (log a mod3, log b mod3,c mod3) are (2,2,2),(0,2,1),(2,1,2), of full rank mod3. Their c entries generate mod7. By the primary decomposition of finite abelian groups they generate the whole group. In a finite group positive powers also allow inverses.

Fix any actual interior size n and a target modulo 21 for the eventual wrapped H. For a target nonzero mod3 use only unit cores. Then W2 gives

    H = −a + 3·2^n b (mod21),  c3 = 2n+c (mod21).

Its mod-3 component is −a, so either nonzero label can be chosen by the common sign. Its mod-7 component is the sum of two independently variable nonzero residues, since a,b modulo7 are independent; all seven residues are obtainable (the two nonzero summands can be selected to avoid zero in either coordinate). The additive c is separately arbitrary. For target zero mod3 insert one additional directed triangle (H=3,Q=12,size3,c3=1, normalized b=12). The two mod-7 factors remain nonzero, so the same argument applies, now with c3=2n+c+1 and H=−3a+3·2^n·12b. Thus every requested CRT pair is possible once the fixed n admits padding. Redei parity identifies H mod21 with the corresponding odd H mod42. This group proof already gives a uniform finite threshold; next we locate a smaller certified one.

## 3. Finite shortest-cost certificate for N≥34

Use the 13 unit stock entries above, plus singleton padding and optionally one directed triangle. Weighted group walks give the least number of vertices needed for every normalized state. Starting at (1,1,0), a stock transition costs its size. All edges positive, so ordinary Dijkstra (or increasing integer-cost layers) is exact. The maximum distance of the 1512 states is 36. For each phase n mod6 (since 2 has order 6 mod21), each target (h,c_internal) choose the least distance among states yielding h by either previous formula and c_internal=c or c+1. The maximum selected distances and first fully covered n for each phase are:

- phase 0: max distance 31, first interior size 36, worst cells [[6,10],[9,12]]
- phase 1: max distance 31, first interior size 31, worst cells [[9,11]]
- phase 2: max distance 31, first interior size 32, worst cells [[12,12]]
- phase 3: max distance 31, first interior size 33, worst cells [[6,10],[9,12]]
- phase 4: max distance 31, first interior size 34, worst cells [[9,11]]
- phase 5: max distance 31, first interior size 35, worst cells [[12,12]]

Thus any n≥31 has every target, since all phase maxima are 31 and padding by individual singletons preserves normalized data. The wrapper has N=n+3, proving N≥34. The bound is not asserted minimal among all possible constructions. Recover a physical tournament by storing each shortest-walk predecessor, ordinal-joining those concrete masks and enough singletons, adding the triangle when selected, then wrapping. The target final triangle label is handled by subtracting 2n first.

Replay pseudocode (all residues mod21):

    dist[(1,1,0)] = 0
    for cost = 0,...,36:
        for (a,b,c) at this cost:
            for (s,_,_,_,d,u,v) in table:
                relax((a*u,b*v,c+d),cost+s)
    assert number of states == 1512
    for phase in range(6):
        reach = infinity[21][21]
        for (a,b,c),cost in dist:
            for t in [0,1]:
                h = -(3 if t else 1)*a + 3*2^phase*(12 if t else 1)*b
                C = c+t
                reach[h mod21][C mod21] = min(reach[h mod21][C mod21],cost+3*t)
        assert max(reach) == 31

The stock was obtained by enumerating all 33,867 labeled boards on sizes 1..6 and using endpoint subset DP for H(S); Q=Σ_S H(S)H(V−S). Every chosen stock was independently rechecked. The wrapper identity and triangle count were independently checked on all 1099 boards through n=5 for r=1,2,3 (3297 checks), plus 13 stock checks. Six phase tables cover 6·441=2646 normalized target cells. As small concrete counterexamples to the archive's residue/mismatch shortcut, wrap order4 mask4 with r=2 to get H=91≡7 mod42, c3=10; wrap order6 mask4 with r=1 to get H=133≡7 mod42, c3=8, a mismatch. Wrap order6 mask18 with r=1 to get H=231≡21 mod42, c3=10, another mismatch. These are actual strong boards, not proposed forbidden integers. All computations fit exact arithmetic.

## 4. What survives of the old arithmetic analogy

The odd-cycle-packing expansion counts *all odd cycles* and their disjoint packs. It is not the assertion H=1+2c3 or that (H−1)/2 is a required triangle count. The user's actual integer forbidden-value problem needs additional information beyond residues and the full directed-triangle count mod21; the theorem shows that even fixing every sufficiently large order and strong connectivity cannot rescue this particular sieve. It does not rule out exact nonmodular inequalities, named path-cover diagrams or further invariants.

Three archive connections:
- [Prime-lane strong port construction](https://github.com/eliottcassidy2000/math/blob/63a6ea27508ae3fd3d2051748c5079fb669fbdd1/05-knowledge/results/session185_proof_frontiers_20261104/prime_lanes/PROOF.md) keeps a physical return mark.
- [THM-4184 ordinal cocycle](https://github.com/eliottcassidy2000/math/blob/63a6ea27508ae3fd3d2051748c5079fb669fbdd1/01-canon/theorems/THM-4184-path-cover-parity-ordinal-cocycle-and-lollipop-positivity.md) supplies the associative path-cover transfer, with the normalization here killing the padding cost in the modular coordinates.
- [Joint digit histogram CRT](https://github.com/eliottcassidy2000/math/blob/63a6ea27508ae3fd3d2051748c5079fb669fbdd1/research/hardy-littlewood-simultaneous-square-cube-base-histogram-crt.md) separates actual independent coordinates from surviving torsion; here the common mod3 sign is the surviving relation.
- [Peer's score-based Bayes diagnostic](https://github.com/eliottcassidy2000/each-problem/commit/ff7327e485d585dff1ce9bd773bd8ec5f875ca31) also asks precisely what a scalar or score-only statistic can detect. No statistical "confidence" interpretation follows from these exact modular obstructions.

Open: whether the resulting joint modular coverage persists under prime (indecomposable) strong tournament constraints, or with simultaneous full alpha2 residue as well. The exact holes 7,21 and least additional hole question are separate.
