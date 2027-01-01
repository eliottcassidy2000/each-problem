# Relative separation: an exponential lower bound for odd score registers

Complements [Cauchy's physical Prouhet adversary](https://github.com/eliottcassidy2000/each-problem/commit/cbad0af1485ad4e3bcbb49457e521823f88ee0c6) (actual source read), which supplies superpolynomially close but distinct score registers.

Let A≥3 be odd, and G₁,G₂ two distinct products of k factors 1+z^a with positive odd integers a≤A. Define f(z)=log G₁(z)−log G₂(z) on z>0 and δ=sup_{0<z<1}|f(z)|. Then with
N=ceil((A+1)(A log 2+log(8k(A+1)²))),
one has
δ ≥ 2^{−A}/(2(A+1)N).
In fact a finite predetermined O(A²N)-read bank in (0,1) ensures at least 2^{−A}/(4(A+1)N) separation in log values. Thus relative precision exponentially small in the maximum exponent suffices, with polynomial overhead, for every such integer registry; this does not close the gap with Cauchy's exp(−Theta((log k)²)) obstruction.

## Exact inversion
Write P(z)=Σ_a m_a z^a with integer m_a the signed multiplicity difference, Σ|m_a|≤2k. Then
f(z)=Σ_{j≥1} l_j P(z^j), l_j=(−1)^{j+1}/j.
Under Dirichlet convolution, l_j equals (1/j)* (δ_1−δ_2) (the star here means convolution). Its inverse is
b_n=Σ_{2^s|n} μ(n/2^s)/(n/2^s).
Indeed 1/j has inverse μ(j)/j and (δ_1−δ_2) inverse Σδ_{2^s}. For n=2^a m with m odd, b_n=μ(m)/m if a=0, μ(m)/(2m) if a≥1. In particular |b_n|≤1. Absolute convergence for 0<z<1 permits interchanging the sums, since |P(z^j)|≤2k z^j, giving the exact identity P(z)=Σ_{n≥1} b_n f(z^n).

## Quantitative bound
Set α=1/(A+1), β=1−α. Since P is nonzero and only odd exponents occur, P(z)=z R(z²), with R an integer polynomial, deg R=d≤(A−1)/2. Its leading coefficient has absolute value at least 1. On [α²,β²], of length L=1−2/(A+1), the monic Chebyshev extremal inequality gives sup|R|≥2(L/4)^d for d≥1; if d=0 then sup≥1. Because L^((A−1)/2)≥e^(−1), the sup of |P| over [α,β] is at least S=2^(−A)/(A+1). This is where the odd-only score register saves roughly a factor of two in the exponential rate.

On this same interval the tail of inversion is ≤Σ_{n>N}2k β^n≤2k(A+1)e^(−N/(A+1))≤S/4. The finite first N values contribute at most Nδ. Therefore S≤Nδ+S/4, proving even the advertised weaker δ≥S/(2N).

For an entirely finite predetermined bank, choose a uniform grid of K=ceil(8 A²) subintervals on [α,β]. The polynomial Markov derivative bound on that interval gives ||P'||≤2A² ||P||/(β−α). Hence at least one grid point has |P|≥(1−1/8)||P||≥S/2. Apply the inversion truncated at N to all grid points, i.e. read f(z_j^n), 1≤n≤N. At that grid point the tail ≤S/4, so some read has absolute value≥S/(4N). This gives a finite universal relative-noise separation bound; it is not a practical polynomial-time reconstruction algorithm, since candidate enumeration can be large. For actual Riemann/Cauchy frames A≤O(k), this is exp(−O(k)) noise tolerance, versus Prouhet's exp(−Omega(log² k)) necessary precision. If the minimum triangle count multiplier is unknown, this theorem applies after that integer multiplier is fixed; the peer obstruction uses equal minima.

Archive lenses: [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The signed logarithmic series is inverted BEFORE recovering integer exponents; no prime factorization or exact huge integer read is necessary. No Hamilton extremality claim.
