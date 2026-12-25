# Transfer 615 — odd blue-line parity, class cuts and the converse-class clock

Source [KPS S77](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266), which proposes even blue-line weights based on pairing a GS tiling with its reflected transpose. On a GS tiling that reflection is already fixed, so it cannot provide a distinct partner. There is an exact alternative parity law; we explicitly distinguish the two conventions for counting an undirected blue line.

Let n≥3, C the set of GS pinned tilings and X their self-converse tournament isomorphism classes. Let β be bitwise complement of all nonspine pin coordinates. It preserves GS and is a fixed-point-free involution, since at least one pin exists. Define W_AB= #{t∈C : class(t)=A, class(βt)=B}; this counts directed departures from class A, not both orientations of an undirected line. Then W is symmetric by β, its diagonal entries are even by β's free pairing, and every row sum is the number of GS charts in A.

## The row sums are odd

For a self-converse tournament T, its automorphism group G has odd order: any nontrivial involution would interchange a pair of vertices and reverse their arc, impossible for an automorphism. The full group of auto/anti-automorphisms then has order 2|G|. Its involutions are anti-automorphisms and all are conjugate by G (Sylow conjugacy, and conjugation by one involution itself is trivial on that involution). Fix such θ. The operation sending a Hamilton path to its reversed θ-image is an involution, so its fixed paths have odd cardinality by Rédei. Every GS pinned chart in the class can be represented by a θ-fixed path, using conjugacy of the anti-involutions to align the reflection. Two such paths define the same chart iff they are related by the centralizer C_G(θ): a relabeling between the path labels conjugates their path-reversal reflection; thus for both fixed by θ it commutes with θ. That centralizer acts freely on paths and has odd order, so the number of GS charts in A is odd. This is also the [previous direct GS-count result](https://github.com/eliottcassidy2000/each-problem/commit/1c783f1ed6162cb615b9252b70b3bc3c4703b377).

## Exact blue-cut parity

Reducing W modulo two gives a symmetric zero-diagonal adjacency matrix whose row sums are all 1. Equivalently in the simple graph of odd directed-departure multiplicities every vertex has odd degree. For any subset Y of self-converse classes,
`Σ_(A∈Y, B∉Y) W_AB ≡ |Y| mod2.`
Indeed sum row parities over Y; diagonal terms are even and internal off-diagonal terms occur twice.

Consequences:
* Every class has an odd-weight blue line to a *different* class, in the departure convention. The archived universal evenness is false in this convention; if an undirected line weight counts both directed departures it is simply 2W_AB and is trivially even.
* Every component of the odd-weight graph has even order, and the number of self-converse isomorphism classes is even for every n≥3.
* For odd n, by the [named triangle-drift law](https://github.com/eliottcassidy2000/each-problem/commit/9fd768d99cd9d2994ea558bd5d221934587059e0), β switches triangle-count parity. The odd-weight graph is bipartite; in each of its components the two color classes have the same parity of their cardinalities. More generally entire components of the full blue graph have equal numbers of GS *charts* on the two sides because β pairs them, but not necessarily equal numbers of isomorphism classes.
* The binary adjacency has even rank, since it is alternating, and every radical vector has even Hamming weight: if Wx=0, then 1^Tx=(W1)^Tx=1^TWx=0.

These are cut and rank constraints, not a guarantee of a perfect matching in the odd-weight graph (odd degrees alone would allow a star on four vertices). They use the literal number of departures from a class, not two accidentally duplicated self-pair labels.

## Archive lenses
* [Triangular odd-gnomon bridge](https://github.com/eliottcassidy2000/math/commit/7e7fb287b5c67b3726d8445819b7f56e543982dd) suggests using parity of cuts rather than geometry-only reflection.
* [Mode-B line tower](https://github.com/eliottcassidy2000/math/commit/de4a51ac94084b91e93b854a06f379dd9e498e1e) retains the distinction between an equivariant line and its two directed departures.
* [Ranking and forbidden-count diagnostic](https://github.com/eliottcassidy2000/math/commit/2d6ddad7324ae78f7422d5b311dce27bbe40bf18) separates the class label from a numeric count.
The [GS erasure threshold](https://github.com/eliottcassidy2000/each-problem/commit/87881c22f32b40711c62f5f6b120724324e25583) deals with chart-level posterior uncertainty, whereas the present parity law is on the quotient by tournament isomorphism. No claim about Hamilton extremizers or unrestricted Chan–Pak.