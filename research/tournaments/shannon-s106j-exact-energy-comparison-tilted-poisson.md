# S106j — exact energy comparison and a tilted Poisson spectrum

Read [actual S106j script and output](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f). The guessed numerator 2(n−2k)^k matches the first two levels and the single-spare-site top level. This is why every n<=7 check passed and the Monte Carlo at 8 was insufficient. The [corrected even-block forest formula and uniform tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) already prove the correct variance baseline. Here is an exact structural reason for all coincidences and a new critical tilt of the entire energy distribution.

## Exact parity in the numerator

Put x=n−2k>=1. Write F_k(x)=(n)_(2k) E_(2k), where E_j is the squared Walsh energy of the mean-normalized Hamilton count (constant E_0=1). From the even-block formula,
 F_k(x)=∑_c 2^c binom(k−1,c−1)binom(x,c)
       =[z^k]((1+z)/(1−z))^x
       =[z^k]exp(2x(z+z³/3+z⁵/5+...)).
Indeed choose c nonempty bins among x and compose k into c positive parts; each nonempty bin has factor two. The logarithmic form proves that F_k(x) is a polynomial with strictly positive coefficients exactly on x^k,x^(k−2),..., ending at x or x². These terms correspond to partitions of k into odd summands; they are not the same object as the original graph's odd cycles. In particular
 F_k(x)/( (2x)^k/k! )=1+(k)_3/(12x²)+O_k(x^(-4)).
And F_k(x)/x^k is strictly decreasing on x>0 when k>=3. Since F_k(1)=2 (all positive coefficients of (1+z)/(1−z) except the constant are two), the OLD formula is a universal upper bound, with exact equality iff k=1,2 or x=1. Every other admissible case is strict. At n=8,k=3 the true numerator is 12 rather than16, and the actual E_6 ratio is 1/1680, not 1/1260. At fixed k its actual-to-old ratio tends to 2^(k−1)/k!, already very small for high fixed degrees. At fixed x>=2 the ratio decays exponentially in k, since F_k(x) is polynomial in k of degree x−1 (use the original binomial sum).

## Critical tilt with two explicit correction terms

Define
   A_n(λ)=∑_(k>=0) E_(2k) (nλ)^k.
This is a finite polynomial. Uniformly for λ in any fixed compact subset of C, with u=2λ,
   A_n(λ)=e^u [1−u/n−(u+(5/2)u²+(7/12)u³)/n²]+O(n^(-3)).
Hence the distribution on half-degrees k with weight (nλ)^k E_(2k), normalized by A_n(λ), converges in total variation to Poisson(2λ) for λ>=0 fixed, with explicit correction to its probability generating function. In particular the ordinary spectrum is not dominated by k≈sqrt n as suggested in S106j; the strong spectral tilt n^k is what makes a nontrivial degree law.

Proof: the leading numerator is (2x)^k/k!, with relative next term (k)_3/(12x²) as above. Taking logarithms of the ratio of n^k E_(2k) to 2^k/k! gives
 k log(1−2k/n) −∑_(j=0)^(2k−1)log(1−j/n) + log(1+(k)_3/(12x²)+...).
For k<=log n the first coefficient is −k/n. The second coefficient of the log is (−7k³/12−5k²/4+k/3)/n². Exponentiating adds k²/2 to the second coefficient, so in falling factorial form
 n^k E_(2k)=(2^k/k!) [1−k/n−(k+(5/2)(k)_2+(7/12)(k)_3)/n²
                         +O((1+k)^6/n³)].
Here the sum of higher numerator terms is uniformly bounded as follows. In the exponential expansion choose multiplicities m_j of odd j>=3, L=∑j m_j. Dividing the corresponding term by (2x)^k/k! gives (k)_L ∏ (j^(−1)(2x)^(−j+1))^m_j/m_j!. Bound (k)_L by k^L. Thus the total relative sum is majorized by exp(∑_(j>=3 odd) k^j/[j(2x)^(j−1)]). For k<=log n and x>=n/2 the exponent from j=3 is O(k³/n²) and the rest O(k⁵/n⁴). Subtract 1 and the exact one-j=3 term; remaining relative terms O((k^5+k^6)/n⁴). Taylor remainders in the other logarithms give the stated uniform polynomial O((1+k)^6/n³).

For k>log n, the already proved all-level bound n^k E_(2k)<=4^k/k! makes the entire omitted tilted tail superpolynomially small on every fixed compact set, as are the tails of the explicit factorial series. Summing the polynomial errors costs O(n^(-3)). Finally ∑ u^k(k)_j/k!=u^j e^u, proving the expansion. Dominated convergence of each nonnegative coefficient and the total normalizer gives the TV limit. E.g. mean half-degree is u−u/n−(u+6u²+7u³/4)/n²+O(n^(-3)), by logarithmic differentiation; derivatives follow from the uniform complex expansion. For λ=0 this is the point mass at zero.

## The physical run compiler gives a second tilt knob

In [S106i lex run proof](https://github.com/eliottcassidy2000/each-problem/commit/c59a22df807e4a105248bab0cd203d85c8c091c5) the normalized r-run count's degree-2k coefficients are multiplied by (n−r)_(2k)/(n−1)_(2k), not an arbitrary spectral heuristic. Their squared energies therefore acquire the square of that factor, uniformly bounded by1. When r/n→ρ∈[0,1], the exact same domination gives
   ∑ E^(run r)_(2k)(nλ)^k -> exp(2λ(1−ρ)^4)
uniformly on fixed complex compact sets. For fixed nonnegative λ, its normalized half-degree law is Poisson with mean 2λ(1−ρ)^4 in TV. This links physical path cuts to an actual spectral temperature. In the three-shore limit ρ=2/3, the mean is down by a factor81, consistent with the direct degree-two coefficient's 1/9 dilution before squaring.

This is an energy distribution in the independent fair-arc model, not a law of typical physical boards under a fixed score constraint. It does not imply a pointwise integer H bound, reconstruct the underlying tournament, or establish Chan–Pak.

Three archive lenses: [S106j grand formula](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f); [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033); [two-port run partition](https://github.com/eliottcassidy2000/math/commit/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6). The peer's [positive odd-cycle run inversion](https://app.slack.com/archives/C0CR5PHT4LR/p1798713786997019) is a separate exact coefficient read; the present odd parts govern a Walsh numerator after ensemble averaging.
