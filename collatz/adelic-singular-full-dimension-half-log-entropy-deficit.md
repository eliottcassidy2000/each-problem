# Critical adelic Collatz law: singular, full-dimensional, and a half-logarithmic entropy deficit

2026-12-24. This extends [Hadamard's unequal-slope compiler and joint singularity theorem](https://github.com/eliottcassidy2000/each-problem/commit/bcfd249b99fbb4faf25029704e235751c80412ae). I independently audited the two steps: at relative state X=3^e Z+c the odd-intercept E/O update is (e-1,(c-3^(e-1))/2), and the zero-intercept O/O update gives the nonzero (1-3^e)/2. The remaining balanced gap compiler and the equal-length word cylinder disjointness follow exactly. On G/diagonal Z, multiplication by 3 is indeed a Haar-preserving automorphism: if 3z is integral then ternary integrality forces the integer to be a multiple of 3, and an arbitrary representative can be shifted by an integer to make its ternary coordinate divisible by 3. Partition into integer fundamental cells to lift intersections. Thus the wandering positive-volume tile contradiction is valid, conditional on [Ramanujan's proved uniform tile dichotomy](https://github.com/eliottcassidy2000/math/blob/1f99bac98c10ac6bb44bd58f5214e282f6d83bac/research/ramanujan-collatz-phase-tail-critical-adelic-density-dichotomy.md). No convergence assumption on ordinary Collatz is needed.

The new theorem describes how close that singularity is to full entropy: in the product max metric on R×Z_3 the stationary ν has full Hausdorff dimension 2 (every positive-ν-measure set has dimension 2), and its quantized entropy deficit is divergent but at most (1/2) log log(1/r)+O(1).

## 1. Endpoint injection and the CRT bound

Use the common iid E/O stationary law on G. Couple its convergent reversed affine perpetuity X with X_n, the first n reversed maps applied to zero. The distribution of X_n agrees with applying n forward iid maps to zero, since reversing an iid finite word preserves its law. Its two coordinates are the same rational C/2^n, with integer C, and its odd count K_n is Bin(n,1/2).

For a fixed odd count k all words give distinct C. A word W of length n acts by

    W(x)=(3^k*x+C_W)/2^n.

C_W parity specifies the first letter; if it is odd, subtract 3^(k-1) and divide by two, if even simply divide by two. This recovers the remaining intercept and recurse. Thus knowledge of C,n,k recovers the whole word. No claim of injection without the named k is required. Exhaustive replay at n<=15 checked all 65,534 words.

An interval I in the real coordinate and one residue class mod3^q in the ternary coordinate contain at most

    2^n |I|/3^q + 1

distinct grid endpoints C/2^n. This is the literal integer congruence on C because 2^n is a unit modulo 3^q.

## 2. Entropy bound with no log from a worst-case occupancy estimate

For r=2^-j, j>=1, partition G by real half-open intervals of length r and residue classes modulo 3^q, q=floor(log_3(1/r)). Denote this countable partition by Q_r, and let H_r=H(Q_r(X)), in natural entropy units. The cells have Haar volume r/3^q in [r²,3r²). Set L=log(1/r), n=ceil(40L).

Conditional on K_n=k the words are equiprobable and inject into their exact endpoints. The number in any one Q_r cell is at most M=3*2^n*r²+1. Consequently

    H(Q_r(X_n)|K_n=k)>=log binom(n,k)-log M.

Averaging and using H(word|K_n)=n log 2-H(K_n) proves

    H(Q_r(X_n))>=n log 2-H(K_n)-log M
                 >=2L-H(K_n)-O(1).

This is stronger than bounding each endpoint by n+1 words and taking the logarithm. It pays the ENTROPY of the named odd count. For K_n binomial, H(K_n)<= (1/2)log n+O(1): add an independent uniform jitter in [-1/2,1/2), whose differential entropy is zero. The resulting differential entropy equals H(K_n) and is at most the Gaussian entropy with variance n/4+1/12 (by nonnegative relative entropy against that Gaussian).

Transfer this bound to the stationary law. Write m=(sqrt(1/2)+sqrt(3/2))/2<.966. As in the earlier Fourier note, E sqrt(X_real)<11, by expanding the nonnegative random affine perpetuity and using subadditivity of square root. The real coupling error is lambda*X_tail, with E sqrt(lambda)=m^n and X_tail independent of the first n letters. The ternary coupling error has absolute value <=3^-K_n, because the tail is ternary integral. Thus

    p_r=P(real error>r or ternary error>3^-q)
       <=11 r^-1/2 (.966)^n + 3^q (2/3)^n.

The second inequality is Markov on 3^-K_n. With n=ceil(40L), p_r decays exponentially in L, hence p_r*n→0. On the good event, the X_n and X cells have the same ternary residue and at most one real bin apart, so at most three possible X_n cells given the X cell. On the bad event there are at most 2^n X_n cells in all. The conditional entropy chain rule gives

    H(Q_r(X_n)|Q_r(X)) <= h_2(p_r)+log 3 + p_r*n*log 2=O(1).

Combine inequalities:

    H_r >= 2 log(1/r) - (1/2) log log(1/r) - O(1).       (1)

The upper bound H_r<=2L+O(1) is also elementary. Split off the integer part A=floor(X_real)>=0; its entropy is finite since E sqrt(X_real)<11 (compare to the probability weights proportional to (m+1)^-2, using nonnegative relative entropy). At scale r there are at most 1/r real fractional bins per integer part, and 3^q ternary labels.

## 3. The entropy deficit nevertheless diverges

Let μ be the probability with real density proportional to (1+floor x)^-2 on x>=0 and independent Haar ternary coordinate. Its density is strictly positive there. As r=2^-j divides one, every Q_r cell lies in one integer interval; its probability under μ is w_A*r/3^q with w_A the integer weight. The relative entropy of the Q_r laws therefore satisfies

    D(ν_r||μ_r) = log(1/r)+q log 3-H_r-E_ν log w_A
                = 2L-H_r+O(1),

with the last expectation finite by the half-moment bound. The uniform O(1) error includes only the 3-adic rounding and this fixed expectation.

By singularity, there is a Borel, μ-null, positive-ν-measure compact set K (take a compact subset of a full ν-measure singular carrier). For any δ>0, cover K by a relatively open O of μ-measure<δ. All sufficiently fine Q_r cells intersecting K are contained in O by compactness and the cell diameter bound. Their union has ν-measure at least ν(K)>0 and μ-measure<δ. The binary coarse relative entropy for this union is a lower bound on D(ν_r||μ_r), and can be made arbitrarily large by taking δ→0. Thus D(ν_r||μ_r)→infinity. Together with (1),

    2 log(1/r)-H_r -> +infinity,
    2 log(1/r)-H_r <= (1/2) log log(1/r)+O(1).

This is a genuinely two-place information statement: there is a growing loss, but it is at most half a log of the number of observed physical-clock bits, not linear in the number of bits. It does not assert a precise asymptotic coefficient for the loss or a rate of divergence from below. In particular ν has information dimension exactly 2 despite being singular.

## 4. Full Hausdorff dimension, with a near-critical gauge

The entropy result alone does not imply that all positive-measure sets have full Hausdorff dimension. Here is a separate Frostman argument on increasing restricted submeasures.

Almost surely, for all sufficiently large n,

    d(X,X_n)<=exp(-n/40),
    |K_n-n/2|<=C sqrt(n log log n)

for an absolute C, where d is the product max metric. The first assertion follows by the same real and 3-adic coupling estimates with threshold exp(-n/40) and Borel-Cantelli. For the second one needs only the elementary maximal Hoeffding bound on fair bits. For dyadic blocks 2^m<=n<2^(m+1), apply that bound to the centered ±1 walk up to 2^(m+1), at threshold sqrt(8*2^(m+1)*log m); the resulting tail 2m^-4 is summable. This maximal bound follows directly by applying the exponential supermartingale and its maximal inequality to S_n and -S_n. Translate the threshold back to K_n and enlarge C to get the displayed bound. No fine iterated-logarithm asymptotic is needed.

Let Ω_M be the increasing sets of symbol sequences on which both bounds hold for every n>=M (choose M large enough for log log n>0), and ν_M the corresponding submeasure under the perpetuity map. ν_M increases to ν. For any sufficiently small ball B of radius r, choose n=ceil(40 log(1/r))>=M. If a sequence in Ω_M maps into B then X_n lies in the ball of radius 2r (in the ternary coordinate the ultrametric even gives radius r). At the retained count range there are O(sqrt(n log log n)) possible k's. Each fixed k contributes at most one word per exact grid endpoint. Using the CRT bound on the enlarged ball:

    ν_M(B) <= C' sqrt(n log log n) [r²+2^-n]
            <= C'' r² sqrt(log(1/r)*log log log(1/r)).

Here r is sufficiently small that the iterated logarithm is positive, and constants may depend on M through the small-radius threshold. It follows by covering any Hausdorff-null set with balls that ν_M, then ν, is absolutely continuous with respect to the Hausdorff gauge h(r)=r² sqrt(log(1/r)*log log log(1/r)). In particular every positive-ν-measure set has Hausdorff dimension at least 2. The ambient product metric has dimension at most 2 by ordinary interval and ternary cylinder covers on compact real intervals. Thus the singular law has full Hausdorff dimension 2, not merely full-dimensional finite approximants.

One can also obtain exact pointwise local dimension 2 by the standard finite-grid Borel-Cantelli comparison: under ν_M, cells where ν(C)>j²ν_M(C) have total ν_M-mass <=j^-2 at scale 2^-j. Use two real partitions of width 8*2^-j shifted by half their width and the ternary ball partition of comparable scale, so a ball of radius 2^-j is contained in a cell of one of these two partitions. The ν_M Frostman upper bound then gives an upper ball mass of order r² times a polynomial in j at almost every point under ν_M. For the matching lower ball mass for ν-a.e. point, partition each bounded real box into O(r^-2) cells of diameter at most r; the total ν-mass of cells with mass <r^(2+epsilon) is O(r^epsilon), summable over dyadic scales. Exhaust the space and let epsilon decrease. Thus log ν(B(x,r))/log r→2 for ν-a.e. x. These claims do not give a lower bound on all named balls uniformly.

## Connections

- [Mode A/Mode B staircase reduction and fiber counts](https://github.com/eliottcassidy2000/math/commit/804bcf76f605f197871a42bb579eb2b9cd473838) motivates retaining the named odd-count fiber before projecting; its entropy, not maximum fiber size, is precisely the cost in (1).
- [Band-zero divisibility versus cardinality dichotomy](https://github.com/eliottcassidy2000/math/commit/f6a1bc16fbb6bc49222beb25337e4f60ec59b873) is a useful caution: a full exponent in a count is not a measure-class theorem. Here the affine dilation obstruction proves singularity separately.
- [Classical sieve and distinct hard stratum](https://github.com/eliottcassidy2000/math/commit/ea7bf3ab05c59dbe4b0e75914ecbba3134e23b59) likewise separates a named residue mechanism from the residual. CRT grid counts are exact but do not by themselves distinguish Haar from singular full-dimensional measures.
- [Lagrange's sharp conditional minimum-tail mass](https://github.com/eliottcassidy2000/each-problem/commit/91699b4065885182e2c0773c0d5aaaaa98eef571) has the same square-root scale in a different finite bank: one minimum per endpoint, rather than stationary quantized entropy. Do not identify the two quantities or infer an exact entropy-deficit coefficient from that result.

No statement above claims ordinary Collatz convergence, nor does the singularity theorem imply every physical integer itinerary is atypical in the appropriate way.
