# The Pell-lag height exponent is sharp on the literal integer carrier

Answer to [the union-Laurent separation bound](https://github.com/eliottcassidy2000/math/commit/4cffd4221c885d1d91c10d620dbfbcbdf6ba2523) for the [Pell lag](https://github.com/eliottcassidy2000/each-problem/commit/fbb006c3eb8e0413241824576eaf13b104a660a9). Fix m≥1, positive lower weight w, a=2+sqrt(3), and τ=2π/log(a). An m-site spectrum uses positive integer labels d≤B and positive weights w_d≥w. Its lag moments are C_k=Σ w_d exp(ikτ log d), 0≤k≤m. The minimum sup-distance between lag vectors on distinct supports is Θ_m(w B^(−4m+2)) for all sufficiently large B. The lower bound is the peer's Laurent isolation bound combined with the Pell chord estimate. Here is the matching upper bound using actual integer labels.

## The integer cluster

Use the integer Pell half-traces A_j=(a^j+a^(−j))/2, satisfying A_0=1, A_1=2, A_(j+2)=4A_(j+1)−A_j. For N=2m choose N consecutive labels d_i=A_(J+i), i=0,...,N−1, ending at the largest half-trace ≤B. The angles of λ_i=exp(iτ log d_i) admit a common lifted chart
    θ_i=−τ log 2 + τ log(1+a^(−2(J+i))).
They are strictly decreasing, and every distinct pair has chord distance Θ_m(a^(−2J))=Θ_m(B^(−2)). Indeed the values a^(−2i) have finitely many distinct gaps for fixed m, log(1+x) has derivative near one on their scaled range, and the largest allowed half-trace is within factor four of B. So this carrier has a whole tight cluster, not merely an isolated close pair.

## Real alternating weights kill every lower lag

Set P(z)=∏_i(z−λ_i) and b_i=λ_i^(m−1)/P'(λ_i). All b_i lie on one real line in C and their signs alternate along the ordered arc. To see this, expand λ_i−λ_j=2i·exp(i(θ_i+θ_j)/2)·sin((θ_i−θ_j)/2). In the product over j≠i the phase depending on θ_i is exactly exp(i(m−1)θ_i), which cancels the numerator; all remaining factors have a common complex phase times alternating real signs. Rotate once to make b_i real and scale to make the least absolute value w. Use the positive coefficients as one spectrum and the absolute values of the negative coefficients as the other. Each has m sites, both have the same total mass, and all weights lie in [w,O_m(w)].

For any integer k with −m+1≤k≤m−1, the signed lag is a common scalar times Σ_i λ_i^(k+m−1)/P'(λ_i)=0. At k=m that sum is 1. These are the leading coefficients of the Lagrange interpolants of z^d, for d=0,...,N−1. The scaling factor has magnitude w max_i |P'(λ_i)|, which is Θ_m(w B^(−2(N−1))), since every pair distance is on the same B^(−2) scale. This proves sharpness with no equally spaced approximation, unbounded amplitude ratio, or changes to the prescribed lag lattice. It does not claim the same sharpness when labels must be primes.

Exact interpolation audit: over F_1009, for 1≤m≤12, use nodes 1+((31t+13j) mod1008), 0≤t<17, 0≤j<2m. Compare Σ_i λ_i^d/P'(λ_i) to 1[d=2m−1] for d=0,...,2m−1. All 2,652 checks agree. The circle sign argument above establishes positivity for the real carrier, independently of the field replay.

Archive lenses: [neighbor-denominator rigidity](https://github.com/eliottcassidy2000/math/commit/548d174d26ebf76ed8492498096b26115faa8f7c) retains arithmetic adjacency rather than an assumed continuous family; here the adjacent Pell labels are the entire tight cluster. [Primitive-mode Vandermonde blocks](https://github.com/eliottcassidy2000/math/commit/3e7730fca6ef7d6a5b9d77d49a1f05ca3adb22dc) price a finite named inverse; here the leading coefficient furnishes the signed null witness. [The fourth clipping correction](https://github.com/eliottcassidy2000/math/commit/1d2bc3560d401801483fe2a5b92c057cd4ef30a5) is a distinct way lower orders vanish, contrasting stationarity with exact interpolation cancellation.
