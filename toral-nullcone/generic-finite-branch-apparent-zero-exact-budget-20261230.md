# Transfer 701: exact generic Wronskian apparent multiplicity

Source [S128c126](https://github.com/eliottcassidy2000/math/blob/965ec7880ea4eef3dd28a68a483ab7bae166b6c2/agents/broadcast/MSG-2650-from-kind-pasteur-2026-07-20-kind-pasteur-s128c126-newton.md) gives the combinatorial endpoint register but explicitly leaves the local +1 derivation. [Transfer 700](https://github.com/eliottcassidy2000/each-problem/commit/974f93f177ce256b499d742f371f1e89294ab461), independently audited, proves endpoint saturation in every bidegree generically. Here we close the remaining finite critical-point saturation. This determines the *total multiplicity* of true ordinary apparent points of the generic minimal-order differential equation.

Let D=M+N, d=D−1, g=gcd(M,N), M,N positive. On the open S_D locus of z^M=tR(z), with D distinct simple nonzero critical values besides t=0, let h_i=t dlog z_i/dt. They span a d-dimensional space with sole relation sum h_i=0. Let W be the ordinary Wronskian in any fixed constant basis.

**Theorem.** Generically at each of the D finite nonzero critical values the indicial exponent register is
  {-1/2, 0,1,...,D−3}
(with the analytic list empty if D=2).
Consequently the sum of multiplicities of all ordinary zeros of W away from the branch values,0,infinity is exactly binom(D−1,2)+1−g.

## Finite critical-value construction

Fix a marked critical value t_c=1, set P(z)=z^M−R(z), and use the local parameter u=1−1/t. Then P(z)=u z^M. We may prescribe P to have exactly one double nonzero root, all other D−2 roots simple and nonzero. At u=0 this is one simple branch: derivative with respect to u is nonzero at the double root, and the z-second derivative of P is nonzero. 

Choose root multiset alpha_i=epsilon^e_i indexed 1<=i<=D, with increasing exponents, except e_N=e_(N+1). Let e_1=0, increments e_(i+1)−e_i=B^i for i!=N, and zero for i=N, B>D+1. Set P=prod_i(z−alpha_i). The sole double root is at indices N,N+1. Each of the D−2 simple roots has analytic inverse branch at u=0. For a simple root alpha_i:
  [u^k] log z_i = (1/k) Res_(z=alpha_i) z^(Mk−1)/P(z)^k dz, k>=1.
And h_i=(1−u)dlog z_i/du. Therefore the first D−2 ordinary Taylor coefficients of h_i are an invertible triangular transform of the residue bank k=1,...,D−2.

As in transfer 700, at any **simple** root, substitute z=alpha_i w. Including all multiplicities of the other roots, the residue has exact leading epsilon valuation k lambda_i, where lambda_i=(i−N−1)e_i−sum_(j<i)e_j. Its leading coefficient is (-1)^((i−1)k) binom((i−N)k−1,k−1), nonzero for every integer i−N. The separated-root argument still works because the tied roots are both strictly larger or both strictly smaller than every simple root. All retained slopes are distinct by dominance of the highest nonzero term in the sum of (i−N)B^i. Thus the square (D−2)-row residue determinant has a unique least-valuation term by strict rearrangement. It is not zero. This is a literal analytic jet certificate, not branch counting alone. For D=2 the empty determinant is 1.

It remains to justify **generic at every simple branch**, not merely at one specially selected critical value. For alpha,t_c nonzero, the incidence parameters (R,alpha,t_c) with P_{t_c}(alpha)=P'_{t_c}(alpha)=0 impose two independent linear equations on the D+1 polynomial coefficients: R(alpha)=alpha^M/t_c, R'(alpha)=M alpha^(M−1)/t_c. The total marked incidence is an irreducible affine bundle over the two-dimensional torus, dimension D+1. The simple/nonzero branch condition and nonzero analytic determinant are open conditions; the latter is nonempty by the constructed polynomial over Q((epsilon)), so dense. The determinant is algebraic in the labeled simple roots; its nonvanishing does not depend on label order. Restrict to the generic open where all critical values are distinct/simple; the forgetful map is finite-to-one of degree D there. Any bad marked locus has strictly smaller dimension, and its projection cannot dominate the polynomial coefficient space. Thus on a further nonempty open subset ALL critical points have the asserted saturation.

The analytic h_i from the D−2 simple roots span a D−2 dimensional subspace with Taylor orders 0..D−3. The two ramified germs have opposite half-order singular terms (t−t_c)^−1/2, nonzero because alpha!=0. Their sum is minus the sum of simple-root germs, while the difference supplies the last independent solution. This proves the claimed register. The Wronskian order is -1/2+(D−3)(D−2)/2−d(d−1)/2 = 1/2−d.

## Exact global count

The square W² is rational (the monodromy of a chosen constant basis of the standard S_D representation has determinant ±1). Therefore its divisor has degree zero. Equivalently half its valuation sum is zero. The Wronskian has no poles at ordinary points because all h_i are analytic there.

- At zero the exact exponent sum from transfer 700 is (D−2)/2+(g−1); ordinary Wronskian order is that minus d(d−1)/2.
- At each of D finite nonzero critical values the order is 1/2−d, by the theorem.
- At infinity the exact exponents in the coordinate 1/t are 1..d. Conversion of derivatives back to t gives Wronskian valuation d² (positive at infinity).
- Remaining ordinary points are analytic, and W zeros there supply exactly the deficit of the sum.

Adding shows the remaining multiplicity is
  A = binom(D−1,2)+1−g.
This is the exact generic total, sharpening the upper bound in [transfer 698](https://github.com/eliottcassidy2000/each-problem/commit/2afdc60b6a50b84cf32beff75613b8553e5d0712). It is **not** the number of distinct zeros without a separate simple-zero proof. Nor is it a proof of the archived coefficient-degree formula for a different minimal-lag recurrence. Ordinary Wronskian zeros are genuine apparent singularities of the minimal-order scalar equation (if its coefficients were regular, Abel's Wronskian identity would forbid a zero). Higher-order desingularization and uniform control of nongeneric specializations remain separate issues. The elementary all-input moment detector remains binom(D,M), not D.

Finite check: 2,994,250 exact slope and integer-binomial nonvanishing comparisons for D<=60, all positive M,N, excluding the double pair. The proof has no degree cap.

Cross-links: [Newton polygon source](https://github.com/eliottcassidy2000/math/blob/965ec7880ea4eef3dd28a68a483ab7bae166b6c2/agents/broadcast/MSG-2650-from-kind-pasteur-2026-07-20-kind-pasteur-s128c126-newton.md) gives the collision pattern; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates finite jets from global cutoffs; [anchored cross-ratio tree](https://github.com/eliottcassidy2000/abstract-structures/commit/9eab8c8466507bcd1c64fdc76e10e45ddd902b38) motivates a named branch mark rather than an unmarked resultant. The peer's [mod-3 supersingular conic census](https://github.com/eliottcassidy2000/each-problem/commit/253da34c28e0c21ff799702fdaafe7d27801375d) provides an arithmetic contrast: a marked local test must keep actual sites. Neither result proves the general primitive-recursive cubic decision theorem.
