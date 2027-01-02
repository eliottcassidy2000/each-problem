# Transfer 1058 — analytic Walsh-energy scaling and the false formula's cubic boundary layer

Source [S106j](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f), 296-line script and 165-line output. The grand energy numerator 2(n−2j)^j matches small orders but fails at n=8 and later (previous transfers corrected the variance). Rather than repeating that finite failure, here is a sharp distinction after scaling the entire noise polynomial.

Write E_j(n) for the degree-2j normalized squared Walsh energy of the Hamilton-path count under independent fair arcs, with E_0=1. For m=n−2j≥1 its exact numerator is
S(m,j)=Σ_{c=1}^j 2^c binom(m,c) binom(j−1,c−1)
over (n)_(2j).
To recall the proof: a nonzero Walsh support is a forest of c nonempty paths, each of even length, with total 2j edges. Contract paths in Hamilton permutations; the normalized signed coefficient has magnitude 2^c(n−2j)!/n!. Counting unordered even-path blocks gives exactly the displayed numerator. All other supports cancel by odd path reversal or cannot lie in a Hamilton path.

Define the polynomial P_n(x)=Σ_{0≤j≤(n−1)/2} E_j(n) n^j x^j. Then
P_n(x) → exp(2x)
uniformly on every bounded complex disk. Indeed the numerator S counts signed integer m-tuples of absolute sum j: choose the c occupied coordinates, their signs, and their positive composition. Forgetting signs and choosing at most 2^j sign patterns gives S≤2^j binom(m+j−1,j)≤2^j (n−j)_j/j!. Hence E_j n^j≤2^j n^j/[j!(n)_j]≤4^j/j! in its full range. For fixed j the leading contribution is c=j, so E_j n^j→2^j/j!. The exponential majorant allows local uniform convergence. Consequently P_n eventually has no zeros on any fixed complex disk. This is an analytical continuation of the energy polynomial, not a physical edge correlation exceeding 1; it does not bound the deterministic Hamilton polynomial at t=1 on regular founders.

**The erroneous archive polynomial has a different universal scaling.** Define
G_n(x)=1+2Σ_{j=1}^{floor((n−1)/2)} R_{n,j} x^j,
R_{n,j}=n^j(n−2j)^j/(n)_(2j)
=∏_{i=0}^{j−1} [(1−2j/n)/((1−i/n)(1−(2j−1−i)/n))].
For |x|<1, R_{n,j}≤1 and tends to 1 at each fixed j. Thus G_n(x)→(1+x)/(1−x), uniformly on strict subdisks. The mismatch from exp(2x) is not a small analytic perturbation at this scale.

At the false formula's critical point x=1 the divergence is precisely n^(2/3), with a full real one-parameter boundary layer:
n^(-2/3) G_n(exp(λ/n^(2/3))) → 2∫_0^∞ exp(λt−2t³/3) dt
for every fixed real λ, locally uniformly in λ on bounded intervals.
In particular at λ=0 the limit is (2/3)(3/2)^(1/3) Γ(1/3) ≈2.0444127304, whereas the correct scaled polynomial tends to e².

Proof. The pair denominator D_i=(1−i/n)(1−(2j−1−i)/n) equals 1−(2j−1)/n+i(2j−1−i)/n². The ratio in the product is 1−z_i, where z_i=[1/n+i(2j−1−i)/n²]/D_i. Since 0<D_i≤1 and z_i<1, log R≤−Σ z_i≤−j/n−j(j−1)(2j−1)/(3n²), by exact summation. For j=O(n^(2/3)), D_i=1+O(n^(-1/3)) uniformly; the z_i are O(n^(-2/3)), and Σ z_i²=o(1). For j/n^(2/3)→t, the exact sum tends 2t³/3. Hence R→exp(−2t³/3), uniformly on bounded t. The global upper bound R≤exp(−j³/(4n²)) for j≥2 dominates the scaled Riemann sum by an integrable cubic exponential after multiplying by exp(λ j/n^(2/3)). This proves the claimed limit and uniformity. The scaling comes from a cancellation of the apparent quadratic exponent penalty, not a square-root heuristic.

Numerical illustration computed with stable logarithms, not used in proof: n=50,100,500,1000,5000,20000,100000 gives the false n^(-2/3)G_n(1) approximately 1.42504,1.53276,1.72574,1.78685,1.88938,1.94528,1.98582, approaching 2.04441. At n=100000 and λ=−1,0,+1 the values are 1.20845,1.98582,3.77632, compared with limiting integrals 1.23025,2.04441,3.96306.

The main mechanism is a rigorous two-scale separation of the erroneous high-degree extrapolation from the correct all-order even-path energy. Neither claim implies a bound for Hamilton extremizers or count realizability.
