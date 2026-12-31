# When do both first-hit clocks become uniform on a growing finite quotient?

**Conditional sufficiency, unconditional obstruction.** The only non-elementary input to the positive direction is the first specified-duration trit estimate in [Plasma, ph_precision_digits](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L4145-L4284), via the [exact integer block comparison](https://github.com/eliottcassidy2000/each-problem/commit/c11df050af3d121f4f7c8d841e12bb797cf88683). This is a transfer of a stated source result, not an independent certification of the preprint. Compare [log-weighted two-clock mixing](https://github.com/eliottcassidy2000/each-problem/commit/d1e76cfd96f854200cf7129f89b3cbb2e8d2d437) and [Plasma's sparse joint local limit](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13807_sharp_joint_first_arrivals/_index.md). Here sampling is ordinary uniform in a single shell, the target can fill a whole growing lower interval, and its exact first site is retained. We do not assert clock uniformity after conditioning on an arbitrarily rare hit.

## Statement

Let n=log₂ X→∞, α=log₂ 3, β=2−α, c=β/10. Choose odd x uniformly in [X,2X). Optionally restrict x to an arbitrary odd class mod 2^(u+1) and a class mod 3^r, with u+r≤n^(1−ε) for fixed 0<ε<1. Use S(x)=(3x+1)/2^e, e=v₂(3x+1). At the first visit to any set A of odd integers ≤X^(1−c), record

* the **exact** site y;
* the clock vector (J,E) of number of S steps and total divisions by two, reduced modulo any full rank lattice Λ=Λ_X≤ℤ².

Use a single cemetery symbol on misses. Compare this law in TV to the following reference: use the **unrestricted** odd shell's hit-site subprobability on A, put a fresh uniform clock in ℤ²/Λ on each hit, and keep the unrestricted miss probability. There is no division by the hit mass.

The error tends to zero **uniformly over A and allowed source classes** if and only if

    λ_X = min_{(a,b)∈Λ* \ {0}} √( n(a+α b)² + b² )  → ∞,                (1)

where Λ* consists of real linear forms taking integer values on Λ. Necessity needs only the unrestricted shell and the one target A consisting of **all** odd integers up to X^(1−c). Both conclusions hold along any subsequence of scales.

For any fixed quotient (1) holds by irrationality and discreteness. No small-discrepancy restriction on the prescribed binary prefix is necessary, unlike the fixed-time exact-duration law.

## Why this is the right geometry

Write D(s,l)=(s/√n,l−αs). The dual of DΛ consists of (√n(a+αb),b) with (a,b)∈Λ*. If (1) holds, the covering radius of DΛ is O(1/λ_X). Here is a planar proof. In the dual choose a shortest vector of length λ_X and complete it to a basis (it is primitive). Reduce the parallel component of the second vector to ≤λ_X/2 in magnitude. Its perpendicular component has magnitude ≥√3 λ_X/2 by minimality. The dual basis therefore has both lengths O(1/λ_X). Rounding its coefficients proves the assertion, for every translate too.

Thus in **each prescribed coset** of Λ, for any real s₀, one may choose an integer pair (s,l) with

    |s−s₀|=O(√n/λ_X),          |l−αs|=O(1/λ_X).                          (2)

## Sufficiency: retime before taking the physical endpoint

Take t=⌊cn/10⌋. The unrestricted experiment runs t steps. For a prescribed class let k count the odd shortcut letters in the u trials after the initial odd. These are fixed by that binary class. Let Δ=u−2k. Choose (s,l) as in (2) with **s₀=−Δ/β** and run the restricted experiment for t+s steps. Then s=o(n), and

    2s+Δ−l=o(√n).

The sign of the centering is important: the restricted mean duration at fixed step count has displacement Δ. The time change absorbs even a displacement much larger than √n.

Here are the block details. Use the [integer comparison](https://github.com/eliottcassidy2000/each-problem/commit/c11df050af3d121f4f7c8d841e12bb797cf88683) with a common suffix length m=⌊t^(1/3)⌋. The proof applies unchanged to either step count T=t or t+s: T is comparable to n, 4T+r log₂ 3<n with a linear margin, m comparable to T^(1/3), and u+r≤T^(1−ε/2) eventually. Up to o(1) TV:

1. Use the same m trailing independent geometric exponents of masses 2^(−e) in both models, with total V and induced offset modulo 3^m.
2. The unrestricted elapsed clock is E₀=V+NB(t−m); the marked one is E₁=V+u+NB(t+s−m−k). NB(j) sums j fresh positive geometric variables.
3. Draw the odd endpoint uniformly in the shared offset class modulo 3^m in the interval [Z,2Z), Z=3^T X/2^E for the corresponding clock. Indeed the trits above m were replaced by independent uniforms. Mixing the finer progressions is equivalent up to exponentially small TV to the coarse progression since at E≤4T every fine progression contains X/(2^(E+1)3^r)+O(1) sites. Larger E have exponentially small probability.

The last model is a distributional description of (E,endpoint); it does not claim the random suffix itself is preserved jointly with the physical endpoint.

Condition on the common trailing exponents. The two remaining negative binomials, after adding u and shifting by l as indicated, have means differing by o(√n) and variances asymptotic to 2t. Their TV distance after alignment is o(1): the mass formula binom(h−1,j−1)2^(−h), Stirling in fixed standardized windows and Chebyshev outside give the discretized normal approximation in TV. Couple with E₁=E₀+l except on o(1) mass. Then the scale ratio Z₁/Z₀=2^(αs−l)=1+o(1), and the same-progression uniform laws couple to **equal integers** except on o(1) mass by counting the symmetric difference of the intervals. All errors are uniform in the requested coset, class and target.

For E≤4T each intermediate physical value is at least X/2^(4T)>X^(1−c), so no earlier hit was missed. Continuing from the common integer endpoint gives identical hit sites and the clock shift (s,l), or two misses. This proves closeness to the unrestricted law shifted by *any* prescribed group element. Average over that element: convexity of TV gives the comparison claimed in (1) without multiplying errors by the group order.

## Necessity: a dual frequency visible at the actual landing site

Suppose along a subsequence λ_X stays bounded. Choose corresponding nonzero (a,b)∈Λ* and pass to a further subsequence on which b→b₀ and √n(a+αb)→w. The character on ℤ²/Λ is eventually nontrivial: otherwise a,b would both be bounded integers along a subsequence, impossible since α is irrational and the vector is nonzero.

Take the full odd cutoff target in the statement. On hits test the unit complex function

    exp(2πi [aJ+bE+b log₂(y/X)]),

and use zero on misses. Its reference mean is zero. On the actual walk the bracket equals

    (a+αb)J + b log₂(x/X) + o(1)

in probability: before arrival each odd input exceeds X^(1−c), so J=O(n) steps cost O(n X^(c−1)) in the log from the affine additions. We justify the required arrival estimate next, without any trit hypothesis.

Put j₀=n/10. In the unrestricted shell,

    ((J−j₀)/√n, x/X)  ⇒  (G,U),

where G is centered normal of variance 1/(5β²), U uniform on [1,2], independently; misses are o(1). Indeed expose ⌊n/2⌋ subsequent shortcut parities. For odd x the address is bijective on odd residues mod 2^(⌊n/2⌋+1), by the odd numerator slope along a common prefix. Their joint law is within exponentially small TV of fair bits even in any fixed positive-relative-length subinterval of the shell. Hence the first ⌊n/5⌋ positive waiting times couple to independent geometrics except with exponentially small error (their sum has mean ≤2n/5 and exponential tails). Throughout these steps the input is at least X^(1/2), so cumulative affine log errors are o(1).

Write W_j=Σ_{i≤j}(e_i−α), of drift β and variance 2 per step. At j=⌊j₀+v√n⌋ the running maximum through j differs from W_j by O_P(1): reverse the increments, then the difference has the law of the maximum through j of a walk with negative drift, whose infinite supremum is finite almost surely. First crossing through time j tests the maximum against cn+log₂(x/X)+o(1), a bounded shift of cn. The ordinary CLT now gives the displayed law, also in every fixed subinterval, proving independence by interval approximation. The law of large numbers at ⌊n/5⌋ gives the claimed high-probability hit.

Removing the deterministic phase (a+αb)j₀, the modulus of the actual mean therefore tends to

    exp(−2π²w²/(5β²)) · |∫₁² z^(2πi b₀/ln 2) dz| > 0.

The integral cannot vanish: the numerator in its antiderivative is 2 exp(2πi b₀)−1. Thus TV cannot vanish. The *ordinary uniform* shell matters here: a log-uniform full octave can erase integer frequencies.

## Consequences and limits

* Even one clock J mod L can fail well below √n. Take convergents p/L of α and n=L⁴, Λ=Lℤ×ℤ. Then (−p/L,1) is dual and λ_X≤√2. The residue read **joint with the landing site** fails at L=n^(1/4). This does not by itself rule out a uniform marginal after discarding the landing site.
* Conversely every quotient of index D=o(log n) works, including skew identifications of the clocks. Both dual coordinates have denominator dividing D. A bounded witness to failure would have numerator pair (A,B)=O(D) with |A+αB|≪D/√n, impossible: distinct integers obtained by clearing powers of 2 and 3 give |A+αB|≥exp(−O(D)).
* This does not estimate the mass hitting 1, settle any exceptional start, or claim that dropping the source digit estimate preserves the sufficient direction.
