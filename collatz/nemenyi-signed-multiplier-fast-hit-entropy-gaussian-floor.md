# Sign-uniform fast-hitting entropy floor for all odd multipliers, with Gaussian boundary

Replay opus:2026-10-27:S64, [archive Proposition F](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_three_pillars_mazur_external_20261027.md). It proves density zero below 3.3074 log n for total stopping time of 3x+1 by using the first complete dyadic parity word. Here the argument is generalized to either sign, arbitrary odd multiplier, any fixed positive target window, and a sharp Gaussian bound for that certificate at its boundary.

## Theorem

Fix odd b>=3, epsilon in {+1,-1}, target B>=1. On positive integers take the shortcut map T(x)=x/2 on even x, (bx+epsilon)/2 on odd x; charge one ordinary step for an even shortcut and two for an odd shortcut. Let tau_B(x) be the charged first time the shortcut orbit enters [1,B], or infinity if it never does. Set

    C_b = (3/2 + (1/2)log_2 b)/ln 2,
    sigma_b=(1+log_2 b)/(2 sqrt(ln 2)).

For either sign and for every C<C_b, the number of n<X with tau_B(n)<=C ln n is O(X^(1-delta)) for some delta>0 depending on C,b,B. More precisely, in any full dyadic interval [2^k,2^(k+1)), the proportion satisfying

    tau_B(n) <= C_b ln n + c sqrt(ln n)

has limsup <= Phi(c/sigma_b) as k tends to infinity, for every fixed real c, where Phi is the standard Gaussian CDF. The same upper bound holds for the proportion below X as X tends to infinity only under an additional control of terminal partial blocks; the unconditional full-block assertion suffices for the exponential density-zero conclusion on all X. This is not the usual Collatz typical-time constant nor a full CLT for actual stopping times.

### Exact finite certificate

Choose an integer J>=0 with 2^J>=B and k>=J. Put l=k-J. In the whole dyadic block n in [2^k,2^(k+1)), parity words of length l occur exactly 2^J times each by the classical Terras bijection (valid for odd multiplier and odd offset).

For every positive step the shortcut value is at least half its source, including epsilon=-1 because bx-1>=x for b>=3. Hence T^i(n)>=2^(k-i) and for i<l it is strictly greater than B. The first l shortcuts are necessarily completed before any first hit; they cost l+d where d counts odd steps.

The multiplicative expansion is

    T^l(n)=n b^d /2^l *
        product_{odd times i<l} (1+epsilon/(b T^i(n))).

For the positive sign the product is >=1. For the negative sign, use T^i(n)>=2^(k-i) and k-i>=J+1 throughout. Thus in BOTH cases the product is bounded below by the fixed positive constant

    P_(b,J)=product_{j>=J+1}(1-1/(b 2^j)).

The infinite product is positive because the sum of its deficits is finite and every factor positive. In particular the value after l steps is >=2^J b^d P_(b,J). To reach <=B from there, at least log_2(T^l(n)/B) further shortcuts are necessary, since none reduces its source by more than a factor two. Each costs at least one. Even if the latter logarithm is negative, the inequality remains valid. Consequently every actual hit satisfies

    tau_B(n) >= l+d+log_2(T^l(n)/B)
              >= k + (1+log_2 b)d + log_2(P_(b,J)/B).

Define beta=1+log_2 b, K0=log_2(P_(b,J)/B), and let threshold L be a fixed upper time bound for all n in the dyadic block. Then the exact count upper bound is

    2^J sum_{d <= floor((L-k-K0)/beta)} binom(k-J,d),

with a sum clipped to 0..l. No assumption about the later parity digits or positive sign of every carry is needed.

### Exponential and Gaussian consequences

Below C<C_b take L=C(k+1) ln2 (if C<0 the event is empty). The cutoff for d is at most (1/2-eta)l for sufficiently large k and some eta>0; use binomial entropy/Chernoff and sum geometric dyadic bounds. This proves the density-zero statement.

For the moving threshold C_b ln n+c sqrt(ln n), uniformly within the k-block it differs from C_b k ln2+c sqrt(k ln2) by O(1), so the finite binomial upper cutoff is

    d <= k/2 + (c sqrt(k ln2))/beta + O(1).

Under the exact full-block word census, d has Binomial(k-J,1/2) law. Normalize by its standard deviation sqrt(k-J)/2. The cutoff tends to 2c sqrt(ln2)/beta=c/sigma_b. The elementary binomial CLT gives the stated limsup. This is a *one-sided bound* on actual hitting-time frequencies, not an assertion that the remaining suffix saturates its deterministic minimum.

### Examples and distinction

For b=3 the constant C_b is the archive's 3.3074 and sigma_b≈1.5524. The proof applies also to 3x-1 and to reaching any prescribed finite target band, regardless of the number of basins or their densities. For b=5 the lower constant increases, even if many sources never hit the band. The signed product constant changes the finite offset, not the leading or fluctuation coefficient of this specific certificate. This is a useful sign-blind control alongside the archived Mazur transfer audit; it does not rely on or promote any unreplayed external Collatz claim.

The mechanism joins the original parity word toggle space, the earlier exact one-sided carry product, and the S68 distinction between marked-word and class-level Gaussian laws. The recent finite nullcone read-budget result is a separate example of an exact finite prefix controlling a tail bound; here the missing arithmetic suffix prevents a typical-time equality. No convergence proof or positive-density basin theorem follows.
