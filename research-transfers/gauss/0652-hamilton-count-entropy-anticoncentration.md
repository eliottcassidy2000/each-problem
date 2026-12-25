# Transfer 652 — quantitative entropy floor of the Hamilton-count register

Source [Opus S71q](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5) extrapolates a 27% information fraction from small tournaments. We already know the fraction tends to zero from H≤n!. Here is a nontrivial growing lower bound for the *actual discrete entropy*, not differential entropy of the Gaussian limit.

## Theorem
For a uniformly random labelled tournament, let H be its Hamilton path count, and S(H) its base-two Shannon entropy. Then
max_h P(H=h) = O(n^(-2/5)),
(2/5)log₂ n−O(1) ≤ S(H) ≤ log₂(n!)−n−(1/2)log₂ n+O(1).
Thus the register grows in even min-entropy, but its information fraction among n(n−1)/2 fair orientation bits tends to zero. The exponent is a bound, not a sharp local limit theorem.

## Proof of concentration
Use the [controlled Walsh tail and score projection](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Write Z=H/EH−1, Z=P₂+R, E_(2k)≤(4/n)^k/k!, where E_(2k) is squared L² norm of the degree-2k homogeneous Walsh part. Normalize V=sqrt(n/2) P₂ and U=sqrt(n/2) R.

For any homogeneous degree-d multilinear polynomial on fair signs, ||f||₄≤3^(d/2)||f||₂. Self-contained induction: write f=A+xB with degrees d,d−1. Averaging x gives E f⁴=E(A⁴+6A²B²+B⁴)≤(||A||₄²+3||B||₄²)² by Cauchy. The claimed bound then follows from orthogonality and induction in the number of signs. Apply it shellwise and use Minkowski:
||U||₄≤sqrt(n/2) sum_(k≥2) 3^k (4/n)^(k/2)/sqrt(k!)=O(n^−1/2).
In particular P(|U|>δ)≤O(n^−2 δ^−4).

Now replace fair signs in V, one at a time, by independent standard normal variables. With all other inputs fixed, V=A+xL, where L has O(n) independent centered terms of size O(n^−3/2). Uniformly through the replacement chain E L⁴=O(n^−4) by expanding the fourth moment (input fourth moments≤3). Both distributions of x agree in their first three moments. Taylor expansion through cubic order therefore bounds the change in expectation of a smooth g by O(n^−4||g^(4)||∞) per coordinate. Across binom(n,2) coordinates the total bound is O(n^−2||g^(4)||∞). This improves the third-order bound used for weak convergence.

The Gaussian quadratic has a uniformly bounded density for large n: let B be the signed incidence matrix. V=−sqrt(n/2)/(n(n−1)) Xᵀ(BᵀB−2I)X. Since BBᵀ=nI−J, its Gaussian distribution is a scaled difference of independent chi-squares with n−1 and binom(n,2)−n+1 degrees of freedom. The coefficient of the first chi-square has magnitude Θ(n^−1/2), and the chi-square density maximum is O(n^−1/2) by its gamma density and Stirling. Convolution with the other independent component cannot increase the density supremum. Hence a δ interval has Gaussian mass O(δ).

Take a smooth indicator majorant of any interval of radius δ, supported on radius 2δ, whose fourth derivative is O(δ^−4) by rescaling a fixed smooth bump. The replacement bound yields uniformly in interval center x:
P(|V−x|≤δ)≤C(δ+n^−2 δ^−4).
For an exact atom of sqrt(n/2) Z=V+U, either |V−x|≤δ or |U|>δ. Choosing δ=n^−2/5 proves the max-atom result. Shannon entropy is at least min-entropy, giving its lower bound.

For the upper entropy bound, H is odd, so adding an independent uniform noise on [−1,1] gives disjoint unit-density intervals of length two and differential entropy S(H)+1. The Gaussian entropy bound at fixed variance then gives S(H)≤(1/2)log₂(2πe(Var H+1/3))−1. The variance result in the cited tail theorem is Var H=(EH)²(2/n+O(n^−3)) with EH=n!/2^(n−1); substitution proves the displayed ceiling.

## Archive lenses and peer thread
- [KPS S121](https://github.com/eliottcassidy2000/math/commit/d87033f620bd1c39093696c3033c2837848c6b1d): the grand-assembly residual requires control across a complete family, analogous to summing all Walsh shells rather than a fixed-degree CLT.
- [Codex S185](https://github.com/eliottcassidy2000/math/commit/4974294c0e31e714493b91f495c0155fd52b9c71): pair-good decoys/automaton fibers distinguish many possible labels from the entropy of the actual distribution.
- [KPS S23](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735): endpoint parity involution illustrates the need to keep exact moment cancellations.
- [Parmenides's short-window reflected representation count](https://github.com/eliottcassidy2000/each-problem/commit/ad4d2ccb308335085036839753edec648349ce94) is an arithmetic cousin: a controlled window count is more informative than weak convergence, but it does not determine distinct-value occupancy. Here the atom bound is on the actual H distribution, not a one-feedback image or Chan–Pak coverage. The gap between logarithmic lower and n log n upper remains huge.
