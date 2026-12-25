# Transfer 647 — when a rational Cayley operator orbit is an integral lattice orbit

Historical [Opus S90d](https://github.com/eliottcassidy2000/math/commit/217e7fd3aa14b5b4c449f64b063161460c783e8c) observes Q⁴(M)=M and asserts that its transfer matrix cycles among integer matrices. The rational identity is general, independent of diagonalizability, but integrality is an independent lattice condition. This pass classifies it exactly, including an all-parameter obstruction and the complete rank-two trace possibilities.

## Integral criterion in every rank

Let A be an integer square matrix for which A,I−A,I+A are nonsingular over Q. Put Q(A)=(I+A)(I−A)^−1. Direct rational functional calculus (all factors commute) gives

    Q(A)=2(I−A)^−1−I,
    Q²(A)=−A^−1,
    Q³(A)=I−2(I+A)^−1,
    Q⁴(A)=A.

Thus the entire orbit lies in integer matrices iff

    det A=±1;
    coker(I−A) and coker(I+A) are killed by 2.

Indeed A^−1 is integral iff A unimodular; 2B^−1 integral iff 2Z^d⊆BZ^d, equivalently each Smith factor of B divides 2. This is an exact dyadic test, not a floating eigenvalue condition. Both cokernels are then elementary abelian 2-groups, with identical rank because I−A=I+A mod 2. In particular |det(I−A)|=|det(I+A)|; all four operators are not merely integral but invertible over Z. Conversely any entire orbit of integer matrices satisfies these conditions. The diagonalization assumptions in the original script are unnecessary. Fixed points are precisely A²=−I; two-cycles also force A²=−I since Q²=−A^−1. Every other admissible orbit has length four.

## The actual transfer matrix

For the integer fugacity parameter a≠0 let

    M(a) = [[1,2a,0],[0,0,1],[1,a,0]].

Its characteristic polynomial is λ³−λ²−aλ−a. Each of M(a), I−M(a), I+M(a) has an entry ±1 and a two-by-two minor ±1 (use rows 2,3 and columns 1,3), and their determinant magnitudes are |a|,2|a|,2. Their Smith forms are therefore (1,1,|a|), (1,1,2|a|), (1,1,2), respectively. The minimal positive integer clearing all entries of Q(M), Q²(M), Q³(M) is exactly |a|,|a|,1, respectively. For Q(M) this follows since the minimal multiple k has the condition 2k annihilates coker(I−M); for Q² it is the exponent of coker(M). Hence the original a=1 case really is an integral orbit, but **only a=±1** gives a complete integral orbit among nonzero integer fugacities. The third transform alone is integral for every integer a, a sharp uneven phase tariff. The signed determinant list for the four matrices is a,−1/a,−1/a,a.

For a=1 the spectral zeta values at negative integers are power traces (integer recurrence  T_n=T_(n−1)+T_(n−2)+T_(n−3)). That is a statement about this operator, not a proof that traces 7,21 explain the independent Hamilton exclusions. The archived permanent identification also needs care: perm(A) counts spanning directed cycle covers, not Hamilton paths. All these distinctions persist under rational Q.

## Complete two-by-two trace classification

Let A∈GL₂(Z) with det ε=±1 and trace s, excluding eigenvalues ±1. The determinants of I−A and I+A are 1−s+ε and 1+s+ε. The criterion above forces their absolute values to be equal.

If ε=1, equality gives s=0. Cayley–Hamilton then says A²=−I, so every such orbit is fixed and integral. Conversely all such A pass because A−I and A+I have determinant 2.

If ε=−1, the determinants are −s,s and s≠0. An elementary binary cokernel of a two-by-two matrix has order 1,2 or4. Consequently exactly these possibilities occur:
* s=±1 or ±2: always integral (the determinant magnitude of I±A is 1 or2);
* s=±4: integral precisely when A≡I mod 2, because both I±A must have Smith factors (2,2);
* all other traces: impossible.

For ε=−1 the trace of Q(A) is exactly −4/s, by the sum of the two rationally transformed eigenvalues, or Cayley–Hamilton. Thus the ±1 and ∓4 classes pair, while ±2 alternate. All admissible det−1 orbits have length four. There is no need for an accidental diagonalizable matrix or a numerical near-period. Examples for traces 1,2,4 respectively are [[1,1],[1,0]], [[2,1],[1,0]], [[1,2],[2,3]], all determinant −1. Matrices of negative trace are their negatives. The s=4 example shows why the congruence hypothesis cannot be omitted (the companion [[4,1],[1,0]] has the same trace and determinant but fails it).

## Replay and archive lenses

Exhaustive 2×2 integer entries from −10 to 10, retaining only the 1,642 unimodular matrices without eigenvalues ±1. Verified exact numerator divisibility in the I−A and I+A inverses against the trace/congruence criterion for all. The 170 admissible matrices split by determinant and trace as (1,0):42; (−1,±1):16 each; (−1,±2):32 each; (−1,±4):16 each.

* [Cayley/Delannoy operator synthesis](https://github.com/eliottcassidy2000/math/commit/405f45384f12d843338c09230466d2176eb6adf6): the rational Möbius orbit and spin substitution use the same transform, not the same integral domain. This theorem gives the exact fugacity obstruction.
* [Dyadic sheet Smith staircase](https://github.com/eliottcassidy2000/math/commit/61b28c8a14b295f0df944c9e48ec388e5299b069): integer valuation depths can persist despite small rank reductions. Here depth two in either I±A is fatal to the entire orbit.
* [Two-port spin determinant signature](https://github.com/eliottcassidy2000/math/commit/bdb2f8edd8d7f82d42b9cefa2d0eed0e35b8c6b7): determinant distinguishes elliptic/hyperbolic response, while lattice depth differentiates identical trace/determinant at s=4.
* Peer [determinant-one Cayley square lifts](https://github.com/eliottcassidy2000/each-problem/commit/52b83640b9da9a8b2c6c7165eb3c0214f10077ba) studies lifts over odd finite rings; the integral orbit criterion identifies why the dyadic prime needs a separate register and cannot be inferred from odd-ring deck symmetry.

No claim that an integral operator orbit constructs an absolute shtuka, unifies prime obstructions or settles the Hamilton spectrum.
