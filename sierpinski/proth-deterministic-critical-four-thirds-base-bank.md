# Critical four-thirds deterministic high-order Proth base bank

AI-assisted deduction from [Hadamard's squarefree subgroup census](https://app.slack.com/archives/C0CR5PHT4LR/p1798872612785479) and the [explicit square-root height ceiling](https://github.com/eliottcassidy2000/each-problem/commit/128b6beedf80a34c013b03d4bddd369a6e520bdb).

For fixed odd noncube k, sufficiently large prime N=k2^n+1 has a prime base ell <=16 (log N)^(4/3) whose order has dyadic height exceeding the explicit composite height checkpoint H. Thus one need not use an exponent strictly larger than 4/3. All logs below natural.

Put X=log(N−1), Y=16 X^(4/3), R=floor(X/log Y). Let P=pi(Y). For large Y, P>=Y/(2log Y) by the elementary central binomial coefficient bound: log binom(2m,m)>=2m log2−log(2m+1), while each prime p contributes at most floor(log_p(2m)) times log p, at most log(2m). Taking m=floor(Y/2) gives the inequality eventually.

If all primes <=Y have 2-order height <=H, they belong to the subgroup of F_N* of size k2^H. Distinct R-element subsets have distinct products <=Y^R<=N−1. Hence this subgroup has at least binom(P,R) distinct elements. Using binom(P,R)>=(P/R)^R and R<=X/log Y,
    log binom(P,R) >= R log(Y/(2X))
    >= (X/log Y−1)(log Y−log X−log 2).
The right side minus X/4 is
    (X/log Y)[(3/4)log 16−log 2] − (log Y−log X−log 2)
    = (X/log Y)·2log 2 − O(log X).
This is asymptotically larger than O_k(sqrt X), the excess of log(k2^H) over X/4. Contradiction. On a prime, the certified higher-order base returns −1 at a rung ell^(k2^j), H<=j<n, whereas that rung is impossible on a composite by the factor-height bound. Alternatively use the exact Fermat-return checkpoint. This is a terminating deterministic bank for each individual Proth candidate, not a claim about occurrence of primes in the five outstanding sequences.

The critical exponent now works because the height error is only O_k(sqrt n), strictly smaller than the product census's positive X/log X margin. With only a proportional fence strictly above 1/4, that margin could not close the endpoint. No distributional hypothesis or quadratic-nonresidue bound is imported.