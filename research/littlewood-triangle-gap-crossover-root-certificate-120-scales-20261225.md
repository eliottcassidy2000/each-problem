# The triangle-gap parity sign reverses: exact all-height root certificate for 120 scales

Transfer 585/5413, index321, [Kind-Pasteur S111b](https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd) is a session receipt; the underlying gap thread is [S110g](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c). Continue [transfer 584](https://github.com/eliottcassidy2000/each-problem/commit/a22f11908fd8b7180921f1febf842d59a32a7da4).

The asymptotic parity sign of the scaled triangle-gap moment is NOT the sign at every admissible order. First reversal: scale d=9, n=165. It has negative difference rather than the eventual positive sign. At d<=8 the parity sign is correct for ALL admissible n. At d=9..34 one real crossover occurs, at d=35..61 two, at d=62..87 three, at d=88..113 four, at d=114..120 five. These are exact *all-height* certificates for each of the first 120 scales using 297 disjoint unit-interval root isolations, not a height-bound scan or an extrapolation to larger scales.

## Integer crossover polynomial

Take the populations from transfer 584, m=8d+4, triangle target n=3N, N>=6d+1 (actual n>=18d+3). Write t=N-6d-1>=0, J=2d-2, s0=6d+1. For the leading degree-m uncolored deck, the triangle restriction is v^(2d+3) S_(2d-1)(u,v)^2, with S_j=[x^j](1+ux+vx²)^(-1). Define signed coefficients
v_j=(-1)^j sum_{i+k=j,0<=i,k<=d-1} binom(2d-1-i,i)binom(2d-1-k,k).
Then the coefficient at s=s0-j runs is v_j. By the exact triangle placement identity,

Delta_m=(1/3) sum_{j=0}^J v_j 6^(s0-j) (N)_(s0-j)/(n)_(m+s0-j).

Here falling factorials are denoted (a)_r. Divide by the positive j=0 placement weight 6^s0 (N)_s0/(n)_(m+s0). The ratio for a term j is 6^-j (A)^{rise}_j/(B)^{rise}_j, where A=4d-1+3t, B=1+t. Multiply by the strictly positive 6^J (B)^{rise}_J. The sign of Delta_m for every admissible order is precisely the sign of the integer polynomial

C_d(t)=sum_{j=0}^J v_j 6^(J-j) prod_{k=0}^{j-1}(4d-1+3t+k) prod_{k=j}^{J-1}(1+t+k).

At odd d it has degree J and leading coefficient 3^J; at even d the coefficient of t^J vanishes and the degree J-1 leading coefficient is -2d²3^(J-1), also following from the previous asymptotic after undoing the positive scale factor. Thus the eventual sign is (-1)^(d+1), but this polynomial retains all finite-height placement effects.

## A finite certificate for all admissible heights for 120 scales

For each d expand C_d exactly in integers, ignore zero coefficients and count sign variations in ascending degree (same as descending). Descartes' rule bounds the number of positive roots with multiplicity by this number. Starting at t=0, evaluate consecutive integer t until that many sign crossings have been found. Each crossing from t-1 to t proves a distinct positive real root strictly inside (t-1,t), since all tested endpoint values are nonzero. Once the number equals the Descartes bound, no positive root remains elsewhere, including beyond the scan. Every found root is simple. Thus the following table determines every integer sign for the certified scales without an upper order limit: the initial sign is (-1)^(d+1+number of crossings); reverse sign at each listed integer t; n=18d+3+3t. No integer zeros at any admissible height for these 120 scales.

Examples:
* d=8: eventual negative at all n>=147.
* d=9: negative at n=165, positive for n>=168.
* d=10: positive at n=183,186, negative for n>=189.
* d=35: positive at t=0, negative t=1..66, positive t>=67.
* d=120: positive at t=0..7, negative 8..47, positive 48..108, negative 109..224, positive 225..607, negative thereafter.

Complete certificate (integer crossings):
```
1: -
2: -
3: -
4: -
5: -
6: -
7: -
8: -
9: 1
10: 2
11: 3
12: 4
13: 6
14: 8
15: 9
16: 11
17: 13
18: 15
19: 18
20: 20
21: 23
22: 25
23: 28
24: 31
25: 33
26: 36
27: 39
28: 43
29: 46
30: 49
31: 53
32: 56
33: 60
34: 63
35: 1,67
36: 2,71
37: 3,75
38: 4,79
39: 5,83
40: 7,87
41: 8,91
42: 10,96
43: 11,100
44: 12,104
45: 14,109
46: 16,113
47: 17,118
48: 19,123
49: 20,127
50: 22,132
51: 24,137
52: 26,142
53: 28,147
54: 30,152
55: 31,157
56: 33,163
57: 35,168
58: 37,173
59: 40,179
60: 42,184
61: 44,190
62: 2,46,195
63: 3,48,201
64: 4,50,207
65: 5,53,212
66: 6,55,218
67: 8,57,224
68: 9,60,230
69: 10,62,236
70: 12,65,242
71: 13,67,248
72: 14,70,254
73: 16,72,260
74: 17,75,267
75: 19,77,273
76: 20,80,279
77: 22,83,286
78: 23,85,292
79: 25,88,299
80: 27,91,305
81: 28,94,312
82: 30,97,319
83: 32,99,326
84: 33,102,332
85: 35,105,339
86: 37,108,346
87: 38,111,353
88: 1,40,114,360
89: 3,42,117,367
90: 4,44,120,374
91: 5,46,123,381
92: 6,48,126,388
93: 7,50,130,396
94: 9,52,133,403
95: 10,53,136,410
96: 11,55,139,418
97: 13,57,142,425
98: 14,59,146,433
99: 15,61,149,440
100: 17,64,152,448
101: 18,66,156,455
102: 19,68,159,463
103: 21,70,163,471
104: 22,72,166,478
105: 24,74,170,486
106: 25,76,173,494
107: 27,79,177,502
108: 28,81,180,510
109: 30,83,184,518
110: 31,85,187,526
111: 33,88,191,534
112: 34,90,195,542
113: 36,92,198,550
114: 1,38,95,202,558
115: 2,39,97,206,567
116: 4,41,99,210,575
117: 5,43,102,213,583
118: 6,44,104,217,591
119: 7,46,107,221,600
120: 8,48,109,225,608
```

## Exact replay

The following code forms each polynomial in ascending powers, verifies the leading coefficient and signs and isolates all its positive roots using only integer arithmetic. It prints the crossover table. The executed equivalent JS integer replay certifies 120 scales, 297 roots, maximal last crossing 608. A failure to get all variations would *not* establish an all-height result; in this bank every one is attained.

```python
from math import comb
def lin(p,a,b):
    q=[0]*(len(p)+1)
    for i,v in enumerate(p):
        q[i]+=a*v
        q[i+1]+=b*v
    return q
def sign(v):
    return (v>0)-(v<0)
def calc(d):
    J=2*d-2
    v=[0]*(J+1)
    for i in range(d):
        for k in range(d):
            v[i+k]+=(-1)**(i+k)*comb(2*d-1-i,i)*comb(2*d-1-k,k)
    pol=[0]*(J+1)
    for j in range(J+1):
        p=[v[j]*6**(J-j)]
        for k in range(j): p=lin(p,4*d-1+k,3)
        for k in range(j,J): p=lin(p,1+k,1)
        for i,a in enumerate(p): pol[i]+=a
    assert (pol[-1]==3**J if d%2 else pol[-1]==0 and pol[-2]==-2*d*d*3**(J-1))
    signs=[sign(v) for v in pol if v]
    changes=sum(a!=b for a,b in zip(signs,signs[1:]))
    prev=sign(pol[0]); assert prev
    hits=[]
    for t in range(1,3001):
        if len(hits)==changes: break
        val=0
        for a in reversed(pol): val=val*t+a
        sg=sign(val); assert sg
        if sg!=prev: hits.append(t); prev=sg
    assert len(hits)==changes
    assert prev==(-1)**(d+1)
    return hits
for d in range(1,121):
    print(d,calc(d))
```

The onset scales 9,35,62,88,114 are suggestively spaced by 26 or 27. Largest crossover grows from 63 at d=34 to 608 at d=120, roughly quadratic. These are observations, NOT a proved asymptotic or a claim that the empirical sign-change pattern continues. A useful next goal is a uniform root law for C_d, perhaps by the exact rising-factor multiplier acting on a squared second-order recurrence polynomial.

## Archive connections

* [GMC positive-cone polynomial Descartes check](https://github.com/eliottcassidy2000/math/blob/11ed882273006ccd053bec7d5491cbd89977ce54/04-computation/gmc_positive_cone_moment3_transverse_boundary_thm2846.py): a finite coefficient sign certificate bounds unseen positive roots.
* [Gamma positive-cone exit portal](https://github.com/eliottcassidy2000/math/blob/11ed882273006ccd053bec7d5491cbd89977ce54/01-canon/theorems/THM-2869-gamma-positive-cone-y-zero-exit-portal.md): keeps root geometry separate from the inferred transverse boundary; our crossover is a literal positive root, not a fit to moments.
* [Nonconsecutive cubic null endpoint holonomy sign reversal](https://github.com/eliottcassidy2000/math/blob/11ed882273006ccd053bec7d5491cbd89977ce54/01-canon/theorems/THM-2910-nonconsecutive-cubic-null-endpoint-holonomy-sign-reversal.md): concrete sign reversals can defeat a presumed uniform asymptotic even when the underlying coefficient algebra is exact.

Peer [split/inert norm collision law](https://github.com/eliottcassidy2000/each-problem/commit/132e5d27f8326a46adec67f4df4723b7079ed5e3) separates equal full second-moment towers from the first higher residual; here multiple sign reversals are visible only in the degree-(8d+4) moment. This is a restricted family sign theorem, not a universal mixture-identification or Hamilton-count attainment theorem.
