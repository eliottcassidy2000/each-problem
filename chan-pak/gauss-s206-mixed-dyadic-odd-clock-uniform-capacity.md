# S206: mixed prime-power digit diamond, fast normalized-clock reachability and uniform dyadic/odd capacity

**Proved.** This extends the previous [S205 quantitative odd-modulus proof](https://github.com/eliottcassidy2000/each-problem/commit/d216b31a745c905034f66886dfd357d6459803a5) to every modulus, with a separately controlled dyadic contribution and an exact physical height cutoff. It strengthens the inherited [S206 modular surjectivity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/exact-modular-image/DYADIC_SURJECTIVITY.md), not the global Chan–Pak conjecture.

## 1. Keep the normalized parity bit

The fixed physical O/Z-tail law has Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod2), Q(0)=0. Since Q is even, write the clock as (a,z)=(m mod2M,Q(m)/2 mod M). On appending one fair bit b,
    (a,z) → (2a+b mod2M, z+b ceil(a/2) mod M).
Here ceil(a/2) is well-defined modulo M for every integer representative modulo 2M. Uniform on the 2M² states is stationary because each destination has precisely two incoming labelled edges. This is the exact state of the inherited [THM-5091 minimal observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5091-minimal-modular-tail-memory-and-joint-seed-images.md), not Q reduced before division.

Let M=2^e p, p odd, M≥2. Set L=ceil(log₂(2M)) and B=2L+e+1. For a nonzero frequency t mod M, use ψ_t(z)=exp(2πit z/M), and functions f(a,z)=ψ_t(z) F(a).

## 2. The even-frequency obstruction is removed by choosing the physical scale

If t is not divisible by 2^e, put j=v₂(t)<e and δ=M/2^j (even). Otherwise put j=e and δ=p (odd). In the latter case t=2^e u with u not zero modulo p; it cannot occur when p=1.

Partition the integers [0,2M−1] into M disjoint prefix pairs (r,r+δ), by taking the first δ elements of each consecutive interval of length 2δ as r. All are available as L-bit words. On reading them from any initial a, their first coordinates differ by δ modulo 2M.

Append either b=0 to both, or b=1 to both. The pair of first coordinates then differs by 2δ, independent of b, and is even. Let Δ₀,Δ₁ be the corresponding two z-offset differences. Their difference modulo M is
    Δ₁−Δ₀ = δ/2 if δ is even,
    Δ₁−Δ₀ = (δ±1)/2 if δ is odd.
This is simply the difference of ceil(a/2) at a separation δ. In the odd case the sign depends on the earlier parity but is always a unit modulo p after division by 2.

For j<e, ψ_t(Δ₁−Δ₀)=−1, by the choice j=v₂(t). For j=e, ψ_t(Δ₁−Δ₀) is a nontrivial character of the odd modulus p, evaluated at ±1/2 mod p, hence |1−ψ_t(Δ₁−Δ₀)|≥4/p. This is exactly the point at which the naive separation M (effective only on odd t when M is even) needed the finer physical register.

Now append an arbitrary COMMON e-bit filler f to each pair. For all subsequent steps the first-coordinate difference is even (mod2M); the z-increment difference is b' times half that difference modulo M, independent of the actual initial parity and of the earlier choice b. Therefore the difference between the two candidate z-offset differences Δ₁ and Δ₀ stays unchanged throughout the filler. After e filler bits, 2^(e+1)δ is divisible by 2M, so the two first coordinates agree for each pair.

For EACH prefix pair (r,r+δ), EACH filler f, and each desired final a', choose the better of the two bit branches b such that the pair's chord length ≥|1−ψ_t(Δ₁−Δ₀)|/2, by the triangle inequality. Then append a common L-bit suffix reaching a'. This preserves that chord. The resulting M·2^e·2M word pairs, all length B, are disjoint, because r, branch, filler and suffix identify them. Their probability per word is w=2^(−B)>2^(-e)/(32M²).

The filler is freely chosen, not forced zeros. This is essential: its full multiplicity cancels the probability penalty of the extra e steps.

## 3. Uniform contraction controlled only by the odd part

Repeat the two-point variance bound |z₁−μ|²+|z₂−μ|²≥|z₁−z₂|²/2, applied to the disjoint pairs. Averaging starts under the uniform measure gives
    ||P^B f||² ≤ (1−η_t)||f||²,
with η_t≥|1−ψ_t(Δ₁−Δ₀)|²/128 (take the lower bound uniformly over every start/pair if the phase varies). Indeed w M·2^e·2M /8 >1/128. Hence
    η_t≥1/32     for 2^e ∤ t,
    η_t≥1/(8p²)  for 2^e | t and t≠0.
This uses no field assumption on p and no multiplicative order. Dyadic-dependent modes have a constant block contraction, whereas the slower bound is controlled solely by the odd part.

For the zero z-frequency, the a-chain resamples at least half uniform over L bits (each of 2M outputs has probability ≥2^(−L)>1/(4M)), so centered functions contract by at most 1/2. The uniform q-character decomposition is orthogonal, and both P and its adjoint obey the mean-zero norm bound. Thus, for N fair digits from any fixed state,
    TV(law,uniform) ≤ M exp(−floor(N/B)/(16p²)).
For pure dyadic M this is a constant contraction per O(log M) block. For arbitrary M, O(p² log(2M) log(M/ε)) digits suffice for TV≤ε. No sharpness of this upper bound is claimed.

**Quantitative reachability corollary.** Take ε<1/(2M²), the uniform point mass. Then every state occurs after O(p² log²(2M)) further bits from every prescribed prefix. In particular every joint (m mod2M,Q/2 modM) residue is reachable by a genuine binary word of that length bound; prepend a nonzero leading bit if a canonical positive address is desired. Appending arbitrarily many digits after any prefix also yields every target once the middle is sufficiently long. This gives a polynomial-logarithmic word-length tariff for dyadic moduli, rather than the earlier separated-block loop requiring a number of pulses of order M. It is a bound on length, not a claim of logarithmic computational time in M. Finite-state reachability gives a literal witness, which the S205 physical compiler turns into a tournament.

## 4. Height cutoff with frozen dyadic endpoint data

Let s=(h,R,e_s,d) be an actual nontrivial unit-start source, R>d>0, h,d odd, R−e_s even. For scalar read H_s=h+Rm−2d z−e_s b (b=m mod2), its normalized height residue is
    (H_s−1)/2 = A_b+R v−d z mod M,
    A_b=(h−1+(R−e_s)b)/2, v=(a−b)/2 mod M.
Put g=gcd(R,d,M)=gcd(R,d,p), necessarily odd.

A subtlety absent from the pure odd-modulus proof: the fixed suffix does NOT preserve full uniformity of a modulo2M. Suppose the actual trailing J-bit word is prescribed, with J≥e+1. Starting from the uniform pre-suffix law, its final a modulo 2^(e+1) is then fixed exactly, while a mod p is uniform because 2^J is a unit modulo p. The final z is still uniform mod M and independent of that a, since the suffix merely translates z conditional on a. Thus v mod2^e is fixed and v mod p uniform. Because the physical d is odd, −d z alone gives a uniform full dyadic output; it is independent of the odd-output coset from the independent uniform pair (v,z) mod p. Consequently the normalized residue given these actual endpoints is uniform on A_b+g Z/M, with probability g/M on every permitted residue. It is crucial that d is odd and that the frozen suffix was not averaged away. This is the quantitative refinement of S206's exact modular image statement.

Write A_(s,b,a)(X) for the number of binary addresses m≥0 with H_s(m)≤X, input parity b and normalized output a mod M. Use the established [weighted capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md) integrals
    c₀=(1/d) log(R/(R−d/2)),
    c₁=(1/d) log((R−d/2)/(R−d)).
For J=floor(log₂X/8)≥e+1, the S205 true-height endpoint-cylinder proof applies unchanged except for the conditional law just derived. Discard m<sqrt X; every remaining word has width≥(log₂X)/2−O(1). Fix J leading and J trailing digits, leaving ≥(log₂X)/4−O(1) fair digits. The first coordinate's end dyadic register is fixed, not assumed independent. The exact Q approximate slope and residue-class boundary argument give O_s(X^(7/8)) inputs near cutoff; all complete cylinders have TV error from Section 3. Consequently, uniformly in M satisfying J≥e+1, and for a≡A_b mod g,
    A_(s,b,a)(X)=(g/M)c_b X+
       O_s(X^(7/8)+X M exp(−c log X/(p² log(2M)))).
Outside the permitted coset the count is exactly zero by the scalar identity. Some absolute c>0 suffices (B≤3log₂(2M)+3).

In particular normalized residue counts are relatively asymptotic, uniformly whenever
    p² [ln(2M)]² = o(ln X).
Indeed divide the error by X/M; the first term is M X^(−1/8)=o(1), and the exponential term dominates M². The condition implies J≥e+1 for large X. For fixed odd part, including pure powers of two, the theorem permits M≤exp((ln X)^(1/2−ε)) for every fixed positive ε. This is a much wider modulus range than the pure odd clock case. This is coverage with multiplicity of binary addresses, not distinct scalar support or prime values.

## 5. Exact controls and connections

48,814 alignment checks for M=2..80, including 21,168 even-separation phase-difference checks and 16,726 odd-separation nontrivial-sector checks. The proof holds for every filler, not only the deterministic sampled ones. Inherited S206 exact block pumping, minimal normalized memory, and height-weighted parameter capacity supply three historical roots. Cross-peer [Fermat S6190 triangular profinite homeomorphism](https://github.com/eliottcassidy2000/each-problem/commit/bed096b3e8c72ed5253b803923c43ebffe3746d1) similarly separates fixed dyadic coordinates from genuinely independent odd coordinates; here the free uniform q read pays for the frozen dyadic lane. [Littlewood weighted prime-power carry](https://github.com/eliottcassidy2000/each-problem/commit/5c0ff4b4a658042a7c1ccb39a3e367065959e239) provides a different exact p-adic threshold. The present mixing applies to unit-start O/Z parameters only; it is not an integer-local-to-global theorem, absolute shtuka, or a proof of Chan–Pak.

