# All expanding inverse roots: the lower exponent 0.490 and a no-overshoot count

Opposite inequality to [the upper 0.499 certificate](https://github.com/eliottcassidy2000/each-problem/commit/c519dd181aa251b83e31a59ae5685497180a7bbe), using the [first-crossing method](https://github.com/eliottcassidy2000/each-problem/commit/79c5738d900c7301cc423316ab6272eee8b72fd8). No imported asymptotic theorem. For all positive 3-units u≥5 and X>u, among distinct actual odd-inverse descendants using only fertile gaps k≥2, including the root, we have

    0.048 (X/u)^0.490 ≤ # {v≤X} ≤ 5556 (X/u)^0.499 .

The lower bound needs only k=2,…,61. The upper allows all k≥2. Neither is an estimate on the unrestricted inverse tree.

## Finite verification

Use the same six-step rail recursion as for the upper estimate but start at zero, round downward and minimize over lifts. For fixed s=49/100 put M=3^13. At each of the 3,188,646 units y mod 3M, sum (3/2^k)^s V(x_k) over k=2,…,61 for which x_k=(2^k y−1)/3 is an integer unit, using V modulo M. The result is ≥1.0013866 V(y). Indeed after the ten updates starting at zero the lower sum includes exactly those sixty positions: increasing k by six replaces y by 64y and multiplies the weight by 2^(−6s). Each rounded entry stays a lower bound. Vector generation may round in any direction; only the final row comparison matters.

```python
import numpy as np
l=13; a=49; b=100
Q=10**9; P=10**8; M=3**l
def lower(N,h):
 lo,hi=0,Q
 while lo+1<hi:
  m=(lo+hi)//2
  if (m**b<<h*a)>=N**a*Q**b:hi=m
  else:lo=m
 return lo
W=[lower(3,k) for k in range(2,8)]
t=lower(1,6)
y=np.arange(1,3*M,dtype=np.int64); y=y[y%3!=0]
n=len(y)//3
I=(64*y%(3*M))*2//3
def maps(k):
 z=(y*2**k-1)%(3*M)
 return np.where(((z%3)==0)&((z%9)!=0), (z//3)*2//3,n)
J=[maps(k) for k in range(2,8)]
V=np.full(n+1,P,dtype=np.int64);V[-1]=0
assert 4*t<Q and sum(W)+4*t<4*Q
def row(V):
 D=sum(w*V[j] for w,j in zip(W,J))
 A=np.zeros(len(y),dtype=np.int64)
 for _ in range(10):A=(D+t*A[I])//Q
 return A.reshape(3,n).min(axis=0)
for i in range(42):
 Z=row(V)
 V[:-1]=(Z*P+Z.max()-1)//Z.max()
Z=row(V)
print(W,t,n,min(V[:-1]),max(Z),sum(map(int,V))%1000000007)
print(int(((Z*Q)//V[:-1]).min()))
assert (Z*10**7>=10013866*V[:-1]).all()
```

Here the code uses array products no larger than 4·10^17+10^9 before the final comparison (and a smaller bound in that comparison). The vector on 1,062,882 units has minimum 8406742, maximum 10^8, checksum 622241463. The floor of 10^9 times the minimum rounded row ratio is 1001386600. At depth twelve a separate trial at the same exponent did not certify the inequality.

## Crossing and removing the last overshoot

At each node normalize these exact sixty-position weights to probabilities. Each path ending at v has mass at most (u/v)^s V(v)/V(u), by telescoping and x_k(y)<2^k y/3. Growth per gap is at least 19/15, so every ray crosses X. Each crossing vertex in [X,2^61 X/3) has mass ≤ (10^8/8406742)(u/X)^s.

For an actual count below X, group crossings by their immediate parents y<X. Let k₀ be the first crossing gap at such a parent with a crossing child. Then 2^k₀ y/3 > X. Within each six consecutive exponents exactly two residues are fertile, and they are separated by at least two positions because their parity agrees. Thus summing the individual path bounds, keeping the final nominal gap factor before replacing by actual height, the total mass charged to y is at most

    (10^8/8406742)(u/X)^s (1+2^(−2s))/(1−2^(−6s)).

The correction factor is <7/4: 2^(−2s)<0.5071 and 2^(−6s)<0.1304 by integer powering. The reciprocated constant therefore exceeds 0.048. All charged parents are distinct integers by strict growth and deterministic forward recovery, and total crossing mass is one. This pays for the last overshoot without losing a factor exponential in the largest permitted gap.
