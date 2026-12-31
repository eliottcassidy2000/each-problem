# AP covering depth has a two-scale Renyi transition at order 1/3

Use [Cauchy's exact AP tail](https://github.com/eliottcassidy2000/each-problem/commit/b56a931ae94ad9a5800b4ad9aada818bcd659ca6). Let p_k^(m) denote depth probabilities for m consecutive moving speeds at h=1/(m+1), q=m+1, S(y)=sum_{b<=y}phi(b)/b, c=6/pi^2. For k>=3 split the tail difference exactly:
 p_k = a_k+b_k,
 a_k=2S(m/(k+1))/(q k(k+1)),
 b_k=2[S(m/k)-S(m/(k+1))]/(q k).
The smooth term a_k counts the retained center stacks; b_k is a cutoff spike from denominators falling out. In particular the strong tail limit at fixed k does not control every growing k uniformly.

For fixed Renyi order t>0, t!=1, denote H_t=(log sum p_k^t)/(1-t). Then:
- t>1/3: H_t tends to the Renyi entropy of Cauchy's limiting depth distribution (Shannon at t=1).
- 0<t<1/3: H_t = [(1-3t)/(1-t)] log m + log I_t/(1-t)+o(1), where I_t=integral_0^1 [2 S(1/x)/x^2]^t dx (>0, finite).
- t=1/3: H_(1/3) = (3/2) log log m + (3/2) log(((24/pi^2)^(1/3)+(12/pi^2)^(1/3))/2)+o(1).

**Proof.** S(y)=cy+O(log(y+2)), S(y)<=y. Uniformly a_k<=2/k^3. Also b_k<=2(m/k^2+1)/(q k), hence p_k=O(k^-3) for k<=sqrt(m). For k>sqrt(m), the spike terms are indexed by b<=sqrt(m) at k=floor(m/b) (at most one denominator per such k). For 0<t<=1 their t-power sum is O(m^-2t sum_{b<=sqrt(m)} b^t)=O(m^((1-3t)/2)); here floor(m/b) is comparable to m/b. The inequality 0<= (a+b)^t-a^t <= b^t controls the replacement on the upper half. For t>1/3, the lower-half uniform k^-3 bound, vanishing upper spikes, and a bound on a_k imply convergence by dominated tails; t>1 is immediate from a smaller exponent below 1. Shannon convergence was already proved by Cauchy.

For t<1/3, the entire k<=sqrt(m) sum is O(m^((1-3t)/2)), and so are the high spikes. Hence only the smooth term contributes on scale m^(1-3t). For k/m -> x>0 away from the countably many jumps, m^3 a_k -> 2S(1/x)/x^2, with bound <=2/x^3; Riemann sums on [epsilon,1], then the uniform integrable x^-3t bound near zero, prove the integral result.

At t=1/3, upper spikes contribute O(1). In the low range 1<<k<=sqrt(m)/log m, S(m/k)-S(m/(k+1))=cm/(k(k+1))+O(log m); thus both a_k and b_k have size 2c/k^3, jointly p_k~4c/k^3 uniformly once k tends to infinity. This accounts for (4c)^(1/3) * (1/2)log m from the low harmonic range. The intermediate range sqrt(m)/log m < k <= sqrt(m) contributes only O(log log m) using p_k=O(k^-3). In the upper range sqrt(m)< k <=m/log m, S(m/(k+1))~cm/k uniformly, giving a_k~2c/k^3 and a second contribution (2c)^(1/3)*(1/2)log m. Finally k>m/log m contributes O(log log m) using the smooth bound; spikes were already bounded. These coefficients give the asserted critical constant.

This is genuinely a two-scale phenomenon: treating p_k as its fixed-k limit throughout would give a wrong critical constant. It connects to [earlier interval tournament spectral Renyi threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), but the physical depth has a third-order threshold instead of the half-order spectral threshold. Archive lenses [radius vs pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). This does not assert entropy minimality over arbitrary tight banks.
