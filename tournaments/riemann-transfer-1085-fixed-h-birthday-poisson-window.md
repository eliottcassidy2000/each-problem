# Transfer 1085 (S24): a birthday-scale Poisson transition in fixed Hamilton counts

## Actual source

Frozen math snapshot 7aa86d85a019c1b5744e217af7c38e608234b470, stable ID S24, manifest index4649, 2026-10-21. Personally read the entire [session24 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session24_research_synthesis_20261021.md) and [actual-H multiplicities proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/actual_hamilton_multiplicities_20261021/session24-multiplicities/PROOF.md), and read its exact [low-H table](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/actual_hamilton_multiplicities_20261021/session24-multiplicities/low_H_formulas.json) entries H=3,9,27. The source's other results distinguish converse exceptions, marked path-cover substitutions, 341 CRT clocks and Paley signed regular subsets. The extension here concerns the growing-exponent regime of its SCC multiplicity law, not the general Chan–Pak spectrum or a new proof of those other statements.

The archive counts at fixed H=3^a are eventually polynomial, dominated by a triangle SCCs and singleton gaps. This leaves open the regime where a itself grows with n. Here we prove a sharp square-root transition on an explicitly bounded atom bank, show the difference between labelled and unlabelled sampling, and specify how large a bank is rigorously controlled.

## 1. Exact physical core and the first merge

Fix an ordinary tournament class decomposition into singleton SCCs and nontrivial strong SCCs with H=3^k. A triangle is the sole k=1 atom. For k=2 the source's globally complete H9 inventory consists of two order-five strong classes. Both are rigid (Aut=1): independently enumerating all 1024 labelled order-five boards and all 120 vertex permutations finds 240 strong H9 boards, exactly two canonical classes (lexicographic upper-triangle masks8,10 with bit1 denoting i->j), each Aut=1. Busch's inherited bound rules out strong H9 above order5. Both are self-converse, as in the source table.

The all-triangle core contribution at n>=3a is

    B(n,a) = binom(n-2a,a).

Replacing exactly two C3 atoms by one H9 atom (with two possible types) gives

    2(a-1) binom(n-2a,a-1).

The ratio is exactly 2a(a-1)/(n-3a+1). Thus the first defect is no longer a lower-order O(1/n) term uniformly in a: its onset is the birthday scale a about sqrt(n).

## 2. Full critical-window theorem for a controlled bank

Let a=a(n) with a/sqrt(n)->lambda in [0,infinity), a nonnegative integer. Consider the subset of actual ordinary tournament classes with H=3^a whose nontrivial SCC atoms have k<=K(n). Include all such strong atom types, where K is any fixed integer >=2, or more generally any integer cutoff containing2 and, for all sufficiently large n,

    K(n) <= max(2, floor(log(n)/60)).

The logarithm is natural. For a fixed constant K this growing logarithmic bound eventually holds. The actual full unrestricted stratum is NOT asserted to obey the cutoff.

Let J_1,J_2 count the two distinct H9 SCC types. Then under uniform sampling of these ordinary classes,

    (J_1,J_2) -> independent Poisson(lambda²) variables in total variation,
    Pr(any atom with k>=3) -> 0,
    restricted class count / B(n,a) -> exp(2 lambda²).

Under uniform labelled sampling of the same restricted family (equivalently weights 1/Aut(T) on ordinary classes), the two limits are instead independent Poisson(9 lambda²), and the ratio to the labelled all-triangle count n! B(n,a)/3^a tends to exp(18 lambda²). Thus after forgetting the labels the birthday threshold persists but the intensity changes by a factor of nine, not one.

In particular the marked path-orbit count h=H/Aut of a typical ordinary class in this window converges in distribution to 9^J, J~Poisson(2 lambda²). The same for labelled sampling with J~Poisson(18 lambda²). For uniform converse-merged classes of the same bank the ordinary merge-count law still holds. If a(n)>=1 eventually, their fundamental black degree has the 9^J limit because self-converseness becomes negligible. The H=1 transitive stratum is separately all self-converse with black degree zero.

### Proof of core ratio and uniform summation

Index every individual nontriangle atom type i by exponent k_i>=2, order s_i, automorphism count A_i. Let c_i be its number of occurrences, and set

    c_1 = a - sum_i k_i c_i,
    C=sum_i c_i, D=sum_i (k_i-1)c_i,
    S=sum_i (3 k_i-s_i)c_i,
    r=a-D, M=n-3a, N=M+a.

A count vector with c_1>=0 has r nontrivial SCCs of total order 3a-S. The exact count is

    r!/(c_1! product_i c_i!) * binom(N+S-D,a-D).

Unique ordered SCC decomposition gives precisely this multiset ordering factor and the singleton-gap composition count. The source's Busch bound s_i<=1+3 log_5(3^k_i)<=3 k_i guarantees 0<=S<=3a. For labelled weights, relative to the all-C3 core simply multiply the ratio by product_i (3^k_i/A_i)^c_i. Ordinal sums have product automorphism groups: any automorphism fixes each ordered strong component setwise.

Divide by B(n,a). Removing D from both binomial arguments costs at most (a/M)^D. Then adding S to the upper argument costs at most (1+a/M)^S <= exp(3a²/M). The multinomial factor is at most a^C/product_i c_i!. Thus uniformly over all vectors,

    ratio <= exp(3a²/M) product_i [a^k_i/M^(k_i-1)]^c_i / c_i!.

In the labelled case insert weights alpha_i=3^k_i/A_i into the numerator of each bracket. This is a summable product of exponential-series bounds, with the prefactor bounded in the critical window. The exact ratio for any fixed counts involving only the two H9 types has limit product_i (lambda²)^c_i/c_i!, since S=D=C for these types and the two leading falling/rising factorials give a²/M per merge. For labelled weights each alpha_i=9. If lambda=0 the domination alone kills every nonzero defect.

For a growing cutoff the total intensity of k>=3 still tends to0. Using s<=3k, the number of strong atom types of exponent k is at most 3k times 2^[binom(3k,2)], by counting all labelled orientations and then forgetting labels. Even after multiplying by the labelled weights <=3^k this bank is at most exp(5 k²) for k>=2. Since a=O(sqrt(n)), M~n,

    log(sum of intensities at level k)
      <= (1-k/2)log n + O(k) + 5k².

For k>=3, 1-k/2<=-k/6. At k<=log n/60, 5k²<=k log n/12, so the sum over k>=3 is O(sum n^(-k/12) exp(O(k)))=o(1). The fixed small K case follows directly as well. The product-series domination bounds the total weight of vectors with any higher atom by exp(O(1)) times this vanishing intensity. Among the remaining count vectors, dominated convergence of the Poisson exponential series gives the normalizers and total variation convergence. This establishes all the stated sampling laws, including a=o(sqrt n).

### Converse merging and the black degree

For a fixed core order the r+1 singleton gaps are uniformly composed from n-(3a-S)=M+S=:G. Self-converseness requires first and last gaps equal. For r>=2 the number of such compositions is

    sum_{j=0}^{floor(G/2)} binom(G-2j+r-2,r-2)
       <= binom(G+r-1,r-1).

Dividing by binom(G+r,r) gives at most r/(G+r) <= a/M=o(1). The same bound holds for r=1 (at most one equal pair), and the no-core case H=1 is separate. For a>=1 this uniform estimate holds also with labelled class weights, since the automorphism group is independent of the gap lengths. Thus uniform converse merging has the same limiting ordinary-class probabilities. When only H9 merges occur, Aut=3^(a-2J) and h=3^a/3^(a-2J)=9^J. On nonself-converse pairs the archived fundamental black degree equals h. No claim about distinct-neighbor degrees or adjacency follows.

This is a sharp critical law within a controlled bank. A discrepancy in the unrestricted full fixed-H stratum would have to come from atoms beyond the proved cutoff, not from the accumulation of any bounded H27,H81,... inventory. We do not bound the mass of such large atoms. The archive's fixed-a theorem by itself cannot justify a uniform asymptotic in growing a.

## 3. Exact checks and sample counts

The source's H27 inventory is 2 order-six plus3 order-seven strong atoms. In the bank through H27, independent coefficient recursion

    D(n,a)=D(n-1,a)+D(n-3,a-1)+2D(n-5,a-2)
             +2D(n-6,a-3)+3D(n-7,a-3)

with D(0,0)=1 (negative indices zero) agrees with the multiset-core composition formula in every one of 736 banks n=0..45,a=0..15.

For the bank C3/H9 only, the exact integer contribution of J=b merges is

    c_b = 2^b binom(a-b,b) binom(n-2a,a-b).

Its labelled reweighting is c_b*9^b after a common n!/3^a factor. Exact integer evaluation at a=sqrt n gives the following diagnostic ratios (decimals rounded after integer computation):

|n|a| ordinary total/B | ordinary mean J | labelled mean J |
|--:|--:|--:|--:|--:|
|100|10|6.09153939|1.35878648|3.15040578|
|400|20|6.44023420|1.58393254|5.01273289|
|1600|40|6.80566545|1.75493782|7.46494767|
|6400|80|7.06239248|1.86525164|10.23457409|
|25600|160|7.21560552|1.92903912|12.84833749|

The limits exp(2),2,18 follow from the proof, not from extrapolation (labelled convergence is visibly much slower). Include the separate 1024-board H9 replay above.

## 4. Three archive lenses and peer comparison

- [Ordinary transposition Poisson orbit window](https://github.com/eliottcassidy2000/math/commit/c5507a6875df66c52ff22a9865f28b25c62ffed3): a sparse first defect becomes visible only at a growing-size window.
- [Tagged carry birthday threshold and Poisson collision clock](https://github.com/eliottcassidy2000/math/commit/a29f92859140ce140074e25345bd739e24c6b3d3): the pair count a(a-1) is a named collision register, but here it is weighted by the physical gap placement and two actual atom types.
- [Marked rail renewal limit](https://github.com/eliottcassidy2000/math/commit/7a2f75f19ee67c0cfbc8777d98c97d41a00ab2db): the sampling distribution changes when the readout weights change. This comparison is not a transfer of its rail dynamics.

Peer comparison: [exact-order distinct almost-prime continuation counts](https://github.com/eliottcassidy2000/each-problem/blob/988c2c0c80ac9dc4d58a6d2adbf69e837a8347bf/chan-pak/lagrange-distinct-almost-primes-with-three-continuations.md) keeps word mass and actual distinct Hamilton values separate. Here ordinary and labelled fixed-H class mass differ dramatically, without changing the attainable H itself.

Next: can a structural strong-tournament enumeration bound improve exp(O(k²)) to exp(O(k log k)) or better when H=3^k? That would enlarge the provable critical window's atom bank; it is not implied by the logarithmic Busch size bound. A separate target is the actual degree hierarchy for growing mixed count 7*3^a and its rare self-converse centers.
