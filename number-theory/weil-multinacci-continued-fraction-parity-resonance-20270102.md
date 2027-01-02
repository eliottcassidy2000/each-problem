# Transfer 1056 — all-degree multinacci continued-fraction resonance

Source [S106h](https://github.com/eliottcassidy2000/math/commit/7efc72804827a3543d584a44b4cccd61e20338fa), 471-line script and 410-line output, highlighting τ=[1;1,5,4,2,305,...] and 103/56. The 305 is certified in the preceding transfer, not attributable merely to a large approximate number. This note identifies an exact family-wide parity split for continued fractions.

Let β_d be the d-bonacci root in (1,2), d≥2, and U=β_d^d. Multiplication of the defining polynomial by X−1 gives (2−β_d)β_d^d=1, hence β_d=2−1/U. For U=[a_0;a_1,a_2,...] the exact shared continued-fraction tail is
β_d=[1;1,a_0−1,a_1,a_2,...].
Proof: 1/(β_d−1)=U/(U−1)=1+1/(U−1). This is a determinant-one rational coordinate change, not merely two numerically similar continued fractions. Each rational U-approximant p/q maps to (2p−q)/p with exact error β_d−(2−q/p)=(qU−p)/(pU). At d=3, p/q=56/9, the earlier unit identity gives β_3−103/56=β_3^(-16)/56 exactly.

**Sharp floor for all degrees.** Put B=2^d, V=B−d/2. Then
V−1/2 < U < V.
For d=2 the explicit golden-ratio value U=(3+sqrt5)/2 verifies both strict bounds. For d≥3 test g(x)=x−(2−1/x)^d at V and L=V−1/2. The root is U; the nontrivial root is unique for x>1 because (2−β)β^d rises until β=2d/(d+1) then falls to zero, and equals 1 at β=1 and β=β_d.

At L, the strict lower Bernoulli inequality (2−1/L)^d > B−dB/(2L) ≥ L uses B≥(d+1)^2/2, true for d≥3. At V, the second-order upper Taylor bound is (2−1/V)^d ≤B−dB/(2V)+d(d−1)B/(8V²) < V, where the last inequality reduces to (d+1)B>d². Thus g(L)<0<g(V). In particular
a_0= B−d/2−1 for even d; a_0=B−(d+1)/2 for odd d.
So the first large digit of β_d is exactly a_0−1 in every degree.

Write δ=V−U∈(0,1/2). Uniform expansion of U=B(1−1/(2U))^d gives
δ=d(d+1)/(8B)+O(d³/B²).
Indeed 1/U=B⁻¹[1+(d/2+δ)/B+O(d²/B²)], and the third Taylor remainder is O(d³/B²) after multiplying by B. Substituting into U=B−dB/(2U)+d(d−1)B/(8U²)+O(d³/B²) yields δ(1−d/(2B))=d(d+1)/(8B)+O(d³/B²), proving the estimate.

**Next large digit: parity split.**
For even d the fractional part of U equals 1−δ. Hence a_1=1, a_2=floor(1/δ−1) ~8B/[d(d+1)].
For odd d≥5 the fractional part equals 1/2−δ with δ<1/6. Proof of the latter: at d=5 direct sign comparison 88^6<3·173^5 yields U>88/3, or δ<1/6. For d≥7 Bernoulli gives δ(2U−d)≤d²/2; U>B−(d+1)/2 implies δ<d²/[2(2B−2d−1)]<1/6, since 3d²<2B−2d−1 for d≥7. Thus a_1=2, a_2=floor(1/(4δ)−1/2) ~2B/[d(d+1)]. The exceptional d=3 has a_1=4, a_2=2, next 305 as already verified. The huge later digit in d=3 and the all-d early huge digits are separate mechanisms.

Equivalently V is a convergent of U (even d [a_0;1], odd d≥5 [a_0;2]); the near-integer/half-integer approximation bifurcates by parity. The mapped convergent β_0=2−1/V satisfies
β_0−β_d = δ/(UV) ~ d(d+1)/(8·2^(3d)).
Its reduced denominator is V for even d and 2V for odd d, since V is then respectively an integer or half-integer with odd doubled numerator. This is a family of cubic-order rational approximations (up to logarithmic factors) as degree varies, not a violation of Roth's theorem for one fixed algebraic irrational.

**Exact check:** for d=3,…,500, at both endpoints x=p/2, evaluate the scaled sign p^(d+1)−2(2p−2)^d. All 498 opposite sign comparisons pass; d=2 checked symbolically. This is a pure integer replay. 

The archive's real limiting extremal-ratio claim max_H/mean_H→e is incorrect (regular quasirandom ratio is e, extremal asymptotic differs). Algebraic does not imply straightedge-compass constructible: β_3 has degree3. Neither the continued-fraction identity nor the parity split forces the forbidden Hamilton counts or proves Sierpiński minimality.
