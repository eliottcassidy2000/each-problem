# S74: exact distinct-sector cumulant sign ladder, not an octonion associator

Source [S74](https://github.com/eliottcassidy2000/math/commit/d1afdbb42dc0c618127c271757176741c3bbb013) proposes a universal odd obstruction and rejects literal Fano-line associator. Here we give an exact all-depth cumulant classification on the physical independent base-seven ladder, with a symmetry obstruction to literal Fano assignment. This also separates circle, moment positivity and covariance behavior studied in [S73b](https://github.com/eliottcassidy2000/each-problem/commit/37ff7c5e9bbbdbf91216f17b5e754ff1fb0b5c6d) and [S73d](https://github.com/eliottcassidy2000/each-problem/commit/18b44725c95e87ab84775a014eb57764ecb636c8).

## Literal Fano obstruction

The third mixed cumulant is symmetric in its arguments; the octonion associator is alternating in its imaginary unit inputs and vanishes on associative triples. Neither agreement of some numerical averages nor a named odd operation yields an alternating map. On actual anchored sectors, phase reflection t→1-t sends each inner sector s to 6-s, except observer 0 is fixed separately only for observer: **careful**: physical reflection of nonanchor residues is s→6-s (NOT s→7-s), and sector 0 maps to sector6 for moving runners; anchored X0 is always 0. Consequently no unconditional physical Fano reflection invariance may be inferred. In the independent base-seven family, however, every permutation of the six nonanchor labels is exactly measure preserving: simply permute digit values while fixing zero. All named triples of distinct nonanchor sectors have identical mixed cumulants, including Fano-line/nonline triples. Their value is nonzero at every positive depth, as shown below. Thus this physical family gives a literal counterexample to the octonion/Fano map, not just a close ratio in an AP sample.

## Exact count of sign changes, orders two through six

Let X_i indicate that sector i has not yet appeared in d independently uniform base-seven digits; i=1,...,6. For any r distinct sectors, joint empty probability for a named j-subset is ((7-j)/7)^d. The mixed cumulant is the standard set-partition expansion:
```
K_r(d)=sum_{pi partition of [r]} (-1)^(|pi|-1)(|pi|-1)! product_{B in pi} ((7-|B|)/7)^d.
```
Thus K_r(d)=7^(-rd) sum_b c_b b^d. For block sizes lambda_1,...,lambda_l, base b=7^(r-l) product(7-lambda_i), multiplicity r!/(product lambda_i! product_j m_j!), coefficient multiplied by (-1)^(l-1)(l-1)!. This yields the following exact integer exponential polynomials with decreasing bases, their complete sign change list (each pair is starting depth and sign), and the first depth where the leading term exceeds the total absolute tail:
```json
[
 {
  "r": 2,
  "terms": [
   [
    "36",
    "-1"
   ],
   [
    "35",
    "1"
   ]
  ],
  "seq": [
   [
    1,
    -1
   ]
  ],
  "tail": 1
 },
 {
  "r": 3,
  "terms": [
   [
    "216",
    "2"
   ],
   [
    "210",
    "-3"
   ],
   [
    "196",
    "1"
   ]
  ],
  "seq": [
   [
    1,
    -1
   ],
   [
    5,
    1
   ]
  ],
  "tail": 18
 },
 {
  "r": 4,
  "terms": [
   [
    "1296",
    "-6"
   ],
   [
    "1260",
    "12"
   ],
   [
    "1225",
    "-3"
   ],
   [
    "1176",
    "-4"
   ],
   [
    "1029",
    "1"
   ]
  ],
  "seq": [
   [
    1,
    -1
   ],
   [
    3,
    1
   ],
   [
    8,
    -1
   ]
  ],
  "tail": 30
 },
 {
  "r": 5,
  "terms": [
   [
    "7776",
    "24"
   ],
   [
    "7560",
    "-60"
   ],
   [
    "7350",
    "30"
   ],
   [
    "7056",
    "20"
   ],
   [
    "6860",
    "-10"
   ],
   [
    "6174",
    "-5"
   ],
   [
    "4802",
    "1"
   ]
  ],
  "seq": [
   [
    1,
    -1
   ],
   [
    2,
    1
   ],
   [
    5,
    -1
   ],
   [
    10,
    1
   ]
  ],
  "tail": 39
 },
 {
  "r": 6,
  "terms": [
   [
    "46656",
    "-120"
   ],
   [
    "45360",
    "360"
   ],
   [
    "44100",
    "-270"
   ],
   [
    "42875",
    "30"
   ],
   [
    "42336",
    "-120"
   ],
   [
    "41160",
    "120"
   ],
   [
    "38416",
    "-10"
   ],
   [
    "37044",
    "30"
   ],
   [
    "36015",
    "-15"
   ],
   [
    "28812",
    "-6"
   ],
   [
    "16807",
    "1"
   ]
  ],
  "seq": [
   [
    1,
    -1
   ],
   [
    2,
    1
   ],
   [
    3,
    -1
   ],
   [
    6,
    1
   ],
   [
    11,
    -1
   ]
  ],
  "tail": 47
 }
]
```
In particular r=3 is negative through d=4, positive from d=5. r=4 changes at 3 and 8; r=5 at 2,5,10; r=6 at 2,3,6,11. The counts of crossings are exactly r-2, and the eventual sign is (-1)^(r-1), not determined by a common critical rung. All are strictly negative at d=1. No zero for d>=1 within these orders.

Each largest base is 6^r with coefficient (-1)^(r-1)(r-1)!: splitting a non-singleton block of size s replaces (7-s)/7 by (6/7)^s, which is strictly larger for s>=2 (strict Bernoulli inequality). Once the absolute-tail certificate holds at depth D, division by 6^(r d) makes every remaining term decrease thereafter. The computed finite prefix and one dominating-tail inequality therefore prove the complete infinite sign sequences, not just samples. For example
```
K3(d)=[2*216^d-3*210^d+196^d]/343^d
     =(216/343)^d [2-3(35/36)^d+(49/54)^d].
```
The bracket's successive increment equals (1/12)(35/36)^d-(5/54)(49/54)^d. It is positive exactly when (15/14)^d>10/9, i.e. d>=2. Its values at d=4 and 5 have signs - and +. This analytic threshold explains the third-cumulant switch independently of any Fano structure.

Exact replay:
```python
from math import factorial as f
from collections import Counter,defaultdict
def P(n,k):
    if n==0:
        yield ()
    else:
        for i in range(1,min(n,k)+1):
            for p in P(n-i,i):yield (i,)+p
for r in range(2,7):
    c=defaultdict(int)
    for p in P(r,r):
        mult=f(r); prod=1; den=1
        for i in p:prod*=7-i;den*=f(i)
        for m in Counter(p).values():den*=f(m)
        c[7**(r-len(p))*prod]+=mult//den*(-1)**(len(p)-1)*f(len(p)-1)
    c=sorted(((b,v) for b,v in c.items() if v),reverse=True)
    b0,c0=c[0];d=1;seq=[];old=None
    while True:
        n=sum(v*b**d for b,v in c)
        s=(n>0)-(n<0)
        assert s!=0
        if s!=old:seq.append((d,s));old=s
        if abs(c0)*b0**d>sum(abs(v)*b**d for b,v in c[1:]):break
        d+=1
    print(r,c,seq,d)
```
The setting is an actual arithmetic family, not an abstract fully comonotone fixture. Covariance remains negative, moment positivity starts at 17, yet signed higher cumulants change at different exact finite depths and radial spread diverges. No universal single obstruction or LRC conclusion follows. The general r sign-count question would require changing the sector count to allow more distinct variables; no claim of a universal r-2 theorem for arbitrary sector counts.
