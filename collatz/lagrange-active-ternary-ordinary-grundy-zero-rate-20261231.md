# Alternating zero indicator: a uniform growing core on the physical Grundy tree

Continue the [binary observer proof](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd) for ordinary first arrivals to 1. Let Z_p be the number of starts of length p whose zero marker is 101010… in reverse order, starting with the mark on 1. Then for explicit constants independent of p,

    Z_p ≥ .293103462 · 1.332790174^floor((p−2)/2),   p≥2,
    Z_p = O(1.334026105^(p/2)).

Both are elementary integer certificates. With [Plasma's weighted inverse blocks](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L449-L468), the previous all-mask upper bound sharpens the second to (4/3)^(p/2) 2^o(p). Thus

    1.1544653195 < liminf Z_p^(1/p) ≤ limsup Z_p^(1/p) ≤ √(4/3) = 1.1547005383… .

## Exact active coordinate

After two doublings one is at 4. At a zero-labelled even y, two more ordinary letters preserving the mask are EE (4y) and, when allowed, OE (2(y−1)/3). Indeed the nonzero label between two zeros can be 1 or 2, and the final zero must be even. A site y not 1 mod 3 cannot take OE and stays inactive under EE forever. At an active site write y=1+3z. The active transition is

    EE: z→4z+1;    OE: z→(2z−1)/3 only for z≡2 mod 3.

For the second rule, the intermediate value (y−1)/3=z is odd. Since y is even and at least 4, an active OE has z≥5 (z≡2 mod 3), so there is no forbidden visit to 1. Both child sites are again even and at least 4. This is a literal tree from z=1: at a fixed level the end integer determines its whole forward path. At most one sterile child leaves each active site per pair. Each then has just one continuation per later pair. If A_n counts active sites after n pairs from 4, for p=2+2n or 3+2n we have A_n≤Z_p≤2(A_n+Σ_{i<n}A_i). This explains why it is enough to certify the active rate.

## Finite proof

Use z mod m=3^12. EE is deterministic at that precision. When OE is active the three possible new residues over the next trit differ by m/3. For any positive vector V on the residue states, the min and max operators in the replay bracket the sum of V over the actual active children, with no probabilistic assumption. The minimum test gives a vector V of maximum 10^9, minimum 293103462 with every child sum ≥1.332790174 V. The maximum test gives a different V of maximum 10^9, minimum 283739787, with every child sum ≤1.334026105 V. Iterating the comparisons proves the bounds. The one extra unpaired letter can always be E.

```python
import numpy as np
def rate(d,take):
 m=3**d
 a=np.arange(m,dtype=np.int64)
 J=(4*a+1)%m
 R=((2*a-1)//3)%m
 V=np.full(m,10**9,dtype=np.int64)
 def row(V):
  return V[J]+(a%3==2)*take(np.stack([V[(R+k*m//3)%m] for k in range(3)]),axis=0)
 for t in range(65):
  Z=row(V)
  V=(Z*10**9+Z.max()-1)//Z.max()
 Z=row(V)
 print(d,V.min(),int(V.sum()%1000000007),int(min(Z*10**9//V)),int(max((Z*10**9+V-1)//V)))
for d in (6,9,11,12):
 for f in (np.min,np.max):rate(d,f)
```

At d=12 the min-vector checksum modulo 1000000007 is 708116886, the max-vector checksum 956406550. The final two columns printed are floor(10^9 min Z/V) and ceil(10^9 max Z/V). The largest scaled numerator is at most 2·10^18+10^9, inside signed int64. The 65 generation rounds are not a convergence assumption.

## Why 4/3 occurs, and the remaining limit

On unrestricted 3-adic z, summing the children's f-values has Haar mean (4/3) times that of f. The first map permutes the whole ring; the second has domain one trit and maps that cylinder uniformly onto the whole ring. Thus the average active generation size is exactly (4/3)^n. Every finite test of these n transitions can be lifted to positive odd z, but this does not put that mean at the fixed initial z=1.

The arithmetic reason to separate the root from the average is visible also in [Plasma's interior-trit result](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L3996-L4034): a conditional error averaged over prefixes is not the error at an individual prefix. The present min comparison pays for **all** prefixes. A proof that its rate approaches 4/3 would remove the remaining gap.
