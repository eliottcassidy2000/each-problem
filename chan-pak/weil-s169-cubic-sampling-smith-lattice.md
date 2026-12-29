# S169: cubic guard sampling lattice, exact Smith factors and sharp odd-prime radius

Transfer 540/5415, index 5186. [Source S169 quadratic sampling note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session169_runner_jacobian_20261103/quadratic/NOTE.md) explicitly left homogeneous degree three open. Frozen source 7aa86d85a019c1b5744e217af7c38e608234b470.

For physical C,D guard states from v0=(1,2,0), C(s,u,d)=(u,s+u+d,s), D(s,u,d)=(s+d,2u,0), let phi evaluate the ten monomials of degree three in this order:
d³, ud², u²d, u³, sd², sud, su², s²d, s²u, s³.
Let L be the row lattice of all phi(v(w)).

**Theorem.** L has index 65536=2^16, with Smith factors (1,1,2,2,2,2,4,8,8,16). The following eleven physical states span L:
CCCC,DCC,DCCC,DDC,CCC,CC,CCDC,CCD,DDCC,DDDD,DC.
In particular a radius-four bank works over every odd prime (indeed any coefficient ring in which 2 is invertible). Radius three cannot work over F3 or F7, hence radius four is sharp for a uniform odd-characteristic bank. No claim that eleven is the minimum cardinality at that radius; ten is the dimension lower bound.

## Integral certificate

The upper row Hermite normal form of the eleven-word matrix is

    1 1 1 1 0 0 0 0 0 0
    0 2 0 2 0 0 0 0 0 0
    0 0 8 0 0 0 4 0 2 0
    0 0 0 8 0 0 4 0 2 0
    0 0 0 0 2 2 2 0 0 0
    0 0 0 0 0 4 0 0 0 0
    0 0 0 0 0 0 8 0 0 0
    0 0 0 0 0 0 0 2 2 0
    0 0 0 0 0 0 0 0 4 0
    0 0 0 0 0 0 0 0 0 1

Call this H. The row transformations on the cubic monomial vector are integer matrices T_C,T_D obtained by substitution. The exact intertwining matrices (H T_A=B_A H) are:

B_C:
    0 0 0 1 0 0 0 0 0 1
    0 0 0 1 0 0 0 0 0 2
    0 1 1 5 1 1 0 2 -1 0
    0 1 1 3 1 1 0 2 0 8
    0 0 1 3 0 1 -1 1 -2 0
    0 0 1 3 0 1 -1 0 -2 0
    0 0 1 3 0 2 0 4 -2 0
    0 2 1 1 1 0 -1 0 -1 0
    0 2 1 1 2 0 -1 0 -1 0
    1 0 0 0 0 0 0 0 0 0

B_D:
    0 0 0 1 0 0 0 0 0 1
    0 0 0 2 0 0 -1 0 0 0
    0 0 0 0 0 0 6 0 1 0
    0 0 0 8 0 0 -2 0 -3 0
    0 0 0 0 0 0 1 0 2 6
    0 0 0 0 0 0 0 0 4 0
    0 0 0 0 0 0 4 0 0 0
    0 0 0 0 0 0 0 0 1 6
    0 0 0 0 0 0 0 0 2 0
    0 0 0 0 0 0 0 0 0 1

The seed phi(v0)=(0,0,0,8,0,0,4,0,2,1) is row four plus row ten. Therefore H contains every reachable evaluation by induction. The eleven-word HNF identity proves the reverse inclusion. The determinant follows from the diagonal. Repeated unit elimination modulo 2^16 followed by division by 2 when the remaining matrix is all even gives unit pivot counts 2,4,1,2,1 at valuations 0,1,2,3,4, proving Smith factors (there are no odd factors as det H is a power of two).

Exact HNF of all 15 words of length <=3 has diagonal 1,2,8,8,2,24,8,12,24,7, determinant 99,090,432; divisible by 3 and 7, so rank deficiency modulo each. The all-word index 65536 shows degree-three completeness in all odd characteristic, in contrast to degree >=4, where s³u-su³ times the required homogeneous factor vanishes identically on all F3-valued states. These prove the sharp maximal degree for this uniform property.

Reproduction: generate literal states by the two displayed recurrences; evaluate monomial rows; for each column use integer Euclidean row combinations to choose the positive gcd pivot, clear all rows below, reduce above into [0,pivot), then move to the next column. This reproduces both upper HNFs exactly. Direct integer substitution verifies both transition identities and all-word stability; no probabilistic search is used in the proof. Controls through radius six produce the same H from radius four onward. Finite bank selection by greedy row deletion is only how the displayed eleven were discovered; the HNF independently verifies them.

Connections:
- [Nine-dimensional collision bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session169_runner_jacobian_20261103/collision/COLLISION_BANK.md): distinguish scalar cubics from vector-valued quadratic collision maps.
- [Runner guard geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session169_runner_jacobian_20261103/runner_guards/NOTE.md): boundary atoms are additional marks, not inferred from the interpolant.
- [Torus transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session169_runner_jacobian_20261103/torus/NOTE.md): exact integral chart does not imply physical source closure.
- Peer [Fano fault-versus-reset](https://github.com/eliottcassidy2000/each-problem/commit/d717e7bda6712c464035703876e8c6d2ff10ced8) distinguishes observation counts from physical transport cost. Here the ten-dimensional interpolation bank can be uniform at every odd prime, with a genuinely dyadic seam.

No cubic collision theorem for actual graph deformations or Jacobian conjecture proof is asserted.
