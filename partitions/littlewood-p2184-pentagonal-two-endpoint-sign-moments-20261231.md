# Two-endpoint finite-moment rigidity certificates for pentagonal sign flips

Archive [kind-pasteur June 11 S3](https://github.com/eliottcassidy2000/math/commit/623cb7dd93f66d7266e3ddaf0c9c08783addaeee), actual session letter and log THM-488/HYP-2417. That session proved the real positive-endpoint IVT half and separately certified many finite flip sets by complex winding. The following strengthens the elementary half to an exact all-order moment criterion at BOTH real endpoints, with an enlarged rigorously decided subset. This does not prove the remaining complex-zero rigidity conjecture or an exact random-sign Lyapunov constant.

Let g_k^-=k(3k−1)/2, g_k^+=k(3k+1)/2 and ε_k=(-1)^{k+1}. Euler's pentagonal denominator is
  E(z)=∏_{n≥1}(1−z^n)=1−Σ_{k≥1} ε_k (z^{g_k^-}+z^{g_k^+}).
For any nonempty finite flip set S, reverse both signs of each k∈S. The new denominator is
  F_S(z)=E(z)+P_S(z),
  P_S(z)=2Σ_{k∈S} ε_k (z^{g_k^-}+z^{g_k^+}).
It is analytic on |z|<1 and F_S(0)=1. Its reciprocal is the generating series of the corresponding signed recurrence.

**Flatness theorem.** For t∈[0,1), E(t)>0 and E(−t)>0, and for each fixed integer m≥1,
  E(±t)=O_m((1−t)^m) as t↑1.
For positive t, take the first m factors, each 1−t^j≤j(1−t), and all remaining factors≤1; positivity follows from convergence of Σt^n. For negative t pair odd/even factors:
  E(−t)=∏_{j≥1}(1+t^{2j−1})(1−t^{2j}).
All positive. A pair is 1+(1−t)t^{2j−1}−t(t^{2j−1})²≤exp((1−t)t^{2j−1}). Consequently any tail product is bounded above by exp((1−t)Σ_{j≥1} t^{2j−1})=exp(t/(1+t))≤e^{1/2}. The first m paired factors are each O_j(1−t), proving flatness at −1 too. QED.

**Two-endpoint moment criterion.** For σ∈{−1,+1}, write the finite Taylor expansion
  P_S(σ(1−h))=Σ_{m≥0} M_m(σ) h^m,
where
  M_m(σ)=2(−1)^m Σ_{k∈S} ε_k [σ^{g_k^-} binom(g_k^-,m)+σ^{g_k^+} binom(g_k^+,m)].
If the first nonzero moment for either σ is negative, then F_S has a real zero strictly inside the unit disk. Indeed near that endpoint the first polynomial term dominates the positive Euler product, since the latter vanishes to every finite power by the flatness theorem. So F_S(σt)<0 for t sufficiently near1, while F_S(0)=1. Continuity gives an interior zero. The reciprocal has a nonremovable pole there, hence Cauchy–Hadamard gives limsup |coeff_n(1/F_S)|^{1/n}>1. The recurrence cannot be subexponential. This is a complete sign criterion for the sufficiently-near-endpoint IVT certificate; no converse that positive moments at both endpoints imply zero-free is asserted.

The original criterion of negative P_S(1) is only the m=0,+1 case. The newly covered families include all singleton flips k≡1 mod4: g_k^- is odd, g_k^+ even and ε_k=+1, so P_S(−t)=2(−t^{g_k^-}+t^{g_k^+})<0 with polynomial-order approach to zero. Every even k singleton has P_S(1)<0, also decided. Singletons k≡3 mod4 need another argument; more complicated undecided sets may also have complex zeros.

## Exact finite coverage

For K=10,12,16 enumerate all nonempty S⊂{1,...,K}. Evaluate integer binomial moments at ±1 until the first nonzero, never needing more than 2|S|−1: a polynomial with s distinct nonzero monomials cannot have multiplicity ≥s at a nonzero point (the first s derivative conditions give an invertible falling-factorial Vandermonde on the distinct exponents).

Coverage table (old means M_0(+1)<0):
  K=10: 1023 sets; old386; two-endpoint686; undecided337.
  K=12: 4095 sets; old1586; two-endpoint2884; undecided1211.
  K=16: 65535 sets; old26333; two-endpoint46783; undecided18752.
Exact BigInt binomial moments, 70,653 nonempty set evaluations at both endpoints (sum of these counts). Pseudocode: construct the pair of monomials for each selected k with coefficient 2ε_k; for σ=±1 loop m=0..2|S|−1 and compute the displayed integer M_m until nonzero. Test its sign. Count old from +1,m0<0; mark certified if either first sign is negative. This count does not subsume or compare directly to the archive's separate complex winding bank, which used a different sample of sets.

**Scope:** only the finite flip sets covered by the criterion are proved exponential through a real interior root. The remaining sign-rigidity conjecture is open here; no inference from a finite positive endpoint census to all infinite sign sequences. The exact flatness proof reveals an additional moment register, parallel to keeping the actual drift in earlier random Fibonacci/Collatz work. Three archive connections: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The first surviving signed moment, not the raw number of flipped terms, decides these endpoint witnesses.

Transfer receipt pass2184 index1920/raw1921. Reviewed proof https://github.com/eliottcassidy2000/proven-conjectures/commit/1a7bd3bbe6facde16f97305d532928b8855a2567. Atlas deferred.
