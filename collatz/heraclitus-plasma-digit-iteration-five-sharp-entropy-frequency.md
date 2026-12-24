# Plasma ternary digits: sharp entropy constants, radix-five iteration, and square-root Fourier contraction

24 Dec 2026. [Pinned ternary_digits.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/ternary_digits.tex) read completely L1–1218 (EOF). Three scoped improvements to its one-track T1 digit and prime-to-six offset arguments. These use source split/entropy lemma and the proved elementary frequency bounds, not a Collatz convergence assumption. The two-track proof is in a later chapter; no automatic stronger two-track exponent asserted.

## 1. Sharp ternary entropy and first norm constants

For a ternary probability vector p, let Upsilon=|p0+p1 ω+p2 ω²|²=(3/2)∑(p_i−1/3)². Write D=log_2 3−H_2(p) for the entropy deficit in bits, with entropy of the three probabilities. Then, sharply,
```
D >= (4/3) Upsilon,
||p−uniform||_1 <= (4/3) sqrt(Upsilon).
```
For the L1 inequality, unless all deviations vanish, their positive and negative masses both equal A>0. One side of the sign split contains just one coordinate; the other has at most two. The squared sum of deviations is at least A²+A²/2, so Upsilon≥9A²/4 and L1=2A. Equality is possible whenever the two coordinates on the larger side of the sign partition are equal deviations.

For entropy, fix t=sqrt(Upsilon) in (0,1). The vector maximizing entropy at fixed ∑p_i=1 and ∑p_i² is interior. To see this at a boundary with two unequal positive entries, insert ε in the zero entry, adjust the two positive entries by O(ε) to maintain both constraints (the 2×2 derivative is nonsingular). The entropy gain −ε ln ε dominates O(ε). At the boundary with two equal entries 1/2, insert ε and take the other two entries (1−ε)/2 ± sqrt((2ε−3ε²)/4), which preserves ∑p_i²=1/2; their entropy changes by O(ε) by Taylor expansion and cancellation of the two opposite first-order displacements. The ε ln ε term again dominates. The remaining one-positive-entry boundary is t=1.

At the interior constrained maximum, log p_i=A+B p_i by Lagrange multipliers; the two constraints have independent gradients for t>0. A strictly concave logarithm intersects a line at most twice, so at most two distinct p_i occur. Up to permutation the possibilities are p_+(t)=((1+2t)/3,(1−t)/3,(1−t)/3) and p_−(t)=((1−2t)/3,(1+t)/3,(1+t)/3), the latter only for t<=1/2. The deficits in nats obey
```
D_−'(t)−D_+'(t) = (2/3) ln[(1−t²)/(1−4t²)] >=0,
D_−(0)=D_+(0)=0.
```
Consequently the one-large branch minimizes deficit. On that branch set
```
F(t) = [(1+2t)ln(1+2t)+2(1−t)ln(1−t)]/3 − (4ln2/3)t².
```
One has F(0)=F(1/2)=F'(0)=F'(1/2)=0 and
```
F''(t)=2/[(1+2t)(1−t)] − (8/3)ln2.
```
Because 2/3<ln2<3/4 (e.g. midpoint/trapezoid of 1/x on [1,2]), F'' is positive at 0 and 1/2, negative at 1/4, decreases until 1/4 and increases thereafter. It has exactly two zeros in (0,1/2). Hence F' first increases, then decreases, then increases, crossing zero once inside (0,1/2); with endpoint values zero, F>=0 on [0,1/2]. After 1/2 F' is positive, so F>=0 up to 1. Division by ln2 proves the bits inequality; equality at (2/3,1/6,1/6) gives sharpness. Uniform and boundary endpoints covered by continuity. QED.

Thus the digit facts in Plasma improve from sqrt(2 E Upsilon) to (4/3)sqrt(E Upsilon), and from D>=Upsilon/(3ln2) to D>=4Upsilon/3. Its information budget may be multiplied by 3/4 rather than 3ln2: a factor 4ln2 improvement in the coefficient obtained from that step. Exact equality examples are literal probability vectors; independent numerical grid of 45,451 ternary laws with denominator300 found both extrema 4/3 without violation.

## 2. Exact radix-five iteration for fair gaps

Use precisely Plasma's gap setting, I_h(j) the expected conditional squared character, L=log_2 Q, d=v−1/2, excess a=(h−j)_+, F_l=I_l(l−a). The proved source split I_h(j)<=I_h(r)I_(h−r)(j−r) and monotonicity of F apply exactly as before. The entropy budget in source is valid when θh+L≤(1/v−ε)j, with θ=log_2 3 and ε=1/2000.

For v=1/2 take integer w>a, L≤w/20, m=floor(w/128), r=4w−m. For w>=256, m>=w/256. For 5w−m<l<=5w, we have l−r>w>a and r<l−a. Split at r and use monotonicity:
```
F_(5w) <= F_l <= I_l(r) F_(l−r) <= I_l(r) F_w.
```
The entropy-budget hypothesis for h=5w, j=r holds uniformly:
```
5θ+1/20 < 5·65/41+1/20 = 7.976829...
< (2−1/2000)(511/128) = 7.982378...
<= (2−1/2000)r/w.
```
Here θ<65/41 follows exactly from 3^41<2^65. Average over the m positions, apply the source sum bound, and obtain
```
F_(5w) <= C (ln(2w)/w) F_w.
```
For smaller w use monotonicity and enlarge absolute C. This is radix five (rather than the source's 12); finite constants may grow because the averaging window is short, but the theorem is asymptotic with constants depending on B.

Take p=floor(2B)+1 and w0=floor(h/5^p). Under either of
```
epsilon_B = 1/(40·5^p)   for general Q,
epsilon_B = 1/(2·5^p)    for Q=1,
```
use the same hypotheses h≤(1+epsilon_B) j and log_2 Q≤epsilon_B h. For h>2·5^p, w0>h/(2·5^p)>a and L≤w0/20 (or zero). Iterating gives I_h(j)<=F_h≪_B (ln(2h)/h)^p, so the same O_B(h^(−B)) first-norm estimate follows. The small h regime has trivial distance ≤2. The source's reduction I_h(j)≤F_h when h<j and descending-order multi-digit resampling remain identical. For B=5, general Q now epsilon=5.12e−10 versus 12^(−12)=1.12157e−13 (4565×); Q=1 epsilon=1.024e−8 vs 1/(2·12^11)=6.7294e−13 (15217×).

For the full bias range v∈[.49,.51], a parallel version uses radix six, m=floor(w/16), r=5w−m and L≤w/8. Indeed
```
6θ+1/8 < 6·65/41+1/8
< (100/51−1/2000)(79/16).
```
The same split averaged over 6w−m<l<=6w gives F_(6w)<=C(ln(2w)/w+d²)F_w. Iterating p times now permits w0=floor(h/6^p), w0>a, L≤w0/8; in the source parametric formulation this corresponds to replacing every use of 12 by 6 and requiring the indicated modulus budget. Radix five is the smallest possible integer in the fair simple fixed-window split scheme: with F_(bw) and l−r≥w, r≤(b−1)w, even without auxiliary modulus the entropy reserve requires bθ<2(b−1), hence b>=5. Uniform bias .51 similarly forces b>=6. This is not a lower bound on all possible nonlinear digit proofs.

## 3. A stronger prime-to-six frequency contraction

Source's F_n(a) and R_n are first-norm Fourier readouts conditioned on odd count. It proves the following two ingredients for representative 0<|a|<Q/2, a=2^(n−1)a_0 with odd a_0, ℓ=max(n,2): F_ℓ(a)≤λ0<1 and F_ℓ(a)≤C/√ℓ, the latter by the truncated sign argument. It also proves the conditional product inequality on arbitrary pieces, allowing frequency to change by units after each piece. Its subsequent iteration obtains R_m≪m^(−1/4) for log_2 Q≤m/2 by separating n≥√m.

A stronger bound R_m≪m^(−1/2) follows with the same ingredients. For m>=4 iteratively choose the next piece size ℓ_i from the current nonzero frequency, stopping immediately once their accumulated lengths reach m/2. Before stopping the length used is <m/2; each ℓ_i≤max(log_2 Q,2)≤m/2, hence all pieces fit within m. The unused remainder contributes at most 1. For any allowed sequence of frequency changes let P be the product of the piece factors; if P=0 there is nothing to show. For each i,
```
P <= C λ0^(i−1)/sqrt(ℓ_i),
ℓ_i <= C² λ0^(2i−2)/P².
```
Summing gives m/2≤∑ ℓ_i≤C²/[P²(1−λ0²)], so P≤C sqrt(2/(1−λ0²))/sqrt(m). This is uniform over the branches in the source maxima; induction through its product bound gives the asserted R_m. Unlike splitting on a single large n threshold, the argument prices the completed total length rather than the largest individual piece.

For general E>0 split the word into p=ceil(2E) pieces of almost equal size as in the source. If log_2 Q≤m/(3p), each piece has length at least 2 log_2 Q for large m; the new bound gives R_m≪_E m^(−p/2)≪_E m^(−E). Thus in its equation ternary_digits_frequency one may use ζ_E=1/[3 ceil(2E)] in place of 1/[3(floor(4E)+1)]. The later Plancherel/truncation step is unchanged and retains its required choice E=3B+6. All are statements about uniform parity words and the source's offset distribution, not about a single actual integer orbit.

## Structural echoes

- [S20bc multi-category observer dimension](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63): keeping all category records changes the effective norm; sharp entropy/character bounds price a different but precise ternary observer.
- [Erdős #142 stationary return receipt](https://github.com/eliottcassidy2000/each-problem/commit/1b9bdc1c163ff246f3908654b1636bac0fe36450): the completed total duration, not a chosen large subblock, provides the resource lower bound; here the geometric λ0 weighting profits from prior pieces.
- [Rank-aware separation basis](https://github.com/eliottcassidy2000/each-problem/commit/a7454d74e9a4b57dfd11ff7d302161eecaee2866): improve finite constants without altering an infinite arithmetic premise. The sharp entropy, radix, and character-budget savings likewise do not supply the missing fixed-positive orbit theorem.
- Lagrange's source-led [three-height reciprocal certificate extension](https://github.com/eliottcassidy2000/each-problem/commit/a9d83ce01433047ea1e55e9fee83b50c2fd1ae05) keeps boundary costs rather than fitting a global constant; his [multiblock color-state rank](https://github.com/eliottcassidy2000/math/commit/299318fb761734e9af6df63cf9dc7d366152eb23) consolidates read constraints. The present gain is in T1's quantitative admissible window, not the asymptotic density or termination claim.
