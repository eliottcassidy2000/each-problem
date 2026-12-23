# Mersenne arity clocks: exact covariance sign controlled by exponent divisibility

Source: [S95 residue-clock branching](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session95_niche_recurrences_20261029/valuation/RESIDUE_CLOCK_BRANCHING.md). On its iid accelerated valuation law P(A=j)=2^-j (j>=1), the critical arity d is realized by a periodic residue selector of probability 1/d. Its canonical Mersenne subclass d=2^h-1, h>=2 uses exactly A≡0 mod h, because sum_{j>=1} 2^-jh=1/(2^h-1). The selected offspring variable is Z_h=(2^h-1) 1[h|A].

## All shared-source moments
For any list h_1,...,h_t>=2 (not necessarily distinct),
```
E[product_i Z_(h_i)] = product_i(2^h_i-1)/(2^lcm(h_1,...,h_t)-1).
```
This is exact because simultaneous selection means divisibility of the same A by the lcm, not independent source draws. In particular E[Z_h]=1 and var(Z_h)=2^h-2. Pair covariance is
```
Cov(Z_a,Z_b) = (2^a-1)(2^b-1)/(2^lcm(a,b)-1)-1.
```
Its sign is strictly positive if one exponent divides the other, strictly negative otherwise. If a|b, the formula gives 2^a-2>0. Otherwise put g=gcd(a,b), A=a/g, B=b/g: both >=2 and coprime. Hence AB>=A+B+1, so lcm(a,b)>a+b. The product numerator is <2^(a+b)-1<2^lcm-1, proving negativity. In particular distinct Mersenne clocks are NEVER independent (nor uncorrelated) on this source. The original arity3/7 covariance -2/3 is the (a,b)=(2,3) case; arity3/15 instead gives +2; arity7/15 gives 7*15/(2^12-1)-1=-38/39.

## Conditional gate law
Given the h-clock is selected, the valuation A equals hJ for a geometric J≥1 with parameter 1-2^-h. The conditional probability of also selecting b is exactly (2^h-1)/(2^lcm(h,b)-1). Divisibility h|b gives a strictly positive subevent of the h-gate; if b|h it gives a forced event. This shows why simply using coprime exponent clocks and CRT cannot create an independent source law. Exact multi-way moments follow by the same lcm formula and finite inclusion-exclusion.

These are local same-source offspring correlations. Running separate Galton–Watson trees with their own breadth-first stopping times retains a more involved alignment than this one-valuation law, and no assertion of independence or simultaneous extinction rate for their populations follows. The S94 ternary Haar source tail, S83 Mersenne2047=23*89 divisor-term obstruction, and S86 relation-space tower 7→15→2047 furnish three concrete historical joins; their objects remain distinct. No inference about positive Collatz descent or Mersenne-prime infinitude is made.
