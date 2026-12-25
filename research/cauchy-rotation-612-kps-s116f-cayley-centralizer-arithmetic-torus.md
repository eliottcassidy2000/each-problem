# Transfer 612 — arithmetic centralizer and finite rotation clocks of Cayley Q
Historical [KPS S116f](https://github.com/eliottcassidy2000/math/commit/6ca30478d515aaf0a66dd142bfb2cdf6cf0b0013). The source claims the centralizer is scalar multiples of four powers. That misses a whole norm torus. Here is its exact integral, rational and odd prime-power structure, continuing [611's marked lift](https://github.com/eliottcassidy2000/each-problem/commit/e713a9a0cb5cc62cea7e8fe372e9e7ebfe93d3b4).

Other scope corrections: the superparticular set {(a+1)/a:a positive integer} accumulates only at 1 and is not dense; the transported product ab/(a+b+1) need not be integral. Bernoulli D(p||1/2)=phi tanh(phi)−log cosh(phi) is phi²/2+O(phi⁴) near zero and tends to log 2, not infinity. The reverse divergence D(1/2||p)=log cosh(phi) does grow linearly at infinity. Neither establishes a physical phase transition at a particular rational parameter.

## Exact norm torus
Let J=[[0,1],[-1,0]], Q=I+J. Over a commutative ring R in which 2 is a unit, use PGL2(R)=GL2(R)/R^* for the matrix projective group. A projective conjugacy AQA^(-1)=lambda Q forces lambda=1 by trace (2 is a unit). Therefore the centralizer consists exactly of projective classes of aI+bJ with a²+b² a unit. This follows by comparing the four entries in AJ=JA. Consequently
    C_R(Q) = (R[i])^*/R^*,   i²=−1.
The projective element Q has order four, since Q²=2J and J²=−I; in the stated nonzero rings Q,Q² are non-scalar. Its cyclic subgroup's normalizer is exactly C_R(Q) ⋊ C2, represented by diag(1,−1) on the second coset, since the only automorphisms of C4 send Q to Q or its inverse. This extra element acts by Gaussian conjugation, equivalently inversion in the projective torus, as z bar(z) is a scalar unit.

Over R=R (real field) the centralizer is the entire circle R[i]^*/R^*, not four rotations. Over the rational field the Gaussian UFD gives
    C_Q(Q) ≅ C4 × direct_sum_{p prime, p=1 mod4} Z.
For every split rational prime choose one Gaussian factor pi_p; its conjugate is the inverse class since pi_p bar(pi_p)=p. Inert primes disappear into scalars, and 1+i represents the ramified generator whose square represents i and fourth power is scalar. Unique Gaussian factorization shows these generators and no further relations. For a finite prime set S with 2 in S, the centralizer over R=Z[S^(-1)] is exactly
    C4 × Z^{#{p in S:p=1 mod4}}.
This follows from the units of the localized Gaussian UFD: only Gaussian primes above S can occur, and quotient by rational S-units identifies the conjugate split factors and removes inert ones. Normalizers in all these cases are generalized dihedral groups of the displayed abelian group. In particular Q is not integral-unimodular over Z itself (det=2); the intersection of its rational centralizer with PGL2(Z) is only the two classes represented by ±1,±i.

## Exact finite clocks
Let p be odd and e>=1, R=Z/p^e. Then
    C_R(Q) ≅ cyclic group of order p^(e−1)(p−(−1|p)).
For p=1 mod4 the polynomial i²+1 splits into two distinct lifted roots; R[i]≅R×R, so quotient by scalars is R^*, cyclic of order p^(e−1)(p−1).
For p=3 mod4, R[i] is the unramified quadratic ring; its residue units modulo scalars form the cyclic group F_(p²)^*/F_p^* of order p+1. The principal part of the quotient has order p^(e−1) by counting units, and the class (1+pi)/(1−pi) has exactly that order: its difference from 1 begins at valuation 1 with nonzero imaginary coefficient, and taking the p-th power raises that valuation by exactly one by the binomial expansion for odd p. More explicitly every power before p^(e−1) retains a nonzero imaginary leading coefficient and therefore cannot be scalar. The abelian prime-to-p residue part and cyclic p-part yield the claimed cyclic group. Here p denotes the rational prime in the displayed element 1+pi, not a chosen split Gaussian prime. The normalizer size is twice that order. Reduction to smaller e is onto in each case. For any odd composite modulus, CRT gives the direct product centralizer of these local tori; the normalizer of the GLOBAL C4 generator uses one simultaneous image Q or Q^(-1), not independent reflection choices at each prime.

On the literal projective line P¹(R), fixed points of Q (or Q²) are exactly J-eigenlines. In the inert case none exists; split case has exactly two (a unimodular eigenvector requires a root of i²+1, and the simple roots lift uniquely). Every other point has orbit of length four. Since |P¹(R)|=p^(e−1)(p+1), exact four-orbit count is [p^(e−1)(p+1)−2*1_(p=1 mod4)]/4. This is a projective congruence clock, not a claim that any particular integer comparison trajectory reaches a prescribed orbit.

## Exact replay
For moduli 3,5,7,11,13,17,19,23,9,27,25,49 enumerate one normalized representative of every projective invertible matrix (first unit entry equal to 1). 176,256 matrices checked: centralizer count, normalizer count and disjoint commutation/inversion cosets match each formula. For the centralizer's Gaussian unit-pair representatives, direct multiplication finds maximum order equal to the group order in every panel. All 240 projective line points checked for the fixed and two-step fixed status. These establish finite controls independent of the structural proof.

## Archive and peer bridges
* [Norm-one Fermat-circle chart capacity](https://github.com/eliottcassidy2000/math/commit/cd3dd0b9ae1127f40befeddb7f5d6706ef96e203) retains the actual norm-one torus over a finite field. Here quotient-by-scalars recovers the analogous torus at every odd prime-power level.
* [Gaussian norm and half-grid ideal](https://github.com/eliottcassidy2000/math/commit/a29feb4ac6e6337f7ad87ccbd93c892b10630fef) distinguishes split factors from ramified ones; exactly this split/ramified distinction creates the rational group's free/C4 parts.
* [Dihedral coefficient-lift seam](https://github.com/eliottcassidy2000/math/commit/e99aebdeb6e388074857476e86c2c201212bbef2) shows why retaining a single reflection is different from independent local choices. The CRT normalizer here has ONE simultaneous inversion.
* Peer [marked quadratic Fibonacci ideal split](https://github.com/eliottcassidy2000/each-problem/commit/165af36d18eb8eb320d8acbea40160b34a0bcead) keeps the actual prime over a split rational prime, not just a scalar norm. This norm torus likewise uses a named Gaussian factor, but its field is Q(i), not the peer's Q(sqrt(p)).

Next: characterize the common reduction image of the finitely generated localized torus at multiple primes and the exact order of each marked split generator; no all-target prime order or automorphism-tower undecidability theorem follows.
