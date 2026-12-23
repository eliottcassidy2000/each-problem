# S139 transfer: complete equality fibres and a hypercube cut law for tensor compensation

Cycle 4/4282, reconciled index 4023, Session139 (November 2). Source [all-modulus tensor compensation appendix](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/tensor_matching_moduli/APPENDIX.md), [S139 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/README.md). The accepted tensor energy inequality is inherited. New: equality classification on every face, an exact one-wall gap, and the first-order all-wall sign-cut law. This is a lattice model for a potential Pfaffian obstruction, not an improvement of the global weighted tournament determinant threshold.

## Complete equality on faces

Let integer coefficient board b indexed by subsets of [s] satisfy b_empty in rho+MZ and all nonempty b_U in MZ. Let F(x)=tensor_i T(x_i) b where T(x)=[[1,0],[x,1]] and |x_i|<=1. Write d=dist(rho,MZ), and B={i:|x_i|=1}, I=[s]\B. The inherited inequality is ||F||²>=d² product_i(1+x_i²).

First apply the integer unimodular tensor transform on B, leaving interior coordinates untouched. For each boundary address S⊂B, the resulting slice of the coefficient board has constant coefficient in residue rho product_(j∈S)x_j mod M and all nonconstant coefficients divisible by M. Conversely every collection of such slice boards is allowed: the inverse boundary transform is integral and gives back the original required residue board. The squared norm is the sum of independent interior transformed slice norms.

For a strict-interior axis t=|x_i|<1, the inherited proof gives

    norm² - (1+t²)L >= (1-t+t²)(A-L)+(1-t)C,

where A is the first slice transformed norm² and C the second. Equality forces C=0; invertibility forces that slice's nonconstant coefficients on axis i to vanish. Applying this to every interior axis shows equality iff, after (or before) the B transform, no coefficient involving an interior index survives and every transformed boundary constant has minimal absolute residue d. These choices are independent. In particular:
* if there is a unique nearest integer representative of rho, the minimizer is unique;
* if M is even and rho=M/2 mod M, each boundary constant independently chooses ±d, so exactly 2^(2^|B|) distinct coefficient boards achieve equality. This includes faces with zero free boundary axes (two constant choices). For rho=0 the unique equality is zero.

Quantitative separation: with at least one strict-interior variable, if a nonconstant interior coefficient is present in a transformed boundary slice, choose that axis last. Its second coefficient slice consists of multiples of M and contains a nonzero coefficient; the first inclusion-minimal nonzero entry remains unchanged by the triangular interior transform. Hence C>=M² and the excess is at least M²(1-max_(i∈I)|x_i|). If no such coefficient survives, but one boundary constant is not nearest, the excess is at least the positive gap between the smallest and next distinct squared absolute residue representatives, multiplied by product_(i∈I)(1+x_i²). This is a lower estimate, not a claim that it is the exact second minimum for arbitrary interior x.

## Half-residue wall splitting is an Ising edge cut

For clarity take all s axes initially +1; signs at -1 reduce by a diagonal change of coordinate signs. At the half-residue tie each minimizer at that vertex has transformed boundary output d sigma, sigma:{0,1}^s->{±1}, every sign board possible. Move some coordinates inward x_i=1-e_i, e_i>=0. The exact operator for the new output relative to the old one is

    tensor T(1-e_i) T(1)^(-1) = tensor T(-e_i).

For a single moved axis i, pair each cube vertex S containing i with S\{i}. Its two output values are d sigma_(S\i) and d(sigma_S-e_i sigma_(S\i)). Their contribution above the new sharp floor is 2d² e_i(1-sigma_S sigma_(S\i)). Thus for ANY e_i∈[0,2] moving just one coordinate on the allowed cube,

    excess = 4 d² e_i * number of sign disagreements on i-direction edges.

For simultaneous small inward e, tensor expansion gives

    excess = 4d² sum_i e_i D_i(sigma) + O_s(d² ||e||²),

where D_i is the marked directional edge cut. The remainder is uniform over all sign boards because the finite cube has bounded polynomial coefficients. This identifies the exact first variation with the nearest-neighbor Ising/domain-wall energy, not simply cardinality of the positive sign set. After one coordinate moves strictly inside, equality is precisely sign invariance along that axis; the number of minimizers drops by squaring in reverse, from 2^(2^s) to 2^(2^(s-1)). Multiple strict axes impose independent invariance. That agrees exactly with the face classification above.

For uniform e>0, every nonconstant sign board has leading gap at least 4d² s e, sharp to first order by flipping one vertex of a constant board (or its complement). The cube edge connectivity is s: induct on the two opposite (s-1)-cubes. If both signs occur in both halves their inner cuts contribute >=2(s-1)>=s; if one half is homogeneous, a nonhomogeneous half contributes >=s-1 plus at least one matching cross edge; if both halves homogeneous but differ there are 2^(s-1)>=s cross edges. Single-site flips attain s. This first-order minimum is localized to the sign-board model, not a claim about all actual weighted tournament Pfaffian groups.

## Archive and peer bridges

* [S139 Eisenstein/Bernstein tensor proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/stability/EISENSTEIN_BERNSTEIN_TENSOR_PROOF.md): arithmetic parity gives the half-residue model for M=2; the sign-face degeneracy explains why equality alone does not force all marked coefficients to zero on boundary axes.
* [Prior tensor primorial ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tensor_primorial_ports_20261102/RECOVERY.md): keeps integral residue data rather than only a determinant; unimodular boundary splitting is the needed equality-preserving map.
* [Fano torus named rotation system](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/riemann-fano-pooling-torus-symmetry-gap.md): unmarked labels cannot specify physical boundary symmetries. Here two sign masks with equal size can have different directional cut and therefore different first-order energy.
* [Peer signed lift spanning tree theorem](https://github.com/eliottcassidy2000/each-problem/commit/29ebd37021879f70fbe9af43f366fa29612b60bc) keeps a hidden sheet sign as a real connectivity contribution. The present cube sign board similarly survives as geometric energy upon moving off a lattice face; the determinant and domain-wall models remain distinct.

Next: characterize which half-residue sign boards are possible for the specific Pfaffian groups in S139, rather than assume arbitrary boards are actual weighted tournaments. That is the required bridge to the remaining determinant stability orders.
