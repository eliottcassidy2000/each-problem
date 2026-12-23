# opus 2026-11-07 S85: exact cover-nerve obstruction of relative odd-cycle colors

[Archived THM-4892](https://github.com/eliottcassidy2000/math/blob/2a3f0dae2cc7cb851786a5d7f357d3eb7f1cdc66/01-canon/theorems/THM-4892-tournament-sites-plus-construction.md) identifies the relative color-swap torsor on the strong-component site and notes that the projective packing presheaf Q is not separated. We extend it to arbitrary overlapping patch covers while retaining the true uncolored packing. The obstruction is exactly the first binary cohomology of the nerve of *cycle labels*, not merely the connectedness of the vertex-overlap graph.

## Theorem

Fix a tournament and a nonempty packing P of p pairwise vertex-disjoint directed odd cycles. Let patches S_i cover every cycle of P in the sense that each cycle is contained in at least one S_i. Ignore patches containing no full cycle of P. Put P_i={cycles of P contained in S_i}. Define the nerve N of these finite sets: a collection of patches forms a simplex iff they share at least one full cycle label. Let c be its number of connected components and b=dim H¹(N;F₂).

For each patch, assign a local coloring of P_i by two colors, modulo simultaneous complement in that patch. Compatibility means the two classes agree on all overlaps P_i∩P_j.

Then:
1. The space of compatible local families is a binary vector space of dimension p-c+b.
2. The globally liftable families form a subspace of dimension p-c, hence precisely fraction 2^(-b) of the matching families lift to a single global coloring.
3. Each liftable family has exactly 2^(c-1) global coloring classes (global swap quotiented). This is the relative-color torsor of the archive when the patch cover is disjoint.
4. The quotient of compatible families by globally liftable families is naturally H¹(N;F₂). Exactly b independent binary-linear holonomy checks are needed and sufficient to distinguish liftability in this matching space.

Every finite nonempty abstract simplicial complex is realized as such a nerve by a tournament with an actual covering family in the archive's strong-component topology. In particular the separation defect c-1 and the gluing defect b are genuinely independent parameters.

This is a fixed-uncolored-packing result. It does not give global sections of an arbitrary family of local packings where the uncolored cycles themselves can disagree, nor does it equate the projective quotient with actual Hamiltonian paths.

## Proof

Choose a representative bit-coloring f_i on every P_i for a compatible family. If patches i,j share a full cycle, their two colorings differ by a constant t_ij in F₂ on the whole intersection. It is uniquely determined because the intersection is nonempty. For every nerve triangle, evaluating on one cycle common to three patches gives t_ij+t_jk+t_ki=0. Thus t is a 1-cocycle. Changing representatives by patch flips h_i changes it by the coboundary h_i+h_j. The class in H¹(N;F₂) is canonical.

If the cocycle class is zero, choose patch flips killing all differences. The changed representatives then glue to a common bit on each cycle of P. Conversely any global coloring yields zero class, so the image of the global coloring map is exactly the obstruction's kernel.

Surjectivity onto all cohomology classes: given any cocycle t, for each individual cycle x choose one patch i_x containing it. For each patch containing x set f_i(x)=t_(i_x,i), with diagonal zero. All patches containing x form a full simplex, so the triangle relation implies f_i(x)+f_j(x)=t_ij. Doing this separately for every x gives an actual compatible local family with obstruction t. There are no cross-cycle restrictions; all local cycles come from the declared fixed packing.

The p cycle labels split among the c connected components of the nerve. A global coloring restricts to the zero local classes precisely if it is constant on each patch, i.e. constant on every such component. Thus the kernel on global colorings modulo one global flip has dimension c-1 and the liftable image has dimension (p-1)-(c-1)=p-c. Surjectivity of the obstruction then gives the claimed matching dimension and fraction. Linear tests must have rank at least b on the obstruction quotient and a basis of b tests suffices.

For realization take any finite simplicial complex K with at least one vertex, one triangle SCC per maximal face F of K, and form the ordinal join of all these C3 tournaments. Let P consist of the unique directed triangle in each component. The patch for vertex i of K contains exactly the triangle SCCs corresponding to maximal faces containing i. These patches cover all strong components, so their downward-closed sieve covers in J_ss. Their full-cycle nerve is precisely K. This proves realization of arbitrary c,b (and all higher nerve structure). Empty necessary cases can be handled separately with the unique empty coloring. QED.

## Example, sharp read budget

Take three disjoint cyclic triangles indexed a,b,c in an ordinal join. Patches are {a,b},{b,c},{c,a} in cycle-label notation. Each local projective coloring is one parity bit; every combination is pairwise compatible, because overlaps are singleton cycles. The nerve is a triangle with no 2-face. Hence c=1,b=1, eight matching families, only four globally liftable; the one obstruction is XOR of the three local parity bits. This is an actual nine-vertex tournament and strong-component cover, not a metaphorical pentagon. If one patch contains all three cycles, the common full-intersection nerve forces the missing parity relation automatically.

The archive's two-component relative-color torsor occurs on a disjoint two-patch cover (b=0,c=2). Combining a disconnected copy of the three-patch example gives independent gluing and separation defects.

## Verification

An independent GF2 linear rank census enumerated every family of distinct nonempty patches on p<=4 cycle labels with union all labels (32,412 covers). Build local color variables f_i(x); impose equations f_i(x)+f_j(x)=f_i(y)+f_j(y) for all shared x,y. Subtract one independent gauge dimension per nonempty patch. Compute b as |E|-|V|+c minus the rank of the triangle-boundary matrix. All 32,412 dimensions agreed with p-c+b. 5,512 covers had b>0.

The finite algorithm is: enumerate all families of subsets; form the overlap graph with nonempty intersections and triangle list with nonempty triple intersection; binary-eliminate incidence vectors and the compatibility equations. This checks the linear dimension identity independently of the cocycle construction.

## Three historical bridges

- S85's strong-component sheafification recovers one local swap bit per component; the extension identifies exactly the additional loop consistency needed for a specified overlapping cover.
- Mac Lane pentagon coherence and the prior trilinear gauge hidden sign: here a concrete ordinary first cohomology class is an obstruction already at a three-patch loop. Higher associator obstructions are not asserted equivalent.
- The Gilbreath Young-staircase cover and prior triangular nonoverlap restriction: disjoint supports have no loop obstruction, while overlapping support patches can create a cyclic constraint unseen in individual local matches. No Gilbreath boundary theorem follows.
- Latest Fermat multiway path-splice uses precedence acyclicity, while this receiver uses scalar sheet holonomy, closer to the 5878 signed Laplacian detector. Neither is a proof of the other, but both make the actual named intersections indispensable.

Chan-Pak remains open.
