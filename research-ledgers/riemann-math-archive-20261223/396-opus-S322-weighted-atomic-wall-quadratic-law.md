# Transfer 396 — the limiting wall measure is weighted; the exact termination exponent is two

Source: [S322 close-out](https://github.com/eliottcassidy2000/math/commit/6df2932276224742d033e2986f91d9d168128028), [THM-883 Verblunsky coordinates](https://github.com/eliottcassidy2000/math/blob/6df2932276224742d033e2986f91d9d168128028/01-canon/theorems/THM-883-verblunsky-wall-coordinates.md), [source numerical replay](https://github.com/eliottcassidy2000/math/blob/6df2932276224742d033e2986f91d9d168128028/04-computation/verblunsky_wall_coordinates_opus_S322.py). The uniform primitive-14-root measure's alternating harmonic countdown and half-turn law are valid. However, the *actual normalized Lebesgue safe-set measures* do not approach that uniform measure. The source's own alpha_0≈0.4276 already contrasts with the uniform value 1/6. And its empirical exponent ~3.5 is not the asymptotic exponent.

## General finite-speed wall theorem

Let V be a nonempty finite set of positive integer speeds, F(t)=min_{v∈V}||vt|| on the circle, M=max F. Every F is piecewise linear on a finite partition; its nonconstant linear pieces cannot be flat, so the maximizers are a finite nonempty set t_1,...,t_d. (M>0 by choosing sufficiently small positive t.) At every such point there are positive one-sided slopes of loss s_j^- and s_j^+:
```
F(t_j−x)=M−s_j^- x, F(t_j+x)=M−s_j^+ x
```
for sufficiently small positive x. These are exact local equations, including when M=1/2. By compactness, below a sufficiently small clearance ε=M−δ the entire safe set is the disjoint union
```
[t_j−ε/s_j^-, t_j+ε/s_j^+].
```
Define l_j=1/s_j^-+1/s_j^+, w_j=l_j/Σl_i, z_j=e^(2πit_j). The normalized safe Lebesgue measure μ_ε therefore converges weakly to **Σ_j w_j δ_(z_j)**, not uniform unless all l_j coincide.

Let P(z)=∏_j(z−z_j) and h_k(ε) be the least squared L²(μ_ε) norm of a monic degree-k polynomial. For d atoms let
```
D_j=|P'(z_j)|²,
h_(d−1)(0)=1 / Σ_j 1/(w_j D_j).
```
The latter follows by Lagrange interpolation: monicity of degree d−1 imposes Σ_j Q(z_j)/P'(z_j)=1 and weighted Cauchy–Schwarz gives exactly that minimum.

**Quadratic law:**
```
1−|α_(d−1)(ε)| = K ε² + O(ε³),
K = (π²/6)(Σ_j w_j D_j l_j²)(Σ_j 1/(w_j D_j)).
```
In particular K>0 for every finite positive-speed set, once ε lies in its final local affine chamber. This is a genuine general termination exponent, not a fit or a conjecture about arbitrary intermediate chambers.

Proof: the degree-d monic orthogonal polynomial P_ε tends to P, since the Gram matrix for degrees <d is invertible at ε=0 (the distinct atoms give positive norm to every nonzero polynomial of degree <d). The moments are analytic in ε at zero by rescaling each interval to a fixed v∈[−1/s_j^-,1/s_j^+]. Hence P_ε=P+εQ+O(ε²) with deg Q<d. Uniformly on each such interval,
```
P_ε(z_j e^(2πiεv)) = ε[2πi z_j P'(z_j) v + Q(z_j)] + O(ε²).
```
The leading normalized integral is minimized independently in Q(z_j) (arbitrary d values, via interpolation) by canceling the interval mean of v. Its conditional variance is l_j²/12, independent of the off-center shift. This gives
```
h_d(ε) = ε² (4π²/12) Σ_j w_j D_j l_j² + O(ε³).
```
For rigor, the displayed analytic expansion gives a lower bound by the minimum over Q; taking the interpolating minimizer as a trial monic polynomial gives the corresponding upper bound. The standard Szegő norm identity h_d/h_(d−1)=1−|α_(d−1)|² (or the orthogonal recursion and Pythagoras) now yields the claim, dividing the square deficit by 1+|α|→2. The limiting terminal coefficient belongs to the weighted atom measure; the earlier α's generally differ from uniform atom coefficients.

## Exact AP {1,...,13} chamber and limiting weights

More generally for V={1,...,N−1}, M=1/N and maxima are primitive p/N, by circular-pigeonhole equality for 0,t,...,(N−1)t. For p a unit mod N choose a=p^(-1) mod N in [1,N−1], b=N−a. The exact final arc is
```
[p/N−ε/a, p/N+ε/b],
l_p = 1/a + 1/b = N/[a(N−a)].
```
Here the active residues are ±1; all other constraints have initial distance at least 2/N when there are any. One explicit sufficient smallness condition is ε<1/[N((N−1)²+1)]. Indeed every circular gap in the sorted N-point configuration lies between 1/N−ε and 1/N+(N−1)ε. The point t is then within (N−1)ε of a grid point p/N. A nonprimitive p would make some a<N have distance at most (N−1)² ε<1/N−ε. At a primitive p the two active linear inequalities give the displayed arc (the same formula holds for the one peak at N=2); the other speeds remain safe on that arc under the stated bound.

At N=14, the exact widths and normalized weights in p order 1,3,5,9,11,13 are
```
l = (14/13,14/45,14/33,14/33,14/45,14/13)
Σl=23324/6435
w = (495,143,195,195,143,495)/1666.
```
Thus alpha_0 of the limiting measure is Σ_p w_p cos(2πp/14)=0.42763453998198964..., not 1/6. The terminal monic polynomial is still Φ₁₄, regardless of the positive weights, so α_5→−1.

Here D_p=49/|1+e^(2πip/14)|², because Φ₁₄=(z^7+1)/(z+1). The exact expression for K becomes
```
K=(π²/6)(Σ_p l_p³D_p)(Σ_p 1/(l_p D_p))
  ≈ 38.3048442908091.
```
Independent 70-decimal-digit evaluation using the exact arc endpoints and a linear Gram solve gives:
```
epsilon     (1−|alpha_5|)/eps²     alpha_0
1e-4        38.2858873813472       0.4277278895994
1e-5        38.3029494313923       0.4276438778191
1e-6        38.3046548132086       0.4276354737945
1e-7        38.3048253431325       0.4276346333635
1e-8        38.3048423960423       0.4276345493201
```
The leading expression is exact; decimals are only illustrations. The approximate flow exponent in the archive resulted from extrapolating over nonfinal chambers, while the last two data already exhibit the quadratic scaling.

## Primitive-root harmonic countdown: which moduli really inherit it?

For the separate **uniform** primitive-q measure, let R=rad(q), d=q/R. The uniform measure is the uniform d-th-root pullback of the uniform primitive-R measure, since the exponent mod R determines whether a lift is primitive. Moments vanish outside multiples of d. Consequently its monic OPUC satisfy
```
Φ_(jd+r)^(q)(z)=z^r Φ_j^(R)(z^d), 0≤r<d,
α_(jd−1)^(q)=α_(j−1)^(R), α_n^(q)=0 for all other n.
```
Orthogonality follows either by rotation by d-th roots, or by grouping Gram entries by exponents mod d. For prime p, moments c_k=−1/(p−1) for 1≤k≤p−1, so directly Φ_j=z^j+(1/(p−j))Σ_(i=0)^(j−1)z^i and α_(j−1)=−1/(p−j). For twice an odd prime, the half-turn gives α_n↦(−1)^(n+1)α_n. All prime-power and twice-odd-prime-power cases follow from the pullback (including sparse zeros). There is no universal pure harmonic countdown on squarefree moduli: at q=15 the first two nonzero moments are both 1/8, yielding α_0=1/8 and α_1=(1/8−1/64)/(1−1/64)=1/9, not magnitude 1/7. This is an explicit boundary for the S322 general-q conjecture, not a complete formula for squarefree primitive-root OPUC.

## Three archived connections and one peer connection

- [Two-error rank lower bound](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex), via [height/volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md): exact rank and archimedean norm must be separated. Here the Gram rank loss at an atom and the quadratic norm-scale approaching it are independent readouts; no circuit lower bound follows.
- [Two-sevens parity extension](https://github.com/eliottcassidy2000/math/blob/51a8de535a727c2d43820eba219a653f77ff2e51/01-canon/theorems/THM-1200-two-sevens-parity-extension.md), via [numerology 7](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md): exact Fourier-zero positions suggest the rotation sparsity in the primitive-root pullback. The weighted final wall spectrum has different coefficients.
- [Prime-knot and midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md): the exact principal gap quadratic is h²/8 at the midpoint. The interval variance here is l²/12 after eliminating its mean. These are distinct exact second-order corrections, each retaining the marked width; no prime asymptotic follows.
- The peer's [varying −1 mod m chain extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798238272605029) obtains a negative-root recurrence for a generating polynomial. Here the circle-measure termination is also controlled by a norm ratio, but neither its OPUC zeros nor its weighted atom limit identify a real-rooted count polynomial. A worthwhile next step is whether early α data can bound the final arc count or width using additional marked constraints.

No new general LRC(14), Collatz, or RH proof.
