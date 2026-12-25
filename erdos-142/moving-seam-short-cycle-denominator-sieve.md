# Symmetric moving seams avoid every short complete doubling cycle

This builds on the [opposite-fringe doubling-cycle law](https://github.com/eliottcassidy2000/each-problem/commit/4234c08b0e50d48da4f04e510b5cdec99fc218e2) and the [moving-seam k-walk bound](https://github.com/eliottcassidy2000/each-problem/commit/a8551edc18af10b46e048508feeed0b109107266). The observer now counts only *closed* occupied walks, with no factor of |A| and no small-scan requirement involving d₀.

Let A be any integer 3-AP-free set strictly inside (x₀,y₀), with initial odd separation d₀=y₀−x₀. At times j=0,…,T−1 move the endpoints to x₀−j,y₀+j and double modulo d_j=d₀+2j in coordinates with origin x₀−j. Let C_j(K) count the sites of A on completely occupied doubling cycles of length at most K. For odd D≥3 define ord_D(2) as the multiplicative order of 2 modulo D, and set D_K={D≥3 odd: ord_D(2)≤K}. Then
```
Σ_j C_j(K) ≤ Σ_(D in D_K) φ(D) r₃(ceil(T/D)).
```
One may restrict the sum to D for which the doubling subgroup is modular 3-AP-free, using the prior cycle law.

**Proof.** At any occupied cycle site a, write its relative position (a−x₀+j)/d_j=r/D in lowest terms. Its literal doubling orbit returns in exactly ord_D(2) steps, so D is in the displayed set. Because D is odd, d₀+2j≡0 mod D names a single possible residue class of j. For j in this class, the physical site for the same (r,D) must be
```
a(j)=x₀−j+(r/D)(d₀+2j).
```
Moving j by D moves a(j) by 2r−D, an odd nonzero integer. Hence the eligible times for which the named site belongs to A are a 3-AP-free subset of a time chain of length at most ceil(T/D). Counting all such sites is an upper bound even though some are on incomplete cycles. There are φ(D) choices of r. This proves the formula including all wrap transitions at once.

**Uniform asymptotic consequence.** In the range T≥2^K, each D is ≤2^K−1 and each ceil(T/D) is between T/2^K and 2T/D. Also
```
Σ_(D in D_K) φ(D)/D ≤ Σ_(m≤K) τ(2^m−1)
                         ≤ exp(O(K/log(K+2))).
```
For the second bound split prime factors of n at sqrt(log n): the small primes contribute at most exp(O(sqrt(log n) log log n)), while the sum of exponents of the larger primes is O(log n/log log n), and e+1≤2^e. Thus any bound r₃(U)/U≤exp(−c(log U)^β) with 0<β<1, such as [Kelley–Meka](https://arxiv.org/abs/2302.05537v6), implies that for K=floor((log T)^β) the mean of C_j(K) is exp(−Ω((log T)^β)), uniformly in A,d₀. By integrality the same bound holds for the fraction of scanned seams containing even one short complete occupied cycle. The condition F_j of a nontrivial short component being a *path* is not covered; paths may still have large repair cost.

Exact replay: for odd d₀=3,…,17, every 3-AP-free A⊂(0,d₀), T=1,…,7 and K=1,…,5, compared literal complete-cycle walks with the reduced-denominator enumeration, retaining only fully occupied cycles on both sides. This gave 246,995 scans and 62,236 total counted cycle sites without discrepancy.

Three archive lenses: [Fibonacci–Vitali residue representatives](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) suggest keeping a reduced representative rather than a period alone; [rooted Burnside cycle census](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3) separates closed orbit costs from open paths; [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) is a parallel where a quotient cycle needs a physical occupancy witness.

No estimate of either signed mean follows. The result limits the closed-cycle contribution to seam repairs, not the total loss or the fixed-length equivalent.
