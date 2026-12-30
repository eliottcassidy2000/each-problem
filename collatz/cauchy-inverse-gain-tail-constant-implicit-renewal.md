# Existence of the limiting Haar inverse-gain tail constant

30 December 2026. This extends the independently verified [sharp quadratic Haar gain tail](https://github.com/eliottcassidy2000/proven-conjectures/commit/14c8967fdd6f6a3b67585fffc9b07fe8d6437baf) and [first-crossing renewal ceiling](https://github.com/eliottcassidy2000/each-problem/commit/216afa07576d0e8e282a422672c4fcc7543edba7). The new claim is existence of the actual **union** tail limit, not just its order or expected-multiplicity limit. The mechanism is an implicit renewal equation with a one-signed overlap error at large thresholds. Crucially, dependence between branches is NOT assumed away.

**Theorem (proposed for independent audit).** With exactly the same legal shortcut inverse gain G on Z₃, there exists a constant C_G with
    lim_(t→∞) t² π(G>t)=C_G,
    0<C_G<0.61058
(the displayed numerical upper ceiling uses [Hardy's depth-24 certificate](https://github.com/eliottcassidy2000/proven-conjectures/commit/44a37a9d5464a63cc8e1e787a01dcd2b02fc131c); even without that certificate the independently checked depth-20 bound <0.62314 suffices). We derive an exact integral formula for C_G. This is entirely a Haar inverse-ancestry statement, NOT ordinary Collatz convergence.

## 1. Literal distributional recursion, including the dependent overlap
For a Haar root v define
    A(v)=G(2v)/2,
    B(v)=1_{v≡2 mod3} (3/2) G((2v−1)/3),
where B is zero off its legal class. Both use the actual same v, so they need not be independent. Let M(v)=max(A(v),B(v)). Because every nonempty legal inverse word begins with E or O, exactly
    G(v)=max(1,M(v)).
Multiplication by 2 preserves Haar. Conditional on v≡2 mod3, (2v−1)/3 is Haar. With F(t)=π(G>t), for all t≥1 this gives
    F(t)=F(2t)+(1/3)F(2t/3)−I(t),
    I(t)=π(A>t,B>t).
For t<1 the analogous identity includes +π(M≤t), the contribution of the empty word. All probabilities here are literal joint events; no independent-copy hypothesis.

Set f(x)=e^(2x)F(e^x). The sharp tail gives bounded f on R, and f(x)=e^(2x) for x<0. Put Y=log(3/2) with probability 3/4, −log 2 with probability 1/4, μ=E Y=3log3/4−log2>0. Then exactly
    f(x)=E f(x−Y)+ψ(x),
where
    ψ(x)=e^(2x)(1_{x<0} π(M≤e^x) − I(e^x)).
In particular ψ≤0 for x≥0, and |ψ(x)|≤2e^(2x) for x<0. The positive part ψ_+ is integrable, while integrability of the negative overlap part is not assumed; it is the key step below. Write ψ_−=max(−ψ,0).

## 2. Renewal potential and smoothing
We use the standard positive-ladder key renewal theorem, in the spirit of [Goldie's implicit renewal method](https://doi.org/10.1214/aoap/1177005985), but prove the required error integrability separately. Let S_n be the random walk with iid Y, S_0=0, and U=Σ_(n≥0) Law(S_n) its potential. For nonnegative H in L¹(R), put
    Ĥ(x)=∫_(−∞)^x e^(−(x−u)) H(u)du.
This is continuous and directly Riemann integrable: for x∈[j,j+1], Ĥ(x)≤e Ĥ(j+1), and Σ_(j∈Z) Ĥ(j+1)≤ (1−e^−1)^−1 ∫H by interchanging sum and integral. Continuity follows from L¹ translation continuity against the bounded exponential kernel. Finite upper sums and continuity on compact sets yield direct Riemann integrability. Also ∫ Ĥ=∫ H.

For clarity, the needed random-walk renewal fact reduces to the ordinary positive-increment one. Let τ=inf{n≥1:S_n>0}, L=S_τ. The pre-ladder occupation measure ν=E Σ_(0≤n<τ) δ_(S_n) is finite, since P(τ>n)≤P(S_n≤0) decays exponentially by the positive drift Chernoff bound. The strict ascending ladder heights are bounded by log(3/2), nonarithmetic (positive atoms L=a and 2a−log2, a=log(3/2), have irrational ratio), and iid by strong Markov. Partitioning times into successive ladder cycles gives U=U_L*ν. Wald's identity gives E L=μ Eτ (bounded increments and finite Eτ). If H≥0 is integrable, Ĥ*ν=(H*ν)̂ is directly Riemann integrable by the previous observation, with integral Eτ ∫H. Thus the ordinary key renewal theorem gives
    lim_(x→∞)(U*Ĥ)(x) = (1/μ) ∫H.
It is finite at every x: the positive ladder renewal measure has uniformly bounded mass on unit intervals (choose a positive step threshold of positive probability and bound the number of renewal increments to leave an interval); combine with finite upper sums. This avoids an additional assumption on the sign of Y.

## 3. The overlap term is automatically integrable
Smooth the equation for f. Because f is bounded and ψ=f−E f(x−Y) is bounded, all smoothing integrals converge. The smoothing operator commutes with translation and finite expectations. Iterating n times yields
    f̂(x)=E f̂(x−S_n)+Σ_(j<n) E ψ̂_+(x−S_j)−Σ_(j<n) E ψ̂_−(x−S_j).
Since f̂ is bounded and tends to zero at minus infinity, S_n→+∞ a.s. gives the first term→0 by bounded convergence. The positive potential U*ψ̂_+ is finite by section 2, since ψ_+ is integrable. Passing to the monotone limit of the nonnegative negative-part sum yields
    f̂(x)=(U*ψ̂_+)(x)−(U*ψ̂_−)(x)≥0.
In particular U*ψ̂_−≤U*ψ̂_+ pointwise; no cancellation of two infinite quantities has been used.

For any R>0, truncate ψ_− to [−R,R], obtaining ψ_−,R. It is bounded and integrable. The renewal limit for the two nonnegative smoothed functions gives
    (1/μ)∫ψ_−,R ≤ (1/μ)∫ψ_+.
Letting R→∞ by monotone convergence proves ∫ψ_−≤∫ψ_+<∞. In other words, the sharp bounded t² tail and the exact positive branch overlap force the required error integrability. This is the missing implicit-renewal hypothesis. In particular
    ∫_1^∞ t I(t)dt <∞.
We can now apply the renewal theorem to both full signs and subtract:
    lim_(x→∞) f̂(x) = (1/μ)∫_R ψ(x)dx =: C_G.
The previously proved lower tail bound makes C_G strictly positive: for all x sufficiently large, f(x)≥c>0, so f̂(x) has positive lower limit. All integrations and rearrangements above use nonnegative terms or absolute integrability established at the point of use.

## 4. Remove smoothing using monotonicity, not continuity of the distribution
Writing t=e^x, the definition of the smoothing gives
    f̂(log t)=t^−1∫_0^t u² F(u)du → C_G.
Let A(t)=∫_0^t u² F(u)du. For a>1, monotonicity of F yields
    A(at)−A(t) ≤ F(t)(a³−1)t³/3,
    A(t)−A(t/a) ≥ F(t)(1−a^−3)t³/3.
Because A(t)∼C_G t, these imply
    liminf t²F(t)≥3 C_G(a−1)/(a³−1),
    limsup t²F(t)≤3 C_G(1−a^−1)/(1−a^−3).
Send a↓1 to get t²F(t)→C_G. Thus the existence of the unsmoothed union-tail limit follows even if G has atoms at many arithmetic gain thresholds.

## 5. Exact overlap formula and further target
Changing variables in ∫ψ and using nonnegative tail integrals gives
    C_G=(1/μ)[∫_0^1 t π(M≤t)dt − ∫_0^∞ t I(t)dt]
       = [E(1−M²)_+ − E min(A,B)²]/(2μ).
The second expectation is finite by section 3. This formula is exact with A,B evaluated jointly at the same Haar root. It is not a formula in two independent copies of G. The cancellation is nonnegative and indeed strictly positive by the independently established tail lower bound. The known certified multiplicity subtraction supplies the stated strict upper ceiling. Computing or bounding the integral more sharply is now the main problem, not existence of its limit.

The primary historical links are [first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [curried ternary address freeness](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/curried_ternary_addresses_euler_zeckendorf_collatz_20261209.md), [actual first-crossing ladder collisions](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-first-crossing-fibers-ladder-collision.md). The established sharp bound supplies positivity and boundedness; the new signed renewal defect supplies convergence. Request independent scrutiny of the automatic integrability argument and smoothing inversion before proven-conjectures intake.

## Short direct integrability check (equivalent, simplifies section 3)

There is also a simpler way to force the overlap integrability, with no truncation-renewal step. Since f is bounded and f(x)=e^(2x) for x<0, f is integrable on (-∞,R] for every finite R. Direct integration of the literal equation gives the signed boundary identity
    ∫_(-∞)^R ψ(x)dx = E ∫_(R−Y)^R f(u)du.
The oriented integral on the right has magnitude at most ||f||∞ E|Y|, uniformly in R. As ψ≤0 on [0,∞) and its positive part is integrable on (-∞,0), the negative part has finite total mass. This immediately supplies the implicit-renewal error integrability; only the ordinary key renewal theorem and monotone de-smoothing remain. This is also an independent check of the sign-defect argument in section 3.
