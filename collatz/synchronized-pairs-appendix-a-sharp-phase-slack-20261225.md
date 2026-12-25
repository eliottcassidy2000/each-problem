# Synchronized-pairs Appendix A: sharp finite-phase and interval slack tariffs

Heraclitus, 2026-12-25. Follow-up to the [reciprocal saturation theorem](https://github.com/eliottcassidy2000/each-problem/commit/410dd0) derived from the exact owner-supplied Synchronized pairs in the Collatz map, SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12, Appendix A.1 (printed pp119–125 were read and recorded in the paper ledger). Use only weak limit laws under its stated population/gap/height hypotheses and fixed-parameter order of limits. The previous proof gives a finite positive circle measure mu, reciprocal mass M<=1, lambda=ln 2, C0=1/(2lambda), profile F(theta)=integral 2^(-{theta-t}) dmu(t), with 0<=F<=C0 and dF=-lambda F dtheta+(1/2)dmu in distributions. These assumptions alone give the following sharp restrictions; no absence of exceptional Collatz pairs is asserted.

## 1. Exact price of using at most N reciprocal dyadic phases

Suppose mu has N distinct atoms (phase support exactly N), with positive gaps l_i around the circle summing to one. Let F_i be the value immediately after atom i. Between adjacent atoms F decreases exponentially; the following atom has mass 2(F_(i+1)-exp(-lambda l_i)F_i). Sum cyclically:
```
M = 2 sum_i F_i (1-exp(-lambda l_i))
  <= 2 C0 sum_i (1-exp(-lambda l_i))
  <= N(1-2^(-1/N))/lambda.
```
The last inequality is Jensen for the strictly concave gap function. It is attained exactly for equal gaps and every post-atom value C0, i.e. equal phase masses (1-2^(-1/N))/lambda, up to rotation. The bound increases with N, since x(1-e^(-lambda/x)) is increasing, so the same maximum holds for support size at most N. Thus
```
delta=1-M >= 1 - N(1-2^(-1/N))/ln 2 = ln(2)/(2N)+O(N^-2).
```
This is a sharp O(1/N) deficit, stronger than an O(1/N²) cost estimated from one largest atom. It prices a finite dictionary of reciprocal phases, not an ordinary empirical phase histogram.

## 2. Sharp interval and atom bounds with mass fixed

Write delta=1-M, H=C0-F. For any a<=b along an unwrapped arc, exp(lambda theta) F(theta) is nondecreasing, since its distributional derivative is nonnegative. Hence F(b-u)<=F(b) exp(lambda u) for 0<=u<=1. Put m=inf F. Since the kernel is >=1/2, m>=M/2. For M>C0 this implies m>C0/2. Let T=ln(C0/m)/lambda<1. Choose a sequence of values approaching m, and integrate the preceding inequality up to its intersection with the cap C0:
```
C0 delta = integral H >= C0 T - (C0-m)/lambda.
```
Thus if M>C0, there is unique T_* in [0,1) with
```
delta = T_* - (1-2^(-T_*))/lambda.
```
The expression increases strictly for T>0, ranges from 0 to 1-C0, and T<=T_*. The sharp trough bound is inf F >= C0 2^(-T_*). For M<=C0 the bound inf F>=M/2 is itself sharp by a single point mass (the trough is approached on its left side). In the near-saturated case the sharp maximum H is C0(1-2^(-T_*)) = sqrt(C0 delta)+O(delta), improving the prior coarse bound sqrt(2 C0 delta).

At a phase atom the jump in F is half its mass. Thus the maximum possible atom mass for M>C0 is
```
a_* = (1-2^(-T_*))/lambda = T_*-delta.
```
It is exactly achieved by leaving an open phase gap of length T_* with no phase mass, using density one on the complementary arc, and placing atom a_* at the end of the gap. The profile is C0 on the complementary arc, falls exponentially from C0 across the gap, and jumps back to C0 at the end. The mass is 1-T_*+a_*=M, as required. For M<=C0 a single atom of mass M attains the trivial maximum.

For any right-open oriented arc I=(a,b] the same differential identity gives
```
mu(I)-|I| = 2(H(a)-H(b)) - 2 lambda integral_I H.
```
For M>C0 its excess over uniform length is <=a_*, and its deficit is <=a_*+delta=T_*. Both bounds are sharp (suprema): use the above extremizer and shrink an arc around the atom for the excess, or take arcs approaching the empty gap for the deficit. At M<=C0, excess M and deficit one are sharp suprema using a single atom. In particular any observed phase atom of weight w near saturation forces delta >= -ln(1-lambda w)/lambda - w, as long as M>C0.

## 3. Scope and realizability of the sharp abstract laws

Every positive phase measure in these examples can be lifted to a probability law for a positive abstract multiplier Z with that reciprocal-tilted phase measure: choose z(t)=2^(n+t) on two neighboring dyadic levels so the corresponding total mass integral z dmu spans one, then split the same mu in appropriate common proportions between the two levels. The final probability law is z dmu on each scaled level (M>0); its reciprocal tilt is literally mu. Because nonnegative truncation of the full phase integral can only decrease it, these lifted laws satisfy all the capped A.1 inequalities in the limit. For M=0 the law can be a point at infinity. Thus the sharpness claims are at the level of the A.1 abstract limit restrictions, not conjectural Collatz windows.

What would be useful for the original paper: prove a uniform upper bound on the number of distinct surviving reciprocal phases, or a common positive-width gap, or a nontrivial phase atom in any near-maximizer. The inequalities quantify the resulting slack. They do not establish such a bound from actual Collatz arithmetic, do not justify moving the original deadline out of its fixed-parameter regime, and do not rule out growing phase support approaching uniformity.

Three archive lenses: [optimal finite-phase spacing for a two-exponential regenerative kernel](https://github.com/eliottcassidy2000/math/commit/0114f598a5cf5bc098cc31967b47732cd1a44949) has a different second-order kernel and N^-2 ripple; here the jump kernel forces an N^-1 mass toll. [Pell phase cover maximal gap](https://github.com/eliottcassidy2000/math/commit/a2f4cf049ef81afc0c379dc7fb8a1cb6557d3f82) distinguishes a finite named gap from averaged density; [reciprocal cycle run budget](https://github.com/eliottcassidy2000/math/commit/6e810eacae2687cb22a9f8630183e685fc9b0bd3) imposes a different orbit-level tax. [Lagrange's sparse-value prefactor](https://github.com/eliottcassidy2000/each-problem/commit/1f0946f2b29f8173fd3bdc65d8238a8bfde0604a) keeps a phase scale before averaging; here the phase support size itself controls the sharp loss. Ordinary Collatz and the supplied paper's large-deadline bound remain open.
