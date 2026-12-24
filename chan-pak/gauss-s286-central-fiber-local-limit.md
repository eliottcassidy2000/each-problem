# Sharp multiplicities and collision entropy of the central Ising fiber

**Status:** all-order asymptotic local limit for the literal rooted class family of [S286 automata](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session286_precise_bridges_20261112/automata/PROOF.md), not an unrestricted tournament distribution. S286 also independently supplies the semigroup intersection used in the S282 extension; here we extend its distinct multiplicity lane.

The accepted language (A|BE*C)* of length k has exactly 2^(k−1) rooted classes, uniformly corresponding to independent interior binary spins with s_0=s_k=0. Their normalized count j=sum s_i−9 sum s_i s_(i+1) has actual count H(A^k)+2*13^(k−2)j. Write p_k(j) for the fraction of those classes at normalized count j. The source gives exact mean mu_k=4−7k/4 and variance (337k−832)/16 for k>=3. Set sigma²=337/16.

**Theorem.** Uniformly in all integer j,
 p_k(j) = (1/sqrt(2pi sigma² k)) exp[−(j−mu_k)²/(2sigma² k)] + O(1/k).

Consequently the largest actual rooted full-packet fiber in this language is asymptotic to

 2^(k−1)/sqrt(2pi sigma² k).

This sharpens the earlier pigeonhole lower bound of only Theta(2^k/k). The maximal-fiber normalized energies differ from mu_k by o(sqrt(k)); no claim of their exact integer mode is made.

## Transfer proof and span-one audit

Use K(t)=[[1,t],[1,t^-8]], the source's exact two-state transfer. The characteristic function of the uniform spin energy is

 phi_k(theta)=2^(1−k) (K(e^(i theta))^k)_(0,0).

At theta=0, normalized matrix K/2 has eigenvalues 1,0, with leading projector entry 1/2. Analytic perturbation near zero gives
 phi_k(theta)=a(theta) exp(k L(theta)) + O(rho^k),
 a(0)=1, L(0)=0, rho<1.
Differentiating the logarithm at zero and comparing the source's finite-size mean/variance shows L'(0)=−7i/4 and L''(0)=−sigma². The analytic amplitude contributes only O(1) to these finite moments; derivatives of the other eigenmode are exponentially small for large k. Thus
 L(theta)=−7i theta/4−sigma² theta²/2+O(theta³), a(theta)=1+O(theta).

No further points on [−pi,pi] carry unit spectral radius. Indeed the entrywise modulus of K(e^(i theta))/2 is the matrix with every entry1/2. If a unit-modulus eigenvalue exists, equality in the triangle inequality forces the two eigenvector component moduli to be equal and nonzero, and both rows to achieve phase equality. The 0→0 loop forces eigenvalue1. The 1→0 edge then gives equality of the two components, and the 0→1 edge forces e^(i theta)=1. Thus the only such point is zero. This span-one test is essential: a parity-restricted sublattice would change the leading local coefficient.

On any compact arc outside a small neighborhood of zero the matrix power is uniformly exponentially small (by a resolvent contour or a finite-cover spectral-radius bound). Inside the neighborhood, the real part of L is <=−c theta². On |theta|<=k^(-2/5), the centered integrand differs from exp(−sigma² k theta²/2) by O((|theta|+k|theta|³)exp(−c k theta²)); centering by mu_k instead of −7k/4 changes only the O(|theta|) term. Integrating this error gives O(1/k), and the intermediate neighborhood contributes exponentially little. Fourier inversion then gives the claimed uniform local Gaussian approximation; the uniformity in j follows because its Fourier factor has modulus1. The nearest integer to mu_k attains the lower asymptotic maximum, and the uniform bound gives the upper. At any mode j_k, a nonvanishing scaled distance from mu_k would reduce the Gaussian coefficient by a constant factor, impossible.

## Entropy and collisions, not just support width

For fixed real q>1, the local limit and Gaussian weak limit give

 sum_j p_k(j)^q ~ q^(-1/2) (2pi sigma² k)^((1−q)/2).

On a bounded centered scaled window this is a Riemann sum of the q-th power of the standard normal density. Outside that window, use sup p_k=O(k^-1/2) to bound the q-th-power contribution by O(k^((1−q)/2)) times the tail probability, which vanishes as the window expands. Thus no unproved uniform very-large-deviation tail is needed.

In particular two independent rooted classes of the same k in this language have identical full packets with probability asymptotic to
 1/(2 sqrt(pi sigma² k)).
The order-q Rényi entropy is
 (1/2)log(2pi sigma² k)+log(q)/(2(q−1))+o(1).
The source's support has order k distinct values and a 56-hole edge defect; typical probability mass occupies only order sqrt(k) normalized values. The physical step 2*13^(k−2) remains unchanged, so neither typical multiplicity nor the normalized interior proves coverage of the odd integers.

## Three archive lenses

- [S114](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S114.md): continuation symmetry and exponential parent ownership separate multiplicity from visible state.
- [S125](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S125.md): canonical numeration shift must retain its ownership; here the exact two-state transfer retains rooted class words, not arbitrary scalar covers.
- [S154](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S154.md): sparse closure and fixed-template limits distinguish broad support from absolute target reachability.
- [Peer spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c): the stable spectral head and tiny growing tail give a different entropy threshold. Here local lattice multiplicity has a Gaussian width and every fixed q>1 grows as half log k. The shared word “entropy” does not identify those distributions.

Next: tilt the same two-state kernel to count rooted-class multiplicities uniformly at a specified interior energy density, with an explicit exponential-rate and prefactor. That would still retain rather than remove the 13-adic scalar mesh.
