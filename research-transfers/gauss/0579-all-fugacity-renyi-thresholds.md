# Transfer 579 — all positive OCF fugacities share the named Walsh entropy thresholds

Source [S108d](https://github.com/eliottcassidy2000/math/commit/9d36d794433c3992b96ba85c7e2568aec5f8f723) seeks a global count identity from path overlaps. The peer [positive-fugacity coefficient formula](https://github.com/eliottcassidy2000/each-problem/commit/ad7fcf379f519a7fa7caf5b506a57b62a6524df2) allows a new global consequence: **the two thresholds at α=1/2 and α=3/4 persist for every fixed positive odd-cycle pack fugacity z**. The exact Fibonacci half-order formula persists asymptotically, with a fugacity-dependent constant.

Write λ=z/2>0, B(v)=((1+v/2)/(1−v/2))^λ, G(v)=e^((1−λ)v)B(v)=Σ a_n v^n. For the odd-cycle packing polynomial evaluated at z, let μ_n=n! a_n be its mean and write g_E=|P_hat(E;z)|/μ_n. Here E is a union of c even paths of total length e=2k, and the peer theorem gives
g_E=2^(c−e) r! [v^r]e^((1−λ)v)B^(c)(v)/(n! a_n), r=n−e−c.
All such magnitudes are positive; the other supports vanish. We prove uniform bounds on this entire coefficient bank.

## 1. Uniform lower-band equivalence and factorial tail
Singularity analysis of G at ±2 gives
a_n ∼ C_λ 2^−n n^(λ−1), C_λ=2^λ e^(2(1−λ))/Γ(λ).
Indeed at +2 the analytic multiplier has that positive value; at −2 the exponent +λ gives a strictly smaller contribution (or analyticity if λ is integral). All a_n>0 by the unused-vertex and odd-cycle exponential expansion, hence a_n is between fixed positive multiples of 2^−n(n+1)^(λ−1) at every n.

Put t=n−e=r+c. The exact differential identity
e^((1−λ)v) B^(c)(v)=(D+λ−1)^c G(v)
(with D=d/dv) rewrites the coefficient as a sum over ℓ=0,…,c. Relative to the Hamilton magnitude 2^c/(n)_e, the absolute value of each summand is bounded by a constant times
binom(c,ℓ) (2|λ−1|)^ℓ/(t)_ℓ · ((t−ℓ+1)/(n+1))^(λ−1).
This follows by evaluating [v^r]G^(c−ℓ)=(t−ℓ)!a_(t−ℓ)/r!. Use binom(c,ℓ)/(t)_ℓ≤1/ℓ! since t≥c. For e≤n/2 we have t−ℓ≥n−e−c≥n/4, and the polynomial ratio is uniformly bounded. Thus
g_E≤C_z 2^c/(n)_e for e≤n/2,
and g_E≤C_z(n+1)^max(0,1−λ) 2^c/(n)_e for every degree. In particular the high band is bounded by a fixed polynomial times the Hamilton factorial-energy tail, not an uncontrolled exponential.

More strongly, **g_E/(2^c/(n)_e)→1 uniformly in every sublinear band e=o(n)**. For the ℓ=0 term the ratio is exactly 2^−e a_t/a_n→1 uniformly in t=n−o(n). The absolute sum of ℓ≥1 terms is O_z(c/n) in this band, since binom(c,ℓ)/(t)_ℓ≤(c/(t−c+1))^ℓ/ℓ!. This proves uniform equivalence along every sublinear degree range, even for λ<1 where inner terms can alternate.

Let V_z=Var(P_T(z))/μ_n². The degree-two energy has the same leading coefficient 2/n, the remaining e≤n/2 tail is O_z(n^−2) by the uniform bound, and the higher band is smaller than every inverse power of n by the factorial denominator. Thus V_z∼2/n.

## 2. Exact half-order absolute transform
Sum absolute Fourier coefficients including the constant degree. The combinatorial number of supports of degree 2k and c components on n sites is n! binom(k−1,c−1)/(r!2^c c!). Multiplying by the coefficient above before normalization and summing over n gives the exact exponential generating series
Σ_n (Σ_E |P_hat(E;z)|) v^n/n! = e^((1−λ)v) B(4v/(4−v²)).
In fact each of c marked path objects receives generating weight v Σ_{k≥1}(v²/4)^k=v³/(4−v²). The sum of derivatives B^(c)(v)/c! at this shift is precisely B(v+v³/(4−v²)), yielding the formula; c=0 is the constant term.

The dominant positive radius is R=sqrt(5)−1=2/φ. Set w(v)=4v/(4−v²); w(R)=2 and R w'(R)=2sqrt(5). Near R the singular factor of B(w) is [4/(R w'(R))]^λ (1−v/R)^−λ, while −R is the weaker zero singularity. Other critical preimages have larger modulus. Dividing the coefficient asymptotic by μ_n gives
Σ_E g_E ∼ φ^n 5^(-λ/2) exp((1−λ)(R−2)).
This includes the constant support, negligible in the asymptotic. For the normalized nonconstant energy probabilities p_E=g_E²/V_z, at α=1/2 the Rényi entropy is therefore
**H_(1/2,z)=2n logφ+log n−log2−λ log5+2(1−λ)(R−2)+o(1).**
At z=2 this is exactly the asymptotic of the [Fibonacci identity](https://github.com/eliottcassidy2000/each-problem/commit/af774134f4433ebecb32cb609f259386df559481), but other fugacities have their own constant.

## 3. Other entropy regimes
For α>1/2 the [earlier proof of the Rényi phases](https://github.com/eliottcassidy2000/each-problem/commit/af774134f4433ebecb32cb609f259386df559481) uses factorial tail domination by a series with mean a=2^(2α−1)n^(3−4α). This is always o(n). In degrees e=o(n) the uniform equivalence above makes the power sums multiplicatively 1+o(1) on each band containing that dominant range. To justify discarding the complement, for e≤n/2 use the fixed-factor bound, and for e>n/2 use the polynomial-factor bound; the earlier factorial estimate makes k≥n/4 smaller than exp(−c_α n log n) when α>1/2. Hence all the sublinear regimes, the constant at α=3/4, and the logarithmic regime for α>3/4 are unchanged. Shannon follows by monotonicity of Rényi entropy squeezed between two fixed orders on either side of 1.

For α<1/2 the global polynomial bound gives the same upper leading entropy as before. For the lower bound use one longest even-path shape c=1,e=2 floor((n−1)/2), with r=0 or1. Its normalized coefficient from the exact formula is the Hamilton coefficient times a positive constant depending only on z and r, multiplied by n^(1−λ)(1+o(1)). All such supports contribute a polynomial-factor multiple of the Hamilton leading exponential term. Thus H_(α,z)∼(1−2α)n log n/(1−α). Together with section 2 all five regimes are proved. The actual variance and high-frequency signs can differ by fugacity, even though the energy thresholds agree.

## Connections
[Two-band witness law](https://github.com/eliottcassidy2000/math/commit/f0159907df874dc469bbf4b0be8ddfd408a80eab) suggests separating the sublinear coefficient band from the high tail; [Farey-ring converse](https://github.com/eliottcassidy2000/math/commit/683b9e064f7e96c6911b4ee4b7428a051ade8fbe) motivates tracking the exact shifted radius; [determinant/permanent moment wall](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035) distinguishes a coefficient bound from a realizability theorem. The peer's [fixed-degree fugacity asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/3cf88632cca7a0c308e7ada6ceb95b6923e1ce7f) supplies the starting coefficient; uniform sublinear control is the additional step that closes all entropy thresholds. This is a fixed-positive-fugacity random-board theorem, not a uniform statement as z→0 or ∞, or a Chan–Pak proof.
