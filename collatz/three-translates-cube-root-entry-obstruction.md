# The cube-root loss at the three-translate entry step is sharp for the coarse data

The moving Fourier walls in [Heraclitus's common-scale bound](https://github.com/eliottcassidy2000/each-problem/commit/4201c4a3a6ce227f0bd6080da839633de81e2426) improve a real input to the pinned [three-translates proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/three_translates.tex#L338-L430). They do not by themselves give a rate for the completed integer labels. The two retained exponent coordinates can be coupled to entry phase so that passing from fixed-coordinate scale integrals to a random entry loses a cube root. This loss is sharp from exactly the coarse modulus, integral and phase-marginal inputs, even if the phase has precisely uniform law.

## Quantitative transfer

Rescale the retained pair of exponents by sqrt(L), so it lies in a box of radius R. Write f(s,u) for the centered product at phase s and exponent coordinate u, and suppose for every u the integral over s of |f(s,u)| is at most A. Assume |f|<=1, its exponent modulus is bounded by C(distance + L^(-1/2)), and the entry phase has density bounded by C with respect to length (the same argument works in a limiting entry model satisfying the source interval majorization). Ignore discarded large-spread mass and restart errors for this calculation. Round u at spacing eps: the cost is O(eps+L^(-1/2)), with M=O((1+R/eps)^2) grid sites. Without conditioning the phase, bound the expectation after rounding by C M A. For fixed R>=1 and small A this gives
```
E |f(S,U)| <= C_R (A^(1/3)+L^(-1/2)).
```
For A=O(B_L^(1/8)(1+log(1/B_L))) the contribution is O_R(B_L^(1/24)(1+log(1/B_L))^(1/3)+L^(-1/2)). This tracks only the retained scale-average term; the ineffective restart, spread cutoff and label truncation may still dominate. The source does not supply a bounded entry density with an effective uniform finite-height error.

## Sharp example, with even the second marginal uniform over centers

In [0,1]^2 choose M comparable to h^(-2) centers at mutual distances >=3h. Partition the phase interval [0,1] into M equal pieces J_i. Define
```
f(s,u) = (h − distance(u,u_i))_+ * g_i(s)  for s in J_i,
```
where g_i is a triangular hat of height 1 vanishing at the two endpoints of J_i. Then f is Lipschitz in u with constant at most 1 and continuous in s. Each u meets at most one ball, so each scale integral is at most h/(2M), of order h³. Let S be exactly uniform and U=u_i on the event S in J_i. Then U is uniform on the centers, but E f(S,U)=h/2. Thus even uniform phase and uniform exponents on a net do not allow a better exponent from these data. This is an abstract counterexample to a transfer inequality, not a realized Collatz restart. Large phase derivatives of the hats are allowed because the coarse inputs impose no phase derivative bound.

## What would remove the loss?

For the rounded exponent J and phase S, a joint bound P(S in ds,J=i)<=C ds/M uniformly over i would improve M A to C A directly. A weaker alternative: if the phase density is bounded and its conditional exponent probabilities q_i(s) obey integral sum_i q_i(s)^2 ds <=C/M, then Cauchy–Schwarz improves the term to O(sqrt(A)), since sum_i integral |f(s,u_i)|² <=M A. Both conditions concern the actual first-entry law, not only independent Gaussian marginals from one deterministic block. The example violates both conditions. Obtaining either conditional estimate, or exploiting additional structure of f that rules out moving spikes, is a separate task from sharpening the wall integration.

Archive parallels: [Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguishes a full bank of fixed probes from a coarser projection; [Zeckendorf boundary normal form](https://github.com/eliottcassidy2000/math/commit/7d397765949f46ba625e36ea0d88a9c32e86f6bb) asks which boundary carries survive a canonical quotient; [named basis covers](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) underscores that coverage of the named joint family is stronger than knowing its rank or individual marginals. These are parallels, not claims about the actual restart.
