# S298: parity leakage controls two-tile mixing; antipodes do not teleport spectrally

Source: [March 24 S298, three reversible metagraphs](https://github.com/eliottcassidy2000/math/commit/10bff8c8dc67def0802c1c2ced56b3bee38bc494). The literal Hamming shell walks share the chart-size-biased stationary measure after compression. More graph connections do not by themselves give rapid mixing. Here are exact parity moments and rigorous gap bounds for ordinary or converse-merged class compression.

Write M=binom(n−1,2), Q_j for the uniformly chosen j-bit flip on the pinned Hamilton chart, Π for conditional expectation onto classes, and R_j=ΠQ_jΠ. Poincaré gap means the smallest Rayleigh quotient of I−R_j over centered class functions; disconnected chains have gap zero. We do not use absolute gap or claim a total-variation mixing-time bound.

## A signed Hamilton-path second moment

For a uniform labeled n-tournament T, H(T) is the number of directed Hamilton paths and S(T) the signed sum of the signs of the corresponding vertex permutations. Put μ=n!/2^(n−1). Then
`E[S(T)^2]/μ^2 = L_n/n!`
where L_n is the following positive integer sum: take compositions (l_1,…,l_r) of n with all l_i≡1 or 2 mod4 and at most one odd part. Each contributes r! times 2 to the power of the number of nonsingleton parts. In particular
`L_n/n! ≤ 4^n floor((n+1)/2)!/n! = exp(−(n/2) log n + O(n)).`

Proof: by symmetry fix the first path to be the increasing permutation. For a second permutation q its conditional probability of being a directed path, after normalizing by 2^(1−n), is the product over spine edges of 1+σ_e(q), where σ is +1 if q traverses that adjacency with the same orientation, −1 if reversed, zero if absent. On expanding the product, a subset of selected adjacencies partitions the spine into consecutive blocks of lengths l_i. Permutations contributing must traverse each block entirely forward or backward. Reversing an l-block contributes (−1)^(l−1) from its selected edges and (−1)^binom(l,2) from permutation sign. For l≥2 the two orientations cancel unless (l−1)(l+2)/2 is even, equivalently l≡1,2 mod4; in that case the factor is 2. Singletons contribute 1.

Permuting whole blocks contributes a sign only when two blocks of odd sizes exchange order. If there are at least two such blocks, exchanging their positions defines a reversing involution on the orders and cancels the sum. Otherwise every one of the r! block orders is positive. This proves the formula. The bound uses at most 2^n compositions, orientation weight at most 2^n, and r≤floor((n+1)/2).

Unsigned H has a parallel formula with **all odd block sizes**, no restriction on their number: the reversal sign is only (−1)^(l−1), and block orders have no sign factor. Thus E H²/μ² has the same weighted composition sum over odd parts. Write n−r=2t. For t≥1, there are binom(n−t−1,t) compositions and at most t nonsingleton blocks. The contribution is at most
`binom(n−t−1,t) 2^t (n−2t)!/n! ≤ (2e²/n)^t/t!.`
Here the product of the largest 2t integers of [n] has geometric mean at least that of all n, at least n/e (integral estimate for log(n!)). Including t=0 gives E H²/μ²≤exp(2e²/n); hence relative variance O(1/n), sufficient for the argument below. This is consistent with but does not need the sharper [archived Walsh variance expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

## Quantitative two-bit class gap

Let χ be total bit parity on the chart. For a fixed tournament class, re-expressing T in a pinned Hamilton order multiplies the product of all skew upper-triangle signs by the permutation sign. The spine signs are all fixed, so the conditional mean of χ has absolute value |S(T)|/H(T). Automorphisms do not alter this signed read: every automorphism of a tournament is even. Indeed an involution would exchange two vertices and reverse their arc, impossible; a finite automorphism group has odd order. Chart stationarity corresponds to H-size bias of the uniform labeled tournament law. Therefore
`||Πχ||² = E_uniform[S²/H]/μ ≤ 2 E S²/μ² + (1/2) Pr(H<μ/2) = O(1/n).`
The bound splits at H=μ/2 and uses |S|≤H. The final estimate uses the signed moment above and the unsigned relative variance.

The Q_2 Walsh loss at degree j is 4j(M−j)/(M(M−1)). Its zero modes are constants and total parity; every other mode has loss at least 4/M. For a centered class function f, the parity component has squared norm at most ||Πχ||²||f||². Consequently for n≥4
`gap(R_2) ≥ (4/M)(1−||Πχ||²) = (4/M)(1−O(1/n)).`
The exact finite lower bound is positive: the two parity classes are not fully separated by tournament classes (e.g. the four-site neutral flip, padded by ordered joins). Converse merging only decreases the projected parity norm. The result is compatible with the [S297 noncommuting shells](https://github.com/eliottcassidy2000/each-problem/commit/55087c263eae7d34ce5b6ef687d522a51c549f76), and does not assume the class walk is Markov under actual repeated projection.

## A shared test function limits the antipodal speed

Let s be the row-sum vector of skew adjacency, and f=||s||²−E_chart||s||². The chart pins the increasing spine, so s=b+Σ_e x_e u_e with b=(1,0,…,0,−1) and u_e the signed incidence column of free edge e. This is a class and converse invariant statistic. Its nonconstant Walsh terms have degrees 1 and 2 only. Their exact squared norms are
`L=8(n−1),  Q=4[2 binom(n−2,2)+(n−2)binom(n−3,2)].`
For the linear part use L=4bᵀ L_free b=4(2n−2); for the quadratic part each pair of distinct incident free edges contributes a coefficient ±2, and disjoint ones have zero dot product. The endpoint free degrees are n−2 and interior degrees n−3.

The physical antipode Q_M acts by (−1)^j on Walsh degree j, so its compression satisfies
`gap(R_M) ≤ 2L/(L+Q) ~ 8/n².`
Even if the antipodal support happens to connect classes, its normalized Poincaré gap cannot be bounded below by a positive absolute constant. This quantitatively limits the archive's teleportation analogy. The same test gives
`gap(R_1) ≤ 4/M,  gap(R_2) ≤ 8/M.`
The two-bit lower/upper estimates therefore place it on the n⁻² scale, rather than a constant scale, without asserting it is strictly faster than R_1 at every order.

## Exact moment replay

Enumerate eligible compositions for L_n and U_n (the unsigned numerator). At n=4,5,6, the (L_n,U_n) pairs are (8,32),(74,158),(50,928). The L_n values agree with separate chart enumeration via signed class fiber counts; the U_n values reproduce uniform path moments. For n≤16, L_n is the sequence 1,2,8,8,74,50,792,400,9890,3986,142120,47640,2316170,664610,42266168,10602272. The exact formulas, not extrapolation of these numbers, supply the bounds.

This separates named parity, weighted shell compression and actual path dynamics; it does not claim a new global Hamilton extremum or saturation threshold.

Independent proof review confirmed the signed and unsigned composition formulas, parity size-bias estimate, two-bit gap and antipodal score-square bound.
