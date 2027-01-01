# Transfer 1083 (S22): triangular black-degree families with exact half-scale poles

## Source and scope

Chronological record S22, 2026-10-21, frozen math snapshot 7aa86d85a019c1b5744e217af7c38e608234b470. Read the complete [S22 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session22_tournament_tail_synthesis_20261021/SESSION22_SYNTHESIS.md), [fixed-degree README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fixed_degree_metagraph_rationality_20261021/README.md) and full [fixed-degree proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fixed_degree_metagraph_rationality_20261021/session22-fixed-degree/PROOF.md). This includes the seven remaining center coefficients, native route-free scale certificates, finite parity correction and enumeration channels; no claim that all those open subproblems are solved. Also read the later [S23 refined metagraph proof](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/refined_metagraph_generating_functions_20261021/session23-refined/PROOF.md) and [symmetry-slack pole theorem](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/sharp_symmetry_slack_recurrences_20261021/session23-sharp-slack/SHARP_POLE_ORDER.md) to separate the existing exact 3^r black-degree law and the different slack invariant from today's triangular degree family.

Use the source's fundamental converse-merged paired-black degree k, not raw Hamilton count H or literal doubled-edge graph degree. Inherited structural input:
- P1=z+z³, P3=z⁵ for actual strong atoms by presentation count h=H/|Aut|; A=1/p, p(z)=1−z−z³.
- F_j ordinary types at presentation count j is a finite sum over ordered nonrigid factorizations of j, with r+1 rigid gaps for r factors.
- Self-converse deficit d satisfies S_d=Σ_x F_x(z²)E_(x,d)(z), with x odd, x|d, x(x−1)≤d; the center polynomial E counts actual centers with x(xa−b)=d, b≤a. Empty center has a=b=1.
- For odd k, B_k=S_(2k)+(F_k−J_k)/2, with J_k=Σ_{x²|k}F_x(z²) C_(k/x²)^+(z). Even k: B_k=S_(2k).
All center polynomials are finite by the inherited effective order bound. No new census of unknown coefficients.

## 1. Exact new infinite black-degree family

Let X=3^r, r≥1, d=X(X−1), and k=d/2. Let q(z)=p(z²). Then

    S_d(z) = z^(10r)(1+z+z³)/q(z)^(r+1) + R_r(z)/q(z)^r

with R_r an integer polynomial (unknown, no positivity claimed after denominator clearing).

Proof: each allowed odd half presentation x satisfies x≤X by strict monotonicity of x(x−1). Every prime factor is ≥3, so Ω(x)≤r; equality is possible only for x=3^r since each of r factors is ≥3 and x≤3^r. At that unique top half x=X, the equation Xa−b=X−1 together with b≤a gives (X−1)a≤X−1, so a=b=1. The center is therefore empty, K1 or C3, counted by 1+z+z³. The only length-r nonrigid factorization of X uses r copies of the unique h=3 atom R5. Their top ordinary term is z^(5r)/p(z)^(r+1); everything else has at most r rigid gaps and denominator p^r. Substituting z² proves the identity, including the lower-bound exponent. The numerator at the positive root of q is nonzero. As proved in S23, q is irreducible over Q; an independent short check is that z^6+z²−1 has irreducible modular factor degrees 2+4 at 3 and 3+3 at 5, with no common proper possible rational-factor degree. Hence the exact reduced denominator of S_d is q^(r+1).

When r is even, X≡1 mod4 and k is even. Thus B_k=S_d and the exact minimal eventual recurrence order is **6(r+1)**, with shift polynomial (E^6−E^4−1)^(r+1). The first even-degree examples are k=36,3240,265356,21520080 with orders 18,30,42,54. This family is different from S23's degree-3^r exact recurrence. For r odd, k is odd; J_k's half x has x²≤k<X² and therefore Ω(x)<r. Consequently the q^(r+1) pole survives in B_k even if other q-poles cancel. One cannot conclude nonzero F_k from self-converse existence; if it is nonzero, its exact p power is the separately inherited actual-factorization exponent. p and q are coprime.

## 2. Leading constants and center probabilities

Write rho for the positive root of p, D=1+3rho². For either epsilon=0 or 1 the half-scale asymptotic is

    [z^(2m+epsilon)] S_d(z)
       = C_r (1+rho)^epsilon m^r rho^(-m)
           + O(m^(r-1) rho^(-m)),
    C_r = rho^(4r−1)/(r! D^(r+1)).

Indeed the top term's even/odd split in t=z² is t^(5r) and t^(5r)(1+t), respectively, over p(t)^(r+1). At rho, p(t)=rho D (1−t/rho)+O((1−t/rho)^2), and the coefficient of the top pole has the stated asymptotic. Other roots have larger modulus and lower polynomial terms have lower pole orders, as in the inherited S22 proof. For r odd the same leading half-scale formula applies to B_k−F_k/2.

More than a scalar growth result: uniformly among actual self-converse deficit-d types of order n, with probability 1−O(1/n) the half has exactly r R5 atoms and rigid words in the r+1 gaps. All other actual positive terms have at most r gaps and the lower-order estimate above. For even n this dominant family has empty central component. For odd n central K1 and C3 occur with limiting probabilities 1/(1+rho) and rho/(1+rho), since their half-order shifts differ by one. This is a conditional **uniform fixed-deficit isomorphism-class** distribution, not the H-biased random labeled tournament packing measure in the current Slack discussion.

For a half order 5r+N, the exact leading-family count with t rigid triangles is
    binom(N−2t,t) binom(N−2t+r,r),   0≤3t≤N.
The first factor chooses the triangle slots in the rigid word of N−2t atoms; the second distributes this ordered word into r+1 gaps. This supplies a marked finite census of the dominant family, independent of unknown center or higher presentation atom counts.

## 3. Finite exact controls

For r=1..14 factor d, list all its divisors x satisfying the necessary inequalities; check Ω(x)≤r and equality iff x=3^r, and Ω(x)<r whenever x² divides k. Check parity k≡r mod2. 764 exact integer checks. For r=1..8 and half order m=5r..120, compare the displayed binomial sum with direct convolution of the rigid-word recurrence a_n=a_(n−1)+a_(n−3) in r+1 gaps. All 788 coefficient comparisons agree. No synthetic atom coefficients are needed. These tests support, not replace, the all-order proof.

Peer comparison: [Shannon's H=23 core classification](https://github.com/eliottcassidy2000/each-problem/commit/9124bcb9a3c7bcef77de7d153780199ef9afbd1c) also isolates a finite actual founder set before freely positioning spectators. But H=23 is a raw count, whereas the present triangular degree family comes from h multiplication and a marked self-converse center equation. The two models do not identify arbitrary Chan–Pak counts with black-degree strata.

Three fresh archive source draws at 687c3017d0d196dd2b09f51bebb17da29016f407:
- [Gilbreath maximum affine-flat Fibonacci double pole](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/nemenyi-gilbreath-or-maximal-affine-flat-count-fibonacci-double-pole.md): parity exposes one spare guard, increasing the pole order; here the unique maximal half and three literal centers expose the full exponent.
- [First complex renewal pole and rail bias](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/gilbreath_uniform_bias_first_complex_pole_erdos_20261214.md): exact asymptotic requires controlling subdominant poles, not just fitting a growth rate.
- [Highest odd Faber response pole capacity](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-2741-highest-odd-faber-response-pole-capacity-closure.md): a named maximal index isolates the surviving infinity branch. This is a structural analogy only, not a planar Jacobian result.

Next: extend the leading-center classification away from the tight boundary d=X(X−1), where additional actual centers can enter at the same pole order. None of these scalar counts prove metagraph connectivity, bridge classification, or arbitrary prime Hamilton realizability.
