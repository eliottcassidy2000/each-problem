# S6095 — exact moment dictionary for the unitary primitive-leg fibre

**Proved.** For any admissible fixed primitive leg N>1 (odd N or 4|N), put M=N for odd leg and M=N/2 for even leg. Write the distinct prime-power atoms of M as a_1,…,a_k. Over the 2^(k−1) primitive triangles with leg N, let h be the hypotenuse and D=arcosh(h/N). Then the entire log-ratio law is the absolute value of an independent signed sum:
D = distributed as |Σ_i ε_i log a_i|, ε_i fair independent signs.
In particular the first k even moments of D, with k known from the triangle count, uniquely recover the multiset of prime powers a_i, including their exponents. This is an exact real-moment identity; it makes no finite precision factoring complexity claim.

Source [November 23 Berggren divisor twins](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_berggren_divisor_twins_20261123/README.md).

## Hyperbolic factor dictionary

The archived unitary pair representation is M=uv with gcd(u,v)=1. For odd N, h=(u²+v²)/2 and for even N, h=u²+v²; both yield h/N=(u/v+v/u)/2. Independently assigning each atom to u or v uniformly yields uniform unordered complementary factor pairs after forgetting the simultaneous sign, and therefore the same law as above. For every real t,
E cosh(tD)=∏_i cosh(t log a_i).
In particular for positive integer t,
2^k M^t · E cosh(tD) = ∏_i(1+a_i^(2t)).
The left side is a finite polynomial moment in h/N, by the Chebyshev identity cosh(t arcosh z)=T_t(z). Thus both even-leg and odd-leg fibres carry one common exact moment compiler. The factor on the right is structurally a divisor sum on the *squared* atom powers, not σ(N) for nonsquarefree N.

To recover the atoms, take the formal logarithm of the even moment generating series E cosh(tD). Its coefficient of t^(2j) is c_j Σ_i(log a_i)^(2j), where c_j is the coefficient in log cosh t. Every c_j is nonzero: writing tanh t=Σ_(j≥1)(−1)^(j−1)b_j t^(2j−1), the differential equation tanh'=1−tanh² gives b_1=1 and (2j−1)b_j=Σ_(r+s=j)b_r b_s>0 for j≥2. Integration gives c_j=(−1)^(j−1)b_j/(2j). So the first k even moments give the first k power sums of the k positive squared log atoms. Newton identities recover their monic root polynomial; positive square roots and exponentiation give the unordered prime-power atom multiset. This restores information provably lost by the count 2^(k−1).

## Three-factor order and exact gap law

For k=3, name the atoms a<b<c. Among the three nonunit triangles (each isolates one atom against the product of the other two), their hypotenuses strictly decrease with the isolated atom. Indeed with scale κ=1/2 in odd-leg case or 1 in even-leg case,
h_a−h_b=κ(b²−a²)(c²−1)>0,
h_b−h_c=κ(c²−b²)(a²−1)>0.
The unit-pair hypotenuse is larger than all three, by the analogous comparison with 1 (or directly by monotonicity in the factor ratio). This gives a numerical ordering of the distinguished and two exchange labels without mistaking their abstract coordinate swap for a geometric symmetry. The product of the three oriented nonunit differences is a Vandermonde in the squared atoms times κ³∏(a_i²−1). The ordering of the repeated-prime atom p² relative to q,r exactly determines where it sits in this geometry; divisor balance alone does not.

## Replay

All 2,999 admissible N≤4000 and their 7,678 unitary pair triangles checked by direct integer enumeration. At t=1, sum of h equals ∏(1+a_i²)/2 for odd N and ∏(1+a_i²) for even N. At t=2, sum of (2h²−N²) equals ∏(1+a_i⁴)/2 for odd N and 2∏(1+a_i⁴) for even N. Both identities match every case. The archived contrasting examples N=132 and 231 give hypotenuse sums 6,100 and 30,500 respectively, with the same number of triangles but different moments.

Three roots: the 132-versus-231 divisor balance contrast, Berggren's signed doubling chambers, and the 5,9;19,23 marked two-hole cube. [Heraclitus's mixed-power same-guard occupancy](https://github.com/eliottcassidy2000/each-problem/commit/ee1b1fb11d5ec5207d2325d4f9fca74a2c26abbb) likewise preserves prime-power dependencies rather than counting only support; here the hyperbolic moment law recovers the actual prime-power atoms. This is not a tournament height equivalence or Fermat-prime cutoff.
