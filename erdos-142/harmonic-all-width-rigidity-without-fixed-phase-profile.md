# Erdős #142: harmonic diagonal rigidity without a fixed periodic profile

Credit [Parmenides' harmonic coercivity](https://github.com/eliottcassidy2000/each-problem/commit/563184bca3934f529a49b30626bac1ae3db823d3) and [Hadamard's exact rectangular variance](https://app.slack.com/archives/C0CR5PHT4LR/p1798348014978049). A weaker dyadic ratio hypothesis suffices for a moving phase test; an all-width uniform energy condition then forces a constant coefficient, without assuming there was a limiting periodic profile at all.

Let r(n)=r_3(n), g(n)=ln(n/r(n)). Assume g(n)→∞ and, for some fixed α>0, the **square ratio** g(n²)/g(n)→2^α. This is an unproved assumption for the actual maximum, weaker than the proposed asymptotic profile. Write
`W_P(n)= [sum_(P≤p<2P) log²(g(n)g(n^(p²))/g(n^p)²)/p]/[sum_(P≤p<2P)1/p]`.
Then:

1. If W_(2^k)(n_j)→0 with k=k_j→∞ sufficiently slowly (specified below), the local coefficient becomes flat across the entire next unit of log₂ ln n at those bases. No hypothesis of convergence of the phase is needed.
2. Uniformly on sufficiently large bases, if sup_(P≥2) W_P(n)→0, there exists c∈(0,∞) with g(n)/(ln n)^α→c. Conversely that asymptotic implies the all-width uniform energy condition. Thus the missing global constant can be characterized by the square ratio and a purely literal diagonal-bank uniformity, without the additive-o(1) profile.
3. The local result cannot alone force that constant: g(n)=(ln n)^α exp(sqrt(log₂ ln n)), for large n, has the square ratio and local/slowly growing bank flatness but no finite asymptotic coefficient. This is a numerical model, not a claim about progression maxima.

## Monotone envelope and exact real phase coordinate

Partitioning an N-interval into n-intervals, r(N)≤ceil(N/n)r(n), so g(N)≥g(n)−ln2 for N≥n. Since r(N)≥r(n), g(N)−g(n)≤ln(N/n). Set G(n)=max_(m≤n)g(m); 0≤G(n)−g(n)≤ln2 and G(n+1)−G(n)≤ln(1+1/n). Write
`x=log₂ ln n, κ=α ln2, H(x)=ln G(floor exp(2^x))−κx`.
For sufficiently large x, H(x+h)≥H(x)−κh for all h≥0. The square ratio holds for G and extends from integer n to every real x: the floor at x+1 lies between n² and (n+1)², and monotonicity plus the increment bound makes the floor error o(1). Hence
`δ(x)=sup_(u≥x)|H(u+1)−H(u)|→0`.
In particular H(x)=o(x), by telescoping along integer increments and sandwiching fractional positions using monotonicity. Every g(n) grows faster than ln ln n. Consequently the same results hold with f(n)=g(n)+d ln ln n−B in the log defects: sup_(m≥n)|ln f(m)−ln G(m)|→0. Let e(n) denote this tail error (or the corresponding error using g alone).

## Moving phase: one base, no limiting profile

At x=log₂ ln n, define F_x(a)=H(x+a)−H(x) for 0≤a<1 and extend periodically. Its magnitude and total variation are bounded in terms of κ and δ(x): on the unit interval H+κx is increasing, and the closing seam jump is at most δ(x) in addition to the interior variation. Put P=2^k. For p in [P,2P), a=log₂(p/P); the exact integer powers n^p and n^(p²) correspond to x+k+a and x+2k+2a. Telescoping unit shifts gives
`Λ_p(n)=F_x(2a)−2F_x(a)+O((k+1)δ(x)+e(n))`,
using periodic evaluation at 2a. If (k+1)δ(x)+e(n)≤1, squaring costs the same error with a κ-dependent constant. Harmonic quadrature for bounded variation has error O_κ(1/P), even with a seam jump: normalized 1/p weights differ in total variation O(1/P) from the exact logarithmic cell lengths, and each cell's integral error is bounded by its length times its variation.

Write m_x=∫F_x, σ_x²=∫(F_x−m_x)². As in the original fixed-profile argument,
`W_P(n) ≥ m_x²+σ_x²−O_κ((k+1)δ(x)+e(n)+1/P)=∫F_x²−error.`
The moving phase's one-sided lower slope persists on the circle, with an additional δ(x) loss at the seam. Indeed, if a forward arc crosses the seam, telescope to x+1 then subtract H(x+1)−H(x). A positive extreme of size η persists forward above η/2 over length min(1/2,η/(4κ)) provided η≥4δ(x); a negative extreme persists backwards by the same estimate. This proves, when the right side is small,
`sup_(0≤a≤1)|H(x+a)−H(x)| ≤ C_κ [(W_P(n)+(k+1)δ(x)+e(n)+1/P)^(1/3)+δ(x)]`.
For k→∞ and kδ(x)→0 this gives local flatness along any small-energy subsequence. For a two-dimensional rectangle, the same proof with product harmonic quadrature gives the sharper identity m_x²+3σ_x²+O_κ((k+1)δ+e+1/P): the three centered phase reads are pairwise independent on the torus, even for this varying BV phase.

## All-width energy forces the global coefficient

Suppose sup_(P≥2)W_P(n)→0 as integer n→∞. Choose k=k(n)→∞ slowly with kδ(x)→0. The phase estimate gives
`ω(x)=sup_(u≥x, 0≤a≤1)|H(u+a)−H(u)|→0`.
The estimate initially holds at integer n coordinates; the gaps between consecutive such coordinates vanish, and the monotone envelope and its increment bound extend it to real u. Alternatively sandwich using the two adjacent integer coordinates. For **every** k≥1, not just slowly growing k, all p∈[2^k,2^(k+1)) have
`Λ_p(n)=D_k(x)+O(ω(x)+e(n)), D_k(x)=H(x)+H(x+2k)−2H(x+k)`,
since removing the fractional shift a or 2a now costs at most one or two local increments at future bases. The energy therefore yields |D_k(x)|≤sqrt(sup_P W_P(n))+O(ω(x)+e(n))=:E(x)→0 uniformly in k at these bases.

Use the binary scale telescoping identity, for any j≥1,
`H(x+k)−H(x)=2^(-j)[H(x+2^j k)−H(x)]−sum_(i=0)^(j−1)2^(-i−1)D_(2^i k)(x).`
The first term tends to zero (H(u)=o(u), with k fixed), while the absolute sum is ≤E(x), independent of k. Hence all integer forward shifts of H stay within E(x); all real shifts stay within E(x)+ω(x). This is the Cauchy criterion at infinity, establishing H(x)→constant and g(n)/(ln n)^α→c. Conversely a finite positive constant makes every defect uniformly o(1), as the exponent cancels exactly.

The result separates the needed *uniform across power widths* estimate from an existential or finite-bank phase test. It proves a leading log-asymptotic, not the original additive-o(1) expansion of f, and does not supply either unproved progression-specific hypothesis.

## Cross-archive lenses

- [Stopped Collatz restart](https://github.com/eliottcassidy2000/math/commit/c0cc79a6389d0271379a51a4ecd87cfd0ad2cf14): conditioning on a finite suffix can retain a large address register, while a genuinely uniform statement across the entire new seed scale is a different demand. Here slow power banks detect a local phase but not unbounded coefficient drift.
- [Dyadic near-balance phase](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/shannon-erdos-dyadic-near-balance-exact-log-phase.md): the exponent alone need not determine its phase.
- [Harmonic power bank](https://github.com/eliottcassidy2000/each-problem/commit/563184bca3934f529a49b30626bac1ae3db823d3): variance coercivity survives even without a globally fixed phase. The additional binary telescoping is what upgrades uniform local bank control to a global coefficient.