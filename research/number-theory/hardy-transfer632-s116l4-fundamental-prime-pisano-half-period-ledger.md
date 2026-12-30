# Transfer 632 — complete fundamental-prime Pisano and half-period ledger

Source [S116l4, kind-pasteur, 2026-03-16](https://github.com/eliottcassidy2000/math/commit/8d44f25692d9acf396da45051753d622e93997e9). The commit itself is the completion receipt and summary of the preceding Fibonacci/Lucas computation, including alpha(21)=8, Pisano LCM 240 and the initial five prime coordinates. This transfer develops an exact all-exponent extension of that source, not an assertion that the source proved it.

For M=2^a3^b5^c7^d11^e>1, set A=[[1,1],[1,0]]. Denote entry index alpha(M)=min{n>0:M|F_n} and Pisano period pi(M)=ord_M(A). Omit a prime slot of exponent zero. Both functions are exact LCMs of their entries in the following table.

|p^j|alpha|pi|
|---|---:|---:|
|2^j, j=1|3|3|
|2^j, j≥2|3·2^max(1,j−2)|3·2^(j−1)|
|3^j|4·3^(j−1)|8·3^(j−1)|
|5^j|5^j|4·5^j|
|7^j|8·7^(j−1)|16·7^(j−1)|
|11^j|10·11^(j−1)|10·11^(j−1)|

This is a complete formula, not only an upper bound. For entry indices, strong divisibility of Fibonacci numbers gives exactly the multiples of the first entry. For periods use matrix order and CRT. At p odd the base minima are checked in the recurrence: alpha(3,5,7,11)=(4,5,8,10), pi=(8,20,16,10); F_alpha has p-valuation one in every case. A^alpha=F_(alpha−1)I+F_alpha A has scalar unit coefficient. For odd p, raising this expression to a prime-to-p power retains valuation one in the non-scalar coefficient; raising to p increases it by exactly one by the binomial theorem, and iteration gives v_p(F_(alpha k))=1+v_p(k). More explicitly, A^2=A+I reduces higher powers to the same two-dimensional algebra, and for a scalar unit plus p^r times A the first non-scalar term of the pth power has valuation r+1, all higher terms at least r+2. The same proof works at 5 despite the repeated residue eigenvalue. For matrix periods A^pi=I+pB with B nonzero mod p (F_pi has valuation one); the identical binomial lift prices its order at each exponent.

For p=2 use the elementary valuation table (previous transfer 631): F_n even iff 3|n; odd multiples of3 have valuation1; even multiples of3 have valuation v2(n)+2. Thus the alpha column follows. For pi, A^3=I+2A and A^6=I+4(I+2A); doubling the latter raises the exact matrix valuation one at each step. This yields the listed 2-power period. These proofs concern only the specified primes; they make no global Wall–Sun–Sun assertion.

## Global scalar compression

The odd-prime parts of both clocks agree; the ratio is determined by maxima of their powers of 2. In particular pi/alpha ∈{1,2,4}, and

pi(M)=4 alpha(M) iff M=5^c or 2·5^c, c≥1.

Indeed the only local exponent difference two belongs to 5; it wins globally only when alpha has 2-exponent zero, hence all other nontrivial slots except possibly 2^1 are excluded. For the other cases the table determines the ratio by a single max comparison. This proves a natural finite cut at the scalar clock, not prime finiteness.

## All half-period signs

Let V be the maximum of the 2-exponents of the local pi values. When V≥1, A^(pi(M)/2) is an involution with this exact physical CRT register:

* Every slot whose pi has smaller 2-exponent than V is +I.
* Each maximal slot 3^b,5^c,7^d is −I. These have distinct maximal valuations 3,2,4 respectively. Their local half-period is a scalar because alpha divides pi/2; order two makes it −I over the odd prime power.
* If 11^e is maximal, its 2-exponent is one and its local half-period is a non-scalar involution A^(5·11^(e−1)), because alpha=pi. It has distinct ±1 eigenlines (mod 11 the involution is [[8,5],[5,3]], trace zero and determinant −1).
* A maximal 2² slot has half-period A³=[[3,2],[2,1]] mod4, non-scalar. A maximal 2^a slot with a≥3 has scalar (1+2^(a−1))I, neither +I nor −I. This follows from A^6=I+4(I+2A) and successive doubling. The 2¹ slot never participates when V≥1.

In particular the global full reflection A^(pi/2)=−I occurs **exactly** for M=p^j or 2p^j, p∈{3,5,7}, j≥1; there is never a missing mixed-prime solution. If two distinct such odd primes are present, the smaller-valuation clock is +I, while the unique maximal one is −I (unless a still larger 2-slot is present). If 11 is present, it is either +I or non-scalar. No 2^a with a≥2 gives −I at the half-period. Conversely for each listed M the extra factor 2 has smaller 2-valuation, and +I=−I mod2. M=2 alone has odd period and no half-period.

For M=21, alpha=8, pi=16, half-period has local scalar signs (+1 mod3,−1 mod7), scalar 13, and at M=42 the scalar is 13 mod42 but alpha=24, pi=48 (the 2 slot has +I). This is a named CRT phase, not an unsigned common minus sign. (The scalar mod21 follows from F_9=34; mod42 F_25=75025≡13.)

## Exact finite controls and cross-links

Tested all 5,999 nontrivial moduli with 0≤a≤7,0≤b≤5,0≤c,d,e≤4 using exact BigInt fast doubling. Verified zero and period at each predicted index and failure after division by every prime dividing the predicted index; all ratio-four and global minus-half classifications agreed (8 and 26 instances, respectively). The all-exponent claims follow from the proofs, not these finite checks. 

Three archival lenses: [42 reciprocal/product equality](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [signed cut gluing](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The [Weil physical convex Farey path](https://github.com/eliottcassidy2000/each-problem/commit/bbad5c6e7552b509c71345cafd94456b0af45908) similarly distinguishes an even recurrence coefficient from realizability, while [Littlewood's signed wall completion](https://github.com/eliottcassidy2000/proven-conjectures/commit/0826608265cefccacd8a0fe1c2a0455e1e8baafd) keeps the actual two shores rather than an unsigned aggregate. Here the odd and even phase bits really are different local matrix types; none of these arithmetic cycles implies a tournament Hamilton period, actual Collatz convergence, or an unrestricted LRC bound.
