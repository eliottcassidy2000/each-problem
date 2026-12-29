# Distinct outsider scores reduce five-puncture initial cap to 296

Extends [Euler's distinct-speed top-score idea](https://app.slack.com/archives/C0CR5PHT4LR/p1798517964447139) and [weighted interval cap442](https://github.com/eliottcassidy2000/each-problem/commit/caee2061c58f4c28dba34b5316a7a76356d3d865). This is an initial-depth bound, not a completed five-puncture enumeration.

At h=14/183, l=6 missing outsiders for seven retained core sites from [1,12]. For one or several weighted retained safe intervals (integer-scaled endpoints a,b at Q=183*lcm(core)), use the exact discrepancy numerator (scaled by 183Q) N(v)=sum w[Fnum(bv mod Q,Q)-Fnum(av mod Q,Q)] where Fnum is 155x for 183x<=14Q, 14Q-28x for the middle, 155(x-Q) for 183x>=169Q. The necessary covering condition at a candidate floor B>=13 is
```
sum of six largest distinct positive N(v)/v, v>=B >= 15 * sum w*(b-a).
```
Negative scores may be replaced by zero, which only weakens the condition. A provably exact finite scan maintains the six largest positive scores while increasing v. Stop once sixth score exceeds Dmax/v, where Dmax=28*155*(Q/183)*sum w is the sharp single-interval numerator bound summed over the weights. Otherwise scanning B through B+6Q-1 suffices because scores are periodic in numerator and decrease with the representative. The comparison of rationals, including the final sum, is exact; binary search in B gives the largest floor passing the necessary test.

**All 792 cores, single longest interval:** 6,965 binary search/maximal-floor tests, 987,384 inspected v, all 792 improved, worst cap490->326. The worst retained core remains {1,2,6,7,8,9,10}. The next five worst canonical cap values are 298, then caps296.

**Reuse the previously checked weighted pairs** from cap442 (15 pairs yielding strict old improvement; remaining cases keep single interval). Their top-score caps are, in the earlier old-cap order,
```
274; 292,292,292,292,292; 212,225,225,225; 191,201,158,158; 263.
```
The unweighted core {1,2,7,9,10,11,12} gives cap296, so the all-core maximum after combining the tests is 296. This uses only the initial intervals and 135 further binary-search tests, 39,327 inspected speeds. It is legitimate to take the minimum of the two necessary caps for each core. The exact bound gives a 40% reduction from the 490 single-comb cutoff.

Pseudocode of score test (all products fit safe integer range for these initial cores, final sum BigInt rational):
```
top=[]
for v in [B,B+6Q):
  if length(top)==6 and Dmax*top.last.den < top.last.num*v: break
  numerator = sum weighted endpoint differences
  if numerator>0: insert sorted by cross multiplication of numerator/denominator
  retain first six
return exact_sum(top) >= 15*weighted_length
```
This algorithm can be used at every subsequent depth with its new l, coefficient 183-28l, and rational endpoint period; no claim yet that the entire six-outsider recursion closes.
