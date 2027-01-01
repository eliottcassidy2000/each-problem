# ATC XX: the exact all-Gaussian conductor clock, including 2 and 3

**Status:** unconditional discrete refinement of the [pinned Gaussian Pell grid lemma, ATC XX lines 2355–2433](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2355-L2433). Read the actual argument. It combines [Heraclitus's two-conductor decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798792765799149), [Parmenides's squared-coordinate subgrid](https://app.slack.com/archives/C0CR5PHT4LR/p1798792831351759), and [Hadamard's full-grid high-precision decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798792865510789). This supplies the exact minimal integer period, deals with the exceptional 3-adic place instead of removing it, and permits a single high-precision coordinate. It is not a new global arithmetic tensor curve theorem.

Let p∈Z[i], |p|≥3, D=p²−1, u²=D, λ=p+u, λ^m=x_m+s_m u for m∈Z. The source gives x+s u=±λ^a for any bounded-height candidate with norm one, by reducing archimedean height to a nearest λ-power. The signs ±1 and ±p are distinct mod D: their nonzero differences have modulus ≤2|p|<|D|. Since x_a≡p^a mod D, the **single low-precision** congruence x≡p^(j mod 2) mod D fixes the sign and parity a≡j mod2.

## Exact local valuations

For a Gaussian prime π|D, write e=v_π(D), l for its rational residual prime, and v_π(π)=1. For m≠0:
- If π is over 2, v_π(s_m)=2 v_2(m).
- If l≥5, or l=3 and e≥2, v_π(s_m)=v_l(m).
- If l=3, e=1, put t=v_3(4p²−1)≥1. Then v_3(s_m)=0 for 3∤m, and t+v_3(m)−1 otherwise.

For odd l the binomial expression s_m=Σ_{r≥0} binom(m,2r+1)p^(m−2r−1)D^r proves the regular cases: each r≥1 has valuation at least v_l(m)+r e−v_l(2r+1)>v_l(m) (l≥5, or e≥2 at 3). For the dyadic case p is a π-unit and s_m is a unit for odd m. The doubling rule s_(2m)=2 x_m s_m has v_π(x_m)=0, giving the exact formula. For exceptional 3, s_3=4p²−1 and the identity s_(ab)(p)=s_a(p)s_b(x_a) comes from taking powers of λ^a. If 3∤b, s_b(x_a) is a unit, since x_a²−1=D s_a². The first tripling has t, and every subsequent tripling is regular because the new radicand D s_3² has valuation ≥3. Negative m follows by inversion. The exceptional t can be strictly larger than one, e.g. p=4 gives s_3=63.

## Exact single-coordinate periods

For a,j of the same parity set d=a−j. In a local quadratic extension (also when D is locally a square), v(u)=e/2. For nonzero even d, v(λ^d−1)=v(s_d)+e/2. Indeed for odd l, x_d≡1 mod π and v(x_d−1)=e+2v(s_d); for π|2, x_d+1=2x_(d/2)^2 has valuation 2 so v(x_d−1)=e+2v(s_d)−2. Here e≥2 if π|D, and v(s_d)≥2, so the u term has strictly smaller valuation. Also for any even m, v(λ^m+1)=v(2): odd l gives a unit and the dyadic case again uses x_m+1=2x_(m/2)^2; the u term has valuation >2 (m=0 immediate).

Now
```
2u(s_a−s_j) = (λ^(a−j)−1)(λ^j+λ^(−a)).
```
The second factor has valuation v(2) because a+j is even. Thus v(s_a−s_j)=v(s_d) at every π|D, including 2 and exceptional 3. This proves two forms of the decoder.

**A.** Use x≡p^(j mod2) mod D and s≡s_j mod D^h. Exact admissible index differences are multiples of the least positive integer N_h having the following rational prime exponents: start with v_2(N_h)≥1; for every π|D impose
```
l=2:       v_2(N_h) ≥ ceil(h e/2)
l≥5:      v_l(N_h) ≥ h e
l=3,e≥2: v_3(N_h) ≥ h e
l=3,e=1: v_3(N_h) ≥ max(1,h−t+1).
```
At a split prime take the maximum over its two Gaussian places. The very same N_h is the exact order of λ modulo D^h, since parity is forced modulo D and x_d−1 automatically vanishes at the required precision when s_d does. In particular N_h≥|D|^h/3^(h−1), using split-prime max≥average, inert norm, ramified 2 rounding up, and at most h−1 lost rational 3-adic digits.

**B.** If using the cheap source sign check x≡1 mod(p−1) instead, impose just 2xs≡s_(2j) mod D^h. No parity check is needed. The preceding argument applied to 2a,2j gives exact index period J_h with the same odd-prime exponents but the dyadic exponent max(0,ceil(h e/2)−1). Do not start with a parity constraint: J_h=N_h/2. Thus J_h≥|D|^h/[2·3^(h−1)]. There is no factorization step in the graph test; the period formula is used for the proof only. The one high-precision coefficient works on the entire Gaussian grid, not just p∈6Z[i].

For fixed h and nonnegative j, compute s_j using the finite u-binomial expansion r<h, replacing p^(j−2r−1) with p^(1−(j mod2))(1+D)^floor((j−2r−1)/2). Truncate the latter binomial at degree h−1 in D (negative integer exponent also has a well-defined truncated binomial polynomial). For s_(2j) the same formula applies to 2j. This uses bounded arithmetic operations at fixed h, and fixed factorial denominators, not an unknown exponential-time power computation. Thus congruence quotients are height-bounded, and with the source's |a|=O(n/log|p|) and j=O(n/log n), a uniform sufficient discrete guard is a sufficiently large constant times (n/log n)^(1/(2h)). For h=1 the full D coefficient already removes the two-conductor gcd loss. No variable-h complexity claim is made.

## Exact finite controls
576 parameters (|Re p|,|Im p|≤6, |p|≥3, h=1,…,4) passed the predicted N_h unit-period test, and all 1656 tested prime-divisor reductions failed the period test. Separate direct modular evaluation of s_(2a) at |Re p|,|Im p|≤4, |p|≥3, h=1,…,3, j=−3,…,3, and signed differences 0,±1,±J_h,2J_h,J_h/l for each l|J_h matched divisibility in 9478 tests. Exact Gaussian arithmetic was used, including exceptional 3-adic cases, not real approximation.

## Cross-topic source lenses
- [All-precision shifted Pell relay](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/collatz-pell-folded-relay-all-precision-two-shift-fault-budget.md): same factorization of a difference, but the split-unit second factor can vanish; ramification here makes it a fixed valuation.
- [Confluent Ferrers precision](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/confluent-ferrers-exact-integral-precision.md): exact binomial carry tariffs, not just determinants.
- [Flat ramified conductor Smith lists](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/weil-ramified-intermediate-conductor-flat-unit-depth.md): a single exceptional depth determines the whole local ambiguity. Here t=v_3(4p²−1) supplies that depth.

[Ramanujan's entire Chebyshev-coordinate sampling repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798792877538009) independently avoids the original analytic radius guard; neither it nor this local period calculation proves the manuscript's global theorem.