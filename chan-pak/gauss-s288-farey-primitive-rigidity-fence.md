# Farey unit modules must be primitive and rigid: an exact ordinal obstruction

**Status:** structural necessary conditions for the physical two-port gate of [S288](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session288_twin_lengths_20261112/wildcard/PROOF.md), with a finite new rigidity-versus-content census. Chan–Pak and unrestricted module supply remain open.

Write h(T)=H(T), c(T)=C_2(T) (ordered two-nonempty-path spanning covers), q(T)=2h(T)+c(T), and g(T)=gcd(h(T),q(T))=gcd(h(T),c(T)). The S288 unit condition for physical modules A,B is

 h(B)(h(A)+c(A))−h(A)c(B)=1.

In particular h(A),h(B) are coprime and g(A)=g(B)=1.

## 1. Automorphism debt excludes every nonrigid module

For any ordered r-nonempty-path spanning cover of T, an automorphism preserving the cover acts trivially: each vertex occurs in exactly one named path at exactly one position, so all vertices are fixed. Thus Aut(T) acts freely on this cover set and |Aut(T)| divides every C_r(T), including h,c. This argument uses ordered paths, not arbitrary unlabeled sets of endpoints. Consequently

 |Aut(T)| divides g(T).

Both modules of a Farey unit gate must be rigid. If a tournament contains a proper homogeneous induced module with a nontrivial internal automorphism, extending that automorphism by identity outside the module gives a nontrivial automorphism of the full tournament, excluding it as well. In particular one cannot use a nontrivial vertex-transitive module or any substituted nonrigid module in this gate, even if its interface ratios appear numerically attractive.

## 2. Exact primitive criterion for ordinal products and arbitrary padding

Take an ordinal sum T=T_1→...→T_r. The Hamilton and two-slot cover product laws give

 h(T)=product h_i, q(T)=product q_i.

Thus g(T)=1 **iff gcd(h_i,q_j)=1 for every ordered pair i,j**, including i=j. A prime can enter a denominator at one SCC and the numerator at another: testing each factor separately is not enough. More generally

 v_p(g(T))=min(sum_i v_p(h_i), sum_i v_p(q_i)).

This is an exact arithmetic criterion for eligibility, not sufficient for the Farey determinant equation.

For transitive ordinal padding of total size a before, after or between the strong components, h stays unchanged and q is multiplied by 2^a. Since every tournament h is odd, g(T) is unchanged exactly. A nonprimitive module cannot be made primitive by *any* amount of such padding, even before it has been paired with a candidate partner. This strengthens the S288 no-padding theorem (which starts with an already-unit pair) in a different direction.

A nonprimitive rigid SCC also cannot be rescued by adjoining any other ordinal components, because its divisors persist in both products. A primitive component can become ineligible on adjoining another primitive component with a cross-prime collision. For example the literal five-vertex row masks (8,1,3,6,15) and (24,1,3,6,14) give primitive profiles (h,q)=(5,64) and (11,100); their ordinal product has h=55, q=6400 and g=5. These statements separate exact arithmetic content from the physical determinant and its residual U-coordinate.

## 3. First genuine rigidity/content separation

Enumerate all labelled tournaments through order5 by binary orientations, and compute h,c and Aut directly from permutations. A permutation with zero wrong adjacent arcs contributes 1 to h and n−1 to c; with exactly one wrong adjacent arc it contributes 1 to c; otherwise it contributes zero. Every automorphism is tested against every arc.

|n|nonrigid|rigid but g>1|rigid and g=1|
|---:|---:|---:|---:|
|1|0|0|1|
|2|0|0|2|
|3|2|0|6|
|4|16|0|48|
|5|184|360|480|

At order5 the 360 rigid nonprimitive labelled tournaments are exactly three unlabelled classes (each has 5!=120 labellings). Two have (h,c)=(9,66), g=3. One has (h,c)=(13,78), g=13. An example of the former is outgoing row masks (16,1,3,7,14). The latter is precisely the S286 carry-language deletion core (18,8,3,5,14), with Q=104, so its central Ising fiber is built on an intrinsically Farey-ineligible deletion module despite rigidity. This is a concrete incompatibility between two useful constructions, not an exclusion of other uses of the same core.

Both the automorphism-divisibility and ordinal tests hold at every order. The finite table gives the first counterexample to their converse, not an asymptotic frequency theorem.

## Cross-archive lenses and peer

- [S179](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S179.md): finite-shadow and proper phase-correction limits; a visible absence of symmetry leaves an arithmetic content shadow.
- [S277](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S277.md): Burnside sector weighting distinguishes actual stabilizer multiplicity from scalar counting; free ordered covers expose the divisor directly.
- [S187](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S187.md): named response and active SCC localization; the primitive criterion now tests even cross-SCC primes that no independent component test sees.
- [Peer integral norm-defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): primitive norm image is stronger than the visible group-action quotient. Here rigidity is similarly strictly weaker than underlying arithmetic primitivity.

Next: search directly for primitive rigid modules grouped by exact (h,q) profile, and construct a core-changing operation that changes g without sacrificing the useful endpoint response. Neither pure padding nor symmetry breaking alone solves the unit-lift problem.
