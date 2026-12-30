# Transfer 471 — Klein S86: the literal square complex is a product-cover fiber group

Source [Klein S86, HYP-3832 and HYP-3833](https://github.com/eliottcassidy2000/math/commit/792c76dc788babf48a2a36fbb31bac2176bd23b9). This is the edge-cocycle operator, NOT the vertex-square parity operator computed in transfer 470. Both must retain the two named directions. In particular a coboundary obtained by differentiating any vertex assignment is automatically closed; this does not encode the independent flip-rank or lonely-runner assertion.

## Integral homology theorem

Let X be the left Cayley graph (G,A), A inverse-closed and generates G. Let Y be the right Cayley graph (H,B), B inverse-closed generating a finite subgroup H≤G of ODD order h. Use named horizontal and vertical edges, and the literal commuting squares. Then the left-right complex on vertex set G is exactly

$$Z=(X\times Y)/H$$

under the free diagonal action (g,y)→(gk,k⁻¹y), k∈H. The vertex identification is (g,y)↦gy. Horizontal edges become ag, vertical edges gb and a product square becomes (g,ag,gb,agb). The action is free on the graphs as topological spaces: right or left translations have no fixed vertices, and an inversion of an undirected edge would require an element of order two. Named parallel edges are retained in a quotient. This is why there are no hidden cell stabilizers for odd H.

Let a=b₁(X/H), b=b₁(Y/H). Both quotient graphs are connected, with

$$a=[G:H](|A|/2-1)+1,\qquad b=|B|/2.$$

The regular covering maps to X/H and Y/H give epimorphisms φ:F_a→H and ψ:F_b→H (choose coherent left deck actions). The product cover modulo the diagonal is the covering corresponding to the subgroup

$$P=\{(u,v)\in F_a\times F_b:\phi(u)=\psi(v)\}.$$

Hence π₁(Z)=P. Its projection onto F_a has kernel L=ker ψ, and splits because F_a is free: choose any lift in F_b of each free generator's image. Abelianization yields

$$H_1(Z,\mathbb Z)\cong \mathbb Z^a\oplus (L_{ab})_H.$$

The action on L_ab factors through H because conjugating by elements of L is trivial on L_ab and the chosen lifts surject to H. The homology five-term sequence for 1→L→F_b→H→1, using H₂(F_b)=0, is

$$0\longrightarrow H_2(H,\mathbb Z)\longrightarrow (L_{ab})_H\longrightarrow \mathbb Z^b\longrightarrow H_{ab}\longrightarrow0.$$

The image in Z^b is a full-rank free sublattice since H is finite, so the short exact sequence splits as abelian groups. Therefore

$$\boxed{H_1(Z,\mathbb Z)\cong \mathbb Z^{a+b}\oplus H_2(H,\mathbb Z).}$$

This reveals the actual Schur-multiplier torsion, rather than just a parity number. Over fields of characteristic prime to |H| the first Betti number is a+b. In arbitrary characteristic it has the additional dimension of H₂(H,Z)⊗k by universal coefficients; H₀ is free. Euler characteristic is N(1−|A|/2)(1−|B|/2), with N=|G|, and b₂=χ(Z)−1+b₁ over a field. Integral H₂ is free (kernel of the top cellular boundary).

## Exact PSL₂(7) complex and the 14→7 change

The original archive bank (|A|,|B|)=(3,2), H=C₇, has a=13,b=1. The six-left-involutions bank has a=49,b=1. The expanded three-involution bank of transfer 470, with H=C₇:C₃ and |B|=4, has a=5,b=2. In each case H₂(H,Z)=0: cyclic groups have zero Schur multiplier; for C₇:C₃ the homology spectral sequence of the extension has zero terms in total degree two (H₂(C₃,Z)=H₂(C₇,Z)=0 and H₁(C₃,Z/7)=0 because 3 is invertible on Z/7). Consequently the following Betti numbers hold in *every characteristic*, not only F₂:

|bank|vertices|edges|faces|rank d₁ over F₂|b₁|b₂|
|---|---:|---:|---:|---:|---:|---:|
|3×2, C7|168|420|252|239|14|13|
|6×2, C7|168|672|504|455|50|49|
|3×4, F21|168|588|504|414|7|90|

The actual 14→7 drop thus has a group-theoretic mechanism. The source's observation that nonzero H¹ blocks a raw square test for coboundaries is valid. But the bit Legendre of the (2,1) entry on a chosen SL₂ representative is not itself invariant under multiplication by −I (since −1 is a nonsquare mod 7); fixing a canonical representative gives an ordinary vertex bit, whose coboundary is closed tautologically. It does not distinguish tournament covering certificates.

## What additional 2-cells can and cannot kill

Attaching 2-cells to generate all vertical graph cycles of each right H-orbit kills the normal subgroup {1}×ker ψ in P: the vertical subgraph in each right orbit is a copy of Y, whose fundamental group is ker ψ. The resulting fundamental group is F_a. Analogously killing all horizontal graph cycles as well kills ker φ×ker ψ, giving the EXACT remaining fundamental group H. Its abelianization is H_ab. This can look acyclic over F₂ for odd H but still carry torsion integrally or in the prime dividing H_ab. In the archive H=C₇, both sets of fiber-cycle fills leave Z/7 in H₁. In the expanded H=C₇:C₃ they leave Z/3. Thus a Tanner augmentation that kills the fiber loops alone cannot be a universal integral coboundary certificate; mixed loops with nontrivial common deck image must also be handled. This explains why the vertex kernel and edge homology react differently to adding the order-three normalizer.

The new computation can be reproduced by constructing G and the matrices as in [transfer 470](https://github.com/eliottcassidy2000/each-problem/commit/000cff1a3f1670c5a74105243ac55f7591535374), then assigning distinct edge IDs to left vs right undirected edges. For each (g,a,b), take the XOR of four edges in its named square; deduplicate by the four-edge tuple, and Gaussian eliminate the resulting bit rows. The middle bank takes the first six lexicographically ordered involutions. The resulting rank is 455 (archive b1=50), while the expanded bank is 414. The integral proof above independently gives all three ranks.

## The distinct phase-measure obstruction

The source's purported localized moment m0 changes the quantity being measured. For every nonempty finite positive integer speed set, F(t)=min_v ||vt|| is piecewise linear with finitely many pieces on [0,1]. Each piece has a nonzero slope (a minimum of finitely many affine functions on the finite common partition, none with slope zero). Thus at M=max F the equality set is finite, and the time measure of {t:F(t)≥M} is zero. This holds even when M>0 and even when an observer-offset covering radius at one fixed phase cloud equals M. Multiplication by n on the archived residue grid q=n²−n+1 is a bijective reindexing because gcd(n,q)=1. It preserves grid averages; it cannot turn a zero time mass at the optimum into positive mass merely through localization. The observer-offset LP correctly certifies the radius of that one cloud, as established in transfer 470, but it is not the original time-measure moment LP and does not prove a universal Lonely Runner bound.
