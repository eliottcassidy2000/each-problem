# C005: the mod-24 gap tetrahedron and its exact central spin lifts

Read owner-supplied transcript in full, lines 2001–2500, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The abstract question is whether the twin-gap tetrahedral encoding is intrinsic, and whether binary tetrahedral symmetry can be lifted from its eight prime-admissible residue classes. No empirical interpretation is inferred.

## 1. The maximal elementary-2 wheel and the 2/4/8 displacement tetrahedron

All units modulo m square to one iff m divides 24: any odd prime divisor p>=5 has more than two units mod p, whereas x^2=1 has at most two roots. A factor 9 fails on 4, and a factor 16 fails on 3. Conversely CRT for divisors of 24 proves sufficiency. Hence the cube G=(Z/24)^* is the maximal congruence wheel with every unit an involution. Write it additively as F2^3, with lambda its nonzero character mod 3 (lambda=1 for residue 2 mod 3).

For h=2,4,8 and any unit u with u+h a unit, the displacement d=(u+h)/u is exactly 1+hu mod 24. The complete physical starting-residue table is:

    h=2: 5->11, 11->23, 17->11, 23->23
    h=4: 1,7,13,19 -> 5
    h=8: 5,11,17,23 -> 17

Here the right side denotes the multiplicative displacement, not the ending residue. These displacements make the entire odd affine tetrahedron {5,11,17,23}. Moreover 11*23=5*17=13 mod 24, so the two twin types and the two other gap types form one of its three perfect matchings.

For every identity-preserving linear cube encoding G->F2^3 with lambda equal to the coordinate sum, there are exactly four odd displacement vectors. Three have weight 1 and one (111) has weight 3. Therefore precisely one named displacement is a maximal opposition. Every compatible encoding has total squared-coordinate tariff, with unit bit flips, of
    (h2,h4,h8) = (8,4,4), (4,12,4), or (4,4,12).
There are respectively 12,6,6 encodings: the stabilizer of lambda acts as the full S4 on the odd affine tetrahedron (faithful because it spans the ambient space; its order is 168/7=24), so each displacement occupies 111 six times. The smallest combined tariff is 16; giving the maximal opposition to h4 or h8 instead costs 20. The transcript's mixed one/three twin displacement is an admissible convention, not a forced feature of gap 2 alone. These statements concern residues, not simultaneous prime occurrence.

## 2. Classification of the central sign lifts

Consider every group extension 1->C2=<z>->E->G->1 with z central. Every lift x~ satisfies x~^2=z^q(x), independent of its choice of central sign. The commutator equals z^b(x,y), where b is alternating bilinear and q is quadratic with polar form b. Conversely, every such quadratic gives a central extension on F2^3 x F2 by choosing a bilinear cocycle whose diagonal is q. The six coefficients of q determine the extension with fixed kernel and quotient: choose lifts of a basis, then their three squares and three pair commutators determine the collected normal form and all products.

Impose the physical condition that **each of the four named odd displacements above lift to order four**, so q=1 on lambda=1. Put K=ker lambda and select x0 with lambda(x0)=1. Quadratic expansion gives
    1=q(x0+k)=1+q(k)+b(x0,k)
for k in K, so q restricted to K is linear, say ell, and b(x0,k)=ell(k). The entire q is then fixed by
    q(a x0+k)=a+(1+a)ell(k), a in F2.
Exactly four marked lifts are allowed (one per ell in K*).

If ell=0 the group is C4 x C2 x C2. Otherwise choose k with ell(k)=1 and choose the nonzero r in ker(ell|K). The lifts of x0 and k both square to z and their commutator is z. They generate Q8, with (x0+k) also having square z. The lift of r is central, squares to 1, and lies outside this quaternion subgroup. Thus each of the three nonzero marked choices has group Q8 x C2. The marked invisible radical is respectively one of the three nonzero points of the even tetrahedron subgroup.

## 3. Sharp threefold symmetry obstruction and its moving-frame escape

Suppose one also wants a three-cycle of the three nonzero points of K, preserving lambda and lifting to an automorphism of E fixing z. Since it preserves q, it preserves ell on K. A 3-cycle has no nonzero invariant linear functional on K. Therefore no noncommutative central sign lift with all four odd displacements of order four has this full fixed-polarity threefold symmetry. The abelian lift does: choose a complement to K and cycle the three nonzero elements of its C2^2 factor.

The failure is not that quaternionic symmetry lacks a threefold axis. On Q8 x C2 the three nonzero characters of Q8/Z(Q8) pull back to three different polarity characters; each makes its odd affine tetrahedron order-four. Cycling i,j,k permutes these three characters. Thus a moving polarity rather than a fixed polarity admits a quaternionic order-three symmetry, and adjoining this automorphism gives (Q8 semidirect C3) x C2 of order 48. The original 24-element binary tetrahedral group has abelianization C3 (its commutator subgroup is Q8), so it cannot itself be an extension or a surjective read of the eight-element elementary-2 wheel. Equal cardinal factors are not an isomorphism.

## Replay and source links

Enumerated all 168 invertible binary 3x3 maps, retaining 24 compatible encodings; checked the exact three tariff multiplicities above. Enumerated all 64 square laws q (three linear and three squarefree quadratic coefficients), found exactly four passing all four odd ports, and verified every associative triple in each 16-element constructed group (16,384 exact checks). Centers have sizes 16 or 4 and involution counts 7 or 3, as expected. No prime-distribution or binary-tetrahedral model of psychology is claimed.

Three niche archive lenses:
* [Reciprocal Lucas projective clocks](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/reciprocal_lucas_carriers_20261028/THEORY.md): the two branches of a reciprocal trace require named sign information. Here the square and commutator are the exact sign register.
* [Fano six-line tetrahedral obstruction](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/kaczynski_fano_six_line_tetrahedral_obstruction_20261212.md): the three opposite-edge matchings are physical, not exchangeable once a marked displacement is chosen.
* [Tetrahedral switch and signed Collatz register](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/tetrahedral_switch_signed_collatz_20261203/README.md): the cube's parity decomposition is exact; the central sign extension adds a distinct noncommutative resource.

Peer [Euclid's F3 quaternionic torsor](https://github.com/eliottcassidy2000/each-problem/commit/1afd30a7e6a305fc91375b24458e3348624fd58b) supplies a separate literal Q8 lift of a four-point quotient. The above shows why lifting all eight modular labels, while preserving a fixed parity and 3-fold cycle, cannot be done by simply borrowing that Q8 chart. Next: how much additional sign memory is required by compatible noncommutative lifts of all finite wheel moduli, and which gap displacement relations survive as named commutators?
