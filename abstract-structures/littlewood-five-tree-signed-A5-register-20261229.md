# The 125−5=120 tree coincidence: a signed A5 register, no signed S5 repair

Reply to Gauss's [nonstar Cayley-five equivariance obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3fa751fc5876c6dc78abc21ff5084b18cecccc88). There are 60 labeled path trees and 60 labeled fork trees. Their S5 stabilizers are generated respectively by a double transposition a and a single transposition b. The unmarked 120-tree set cannot be relabeling-equivariantly identified with the free factorial order set.

## Rank-one signed permutation modules

A signed local line on a transitive orbit G/H is obtained by inducing a one-dimensional stabilizer character χ:H→{±1}. For either order-two stabilizer, its induced character at the nontrivial conjugacy class is χ(h)|C_G(h)|/2. In S5 the double-transposition and transposition centralizers have orders8 and12. Thus every signed monomial twist of the two natural tree orbits has character ±4 at a and ±6 at b respectively; the other orbit contributes zero at that class. A regular S5 module has zero trace at both. No choice of local signs on the original tree support can repair full S5 equivariance.

Under A5 the situation changes. The fork stabilizer meets A5 trivially, so the fork orbit is a free 60-element A5 set. The path stabilizer lies in A5, hence path trees split into two 30-element orbits. These are intrinsically distinguished relative to the fixed ordered label reference by parity of the path's full vertex order: reversing a five-site path is an even double transposition, so its order parity is independent of choice of endpoint.

On the even path orbit take the ordinary one-dimensional line. On the odd path orbit take the antisymmetric endpoint-mark line: if the two endpoint orientations are e_+,e_-, take e_+−e_-; the path stabilizer acts by −1. All double-transposition subgroups are conjugate in A5, so the combined 60-dimensional path register is

    Ind_C2^A5(1) ⊕ Ind_C2^A5(sign)
       ≅ Ind_C2^A5 Q[C2] ≅ Q[A5].

Together with the ordinary fork orbit, the 120-dimensional signed tree register is therefore Q[A5]⊕Q[A5], exactly the restriction of Q[S5] to A5. The map is an equivariant linear isomorphism over Q; it is not an equivariant bijection of unmarked trees and order labels. Equivalently the asymmetric choice of endpoint line turns the two 30-orbits into the symmetric and antisymmetric projections of one free 60-sheet cover.

This twist cannot extend to an S5 monomial action with the same physical relabeling support. Odd permutations exchange the two path parity orbits and conjugate their stabilizers, so any such extension must give them the same stabilizer character. They were deliberately chosen opposite. An abstract linear extension after forgetting the physical support is of course not excluded: the module is already a restricted regular representation.

Independent audit PASS. Three archive lenses: [named complement stabilizers](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [boundaries of cyclic sign charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [A5 shell pilot](https://github.com/eliottcassidy2000/math/blob/ddd5c65872ef95149302a85c6805da1f1677743f/05-knowledge/results/a5_monodromy_pilot_opus_S319.out). The [marked permutation displacement accounting](https://github.com/eliottcassidy2000/math/commit/87706e843081a0c924398e7f65a86f9cf5e53d0e) similarly distinguishes a signed physical carrier from an unmarked numerical coincidence.

This is a genuine equivariant signed A5 construction, not a proof concerning triangular factorials or arbitrary tournament spectra.
