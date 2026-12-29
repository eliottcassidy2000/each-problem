# S143 chronological transfer: meromorphic k-nacci defect tower and false alternating analogy

Source: [opus S143, 2026-03-21](https://github.com/eliottcassidy2000/math/commit/6242eea8384362c4146a4572e61ff3ec9ea49054). The archive contrasts the harmonic series, successive k-nacci roots, the odd-cycle packing polynomial and ζ(6)=π⁶/945. Separate exact equations from analogies.

## New theorem: exact pole ladder

Let rho_p be the dominant p-nacci root in (1,2), p≥2, and d_p=2−rho_p. Multiplying its characteristic polynomial by rho_p−1 gives d_p(2−d_p)^p=1. The small root satisfies 2^−p<d_p<2^(1−p): the function d(2−d)^p increases on 0<d<2/(p+1); the upper test is 2(1−2^−p)^p>1, and lower test is <1. The archived claim sum d_p=2−phi is false. The telescoping sum of successive **root gaps** equals 2−phi, while sum of deficits is approximately 0.6815210914729204 (bisection through p=60; tail less than 2^−59).

Lagrange inversion for D=t(1−D/2)^−p gives
d_p=Σ_{k≥1} [binom((p+1)k−2,k−1)/(k·2^(k−1))] 2^(−kp).
For clarity, the Taylor branch selected by inversion extends along the positive t-axis through 2^−p: the first positive critical value is t_c=(2/(p+1))(p/(p+1))^p>2^−p, equivalently d(1−d/2)^p has a maximum before d=1 and its value there exceeds 2^−p. The nonnegative Lagrange coefficients and the explicit coefficient growth by Stirling show their radius equals t_c. (At p=2 the inequality is strict.) For fixed K, the remainder after k=K is O_K(p^K 2^(−(K+1)p)) uniformly in p. Indeed, for sufficiently large p the equation is a strict contraction on |D|≤1/p for |t|≤1/(8p): |1−D/2|^−p is bounded by 2, and its derivative is O(p) with contraction factor <1 there. The analytic branch is bounded by 1/p, so Cauchy's coefficient estimate bounds its tail at t=2^−p by O_K(p^K 2^(−(K+1)p)); finitely many smaller p can be absorbed in the constant.

Define F(z)=Σ_{p≥2} d_p z^p, initially |z|<2. For each K subtract the first K displayed terms:
F(z)=Σ_{k=1}^K Σ_{p≥2} P_k(p)(z/2^k)^p + R_K(z),
where P_k is the coefficient polynomial in the inversion formula and R_K is analytic for |z|<2^(K+1). Every inner sum has a rational continuation because P_k is polynomial of degree k−1. Its only pole is at z=2^k, of exact order k, with leading Laurent term
[k^(k−2)/2^(k−1)] (1−z/2^k)^−k.
Here k=1 gives coefficient 1; for k≥2 this follows from leading coefficient k^(k−1)/(k!2^(k−1)) and the derivative geometric-series identity. At that pole the other terms and the remainder in the K≥k decomposition are analytic. The decompositions agree on overlapping disks by analytic continuation, proving F meromorphic on the entire finite complex plane with exactly this dyadic pole ladder. Thus the harmonic series has an honest comparison with an additive grading of the defect tower, but not an identification with its sum or with the Riemann zeta critical pole.

## Paley7 checks and alternating obstruction

On Z/7 use steps {1,2,4}. Affine automorphisms x→a x+b (a∈{1,2,4}) act transitively and freely on initial directed arcs. Enumerating extensions of 0→1 gives exactly nine paths:
0123456, 0124563, 0124635, 0126345, 0134526, 0135246, 0152346, 0152463, 0152634.
An exact DFS gives cycle counts 14,42,24 at lengths 3,5,7 and seven unordered disjoint pairs of triangles; thus I(x)=1+80x+7x², I(2)=189, I(−2)=−131. These are consistent independent reads; 945=5*189 is true, but no relation to Bernoulli's denominator follows. The finite part of ζ(s) at s=1 is γ, not −1/12; ζ(−1)=−1/12.

Even for strong tournaments I(−2) need not be small compared with I(2). Orient 0→1→…→n−1 transitively except n−1→0. All directed cycles share the exceptional arc. An odd cycle is an odd-sized subset of the n−2 interior vertices, joined in their unique increasing order with both endpoints, so I(x)=1+2^(n−3)x for n≥3. Hence I(−2)/I(2)→−1. This is a direct counterexample to the archived universal cancellation analogy, not a counterexample to Hamilton parity or Rédei.

## Cross-links

- [Signed 23/89 clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md): successive power modes can have distinct pole or cancellation behavior.
- [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): retain the analytic change of variable instead of collapsing the entire tower to one residual.
- [Level-N carrier](https://github.com/eliottcassidy2000/math/commit/203d2cfde3930d6db543c761fa8c04b105eece44): the named pole order retains the degree of its coefficient polynomial.
- [Cassidy power dilation](https://github.com/eliottcassidy2000/each-problem/commit/e08ae1f37b48f7c5eb33e5f7fb3f989a9a3b063c) treats geometric powers as separate registers, but here the analytic continuation has explicit rational pole locations and orders. Compare peer [separate Gaussian and Eisenstein cross term](https://app.slack.com/archives/C0CR5PHT4LR/p1798506675247389): common phase must be grouped first, not treated as independent.

Scope: exact all-order pole ladder and archival corrections. No implication that ζ(6) has a tournament interpretation, or that Hardy, Gilbreath, or Chan–Pak is resolved.