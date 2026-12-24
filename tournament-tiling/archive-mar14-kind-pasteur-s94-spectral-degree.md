# The claimed cubic wall fails on a single backwards arc

Source: [March 14 S94](https://github.com/eliottcassidy2000/math/commit/1dfa66a0533baa5ee21e750c55d035e2e9dfaca9). Its proposed absence of algebraic degrees above three fails even for a near-transitive tournament. Let V={0,…,n−1}, orient all arcs forward except n−1→0. Its adjacency characteristic polynomial is

    P_n(X)=X^n−[(X+1)^(n−2)−X^(n−2)].

Indeed a nontrivial determinant permutation can only use one nontrivial directed cycle, which must use the backwards arc. A length k≥3 cycle chooses k−2 of the n−2 interior labels in increasing order. Each cycle contributes −X^(n−k) in det(XI−A), hence the binomial expression.

Already P4=X^4−2X−1 is irreducible mod 3. It has no root there, and its remainders modulo the three monic irreducible quadratics X²+1, X²+X+2, X²+2X+2 are respectively X, X+1, X+1. Thus the four-vertex orientation with the smallest possible backwards seam produces degree-four eigenvalues. Exhaustive monic-divisor tests likewise certify irreducibility of P5,P6,P7,P8 over the rationals, reducing modulo 7,3,7,3 respectively. No all-order irreducibility is claimed. The same family has H=2^(n−2)+1 by S91's subset count, so simple path arithmetic and high spectral degree coexist on exactly the same board.

Replay the modular certificate by taking all monic polynomials of degrees 1 through floor(n/2) over the stated field, dividing P_n and checking every remainder nonzero. This uses only small finite fields and shift-add polynomial division. At n=4 the prior tetrahedral XOR face tracks isomorphism type, while this observable reads the full characteristic polynomial rather than only its trivial quadratic shadow.

Roots S91 single-backwards-edge subsets, S92 tetrahedral markings, S94 number atlas. Compare Shannon S287's local phase fold: having a simple explicit scalar family does not imply that a different invariant has only low-degree behavior.
