# Möbius ladder in the 30-edge grid minimizer

In the four-row, four-column finite #592 grid problem, the [30-edge result](https://github.com/eliottcassidy2000/each-problem/commit/0418fbede24781273e9fd2fd0228eebf3fad0e88) has an all-star equality class. Within that class there is only one ordinary graph up to isomorphism: the 12-vertex Möbius ladder on Z/12 (edges of steps ±1 and 6), with four star centers attached to the four residue classes modulo 4. Its full graph automorphism group is the dihedral group of order 24. The reported finite equality census that all minimizers are all-star is a separate input; this note classifies the all-star model structurally and extends it.

More generally let m≥4 rows, each with four vertices and an internal 3-leaf star. Require every two-row grid to meet an edge and count only boards with the pairwise minimum of three cross edges per row pair (so total 3m+3 binom(m,2)). The triangle-free boards in this model form a single isomorphism class; there are exactly 4^m·6^(m−1)·(m−1)! labeled boards, and their full automorphism group is dihedral of order 6m.

## The three leaves carry a translation label

The only internal nonedges in a star are the three pairs of leaves. To hit the 9 two-row grids using these nonedges, each cross leaf contact covers 4 grids. If a row pair has only three contacts, all three must be between leaves (two cover at most eight). They must form a perfect leaf matching: a missing leaf in one row would leave at most one contact at another leaf of that row, allowing an unhit grid using those two leaves and two leaves avoiding that contact in the other row.

Fix row 0 and normalize its m−1 leaf matchings to the identity by independent leaf relabelings in the other rows. By triangle-freeness, every other matching is a derangement of three points, hence a translation by +1 or −1 on F_3. Orient that row pair by which translation is +1. A triangle among rows not 0 lifts to a triangle precisely when the three gains in cyclic traversal sum to zero. For three signs ±1 this occurs exactly for coherently cyclic orientations. Thus the resulting quotient tournament on the m−1 rows is transitive. Conversely that condition rules out all lifted triangles, and no triangle can use a center. This gives one isomorphism type, with 4^m choices of centers, 6^(m−1) matchings from the first row, and (m−1)! transitive orders after normalization.

## Intrinsic dihedral action

Use row labels 0,…,m−1 in cyclic order, with gain g(i,j)=0 on pairs incident with 0, and g(i,j)=1 for 0<i<j (extend antisymmetrically). A leaf (i,x) is connected to (j,x+g(i,j)). An automorphism of the graph preserves centers by degree (3 versus m), and hence their leaf rows. Every leaf permutation is affine on F_3, and matching preservation forces its linear sign ε to be the same in every row. For a row permutation σ the translation coordinates b_i must satisfy
`b_j−b_i = g(σ(i),σ(j))−ε g(i,j).`
Oriented triangle gains equal +1 on increasing triples. Thus σ must preserve their cyclic order if ε=1 and reverse it if ε=−1. The row permutations form a subgroup of the usual dihedral group on m rows, and the kernel is the three global translations.

All these symmetries lift. A forward row rotation has a lift ρ with ε=1 and translations b_i+c, where b_0=b_(m−1)=0, b_i=1 for 1≤i≤m−2, and c is any global translation. Choose c so δ=m−2+m c is nonzero in F_3; this is always possible, including when 3 divides m. Then ρ^m is global translation by δ, so ρ is a regular cycle of length 3m on the leaves. The row reflection i↦−i with leaf coordinate x↦−x is an involution; conjugating ρ inverts it (their quotient is a global translation and checking leaf (0,0) makes that translation zero). Thus the full group is dihedral of order 6m.

At m=4 take c=0. In successive positions on the ρ-orbit from leaf (0,0), its three neighbors occur at steps 1,6,11. The leaves are the Möbius ladder, and row number is the orbit position mod 4. This all-depth statement keeps four columns fixed and assumes the all-star/pair-minimal model. It does not assert feasibility on an m×m board, nor resolve ordinal #592.
