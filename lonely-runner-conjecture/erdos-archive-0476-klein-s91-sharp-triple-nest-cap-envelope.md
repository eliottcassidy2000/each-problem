# Transfer 476 — Klein S91: sharp all-height triple-nest radius and exact subcritical cap envelopes

Source: [Klein S91](https://github.com/eliottcassidy2000/math/commit/5e7b84a7982e739a740982d7db07515920f1dbd7). Its 8100-subset census is correct; all thirteen cap minima at radius 1/14 are independently recovered below. The claimed mediant criterion can be replaced by a short uniform argument.

For distinct positive speeds P, let D_v(r)={t in R/Z: ||vt||<r} and Lambda_P(r)=measure of their common safe set. Let V=max P.

## Exact all-order triple nest theorem

Assume |P|>=3 and 0<r<=1/V. Work strictly below r=1/V and extend by continuity of measure. Take three speeds u<v<w and t in their danger intersection. Choose nearest integers a,b,c. The integer pair determinants D_uv=u*b-v*a, D_uw=u*c-w*a, D_vw=v*c-w*b have absolute values strictly below 2, so each is 0,+/-1. If exactly one determinant vanishes, the identity u D_vw-v D_uw+w D_uv=0 forces two distinct positive speeds equal, unless one of the other determinants also vanishes. If two vanish all do. If all are nonzero, the identity forces w=u+v, as positive distinct speeds can satisfy a signed three-term relation only in that order. Then |D_uv|<=r(u+v)<=rV<1, a contradiction. Thus all three vanish: the three nearest rational centers agree.

For any larger subset Q all nearest centers therefore coincide too. The common centers are gcd(Q) equally spaced points and each common interval has radius r/max Q. Hence every higher intersection is EXACTLY 2r*gcd(Q)/max Q in measure. The universal radius 1/V is sharp for V>=3: Q={1,V-1,V}, t=1/V has two errors equal 1/V, and any r>1/V gives positive non-origin overlap near t.

For a pair u<v reduce by gcd to coprime a<b. At r<=1/V pair determinants are 0 or +/-1. The two nonzero determinant overlaps have length [(a+b)r-1]_+/(ab) each, since r(b-a)<1 excludes containment; modulo the circle there is one pair of centers per sign by coprimality. Scaling the common clock by gcd preserves Haar measure. Consequently the excess beyond the gcd nest is exactly twice that positive part.

## Totient compression

Write s_d=min{v in P:d divides v} whenever the set is nonempty. At a rational center of exact denominator d, the danger arcs there are nested, and their union has length 2r/s_d. Summing these common-center contributions, equivalently collapsing their inclusion-exclusion, yields

Lambda_P(r) = 1 - 2r sum_(d:s_d exists) phi(d)/s_d + 2 sum_(u<v in P) [ (a+b)r-1 ]_+/(ab),

where a=u/gcd(u,v), b=v/gcd(u,v). Higher intersections need NO exponential subset loop. At r<=1/V each individual P's measure is convex piecewise linear. The lower envelope across fixed-cardinality P can switch even before 1/V and need not be convex.

## Exact two-level replay

At r=1/14, all 8191 nonempty P subset [1,13] were independently tested by this formula. Minima and a minimizing card, with tie counts:

- j=1: 6/7; {1}; 13 minimizing cards
- j=2: 66/91; {1,13}; 1 minimizing cards
- j=3: 55/91; {1,12,13}; 1 minimizing cards
- j=4: 1979/4004; {1,11,12,13}; 1 minimizing cards
- j=5: 2243/5880; {1,5,7,8,9}; 1 minimizing cards
- j=6: 3029/10780; {1,5,7,8,9,11}; 1 minimizing cards
- j=7: 45107/229320; {1,5,7,8,9,11,13}; 1 minimizing cards
- j=8: 2479/17640; {1,3,5,7,8,9,11,13}; 1 minimizing cards
- j=9: 10601/114660; {1,2,3,5,7,8,9,11,13}; 1 minimizing cards
- j=10: 14249/252252; {1,2,3,5,7,8,9,11,12,13}; 1 minimizing cards
- j=11: 313/9702; {1,2,3,4,5,7,8,9,11,12,13}; 1 minimizing cards
- j=12: 7/858; {1,2,3,4,5,7,8,9,10,11,12,13}; 1 minimizing cards
- j=13: 0/1; {1,2,3,4,5,6,7,8,9,10,11,12,13}; 1 minimizing cards

All match the source. For reproducibility, the envelope below lists a selected representative P on each half-open affine segment. Identical affine functions may tie; this is one exact lower envelope, not a claim that all tied masks are enumerated. At endpoints use continuity. The rightmost endpoint is 1/13. Totals: 153 affine pieces.

- j=1: 1 pieces, 1 selected masks: 0/1:{1}
- j=2: 3 pieces, 2 selected masks: 0/1:{1,13}; 1/14:{1,13}; 12/167:{1,12}
- j=3: 4 pieces, 2 selected masks: 0/1:{1,12,13}; 1/25:{1,12,13}; 1/14:{1,12,13}; 13/180:{1,11,12}
- j=4: 19 pieces, 7 selected masks: 0/1:{1,11,12,13}; 1/25:{1,11,12,13}; 1/24:{1,11,12,13}; 1/23:{1,11,12,13}; 18/403:{1,10,11,13}; 27/571:{1,9,10,11}; 1/21:{1,9,10,11}; 1/20:{1,9,10,11}; 1/19:{1,9,10,11}; 35/638:{1,8,9,11}; 287/4986:{1,7,9,10}; 1/17:{1,7,9,10}; 29/486:{1,7,8,9}; 1/16:{1,7,8,9}; 1/15:{1,7,8,9}; 640/9211:{1,11,12,13}; 1/14:{1,11,12,13}; 1208/16661:{1,7,8,9}; 25/337:{1,5,7,8}
- j=5: 15 pieces, 4 selected masks: 0/1:{1,9,10,11,13}; 1/24:{1,9,10,11,13}; 1/23:{1,9,10,11,13}; 1/22:{1,9,10,11,13}; 1/21:{1,9,10,11,13}; 2093/42059:{1,7,9,10,11}; 1/20:{1,7,9,10,11}; 1/19:{1,7,9,10,11}; 35/638:{1,7,8,9,11}; 1/18:{1,7,8,9,11}; 1/17:{1,7,8,9,11}; 1/16:{1,7,8,9,11}; 955/15041:{1,5,7,8,9}; 1/15:{1,5,7,8,9}; 1/14:{1,5,7,8,9}
- j=6: 14 pieces, 3 selected masks: 0/1:{1,7,9,10,11,13}; 1/24:{1,7,9,10,11,13}; 1/23:{1,7,9,10,11,13}; 1/22:{1,7,9,10,11,13}; 1/21:{1,7,9,10,11,13}; 1/20:{1,7,9,10,11,13}; 41/806:{1,7,8,9,11,13}; 1/19:{1,7,8,9,11,13}; 13025/235853:{1,5,7,8,9,11}; 1/18:{1,5,7,8,9,11}; 1/17:{1,5,7,8,9,11}; 1/16:{1,5,7,8,9,11}; 1/15:{1,5,7,8,9,11}; 1/14:{1,5,7,8,9,11}
- j=7: 11 pieces, 1 selected masks: 0/1:{1,5,7,8,9,11,13}; 1/24:{1,5,7,8,9,11,13}; 1/22:{1,5,7,8,9,11,13}; 1/21:{1,5,7,8,9,11,13}; 1/20:{1,5,7,8,9,11,13}; 1/19:{1,5,7,8,9,11,13}; 1/18:{1,5,7,8,9,11,13}; 1/17:{1,5,7,8,9,11,13}; 1/16:{1,5,7,8,9,11,13}; 1/15:{1,5,7,8,9,11,13}; 1/14:{1,5,7,8,9,11,13}
- j=8: 16 pieces, 3 selected masks: 0/1:{1,5,7,8,9,11,12,13}; 1/25:{1,5,7,8,9,11,12,13}; 1/24:{1,5,7,8,9,11,12,13}; 1/23:{1,5,7,8,9,11,12,13}; 144/3301:{1,5,6,7,8,9,11,13}; 1/22:{1,5,6,7,8,9,11,13}; 1/21:{1,5,6,7,8,9,11,13}; 1/20:{1,5,6,7,8,9,11,13}; 1/19:{1,5,6,7,8,9,11,13}; 1/18:{1,5,6,7,8,9,11,13}; 1/17:{1,5,6,7,8,9,11,13}; 96/1577:{1,3,5,7,8,9,11,13}; 1/16:{1,3,5,7,8,9,11,13}; 1/15:{1,3,5,7,8,9,11,13}; 1/14:{1,3,5,7,8,9,11,13}; 32/429:{1,5,6,7,8,9,11,13}
- j=9: 14 pieces, 2 selected masks: 0/1:{1,3,5,7,8,9,11,12,13}; 1/25:{1,3,5,7,8,9,11,12,13}; 1/24:{1,3,5,7,8,9,11,12,13}; 1/23:{1,3,5,7,8,9,11,12,13}; 1/22:{1,3,5,7,8,9,11,12,13}; 1/21:{1,3,5,7,8,9,11,12,13}; 1/20:{1,3,5,7,8,9,11,12,13}; 1/19:{1,3,5,7,8,9,11,12,13}; 1/18:{1,3,5,7,8,9,11,12,13}; 1/17:{1,3,5,7,8,9,11,12,13}; 5112/86369:{1,2,3,5,7,8,9,11,13}; 1/16:{1,2,3,5,7,8,9,11,13}; 1/15:{1,2,3,5,7,8,9,11,13}; 1/14:{1,2,3,5,7,8,9,11,13}
- j=10: 14 pieces, 2 selected masks: 0/1:{1,3,5,7,8,9,10,11,12,13}; 1/25:{1,3,5,7,8,9,10,11,12,13}; 1/24:{1,3,5,7,8,9,10,11,12,13}; 1/23:{1,3,5,7,8,9,10,11,12,13}; 1/22:{1,3,5,7,8,9,10,11,12,13}; 1/21:{1,3,5,7,8,9,10,11,12,13}; 96/1961:{1,2,3,5,7,8,9,11,12,13}; 1/20:{1,2,3,5,7,8,9,11,12,13}; 1/19:{1,2,3,5,7,8,9,11,12,13}; 1/18:{1,2,3,5,7,8,9,11,12,13}; 1/17:{1,2,3,5,7,8,9,11,12,13}; 1/16:{1,2,3,5,7,8,9,11,12,13}; 1/15:{1,2,3,5,7,8,9,11,12,13}; 1/14:{1,2,3,5,7,8,9,11,12,13}
- j=11: 15 pieces, 3 selected masks: 0/1:{1,2,3,5,7,8,9,10,11,12,13}; 1/25:{1,2,3,5,7,8,9,10,11,12,13}; 1/24:{1,2,3,5,7,8,9,10,11,12,13}; 1/23:{1,2,3,5,7,8,9,10,11,12,13}; 1/22:{1,2,3,5,7,8,9,10,11,12,13}; 1/21:{1,2,3,5,7,8,9,10,11,12,13}; 1/20:{1,2,3,5,7,8,9,10,11,12,13}; 1/19:{1,2,3,5,7,8,9,10,11,12,13}; 1/18:{1,2,3,5,7,8,9,10,11,12,13}; 1/17:{1,2,3,5,7,8,9,10,11,12,13}; 1/16:{1,2,3,5,7,8,9,10,11,12,13}; 827/12428:{1,2,3,4,5,7,8,9,11,12,13}; 1/15:{1,2,3,4,5,7,8,9,11,12,13}; 1/14:{1,2,3,4,5,7,8,9,11,12,13}; 22067/292831:{1,2,3,4,5,7,8,9,10,11,12}
- j=12: 14 pieces, 2 selected masks: 0/1:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/25:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/24:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/23:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/22:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/21:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/20:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/19:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/18:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/17:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/16:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/15:{1,2,3,4,5,7,8,9,10,11,12,13}; 1/14:{1,2,3,4,5,7,8,9,10,11,12,13}; 75941/997733:{1,2,3,4,5,6,7,8,9,10,11,12}
- j=13: 13 pieces, 1 selected masks: 0/1:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/25:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/24:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/23:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/22:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/21:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/20:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/19:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/18:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/17:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/16:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/15:{1,2,3,4,5,6,7,8,9,10,11,12,13}; 1/14:{1,2,3,4,5,6,7,8,9,10,11,12,13}

Algorithm (exact rational arithmetic): let L=lcm(1,...,13)^2. For each P store slope C=-2L sum phi(d)/s_d. For each reduced pair store weight W=2L/(ab), hinge denominator h=a+b. For each interval between consecutive breakpoints in {0,1/25,1/24,...,1/13}, activate hinges with 1/h below the open interval; obtain integer slope C+sum hW and intercept L-sum W. For each cardinality, sort lines by decreasing slope (keep the least intercept for ties). Append each line to a lower hull, popping when its intersection with the previous line lies at or before the previous line's start. Clip hull segments to interval; merge adjacent equal affine segments from the same card. This is the exact lower-envelope algorithm; all rational comparisons use integer cross products.

For example the j=2 final switch is at 12/167, from {1,13} to {1,12}; j=3 at 13/180, from {1,12,13} to {1,11,12}. The j=7 single selected card {1,5,7,8,9,11,13} is active throughout [0,1/13]; the four-speed card changes repeatedly, with seven distinct masks and 19 affine pieces. These are genuine radius-dependent minima, not a general Lonely Runner theorem.

No assertion beyond r<=1/V or that a fixed cap bank covers arbitrary missing-runner heights.
