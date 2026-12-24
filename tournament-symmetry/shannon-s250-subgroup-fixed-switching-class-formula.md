# S250: exact subgroup-fixed switching-class count

[Archive S250](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S250.md) counts ordinary tournament classes inside a switching packet using its affine stabilizer. Here count **labeled switching classes fixed by an entire specified permutation subgroup**, including noncyclic and nonfree actions. Credit the classical existence and unique-double-cover result [Babai–Cameron, Automorphisms and Enumeration of Switching Classes of Tournaments, Theorems 4.1 and 5.1, and cyclic enumeration §7](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v7i1r38). We do not claim the group classification or cyclic count as new. The general subgroup fixed-count derivation provides the next explicit input to stabilizer-resolved enumeration.

## Formula

Let G<=Sym(X), |X|=n>=2; b its number of vertex orbits, e its number of unordered-pair orbits, and h=dim_F2 Hom(G,C2). Write F(G) for the number of labeled switching classes C with G<=Aut(C), not the number of those whose full stabilizer equals G.

    F(G)=0 if a Sylow 2-subgroup is not cyclic/dihedral
                 or does not act semiregularly on X;
    F(G)=2^(e−b+1−h) otherwise.

Here the trivial 2-subgroup is allowed. This recovers Babai–Cameron's cyclic formula (the character dimension gives the familiar odd/even correction), but requires all unordered-pair orbits of a whole group. The exponent is nonnegative whenever existence holds.

## Proof via unique double cover and the residual diagonal gauge

Represent a labeled tournament by its skew sign matrix A; switch by conjugating with a diagonal ±1 matrix. A permutation in the stabilizer of its switching class lifts to a signed permutation preserving A. Kernel of projection on permutations is exactly {±I}, since diagonal preservation forces all signs equal. This group has exactly one involution, −I: any other signed involution must project to an involution swapping some pair; the two signs must multiply to −1 to preserve the corresponding skew entry, contradiction to squaring to I.

By Babai–Cameron Theorem 4.1 there is exactly one extension class of G by C2 with that unique-involution property when the Sylow condition holds. Fix its extension Gbar with central z. By their Theorem 5.1, the requisite action exists precisely when point stabilizers of G have odd order and the Sylow condition holds. Each preimage of a point stabilizer is the direct product of <z> and its canonical odd subgroup. Consequently each orbit of G on X has exactly the prescribed double-cover action: take the coset action of Gbar on the cosets of that odd subgroup. Choosing one lift of each point gives a signed permutation action rho of Gbar with rho(z)=−I. Conversely any action lifting the same specified G action and central extension is equivalent to this one by independent sign choices on the points. This follows from the orbit-wise coset description; the point stabilizer's odd lift is unique. Thus every fixed switching class has a representative invariant under this single fixed signed action, rather than under an unspecified cocycle.

For this fixed lift, assign ±1 independently to one skew entry per unordered-pair orbit of G and transport by signed permutation. The assignments are consistent. To see it directly, if a lifted pair stabilizer fixes each point individually, the two signs are equal: the base element has odd order, its odd-order lift fixes both chosen sheets, and the other lift differs by the central sign. If a base pair stabilizer swaps the endpoints, its square fixes a point and has odd order, so the element has order twice an odd integer. Its involution power swaps the pair and lifts with square −I. The product of the signs on the pair is therefore −1 for this involution and for the original exchanging element too (the power was odd). The skew reversal is exactly compensated. Every sign choice extends to a tournament preserving rho; there are 2^e such matrices.

When do two rho-invariant skew matrices belong to the same labeled switching class? Let A'=DAD for a diagonal sign vector D. For each g in G, D rho(g) D preserves A' and has the same unsigned permutation as rho(g). Because A' has complete off-diagonal support, these signed lifts differ by a scalar sign. Equivalently, for a character chi:G->±1,

    D(gx)=chi(g)D(x) for all x.

Conversely every such D conjugates the lift projectively and preserves the invariant matrix bank. The sign equation is soluble for every character: point stabilizers have odd order, so the character is trivial on them. Choose one initial sign per vertex orbit, then transport by chi. There are 2^b*2^h choices of D; dividing by the common sign gives 2^(b−1+h) distinct switches. They act freely on complete skew matrices, and each switching equivalence fiber in the invariant bank is exactly one such orbit. Thus F(G)=2^e/2^(b−1+h), as asserted.

## Free-action specializations and exact checks

For k regular orbits of a group of order g, n=kg. If t is the number of involutions, Burnside on unordered pairs gives

    e = [binom(n,2)+t*n/2]/g, b=k.

Only the identity and involutions fix unordered pairs in a free action. For an involution on 2m points this gives F=2^(m²−m), fraction 2^(-(m−1)²) of all labeled switching classes. For regular Klein four on 4 points F=2, for regular D8 on 8 points F=16, for regular S3 on 6 points F=8. The S3 action on one regular orbit and one 2-point orbit has e=7,b=2,h=1, so F=32. This illustrates that neither the group order nor the individual-generator fixed-class numbers alone suffice.

An independent GF(2) gauge solver verified 29 cases: cyclic orders 2,3,4,5,6,8 each with one/two/three regular orbits; dihedral orders 4,6,8,10,12 each with one/two regular orbits; and the mixed S3 action. The solver fixes vertex 0 to be a source, uses variables for all arcs not incident to 0, and requires equality of triple sign products on (0,i,j) and its images under each group generator. These are affine linear equations on the edge variables over F2, not an enumeration of all switches. Their affine solution dimension equals log2 F(G).

## A finite subgroup-enumeration consequence (not a fast formula)

Take I to be the involutions of S_n. Every switching class with even stabilizer is fixed by at least one member of I. Hence the exact labeled count is

    sum_(empty != S subset I) (-1)^(|S|+1) F(<S>).

The unlabeled count is exactly the same inclusion-exclusion with each summand replaced by (1/n!) sum_(g in S_n) F(<g,S>), by restricted Burnside on the invariant subset of classes with even stabilizer. Every term now has the explicit subgroup formula above. One may aggregate identical generated subgroups using the subgroup lattice; this is potentially enormous, not a polynomial-time enumeration or compact closed asymptotic. Babai–Cameron §7 gives simpler enumerations for certain n; we retain their priority and do not represent the standard inclusion-exclusion itself as a new deep classification.

## Three archive lenses

* [KPS March twin formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-548-from-kind-pasteur-2026-03-23-kind-pasteur-s20dr-universal.md): retaining exact automorphism orbit and stabilizer counts rather than identifying a twin probability with the whole switching census.
* [Opus June norm-seven field](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1013-from-opus-2026-06-06-opus-s699m-hadwigernelson-de.md): double-cover signs and the Eisenstein finite-color dictionary are different mechanisms, despite small group coincidences. Here the group lift and character quotient are literally specified.
* [Mac-mini S99 shadow correction](https://github.com/eliottcassidy2000/math/commit/0cc40a2f6aaeb5c5f9cd061b924f72a270c74378): individual tiles do not certify the union. Likewise all involution fixed sets must be combined with their intersections, computed from generated subgroups rather than a naive sum.

The older [Gauss abelian switching-bank argument](https://github.com/eliottcassidy2000/math/blob/0752fd5786e39d181970a07b2f35fbb2eda217a2/research/gauss-recaman-tower-history-rate-switching-banks-and-abelian-returns.md) already exploits the unique involution lift. The new fixed-subgroup quantitative register includes dihedral/nonfree actions and explicitly divides by the character gauge. Next: use the formula for pair intersections of fixed-point-free involutions to bound multiple-even-symmetry collisions asymptotically; scalar switching spectrum alone is insufficient. Not a Hamilton coverage or Hadwiger–Nelson proof.
