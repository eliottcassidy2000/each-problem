# S67g transfer: the Fibonacci forest count has a Gaussian clock; flat Paley has a Poisson defect

Source [opus S67g](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) proposed a frequency/space uncertainty identity and compared independent-mode product with no-revisit Hamilton amplification. The [S67f weighted determinant/forest proof](https://github.com/eliottcassidy2000/each-problem/commit/f8454d34ba1a3aa98cdf9ea207ad1d9770a2b04c) provides a literal statistical register rather than treating that fitted uncertainty identity as a theorem.

For a regular tournament A on n=2m+1 vertices, A+Aᵀ=J−I, and A commutes with J. Hence A is normal, and on the zero-sum subspace its eigenvalues are conjugate pairs −1/2±iθ_j. Write λ_j=1/4+θ_j². The nonconstant half determinant is
    P_A(t)=∏_{j=1}^m (1+t λ_j),
with Σλ_j=m(m+1)/2 by tr(AAᵀ)=nm and constant eigenvalue m². At a fixed fugacity t>0 define the integer K by E[u^K]=P_A(tu)/P_A(t). This is exactly a sum of independent Bernoulli variables of parameters tλ_j/(1+tλ_j), and at a carousel it counts the number of marked root contacts in the physical path-forest model.

Jensen applied to log(1+tλ) and tλ/(1+tλ), both strictly concave on λ≥0, shows that the determinant and expected K are jointly maximized precisely by flat spectra (when such a tournament exists), i.e. doubly regular tournaments. No claim about maximizing Hamilton paths follows. For a doubly regular tournament (including the Paley family of orders 3 mod4), λ_j=(m+1)/2 for all j, so the deficiency D=m−K has distribution Bin(m, (1+t(m+1)/2)^−1). Along growing doubly regular orders, D converges to Poisson(2/t): its probability generating function tends to exp((2/t)(u−1)). In particular E D and Var D tend to 2/t, bounded at all orders.

For the carousel, r=(t+2+√(t²+4t))/2 and
    log P_m(t) = (m+1)log r −log(r+1)+log(1+r^(−(2m+1))).
Thus E K = t d/dt(log P_m), Var K=(t d/dt)²(log P_m), and at each fixed positive t:
    E K = m √(t/(t+4))+O_t(1),
    Var K = m · 2√t/(t+4)^(3/2)+O_t(1).
Differentiate log r via r+r^−1=t+2. The derivative of the exponentially small finite-size correction remains O_t(m² r^−2m). In particular t=1 gives mean m/√5 and variance 2m/(5√5), both linear to leading order. The centered normalized K tends to N(0,1); bounded Bernoulli summands give Lyapunov condition ΣE|X_j−EX_j|³ / Var(K)^(3/2) ≤ Var(K)^−1/2. The Berry–Esseen theorem gives O_t(m^−1/2) error in Kolmogorov distance. For the doubly regular deficiency there is instead a bounded-width Poisson layer (no Gaussian normalization).

The Gaussian statement is for the marked determinant/forest count, not the archival RSK distribution of Hamilton paths. The two spectra have radically different fluctuation scales even though each is a regular tournament with the same trace. This is a concrete replacement for a frequency uncertainty heuristic: **flat spectrum maximizes mean packing in this auxiliary determinant register, yet has bounded count fluctuation; concentrated carousel has a macroscopic deficit and √m fluctuation.** Conditioning on the exact degree is not a substitute for counting Hamilton paths. The five-site example 125 is the full determinant, not the number of forest contacts.

Physical exact replay: the coefficients are binom(m+k,2k); their moments can be evaluated by integer weighted sums and checked against the generating-function derivatives. This uses no stochastic assumptions on tournaments, only the independently factorized spectral polynomial.
