# S551: doubled-prime parity quietness does not remove a persistent triple debt

Source [S551 doubled-prime parity gate](https://github.com/eliottcassidy2000/math/commit/fa91bcfc67ca5772e497ba5f425e31de79a1a163) emphasizes that at total order four an even cofactor can be pairwise quiet while boundary-active. The following infinite exact family separates vanishing pair corrections from a nonvanishing three-way correction.

Write A_v={t: ||vt||≥1/4}. For even c≥2 use the three distinct velocities (1,c,c+1), gcd 1. Each singleton safe measure is 1/2. Both pairs involving c have measure exactly 1/4: translation by 1/2 flips the odd runner's safe indicator almost everywhere while leaving the even one's unchanged. The odd pair has measure 1/4+χ_4(c+1)/(4(c+1)), where χ_4 is +1 at 1 mod4, −1 at 3 mod4. This follows from the Fourier coefficients of 1_A−1/2, which are −sin(π k/2)/(π k) for odd k and zero for even k; the shared frequency products indexed by odd k sum to χ_4(c+1)/(4(c+1)) since Σ_{k odd nonzero}1/k²=π²/4.

**Exact joint measure**
 |A_1∩A_c∩A_(c+1)| = (c+2)/(16(c+1)) if c≡0 mod4, and (c−2)/(16(c+1)) if c≡2 mod4.

Proof. Write t∈[1/4,3/4] and y=ct−j∈[1/4,3/4], for an integer j. The third runner is safe iff t+y≤3/4 or t+y≥5/4, since t+y∈[1/2,3/2]. Reflection t→1−t exchanges the two triangular regions. For the lower triangle the interval associated to j is
 [max(1/4,(j+1/4)/c), (j+3/4)/(c+1)]
 when the lower endpoint ≤upper. If c=4s, the nonzero intervals have j=s,…,2s−1; if c=4s+2, they have j=s+1,…,2s (j=s contributes at most a single point). In either case the summed numerator in denominator c(c+1) is s(2s+1)/4, by summing c/2−j−1/4. Double for reflection. Substitution of c yields the formula. Exact endpoint formulas also give isolated equalities at c=2, the tight AP.

In particular take c=2q for any odd prime q. The entire pair data converge to independence, yet the triple safe measure tends to 1/16 rather than the independent 1/8. The first-even leg is pairwise quiet with each odd leg, but the named relation (c+1)−c−1=0 creates a persistent full-support effect. The exact joint measure is positive for c>2, so this is not an LRC counterexample. The third speed need not be prime, and no assertion about simultaneous prime occurrence or Lemoine follows. Numerical interval replay for every even c=2,…,50 corroborates the exact formula; the proof is rational and all-height.
