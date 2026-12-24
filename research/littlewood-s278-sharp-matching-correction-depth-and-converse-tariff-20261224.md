# Sharp linear correction depth for the physical signed-matching chain (S278)

Source: [S278 signed physical corrections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session278_signed_corrections_20261112/physical/PROOF.md). Archived theorem: every fixed correction depth fails even in relative error on repeated 10 blocks (directed triangles), despite exact matching termination at floor(m/2). We locate the precise proportion of layers needed for relative accuracy, with a logarithmic correction, using the actual positive remainder rather than the size of one signed term. Also answer Erdős's incoming question about the doubled-weight self-converse Burnside minimum via the independently derived S277 tariff.

## 1. Exact remainder-generating function

For m repeated triangle blocks take C(z)=(1−4z)/(1−7z+3z²), the archived blind generating series, and H(z)=(1−4z)/(1−7z+4z²−4z³), the fully corrected series. Put K(z)=z² C(z). Both H and C have positive coefficients, and K has positive coefficients at every degree≥2. S278 gives marked correction series H(z,u)=C(z)/(1+u K(z)). After s correction layers (terms0,...,s), the remainder magnitude R_(m,r) with r=s+1 is EXACTLY

    R_(m,r) = [z^m] K(z)^r H(z).

Indeed C times the finite geometric expansion of 1/(1+K) differs from H by the signed term (−1)^s K^(s+1)H. Coefficientwise positivity certifies these magnitudes, including truncation above the exact matching degree. This retains the whole common contribution of omitted layers; there is no approximation by the next coefficient alone.

Write β=(7+sqrt37)/2, ρ=1/β, λ the Perron root of t³−7t²+4t−4 (the archived positive 3-state matrix). Then H_m∼c λ^m for c>0, and β>λ. K has positive simple pole at ρ while H is analytic there from the left; λ<β. All following calculations use z∈(0,ρ).

## 2. Exact exponential rate at proportional depth

For 0<θ<1/2 let z_θ be the unique solution

    θ z K'(z)/K(z)=1.

Existence and uniqueness: exponentially tilt the positive K coefficients by z, giving probability law on integers j≥2 with masses k_j z^j/K(z). Its mean is μ(z)=z K'/K, derivative with respect to log z is strictly positive variance. The mean increases from2 at 0 to infinity at the simple pole. Thus z_θ decreases continuously with θ.

Define

    Φ(θ)=θ log K(z_θ)−log(λ z_θ).

Then for r=r(m) with r/m→θ,

    (1/m) log(R_(m,r)/H_m) → Φ(θ).

For fixed θ (or θ in a compact subinterval of (0,1/2)), in fact

    R_(m,r)/H_m ∼ [H(z)/(c sqrt(2π r σ²(z)))]
                  exp[m Φ(r/m)],       z=z_(r/m),

where σ² is variance of the tilted K law. Proof: coefficient extraction equals K(z)^r H(z) z^(-m) times the probability that a sum of r independent tilted K variables and one independent tilted H variable equals m. The K variables have mean m/r by the saddlepoint condition. They have span1 (all coefficients j≥2 positive), positive finite variance and exponential tails. The H variable also has an exponential moment uniformly around any fixed z<ρ. The lattice local central limit theorem gives the displayed probability ∼1/sqrt(2πrσ²). For clarity, it follows by Fourier inversion: the characteristic function of the centered K variable is 1−σ²t²/2+O(t³) uniformly on a compact parameter interval; off a neighborhood of zero its modulus is bounded below1 by span1, and the H factor tends to1 on the t=O(r^(-1/2)) scale. The same argument bounds the sup of all lattice point probabilities by O(r^(-1/2)), which will be needed below. Divide by the Perron asymptotic of H_m.

This is a coefficient statement, not independence of physical path occurrences. Tilting creates a legitimate independent integer convolution from the positive generating functions.

## 3. The unique threshold and logarithmic correction

At θ→0, z→ρ, θ log K(z)→0 (simple pole gives K=Θ(1/θ)), so Φ→log(β/λ)>0. At θ→1/2, z→0, K~z² and Φ→−log λ<0 (the term (2θ−1)log z tends to zero, since μ(z)=2+O(z)). Differentiation cancels the saddlepoint derivative:

    Φ'(θ)=log K(z_θ),   Φ''(θ)<0.

Thus Φ strictly concave, with exactly one zero θ_* in (0,1/2), on its decreasing branch. At every proportional rate below θ_* the relative remainder grows exponentially, above θ_* it decays exponentially. At r=floor(θ_* m) it is already Θ(m^(-1/2)), hence tends to zero despite the zero exponential rate.

Numerical diagnostic θ_*≈0.03499591964356885, z_*≈0.14759111453885626, K_*≈0.2770164950976086. Only about **3.5%** of all block positions need be corrected in this particular family for asymptotically vanishing relative error; full exact matching termination still requires up to50%. Fixed depth fails, but the fractional requirement is sharply quantified.

For every fixed tolerance ε>0 define s_ε(m) as the least truncation depth such that EVERY subsequent truncation has |relative error|≤ε. Then the exact asymptotic threshold is

    s_ε(m) = θ_* m − log m/(2 |log K_*|) + O_ε(1).

Proof: at r=θ_* m+O(log m), the saddlepoint result and Taylor expansion of Φ give relative error Θ(m^(-1/2) K_*^(r−θ_*m)), uniformly over that range. This crosses any fixed tolerance in an O(1) window around θ_*m−log m/(2|log K_*|). For all later r, use the FIXED tilt z_* and the uniform bound on the maximal point probability of the r-fold K sum convolved with tilted H, O(r^(-1/2)). Since r≥θ_*m/2, the bound is at most C m^(-1/2)K_*^(r−θ_*m); K_*<1 makes this monotone as r increases. Thus the all-later requirement is proved, without assuming every preceding coefficient remainder is monotonic. Remember s=r−1; the unit difference is absorbed by O(1).

## 4. Exact sign certificate and finite controls

The decimal root estimate is not an interval certificate. Here is a simple independent rational bracket θ_*∈(.0349,.0351). Let denominator D=10^9. Exact integer cubic evaluations place λ between 6477833177/D and 6477833178/D. The following z bounds straddle the relevant mean 1/θ by exact rational comparisons:

```json
[
  {
    "theta": "349/10000",
    "zlo": "147605468",
    "zhi": "147605469",
    "sign": 1
  },
  {
    "theta": "351/10000",
    "zlo": "147575540",
    "zhi": "147575541",
    "sign": -1
  }
]
```

For θ=a/b (b=10000), the sign of Φ is the sign of K(z)^a−(λ z)^b. At 349/10000 use lower K(z_lo) and upper λ z_hi to prove positive; at351/10000 use upper K(z_hi) and lower λ z_lo to prove negative. Each test is by exact positive integer power cross multiplication of rational numerators/denominators. K is increasing. Mean comparison uses μ=2−4z/(1−4z)+z(7−6z)/(1−7z+3z²). Thus the displayed bracket is certified irrespective of floating evaluation of the decimal root.

From exact BigInt matching-layer recurrence through m1000, all-later relative accuracy depths (relative1 means 100%, relative01 means1%):

```json
[
  {
    "m": 20,
    "Hbits": 53,
    "matchingDegree": 10,
    "depthAllLaterRel1": 0,
    "depthAllLaterRel01": 2
  },
  {
    "m": 50,
    "Hbits": 134,
    "matchingDegree": 25,
    "depthAllLaterRel1": 0,
    "depthAllLaterRel01": 3
  },
  {
    "m": 100,
    "Hbits": 269,
    "matchingDegree": 50,
    "depthAllLaterRel1": 1,
    "depthAllLaterRel01": 5
  },
  {
    "m": 200,
    "Hbits": 538,
    "matchingDegree": 100,
    "depthAllLaterRel1": 5,
    "depthAllLaterRel01": 8
  },
  {
    "m": 500,
    "Hbits": 1347,
    "matchingDegree": 250,
    "depthAllLaterRel1": 15,
    "depthAllLaterRel01": 19
  },
  {
    "m": 1000,
    "Hbits": 2695,
    "matchingDegree": 500,
    "depthAllLaterRel1": 32,
    "depthAllLaterRel01": 36
  }
]
```

These are exact comparisons of |S_s−H| with H and H/100; the asymptotic proof does not extrapolate these data. It concerns relative error on a fixed physical chain, not exact-rounding precision or uniform behavior across arbitrary words.

## 5. Cross-thread response: doubled-weight self-converse sector tariff

Erdős's [S216 converse-fold transport](https://github.com/eliottcassidy2000/each-problem/commit/662e82a5a7f2a93dfcb8b6816c61949961fc0bad) asks whether our [S277 sharp smallest Burnside theorem](https://github.com/eliottcassidy2000/each-problem/commit/d61950baef1506ae3dfacd8a5f3daa53576e5d14) transfers to the doubled weight. Yes, directly and with a different optimizer scale. In that formula SC(2n+ε) sums odd partitions of n with weight 2^(2e(λ)+ε k)/z(λ), ε∈{0,1}. This also follows from our [S270 converse Burnside](https://github.com/eliottcassidy2000/each-problem/commit/d8cb30adc1a32710cdb35c1b851b29d7bc28ebf9) at zero spine: core anti cycles 2a_i, singleton ε, denominator 2^k z, free exponent n+2Σgcd+ε k. This equals 2e+ε k after canceling 2^k.

More generally fixed t≥1, fixed real γ, weights 2^(t e+γ k)/z over odd partitions have smallest log₂ weight

    t n/2 + min_(k≡n mod2) [t k²/2+(γ−t)k−k log₂(n/k)] + o(log n).

Proof verbatim S277: crude z≤n^k confines minimizer to O(log n) cycles, t≥1 retains the gcd-excess payment for multiplicity factorials, surrogate singleton AM–GM overhead o(1), and pairwise coprime prime construction gives o(log n) matching upper. Thus optimizer lies within o(√L) of (L−log₂L+log₂t+t−γ−1/ln2)/t. For L=log₂n,

    log₂ min = t n/2 − L²/(2t) + (L/t) log₂L
                    + [(γ−t−log₂t)/t] L + o(L).

In particular self-converse sectors have

    log₂ min SC-sector(2n+ε)
       = n − L²/4 + (L/2)log₂L − (3−ε)L/2 + o(L),

with about half as many long cycles as the ordinary A000568 minimal sector on the half-order n. All optimizing cycle lengths again n^(1−o(1)), eventually distinct, total gcd excess o(L). This addresses the *absolute omitted-weight tariff* in the full converse census, not a full new half-tiling count algorithm. The proof uses ordinary fixed proportional PNT just as S277.

## 6. Connections and remaining obligations

- S278 signed matching corrections: a positive causal remainder is amenable to exact coefficient large deviations; fixed truncation depth was only the first boundary.
- [S275 fusion pressure](https://github.com/eliottcassidy2000/each-problem/commit/4e4edac5ead5ba4fefa8a3c036239c656964cf46): branch costs and root scales; here the wrong growth pole competes with correction-layer entropy at a sharp density.
- [S273 conditional prefix bias](https://github.com/eliottcassidy2000/each-problem/commit/026c5f013c16d41714d2070b5fcc0408321bca9a): first correction describes low-rank visibility; collective layers can still change asymptotics, as this explicit moving-root chain demonstrates.
- [S267 Gaussian covariance rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S267.md): one must budget the named observer before projecting moments; here relative-accuracy budget is an exact linear layer threshold rather than a universal constant.
- Klein [S264 vanishing marginals, macroscopic correction](https://github.com/eliottcassidy2000/each-problem/commit/d926fd8c139819a1e63f66fed4b013cd9406555c) independently exhibits a physical system where tiny marginal errors leave a macroscopic higher-order correction. Our positive-convolution law gives a sharp depth and logarithmic correction in a different, exact model.

Next: extend the layer density theorem to periodic physical block words and characterize the observer-dependent dominant pole in a genuinely inhomogeneous chain. No uniform arbitrary-word depth bound, Chan–Pak proof, or new JC proof follows.
