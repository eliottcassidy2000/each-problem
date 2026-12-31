# A two-candidate theorem and sparse exact ties for the two-step optimizer

Consider the [directed two-step residue problem](https://github.com/eliottcassidy2000/each-problem/commit/987a70dcda58c7cdcdb556b69616f96da1d823f1) with one site deleted, prime q, nonzero distinct nonopposite steps. Count pairs up to common scaling and exchange. Use [the matched optimizer theorem](https://github.com/eliottcassidy2000/each-problem/commit/4727aaa4bffcfc2ffb048e20d0e0f6517d20d190): all maximizing pairs are (h+1,−h) with h ~ C q^(2/5). Here L=log 3, A=−2ζ(1/2)/(3√π), B=L(4−3L)/3, C=(A/(4B))^(2/5). Use the positive h with 2h+1<q.

**Theorem.** For all sufficiently large primes there are at most two maximizing pairs, and if two then their h values are consecutive. The number of primes q≤X with a tie is O(X^(11/30)). In particular almost every prime has a unique maximizing pair. We give an asymptotic two-candidate locator and a shrinking exceptional interval for switching. This is not a proof of uniqueness at every prime, or of realization of the words in prime gaps.

## 1. Arbitrary fixed order on the compact window

Set t=q^(−1/5), x=h t². Locally uniformly in x>0, for every fixed J the scaled gap s_q(h)=q(2−ρ) has an expansion

    s_q(h) = L + Σ_{j=1}^J t^j f_j(x) + O_J(t^(J+1)),
    f_1(x) = A/√x + B x²,                                     (1)

with real analytic coefficients. Only the values on the integer h grid are asserted; we will differentiate analytic approximants, **not** an error on the grid.

Here are details giving a coefficient recipe. Use the [single-pole annulus estimate](https://github.com/eliottcassidy2000/each-problem/commit/90db3a822a3e0b2023cf68e99c0e97bd5dbcfce2) for h on this compact window and c in a small fixed interval about L. For λ=2−c/q, m=2h+1, f(z)=z^(h+1)+z^(−h), and r the root near one, the zero equation is

    0 = K(λ) − 1/[r f'(r)(1−r^q)] + O(h² exp(−εq/h²)),
    K(λ)=Σ_{j≥0} binom(mj,hj) λ^(−mj−1).

The annulus error is smaller than every fixed power of t. Put r=exp(t⁵w). Then (f(r)−2)/t⁵ is analytic in (t,w,x) at t=0 with value w: the two linear x t³ terms cancel. Thus w is analytic by inversion at w=−c, and r f'(r) is just the w derivative of this rescaled function. The pole term is analytic since r^q=exp(w) and c is away from zero.

For K let p=h/m and

    u=m[p log(2p)+(1−p)log(2(1−p)) + log(λ/2)]
      = t²/(4x) + O(t³).

In particular u/t² is analytic and bounded away from zero. [Stirling expansion with remainders](https://dlmf.nist.gov/5.11) of the three factorials, through any fixed order M, gives

    K(λ) = λ^(−1) [1 + (2πmp(1−p))^(−1/2)
            Σ_{a=0}^M b_a(p) m^(−a) Li_(a+1/2)(exp(−u))]
            + O_M(m^(−M−3/2)).

Here b₀=1; b_a is the coefficient of z^a in the formal exponential of

    Σ_{i≥1} B_(2i) [1−p^(1−2i)−(1−p)^(1−2i)] z^(2i−1)/(2i(2i−1)),

with Bernoulli numbers B_(2i). Indeed the relative error per positive j is O_M((mj)^(−M−1)) uniformly with p near 1/2; multiply by O((mj)^(−1/2) exp(−uj)) and sum. Use [the polylog expansion, DLMF 25.12.12](https://dlmf.nist.gov/25.12.E12):

    Li_s(exp(−u)) = Γ(1−s) u^(s−1) + Σ_{k≥0} ζ(s−k)(−u)^k/k!.

No logarithms occur at the half-integers here. The worst t^(−1) cancels with the prefactor t. Every truncation therefore has a real analytic continuation to t=0 from t>0, and M can be chosen to put the residual beyond any given J. The leading zero equation is 3/2−1/(1−exp(−c))=0 with derivative 3/4 at L. Its analytic approximant has a unique root near L with derivative of the equation bounded away from zero. The actual scaled gap tends uniformly to L on this compact window by the leading theorem, so plugging it into the approximant proves (1) by the mean value theorem. The coefficient f₁ agrees with the matched theorem, or follows by the first expansion. All constants may depend on the compact window.

## 2. Convexity on the integer grid

On a compact interval around C the second difference in h of (1), taking J≥5, is

    t⁵ f₁''(x) + O(t⁶),   f₁''(x)=3A/(4x^(5/2))+2B>0.

Thus for large q there is strict discrete convexity there. The global localization cited at the start puts every optimizer in its interior. There can only be one or two adjacent minima.

For a more precise switch test, use J=10, put S(t,x)=Σ_{j=1}^{10}t^j f_j(x), and form

    D(t,x) = [S(t,x+t²)−S(t,x)]/t³.

It extends analytically to D(0,x)=f₁'(x). Let z(t) be its unique local zero near C. The analytic inverse exists since f₁''(C)=5B. Set

    H(q)=q^(2/5) z(q^(−1/5)).

The actual difference s_q(h+1)−s_q(h), divided by t³, differs from D(t,h t²) by O(t⁸). Therefore its sign is that of h−H(q) outside |h−H(q)|≤K₀ t⁶ for some fixed K₀, by a uniform positive lower bound for D_x. Except in this shrinking interval the optimizer is ceil H(q). If an integer k lies inside, the only candidates are k and k+1. In particular a tie forces

    |h−H(q)| ≪ q^(−6/5).                                     (2)

This defines the locator by finite Taylor operations and an ordinary scalar root. No effective cutoff for “sufficiently large” is claimed.

## 3. Four-point integer determinant

The function H is eventually increasing with H'(q) ~ (2C/5)q^(−3/5). Its inverse Q satisfies Q(y)=y^(5/2) b(y^(−1/2)) with b analytic near 0, b(0)=C^(−5/2), by inverting t/√z(t). Consequently

    Q'''(y) ~ (15/8) C^(−5/2) y^(−1/2).

For ties with h in [Y,2Y], (2) implies |q−Q(h)|≪Y^(−3/2). Thus each h gives at most one integer q once Y is large. Suppose four distinct such h lie in a subinterval of length R. The third divided difference of their q values equals Q'''(ξ)/6 plus O(Y^(−3/2)): the four interpolation denominators are products of three nonzero integer differences. Hence it is positive and O(Y^(−1/2)). But multiplying it by the six-factor Vandermonde gives the nonzero integer determinant with columns 1,h,h²,q. Therefore

    1 ≤ const · R⁶ Y^(−1/2).

So intervals of length c₀ Y^(1/12) with sufficiently small fixed c₀ contain at most three ties. This costs O(Y^(11/12)) on the dyadic range. Sum up to Y≪X^(2/5) to obtain O(X^(11/30)). Primality is used in the original localization, not in this last spacing argument.
