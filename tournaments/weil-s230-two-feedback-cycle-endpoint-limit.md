# Transfer 600 — S212 (index 5247): full two-feedback cycle count limit and sharp capacity scale

Source: [S212 global binary cycle count theorem](https://github.com/eliottcassidy2000/math/commit/6eeaf260daa86ae3bb958de628f293eb9a99e2e2) and [marked endpoint code](https://github.com/eliottcassidy2000/math/commit/00a3eda8acc002c14ca15461de0f7e952e234343). They realize every positive cycle count with feedback vertex number at most two. Here we study the entire marked two-feedback class instead of one compiler. **Proved** finite factorization, distribution limit and optimal-order deficit; no Chan–Pak path-spectrum claim.

Let a,b be two named vertices, a->b, and the remaining m chain vertices have all arcs increasing. Each Hamilton cycle, rooted at a, is uniquely a word a,A,b,B,a, with A,B complementary increasing subwords. A may be empty; B must be nonempty. With both nonempty the exact tests are a->min A, max A->b, b->min B, max B->a. With A empty only the last two tests remain. Thus every binary partition yields at most one cycle.

## Deterministic endpoint factorization
Cut the chain after l sites, with r=m-l. Let P be the number of partitions of the left l sites into two nonempty named colors whose first A and first B have entry arcs from a,b respectively. Let Q be the number of partitions of the right r sites into two nonempty named colors whose last A and last B have exit arcs to b,a respectively. For l,r>=1,
  0 <= C - P Q <= 2^(r+1)+2^(l+1).
Indeed when both colors occur on both sides every test is in exactly one of the two disjoint ends, so the exact count is P Q. The other partitions have a monochromatic half. The union bound counts them. In normalized units the error is <= 2^(1-l)+2^(1-r), uniformly in every wiring, including exceptional boards with no cycles.

## Random marked class: non-Gaussian limit
Independently choose each of the 2m apex-chain arcs with probability 1/2, keep a->b fixed. Define independent fair bits X_j,Y_j for the two entry arcs a->j,b->j on a semi-infinite chain. The limiting left-end normalized count equals
  F = (X_1 U + Y_1 V)/2,
where U=sum_(j>=2) 2^(-(j-1))Y_j and V=sum_(j>=2) 2^(-(j-1))X_j. Indeed a random fair coloring starts with A or B with probability 1/2; conditional on its first color, the first other-color site j has probability 2^(-(j-1)). The tail binary decimals U,V are independent uniform [0,1] and independent of X_1,Y_1. Thus F has mixture weights 1/4 at zero, 1/2 uniform [0,1/2], and 1/4 at (U+V)/2 (distribution of two independent uniforms averaged). The right-end count has precisely the same distribution after reversal and exchanging the two roles. The two halves of the wiring are disjoint, so couple each half to its own infinite independent stream. Truncation changes the corresponding normalized count by at most 2^(1-l) or 2^(1-r) (a missing color). The deterministic endpoint factorization proves, for a balanced split, that the normalized cycle count C/2^m converges in distribution and in every fixed moment to F F' where F' is independent with the same law. In fact this is a coupling with deterministic absolute error O(2^(-floor(m/2))). The probability mass at zero in the LIMIT law is 7/16, the rest supported on (0,1]. This is not a claim about the exact probability of zero at finite m.

For every integer k>=1,
  E F^k = [2/(k+1)+(2^(k+2)-2)/((k+1)(k+2))]/(4*2^k).
Integrate (u+v)^k over the unit square for the second term. The limiting k-th moment of C/2^m is the square of that expression. In particular the limiting mean is 1/16; the second moment is (11/96)^2=121/9216, and the variance tends to 85/9216. At finite m>=1 the exact mean is (2^m+2)/16 (unnormalized): each of the 2^m-2 nonempty color pairs passes four independent arc tests; one empty-color partition passes two tests, the other is forbidden. This provides an independent check of the limit.

## Sharp capacity order, not just an upper bound
Let C_max(m) be the maximum over every possible apex wiring with this transitive deletion. Then
  2^m - C_max(m) = Theta(2^(m/2)).
For a lower bound on C_max, let both apices beat the first floor(m/2) sites and lose to all others. Every partition both colors on both sides passes; hence C_max >= (2^l-2)(2^r-2), giving loss O(2^(m/2)).
For the converse let L be the maximal prefix where both apices beat every site and R the maximal suffix where both lose to every site. If either covers the entire chain, C=0. Otherwise L+R<=m. At site L+1 one apex loses, so prescribe its corresponding entry color there and the opposite color at all earlier sites. Every such partition fails its entry and comprises exactly 2^(m-L-1) partitions. Dually the first site just before the suffix yields 2^(m-R-1) failures of an exit. Therefore 2^m-C >= max(2^(m-L-1),2^(m-R-1)) >= 2^(m-floor(m/2)-1). Together these bounds give the sharp defect scale. For large m the optimal boards necessarily have feedback number two (cycle counts exceed one), and the optimum normalized capacity tends to one. This is the difference between an endpoint code of binary-width m-2 and the full class; exact maximizers and the exact least realization order of each integer remain open.

## Exact controls, replay
For all 4^m wire masks through m=7, evaluated all 2^m partitions directly and independently counted P,Q on the half-chains; checked the endpoint inequality. Results:
[
  {
    "m": 2,
    "check": 16,
    "max": 1,
    "sum": 6,
    "sum2": 6,
    "maxresidual": 1,
    "mean": 0.09375,
    "second": 0.0234375
  },
  {
    "m": 3,
    "check": 64,
    "max": 3,
    "sum": 40,
    "sum2": 66,
    "maxresidual": 3,
    "mean": 0.078125,
    "second": 0.01611328125
  },
  {
    "m": 4,
    "check": 256,
    "max": 5,
    "sum": 288,
    "sum2": 854,
    "maxresidual": 4,
    "mean": 0.0703125,
    "second": 0.013031005859375
  },
  {
    "m": 5,
    "check": 1024,
    "max": 14,
    "sum": 2176,
    "sum2": 12896,
    "maxresidual": 7,
    "mean": 0.06640625,
    "second": 0.012298583984375
  },
  {
    "m": 6,
    "check": 4096,
    "max": 37,
    "sum": 16896,
    "sum2": 207264,
    "maxresidual": 11,
    "mean": 0.064453125,
    "second": 0.012353897094726562
  },
  {
    "m": 7,
    "check": 16384,
    "max": 86,
    "sum": 133120,
    "sum2": 3375872,
    "maxresidual": 20,
    "mean": 0.0634765625,
    "second": 0.012576103210449219
  }
]

Algorithm: enumerate masks x,y respectively marking a,b outgoing to chain. For subset A, B=full xor A. If A empty add one iff y has min(B) and x lacks max(B). Else if B nonempty add one iff x has min(A), y lacks max(A), y has min(B), x lacks max(B). For P enumerate both nonempty color masks in the left interval and test just minima. For Q enumerate both colors in the right interval and test just maxima. Compare all integer counts and exact first moment.

Scope: uniform marked two-apex wiring, not uniform all tournaments or anonymous score class. A fixed scale separator between first and last contacts is sufficient here; it is not a claim that a fixed epsilon resolves analytic lattice discrepancies or ordinary Collatz.
