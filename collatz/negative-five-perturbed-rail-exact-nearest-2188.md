# Negative-five perturbed rail with exact nearest gap 2188 at every sufficiently long ballot clock

A finite-boundary extension of the [five-zero nearest-gap thirteen theorem](https://github.com/eliottcassidy2000/each-problem/commit/5f0174a9a1b157b9770efc2bde5c932be6670b3f). Let

s=000110100011000000,  v=100101011011101111

be two length-18 suffixes. For every r≥300, take an ordinary positive source whose shortcut parity word is w=(110)^r s. Then the nearest smaller positive equal-clock, equal-odd-count rival is exactly x−2188. Every positive source in this residue class is above its own starting height at every nonempty prefix through the meeting: the first 3r steps have multiplier≥1 on all completed blocks, and the suffix multiplier is at least 2^(−18) so the minimum there is ≥(9/8)^r/2^18>1.

## Literal endpoint identity

At the negative cycle prefix the ghost of x is −5. For a putative displacement δ, the ghost of y=x−δ starts at magnitude 5+δ under the minus shortcut F(m)=m/2 when even, (3m−1)/2 when odd. At time 3r write its magnitude M and odd deficit d=2r−k'. If the two full clock words meet, the tail t of the rival must have k_t=k_s+d odd letters and satisfy

M·3^k_t−C(t)=5·3^k_s−C(s).

This condition is sufficient too: the two affine maps then agree after translating the start by δ, and the exact dyadic parity class of the rival is the translated source class. The tail on the negative ghost is evaluated formally; only the initial 3r steps of each ghost are actual negative dynamics.

For s above, (k_s,C(s))=(5,6776), so the common signed target numerator is −5561. For v, (k_v,C(v))=(12,5319971); with M=10, d=7 this is 10·3^12−5319971=−5561. The negative ghost of gap 2188 starts at m=2193 and reaches the magnitude-7 cycle point after 59 shortcut steps with 32 odd steps. At step60 it is at 10 with 33 odds, hence deficit 40−33=7. That pair (10,7) is fixed after every further three-step cycle. Thus the exact rival exists for every r≥20, and in particular every r≥300.

## Certify nearest gap, not just a large possible displacement

The following is a finite replay of all smaller gaps, accounting for every r≥300 by the exact finite cycles. It is not a finite scan of positive starting integers or of all r. All magnitudes m=6,...,2193 enter one of the three specified negative-magnitude cycles by step103 in this reproducible range. The 1-cycle contributes one odd every step, so its deficit decreases by one per three-step block. The eleven-cycle contributes seven odds and increases the deficit by one over every 33-step interval; checking eleven residue phases bounds all later r. The 5-cycle has constant deficit and phase at each 3r. Read all 2^18 possible rival suffix words on the relevant three phase magnitudes.

```python
from itertools import product
B=18; ks=5; N=-5561
def const(w):
    C=k=0
    for i,b in enumerate(w):
        if b:C=3*C+2**i;k+=1
    return k,C
allowed=set()
for w in product((0,1),repeat=B):
    k,C=const(w)
    for M in [5,7,10]:
        if M*3**k-C==N:allowed.add((M,k-ks))
assert allowed=={(5,-2),(7,-1),(5,0),(10,7)}
cycle17={17,25,37,55,82,41,61,91,136,68,34}
eligible=[]
for m in range(6,2194):
    x=m;k=0
    for i in range(931):
        if 900<=i<=930 and i%3==0:
            d=2*i//3-k
            if x==1:assert d < -ks
            elif x in cycle17:assert d > B-ks
            else:
                assert x in [5,7,10]
                if i==900 and (x,d) in allowed:
                    eligible.append((m,x,d))
        odd=x%2;k+=odd
        x=(3*x-1)//2 if odd else x//2
assert eligible==[(2193,10,7)]
```

At r≥300, the 1-cycle and eleven-cycle cannot have odd deficit consistent with a length-18 tail (the replay gives max −264 and min 26 respectively over all tested phases). Every m below 2193 in the 5-cycle basin either has wrong phase/deficit or no suffix with the exact required integer numerator. The witness is therefore the nearest, not merely a competitor with displacement 2188. All positive x on the source cylinder are enormous (x≥8^r−5), so the rival is positive. No assumption that all negative integers converge to known cycles is used; only the listed finite magnitude bank is checked.

This advances the finite nearest-gap question from 13 to 2188 on entire infinite rising families. Unboundedness would need arbitrarily long suffixes with provably growing minima; the bounded table here does not show that. Ordinary Collatz still remains open.
