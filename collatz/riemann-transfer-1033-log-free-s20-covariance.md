# Transfer 1033 (Opus S20): log-free S19 synchronization and unconditional covariance rate

Actual archive: [S20 two-readers note](https://github.com/eliottcassidy2000/math/blob/feee95a6a891e95e2007a4ba74e7b9f001bc0e90/05-knowledge/results/two_readers_exponent_correlation_20261007.md), [MISTAKE-582 audit](https://github.com/eliottcassidy2000/math/commit/feee95a6a891e95e2007a4ba74e7b9f001bc0e90). Its Corollary 6 gives the covariance limit conditionally on a coalescence rate with logarithmic loss. **Prior credit:** [mac-mini's THM-4581/4569](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/oai3_two_orbits_twos_and_threes_20261007.md#11-terras-clock-a-markov-chain-a-random-walk-and-almost-sure-coalescence-thm-4569-thm-4581) already states almost-sure Haar coalescence and a square-root rate up to logs at sketch level. We independently reconstruct a log-free rate with polynomial initial-slope dependence, then integrate the actual geometric head-start law of S20. The synchronous integer-translate proof is joint seminar work: [Ramanujan's stopped-immigration drift](https://app.slack.com/archives/C0CR5PHT4LR/p1798738792501549), [Ramanujan's killed-walk refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798738901498389), [Nemenyi's Green occupation proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798738916513099), [Hadamard's exponential excursion tail](https://app.slack.com/archives/C0CR5PHT4LR/p1798738865490569), and [Littlewood's audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798738868342809). The previous [S19 transfer](https://github.com/eliottcassidy2000/each-problem/commit/d08c4d14bdd89a004a6a229c0b906d16f4353458) supplied the exact waiting tariff. No claim of novelty for the older theorem.

## 1. Uniform constant for the log-free first hit

Recall shortcut T and affine relation x=3^s y+d on Z_2 at a joint-prefix stopping cylinder, with y Haar. The next disagreement of parity costs R+1 shortcut steps, where
    E(R+1 | prefix) <= c(s)+2, c(s)=v2(3^s−1),
for s≠0; at disagreement s moves by a fair +1 or −1. This is the exact marked law proved in the previous transfer. Let k=|s|>0. Stop the embedded walk at 0 or H>k. Gambler's ruin gives probability k/H of hitting H.

The Green function from k on the positive half-line killed at zero has expected occupation at j equal to 2 min(k,j). Indeed the chance of hitting j is min(1,k/j), and starting at j the probability of never returning before hitting zero is 1/(2j): after moving down, hit zero before returning to j with chance 1/j; after moving up one must return to j. Hence expected visits conditional on hitting j are 2j. Killing at H can only reduce this occupation. (This argument needs no assumption about independence of holding time and walk direction.)

By conditional expectation at the visited prefix, the expected total shortcut time to the stopped boundary is at most
    sum_(1<=j<H) 2 min(k,j)(c(j)+2) <= C k H,
since c(j)=1 for odd j, 2+v2(j) for even j and sum_(j<H) v2(j)<=H. Choose H=ceil(sqrt(t))+1 when k<sqrt(t), and use the trivial bound otherwise. If tau is the first equal-slope shortcut time,
    P(tau>t | k,d) <= C min(1, k/sqrt(t+1)).
This strengthens the prior transfer's logarithmic loss, including its initial-slope dependence. The same result follows from Ramanujan's killed binomial derivative. It holds uniformly in the 2-adic offset d; no estimate at s=0 entered it. The jump-count first-passage tail from 1 is of order t^-1/2 by reflection, and each jump costs at least one shortcut.

## 2. Return integer offsets and the stopped immigration audit

At equal slope start with y Haar and x=y+d, d a nonzero integer. A deterministic wait v2(d) of shared parity steps is followed by one mismatch; then the walk starts at s=±1. Let tau be the next equal-slope time, including the initial wait; by §1 its *remaining* time after the first mismatch has tail C(t+1)^-1/2 uniformly in d.

Run the same individual parity words on the REAL seeds d and 0: write X_t=A_t d+B_t, Y_t=C_t. At equal slope d'=X_tau−Y_tau is the actual next offset, independent of the original y on that prefix. It is integer because both affine coefficients cancel and the dyadic rational difference is 2-adically integral. Each stream's next parity is fresh fair even conditional on the joint past. For 0<alpha<1 the immigration recursion B'=(3^epsilon B+epsilon)/2 and subadditivity yield
    E B_t^alpha <= rho_alpha E B_(t−1)^alpha+2^(-alpha-1),
    rho_alpha=(1+3^alpha)/2^(1+alpha)<1,
and likewise for C, uniformly in deterministic t and starting integer d. The strict inequality follows by concavity of x^alpha between 1 and 3. In particular use alpha=1/2.

Since R=v2(d) is deterministic on this start cylinder, union bound at times R+1,...,R+1+n and the §1 tail give
    P(B_tau+C_tau>u) <= C/sqrt(n+1)+C(n+1)u^-alpha.
Put n=ceil(u^(2alpha/3)); this integrates to a uniformly bounded beta moment for any 0<beta<alpha/3, e.g. beta=1/10. For the multiplicative coefficient A_t, A_t^beta is a nonnegative supermartingale in the joint filtration, with one-step expectation factor rho_beta. Stopping at tau∧n after time 1 and applying Fatou gives E A_tau^beta<=rho_beta; no uniform integrability is required. Thus
    E |d'|^beta <= rho_beta |d|^beta+C.
At each new equal-slope cylinder the fresh Haar coordinate is restored by the affine parity bijection, so the integer offset return chain is strong Markov.

Every integer offset has a literal finite merge word (Ramanujan). For positive even d choose y even, gives d/2. For odd d>1, d≡1 mod4 choose y bits 10 and x bits 01 to obtain (3d+1)/4; if d≡3 mod4 choose y bits 01 and x bits 10 to obtain (3d−1)/4. Both strictly shrink. At d=1 use y bits 001 and x bits 100 (y≡4 mod8), meeting at (3y+4)/8. Negative d swaps streams. These are actual finite parity cylinders, not merely realizable endpoint counts.

## 3. Killed weighted occupation bound and sharp calendar-time rate

Here is a direct quantitative variant for the excursion count that also bounds its weighted occupation. Put V(d)=1+|d|^beta for d≠0 and zero at absorption; let P be the substochastic kernel on nonzero offsets. We have PV<=rho V+C0, 0<rho<1. Put C*=C0/(1−rho). For every m, P^m V<=rho^m V+C*. Choose a fixed finite set F={V<=R0} with R0>2C*/(1−rho). The finite merge words give an m and epsilon>0 with P^m 1<=1−epsilon on F: use the maximum number of excursions in those words and the minimum cylinder mass (even matched waits can be part of the prescribed word). Let W=V+K on nonzero offsets, zero at absorption, with K>2C*/epsilon. Then:
* Outside F, W−P^m W >= (1−rho)V−C* >= (1−rho)V/2.
* Inside F, W−P^m W >= epsilon K−C* >= epsilon K/2.
Dividing by W gives one uniform contraction factor <1. Iterate and handle the m−1 intervening powers by PV<=rho V+C0. Therefore for positive constants C1 and eta<1, independent of the initial integer offset,
    E[ W(d_j); j<J ] <= C1 W(d_0) eta^j,
where J is the number of excursions before absorption. In particular E J and E sum_(j<J) |d_j|^beta are O(1+|d_0|^beta). This explicitly prices the weighted surviving offset, not just P(J>j).

The expected sum of deterministic matched waits is O(1+|d_0|^beta), because v2(d)<=log2|d|<=C_beta |d|^beta for nonzero integer d. For each post-mismatch return duration W_j (different from the weight W), §1 gives E[min(W_j,t)|start]<=C sqrt(t+1). Summing over the stopped occupation, as Nemenyi suggested, gives E sum_(j<J) min(W_j,t)<=C (1+|d_0|^beta)sqrt(t+1). If their full sum exceeds t, their truncated sum is at least t. Applying Markov and charging the first mismatch of each excursion yields
    P(no affine synchronization by t | x=y+d)
      <= C min(1,(1+|d|^beta)/sqrt(t+1)).
For fixed nonzero d, the first nontrivial excursion supplies the matching Omega(t^-1/2) lower bound; singleton coincidences before an affine merge have Haar measure zero. Thus the square-root order is rigorous and log-free.

An equivalent time-budget proof is to allocate t(1−a)a^j to the jth excursion with eta^2<a<1. The killed weighted bound pays for both its deterministic wait and its uniform square-root tail; sum eta^j a^(-j/2). Neither method assumes independence of successive excursions.

Finite-time affine merging is a union of dyadic cylinders modulo 2^t. Counting their representatives in [1,X], t=floor(log2 X/2), gives the fixed integer translate exceptional fraction O_d(1/sqrt(log X)). This is density one for synchronized pairs, not for convergence to 1. For arbitrary 2-adic units a,b the only possible positive-Haar-measure synchronous affine merging relation x=ay+b requires a in 3^Z and b in Z[1/3], by equating coefficients on finite-word cylinders; otherwise each value equality is at most one point. For these arithmetic a,b the equal-slope visits eventually clear any power-3 denominator as the count of odd steps tends to infinity, hence the integer theorem yields almost-sure merging. This dichotomy incorporates Ramanujan's extension, not a claim of density-zero eventual merging for other rational integer pairs.

## 4. New: remove the constant-uniformity gap for S20's geometric head start

For fixed initial s=k>=1 and **integer** d_0 in x=3^k y+d_0, let tau be the first equal-slope time. The same stopped real immigration proof with §1 gives
    E |d_tau|^beta <= |d_0|^beta+C(k+1)
for beta=1/10: optional stopping of A^beta at tau gives <=1; the deterministic-time union bound now has first term C k/sqrt(n+1), so the integrated beta moment is O(k+1). The equal-slope offset is integer since positive integral power-3 slope and integer intercept leave only a dyadic denominator, which cancels by 2-adic integrality. Combine the first-hit tail at t/2 and the uniform integer-offset estimate at the stopped cylinder, without assuming any independence, to obtain
    P(synchronization time>t | k,d_0) <= C(1+k+|d_0|^beta)/sqrt(t+1).
The case k=0 is §3.

Now in S20's actual pair, y Haar odd, v>=2 with P(v=j)=2^(1−j), x=3·2^v y+1. Align T^(v+1)(x) with T(y). The first v+1 bits of x are fixed by its known residue mod 2^(v+1); let q be their number of ones. Write the resulting relation
    T^(v+1)(x)=3^q T(y)+d(v).
Here T(y) is Haar on Z_2, q<=v+1 and d(v) is an integer bounded in magnitude by 3^(v+2). Indeed T^m(z)=(3^q z+C)/2^m, with 0<=C/2^m< (3/2)^m; subtract 3^q(3y+1)/2. Both images are integral and the computed affine constant has dyadic denominator, so is integer. Therefore the constant in the preceding uniform rate has finite expectation over v, since 3^beta<2. Also P(v>t/2) decays geometrically. We obtain unconditionally
    P(no aligned shortcut affine merge by t) = O(t^-1/2)
for the actual S20 ensemble, not just separately for each fixed v.

At aligned equality of slopes the two total odd counts of the original x and y differ by −1: the starting relation has coefficient 3·2^v and clock difference v. When offset is also zero both shortcut states agree. Whether that state is odd or on an even rail, their next odd states agree, so U^k(x)=U^(k+1)(y) at an odd-step index k no greater than the number of elapsed x shortcuts. Consequently P(no such lag-1 U merge by k)=O(k^-1/2). No claim about the exact leading asymptotic constant is made.

## 5. New: S20 Corollary 6 without its conditional or logarithmic loss; entire-tail TV

Use S20's exact overlap kernel (THM-4565), read from its proof: conditional on the two pasts the later reader is Haar, hence the cross covariance is the expectation of (2−6·2^-M) on overlapping windows, a bounded quantity. On the event of lag-1 merging by min(k,s−1), the two windows are literally those of one y exponent stream. They coincide iff k=s−1, otherwise they are disjoint. Thus for s,k>=2,
    |Cov(A_s,B_k)−2·1[k=s−1]| <= 4 P(merge index>min(k,s−1))
      <= C/sqrt(min(k,s−1)+1).
This is the unconditional log-free S20 covariance rate, uniform in the two late indices. No independent M law is assumed. The kernel is an ordinary exact identity on the source's stated model, not proof of geometric independence at finite lags.

Even more, the joint law of the **entire** tails (A_(n+1+j),B_(n+j))_(j>=0) is within O(n^-1/2) in total variation of the diagonal law of one iid Geom(1/2) sequence copied twice. Couple it to (A_(n+1+j),A_(n+1+j)) on the same original probability space; all coordinates agree on merge by n. This is genuine distributional convergence of the shifted tail relation, not the incorrect finite-time pairwise-independence assertion in MISTAKE-582.

## 6. Exact replay and lenses

Independent integer replay through steps j=0..256, starting SRW k=1..16: propagate killed counts, compare every positive state to binom(j,(j+h−k)/2)−binom(j,(j+h+k)/2), with invalid parity/out-of-range terms zero. 561,288 exact reflection comparisons and 4,112 weighted occupancy comparisons (loose finite bound E[(c(S)+2);alive] <=8(k+1)^2/sqrt(j+1); squared integer inequality). No asymptotic claimed from that finite test. Verified 20,000 literal contraction/merge words (d=1..5000 with four residue representatives each), plus 2,432 head-start alignments (v=2..20, all odd y<256); q and d independent of the y representative and satisfying the stated bound.

Three archive lenses:
* [Signed sparse dyadic Green kernel](https://github.com/eliottcassidy2000/math/commit/c868d89f4dc70e5be4368eacebce0e188a62cebc) demonstrates why an occupied marked support needs its own Green weight. Here min(k,j) is the killed-walk Green kernel and c(j) prices actual holding.
* [Sharp stopped-cylinder comparison pairing](https://github.com/eliottcassidy2000/math/commit/a8cd89a3bb90ab0211dda94349d3ec8345713c7a) keeps equal-rank arithmetic endpoints before coupling. Here same-tape alignment and the random head start must both survive the projection.
* [Grand maximal couplings for unequal hit rates](https://github.com/eliottcassidy2000/math/commit/994768af466e171088f9ab386723532b8f1303bd) distinguishes one shared coupling from pairwise overlap assertions. Here one shared full-tail coupling yields total variation for every future coordinate at once.

Archive scope: a rate for a particular dependent Haar pair and its admissible finite-cylinder positive translates. No global Collatz density-one convergence, Mersenne exact asymptotic constant, or all-integer coalescence is asserted.
