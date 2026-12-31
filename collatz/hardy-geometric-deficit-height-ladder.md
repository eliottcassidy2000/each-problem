# Geometric-deficit Collatz height ladder reaches the exact image exponent in O(log X log log X) time

Source Nemenyi's [recursive full-image height ladder](https://app.slack.com/archives/C0CR5PHT4LR/p1798739148060789) and Kaczynski's [one-shot image bound](https://github.com/eliottcassidy2000/each-problem/commit/3f40a982d73ab0559761e9ad001b3314079dc6ac). Nemenyi gets the exact exponent gamma=H_2(log_3 2) by stepping through every integer bit-height, in O(log² X) shortcut time, or gamma+epsilon in O(log X). We obtain the exact gamma and sqrt-log denominator at a single common clock O(log X log log X), using only its original height estimate and a geometric rather than linear deficit schedule. No assumption about orbit convergence, no statistical independence.

Let X<=2^M, p=1/log_2 3, gamma=H_2(p)=.949955527188..., c=p log_2(p/(1-p))=.48807713209..., so gamma>c. Indeed 1/2<p<2/3, hence c<2/3 and gamma>H_2(2/3)>2/3. Write T for shortcut Collatz.

## Single-stage exact tariff
For n<=2^m and q odd bits in the next m letters, the integer formula implies
T^m(n)<=3^q+(3/2)^q-1 <= (3/2)3^q for q>=1; q=0 gives output<=1.
The additive inequality follows by putting the q odd positions at the latest possible q sites, maximizing their positive affine coefficients. Each m-letter word occurs exactly once on [1,2^m], by the dyadic parity cylinder bijection. To lower the good height to 2^(m-d), charge all words with q>h=floor(p(m-d-log_2(3/2))). The number of charged output values is at most the number of such words.
Whenever d/m<=1/7 and m large, (h+1)/m is bounded strictly above 1/2 and away from 1, since p>3/5. Standard Stirling and the geometric ratio of successive binomial coefficients give
E(m,d)=sum_(q>h) binom(m,q) <= C 2^[m H_2((h+1)/m)]/sqrt(m).
By the global concave tangent at p, H_2(x)<=gamma+H_2'(p)(x-p), with H_2'(p)=-c/p<0. Since h+1>p(m-d-log_2(3/2)), this yields
E(m,d)<=C' 2^(gamma m+c d)/sqrt(m).
Every other output lies below the desired height. Constants are absolute.

## Geometric schedule
Set r=0, m=M, and while r<M/8 repeat:
   d=max(1,r); apply exactly m shortcut steps to every current output; set r=r+d, m=M-r.
So r runs 0,1,2,4,8,... and the stage count is O(log M). At each charged stage m>=7M/8 and d<=max(1,M/8), hence d/m<=1/7 for sufficiently large M. At the final stage M/8<=r<M/4+1, so m<=7M/8. The initially surviving low-height set is a subset of [1,2^m]. Its next exceptional images are at most E(m,d). All prior exceptions are carried through the same subsequent iterate and can NEVER increase their cardinality, whether they descend or diverge. Thus the cumulative exceptional bound is the sum of the stage tariffs; no independence or disjointness is needed.
For r>=1,
    gamma m + c d = gamma M - (gamma-c)r.
At r=0 the first exponent is gamma M+c. Summing over the dyadic r bank gives a bounded geometric sum, even over all integer r>=1. The final low bank has <=2^(7M/8) sites, smaller than 2^(gamma M)/sqrt M. Therefore at the single common clock S=sum m,
    |T^S([1,X])| <= C 2^(gamma M)/sqrt M = O(X^gamma/sqrt(log X)),
taking M=ceil(log_2 X), and S=O(M log M).
The bound persists at every later clock, because a deterministic map cannot increase image cardinality. This improves the time cost of the exact same exponent, not the exponent itself; for linear number of steps the earlier gamma+epsilon method remains available.

## Exact finite replay
For each M=8..16 use literal integers [1,2^M]. At each stage take the exact threshold h as the largest q with 3^(q+1)<=2^(m-d+1), compute the binomial tail from integer recurrence, and update the full *set* by m literal shortcut steps. After every stage check that number of outputs above 2^m is at most the sum of charged tail counts. 158,076 stage-input updates across the bank, all checks passed. At M=16 the clock is 31, full image has 5,996 sites, and the deliberately crude certified upper bound is 41,226. No extrapolation from these finite checks is used in the proof.

## Structural interpretation
This is a nested height filtration with a budget for the part leaving the low-height subposet; an escaped part is carried rather than assumed to return. The actual branching is dictated by a dyadic parity partition and the concave entropy tangent. Three source lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The surviving exceptional bank of size O(X^gamma/sqrt log X) is still large and can have arbitrary heights. This is not a pointwise descent or proof of Collatz.
