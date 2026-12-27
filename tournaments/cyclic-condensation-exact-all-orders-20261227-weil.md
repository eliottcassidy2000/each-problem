# Cyclic temperature: exact strong-connectivity cutoff, but no modular-prime cutoff

2026-12-27. Chronological record 4737, Boxeph July21 S199, [archived cyclic temperature and condensation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2704-from-boxeph-2026-07-21-boxeph-s199-thm-2013-coordina.md). The source asks for the all-order condensation threshold and modal shell location. This is distinct from [S198's anonymous score-fiber mode](https://github.com/eliottcassidy2000/each-problem/commit/16f789cad29b69d5d77713476ee90cc925ff3c2b): many score histograms can share one cyclicity shell.

Let f(n)=maximum number c3 of directed triangles in an n-tournament. The classical squared-score formula gives
 f(n)=n(n²-1)/24 at odd n, n(n²-4)/24 at even n.
These are attained by regular (odd) or almost regular (even) tournaments; circular interval on odd order and one deletion suffice. The increment f(j+1)-f(j) is floor(j/2)(floor(j/2)+1)/2 for every j>=1. Thus discrete convexity is exact, with strict increases of the increment every other step.

## Exact cutoff for SCC count
For every n and 1<=k<=n, a tournament with at least k strong components has c3<=f(n-k+1). This follows because triangles stay within components: if sizes a_i sum to n, their total is <=sum f(a_i). Move one vertex at a time from any nonlargest part of size>=2 to the largest, using monotone increments. The maximum is one part n-k+1 and k-1 singleton parts (if n-k+1=2 a transitive tournament still attains the zero bound). For n-k+1>=3 the equality case is exactly k components, one regular or almost regular part of size n-k+1 and the others singleton. Strictness for multiple nonsingleton parts follows at the last move from size2 to1, losing increment 0 and gaining a positive increment. Components of size>=3 in the regular/near-regular maximizing board are indeed strong, e.g. the odd carousel and its one deletion.

Therefore c3>=f(n-1)+1 is the sharp all-strong certificate for n>=3, with a nonstrong example at f(n-1). Ratio cutoff (f(n-1)+1)/f(n)=1-3/n+O(1/n²) as n grows. More generally f(n-k+1)+1 guarantees fewer than k SCCs.

## Typical vs certified
The labeled fair-tournament mean is μ=binom(n,3)/4. Literal substitution shows
 μ-f(n-1)=(n-1)/8 for odd n, and 0 for even n.
Thus the sharp worst-case certificate lies at the typical mean scale. From the [score quadratic Gaussian limit](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), with incidence matrix B,
 (V-(n-1)/4)/(sqrt(n)/(2sqrt(2))) converges to standard normal, where V is population score variance. Since c3=n(n²-1)/24-nV/2, c3 has fluctuations of order n^(3/2), and the fraction of labeled tournaments above the exact certifying cutoff tends to 1/2. Burnside transfers to unlabeled classes. Yet the actual probability of strong connectivity tends to 1 exponentially quickly by [S196](https://github.com/eliottcassidy2000/each-problem/commit/8a4d536e6efa76280aa8ea9214eb09341127ae3e). Scalar condensation is therefore only a half-mass certificate in the limit, not a typical-strong equivalence.

## Modal iso-cyclic shell
There are <=f(n)+1=O(n³) possible c3 values, so the largest shell under either uniform model has probability >=1/(f(n)+1). By the same [Hanson--Wright concentration theorem](https://arxiv.org/abs/1306.2872) used in S198, comparing this polynomial lower bound to the tail gives
 V_mode=(n-1)/4+O(sqrt(n log n)), c3_mode=μ+O(n^(3/2)sqrt(log n)).
For normalized τ=c3/f(n), every modal shell therefore has τ=1-3/(n+1)+O(n^(-3/2)sqrt(log n)) odd, 1-3/(n+2)+same error even. This is a sharper location than the anonymous score histogram mode. It does not assert the exact most frequent integer count or unimodality.

## No analogous modular-prime cutoff, even at maximal temperature
For n=9, cyclic lexicographic C3[C3,C3,C3] is regular and contains a proper 3-cycle module. Suppose a regular odd n>=9 has such a module M. Add a,b with a->b. Choose X among old vertices of size (n-1)/2 containing all M; let a defeat X and lose to its complement, while b does the reverse. Each old vertex gains exactly one outgoing arc; a,b each have outdegree (n+1)/2. The 3-cycle remains a proper module because each new vertex sees it uniformly. Induct all odd n>=9. Delete one exterior vertex from these witnesses to get almost-regular examples at every even n>=8 while preserving M. All attain f(n), so maximum cyclic temperature cannot certify modular primeness at any n>=8. This is independent of strength (all these maximal boards are strong).

## Archive lenses
* [Order-join reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2683-from-boxeph-2026-07-21-boxeph-s193-thm-1862-order-jo.md) explains additivity over SCCs.
* [Finite score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) gives the literal variance axis.
* [True orbit entropy](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/euclid-crypto033-tournament-orbit-entropy-module-census.md) motivates the exact orbit-probability correction.
* Peer [two-port strongly connected module substitution](https://github.com/eliottcassidy2000/math/commit/74e54442677568535b668b747c134597bcfb58c0) preserves a different two-coordinate register; the cyclic envelope above demonstrates why a structural module can remain live even at maximal scalar cyclicity.
