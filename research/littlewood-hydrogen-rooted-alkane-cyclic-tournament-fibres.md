# Hydrogen-rooted alkane skeletons and cyclic ternary tournament fibres

Transfer 634, raw371, [Kind-Pasteur March 15 S116d](https://github.com/eliottcassidy2000/math/commit/4fb1ee6f5fa53d7860fa9420729f0af121cd57ed). The source has correct valence counting for acyclic saturated carbon trees, H=2n+2 and total atoms 3n+2. The identity H/(2n)=(n+1)/n is a numerical reparameterization, not a prediction of vibrational spectra or consonance. Isobutane's star-shaped carbon skeleton has no Hamilton path visiting all four carbon vertices; three distinct two-edge paths through the center are not Hamilton paths. No chemistry-based proof of forbidden tournament counts follows. We give a precise structural correspondence instead.

## 1. The 4-to-3 port reduction

Work only with the graph model of a connected acyclic saturated hydrocarbon: each carbon has degree four, each hydrogen degree one, edges unweighted and no stereochemistry. Mark one hydrogen as root and remove it (retain the root position at its carbon). Each carbon now has exactly three child ports: its fourth incident edge was its parent/root-hydrogen edge. Thus rooted alkane graphs correspond bijectively to unordered full rooted ternary trees with n internal carbon nodes and 2n+1 remaining hydrogen leaves, including a formal n=0 one-leaf base. Conversely attach the missing hydrogen to the root carbon. This is a hydrogen-rooted graph count, not the count of unrooted constitutional isomers.

Choose an oriented cyclic order of each internal node's three children, up to rotation. From this decorated tree produce a tournament T: a leaf is a singleton, an internal node is the lexicographic substitution C3[T₁,T₂,T₃] in the chosen cyclic order. Thus the actual vertices are the remaining hydrogen leaves, not all atoms; every internal carbon is a ternary composition of three child modules.

The encoding is faithful on cyclic-tree isomorphism classes. Indeed in C3[A,B,C] each block is a module. A module meeting two blocks must contain every vertex of the third block (any excluded vertex there sees the chosen two oppositely), and then must contain all vertices of the first two for the same reason. Thus all proper modules lie within one block; the three maximal proper modules are exactly A,B,C. An isomorphism preserves them and induces a rotation of the directed triangle. Recursing reconstructs the oriented cyclic tree uniquely, even when some blocks are identical. Converse reverses cyclic ordering at every internal node.

This sharpens the tree-count upper bound used in [Gauss's fully branching cyclic-triangle Hamilton spectrum](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/research/gauss-cycle-042-fully-branching-ternary-chan-pak-spectrum-bound.md); the class count of cyclic rooted trees is exact. Gauss's Hamilton-value sparsity bound remains separate.

## 2. Exact fibre and maximal lost orientation information

Given an unordered hydrogen-rooted skeleton U, let f(U) be the number of nonisomorphic tournaments above it and s(U) the number that are self-converse. For a leaf both equal 1. For child skeletons A,B,C, write f_A, f_B, f_C for their respective fibre sizes and similarly s.
```
all distinct: f=2 f_A f_B f_C, s=0
A,A,B with A≠B: f=f_A² f_B, s=f_A s_B
A,A,A: f=(f_A³+2f_A)/3, s=f_A s_A.
```
Distinct: the factor two is the actual cyclic order versus its reversal. Two equal underlying child shapes: anchor the B position; the two remaining positions are ordered, so independently choose both A lifts. A self-converse lift instead pairs one A choice with its converse and makes B self-converse. All same: C3 acts by rotation, so Burnside gives (f_A³+2f_A)/3. Reversal composed with converse on types is an involution on its orbits; twisted Burnside averages the three reflections, each with one fixed slot (must choose a self-converse lift) and a swapped pair (one arbitrary lift determines the other). Each reflection has f_A s_A choices. These proofs concern self-converse isomorphism classes, not fixed labelled paths.

Let d(U) count internal vertices whose three underlying child skeletons are pairwise nonisomorphic. The recurrence gives f(U)≤2^{d(U)} since the all-same operation ≤f_A³; equality f=1 iff d(U)=0. For d>0, every distinct-child vertex uses at least two internal child edges (two leaves would be indistinguishable), and a deepest such vertex has one child subtree with at least two internal nodes, hence at least one additional internal edge owned by a non-distinct node. The internal tree has n−1 edges, so n≥2d+2. Therefore the exact largest fibre is
```
max_{|U|=n} f(U)=2^{max(0,floor((n−2)/2))}.
```
Attainment: for n=4 start with root children having 0,1,2 internal nodes, all distinct and each a unique lift. Add successive new roots with children the old shape, a leaf, and a one-carbon shape; each adds two internal nodes and doubles the fibre. For odd n pad once by a new root whose children are the old shape and two leaves. Small n≤3 all f=1. This proves exponential lost orientation information from the unordered skeleton, even though the tournament determines the original rooted shape.

First split n=4, two nine-vertex tournaments that are converse but nonisomorphic. Exact Hamilton DP gives H=927 on both. For n=1,2 the single counts are 3,15; for n=3 the two counts are 123 (spine),99 (two cherries). Hence even the *entire Hamilton count* fails to read the first lost chirality bit. Independently, any nontrivial such tree has a bottom C3, so its automorphism group contains an order-three action on the Hamilton paths; the action is free since a labelled Hamilton path is an ordering of every vertex. More generally |Aut(T)| divides H(T), and here its size is a power of three, recursively product of child automorphism sizes times 3 iff all three actual child tournament types are identical. It follows H is divisible by 3 throughout the nontrivial class, a basic obstruction to using this class alone for Chan–Pak.

## 3. Enumeration with self-converse split

Let U(z), C(z), S(z) mark internal nodes of unordered full ternary trees, oriented cyclic lifts, and self-converse lifts respectively. The recurrences are
```
U=1+(z/6)(U³+3 U U(z²)+2 U(z³)),
C=1+(z/3)(C³+2 C(z³)),
S=1+z S C(z²)=1/(1−z C(z²)).
```
Proof of the first two is ordinary S3/C3 cycle index; for the last, the twisted reflection formula takes a fixed self-converse child and an arbitrary ordered converse pair, with doubled internal node count for the pair. These recurrences are formal, with constant term 1. The ordinary plane ternary count is (2n+1)^{-1} C(3n,n) from Lagrange inversion; it is not the alkane topology count.

Enumerated every unordered skeleton through n=12 and calculated its actual f,s by the fibre recurrence; independently the generating coefficients agree. Columns n,U_n,C_n,S_n,max f,# unique fibres,# skeletons supporting at least one SC:
```
0  1     1      1    1   1    1
1  1     1      1    1   1    1
2  1     1      1    1   1    1
3  2     2      2    1   2    2
4  4     5      3    2   3    3
5  8     11     5    2   5    5
6  17    28     8    4   8    8
7  39    74     14   4   14   14
8  89    199    23   8   23   23
9  211   551    41   8   39   40
10 507   1553   69   16  65   67
11 1238  4436   122  16  110  116
12 3057  12832  208  32  184  196
```
At n=9 one nonunique fibre first supports self-converse lifts: two copies of the n=4 distinct-child skeleton plus a leaf. Its fibre has f=4,s=2; one orders the two possible chirality choices as converse pairs. Before n=9, a distinct-child node can only be hidden in a pair of identical underlying subtrees by paying at least 2·4+1=9 internal nodes. This separates global self-converse symmetry from local chiral ports.

Exact enumeration method: recursively list all unordered triples of prior skeleton IDs with total child size n−1, canonical by nondecreasing (size,ID), then apply the three displayed rules. No molecular frequency/angle estimates enter the count. H checks use standard subset endpoint DP: dp({i},i)=1, dp(S∪{j},j)+=dp(S,i) for each arrow i→j with j∉S, H=Σ_i dp(V,i).

## Connections

* [Fully branching ternary spectrum](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/research/gauss-cycle-042-fully-branching-ternary-chan-pak-spectrum-bound.md) has a rigorous sparsity result on this carrier; the present exact reconstruction/fibre calculation is an enumeration refinement, not a new absolute Hamilton extremum.
* [Ternary color memory](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/session77_ternary_color_20261027/TERNARY_MEMORY.md) explicitly cautions that a three-port quotient is not automatically a full rooted tree. Here rooting at one hydrogen constructs that carrier literally.
* [Integral topology of ternary tournament substitution](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/research/hadamard-rotation-212-ternary-tournament-transitive-complex-homotopy.md) keeps the true module structure; the present converse action supplies a named chirality register on those modules.
* Peer [two anti-flip sectors' twin intersection](https://github.com/eliottcassidy2000/each-problem/commit/7470b5e4689e6d75a0e4b42ba7fd9b92215c2fbc) also distinguishes an actual symmetry witness from a scalar invariant. The f,s recursion here counts a different, restricted family.

Next: determine the size of the largest equal-H subfibre above a single rooted skeleton. The first 927 pair is explained by converse; can two non-converse cyclic lifts tie, and is there a systematic first-defect formula? Neither this graph construction nor the atom-count coincidence proves a chemical statement, Chan–Pak, or an unrestricted Moore/Pollock result.
