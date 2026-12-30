# Transfer 982 / death-star S99: every scaled one-hole progression plus one tail

2026-12-30. Scoped constructive Lonely Runner theorem, not unrestricted LRC.

## Historical source and correction

Personally read [S99](https://github.com/eliottcassidy2000/math/commit/342d52cdc884d97875d64f949acfcfd12159b1c9) (HYP-8876, 2026-07-21) and the frozen snapshot's full [THM-2057](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2057-scaled-zeta-core-one-tail-closure.md), [THM-2059](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2059-crt-fiber-product-phase-packet.md), and [corrected S99 script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/scaled_cores_clocks_merge_deathstar_S99.py). MISTAKE-232 retracts the proposed exact Frobenius-to-additive-clock correspondence and the supposed Paley object at 14; only the prime Paley spectra at 7 and 13 survive. THM-2057 independently closes two rank-two planes, holes 12 and 13 at threshold 1/14. THM-2059 uses the actual CRT histogram dot product; zero rejects one clock, not the row. We extend the actual one-tail theorem, not the retracted analogy.

## The result

For any integers K>=6, 1<=j<=K-1, a,w>=1, put
```
C = {1,...,K-1} minus {j},     S = a C union {w}.
```
There is an explicitly given rational phase t with min_(v in S) ||v t|| >= 1/K. Thus **every hole position**, not just the two top holes, works for **every K>=6**, all scales and all tails; a genuine (K-1)-relative-speed instance when w is distinct. If Ka divides w, the margin can be made strict. Repeats impose no additional constraints. All cases use a fixed list of branch formulas (central unit, affine perturbation or one of two reflected phases), arithmetic and a bounded CRT lift; no height search.

### 1. General missing-clock lemma

If 2<=N<=K, no c in C divisible by N, and Na does not divide w, choose Q=Na, h=Q/gcd(w,Q)>=2 and u=w/gcd(w,Q). Pick a unit r modulo h with centered size >=h/K. If h<=K, r=1. If h>K, use the archived formula: r=(h-1)/2 for h odd, h/2-1 for h=0 mod 4, h/2-2 for h=2 mod 4. These are indeed units; the first possible h>K are odd >=7, multiples of 4 >=8, and h=2 mod 4 >=10. Each chosen r lies between h/K and h/2 since K>=6. Solve uk_0=r mod h. Among k=k_0+ht choose one coprime to N by avoiding one residue for each prime dividing N but not h (or examine t=0,...,N-1). Then t_phase=k/(Na) certifies the core at >=1/N and the tail at >=1/K.

K is always missing. This handles w not divisible by Ka. Otherwise write w/a=W=Km, m>=1, and solve in the unscaled coordinate x=at.

### 2. High hole (2j>K-1)

j is also missing. If ja does not divide w, apply the lemma with N=j. The core has strict margin >=1/j>1/K, so if only the tail binds exactly at 1/K, move a sufficiently small rational amount toward the center of its phase interval. More explicitly choose the sign which increases ||W x|| and epsilon=min((1/j-1/K)/(2B), (1/2-1/K)/(2W)), B=max C. The core remains strict and so does the tail.

If both clocks are killed, W is a multiple of Q=lcm(j,K)=jK/g with g=gcd(j,K). At x_0=1/j, all core distances >=1/j; W x_0 is integral. Set
```
x = 1/j + 1/[j(W+B)].
```
The tail distance is W/[j(W+B)] <=1/j<=1/2; the core distance is at least the same by the 1-Lipschitz property of distance to integers. This exceeds 1/K because
```
(K-j)W >= (K-j)jK/g >= jK > jB,
```
using g | K-j and B<=K-1. This closes the high-hole double-kill ray by a single uniform perturbation, without the separate 84m and 182m rational identities. Our margin need not beat those specialized witnesses.

### 3. Low hole (2j<=K-1)

Here j itself is not a missing clock (except no meaningful N=1); multiples of j remain in the core. A different construction places the *first surviving multiple* 2j on the safety boundary. For either sign s in {+1,-1}, the entire interval
```
x = s/j + epsilon,
L = 1/(2jK) <= epsilon <= U = (K-j)/[jK(K-1)]
```
is core-safe. For a nonmultiple c of j, its initial distance from an integer is >=1/j, while c epsilon <=1/j-1/K. For a surviving multiple c=lj, l>=2, c epsilon >=1/K and c epsilon <= (K-j)/(jK) <=1-1/K, so no wrap ruins it. For j=1 the nonmultiple condition is vacuous, and this is just [1/(2K),1/K] modulo one. In all cases the interior has strict core margin, since U>L.

At the two left-end phases the tail values modulo 1 are
```
W (s/j + L) = m(2sK+1)/(2j).
```
If either is nonintegral it has centered distance at least 1/(2j)>1/K. This gives a witness immediately. For strict margin move right by
```
delta = min((U-L)/2, (||W(s/j+L)||-1/K)/(2W)).
```
Both inequalities remain strict. On the other hand if both tail values are integral, 2j divides m(2K+1) and m(1-2K); the two multiplying odd numbers are coprime, so **2j divides m**. In that branch
```
W(U-L)=m(K-2j+1)/[2j(K-1)] >= 2/(K-1) > 2/K.
```
Choose x=1/j+L+2/(KW). This is inside the core's strict interval, while the tail has distance 2/K>1/K (K>=6). Finally t=x/a. This closes every remaining parameter. The reflected pair is essential to this short divisibility proof: it removes a potential common divisor with 2K+1 without assuming primitive tail speed. The low-hole proof uses 2j rather than the absent-clock j, a genuinely different certificate.

The result gives, for example, all thirteen one-hole planes at 14 runners, including the troublesome low central holes 2,4,6 with common divisors. It does not classify arbitrary two-hole/two-tail rows, and it does not prove LRC in general. For low-hole branches we obtain an explicit threshold interval; using more than one tail reopens the simultaneous phase-obligation problem.

## Integer replay

Python 3 exact fractions, modular distance via integer residues; run at K=6..64, every hole, scales 1,2,3,7, tails 1..80 plus genuine killed-clock and rare dual-reflection cases up to m=1001 (with repetition in the test list). 730,184 rows checked. Branch totals (K-clock, j-clock, both high, low reflected nonzero, low both zero) = 636807,21417,26005,35182,10773. Strict inequalities checked on last three branches. The j-clock strict perturbation is proved above; the replay checks its original weak witness.

```python
from fractions import Fraction as F
from math import gcd
def norm(x): return min(x%1,(-x)%1)
def clock(K,N,a,w):
    Q=N*a; g=gcd(w,Q); h=Q//g; c=w//g
    r=1 if h<=K else ((h-1)//2 if h%2 else h//2-(1 if h%4==0 else 2))
    assert gcd(r,h)==1 and K*min(r,h-r)>=h
    k0=(r*pow(c,-1,h))%h
    k=next(k0+h*t for t in range(N) if gcd(k0+h*t,N)==1)
    return F(k,Q)
def witness(K,j,a,w):
    C=[c for c in range(1,K) if c!=j]; B=max(C)
    if w%(K*a): return clock(K,K,a,w),0,False
    W=w//a; m=W//K
    if 2*j>K-1:
        if w%(j*a): return clock(K,j,a,w),1,False
        return (F(1,j)+F(1,j*(W+B)))/a,2,True
    lo=F(1,2*j*K); hi=F(K-j,j*K*(K-1))
    for s in [1,-1]:
        x=F(s,j)+lo; d=norm(W*x)
        if d:
            assert d>F(1,K)
            delta=min((hi-lo)/2,(d-F(1,K))/(2*W))
            return (x+delta)/a,3,True
    assert m%(2*j)==0
    return (F(1,j)+lo+F(2,K*W))/a,4,True
counts=[0]*5
for K in range(6,65):
    for j in range(1,K):
        for a in [1,2,3,7]:
            for w in [*range(1,81),*(K*a*m for m in [1,2,3,5,2*j,4*j,1001]),
                      *(j*K*a*m//gcd(j,K) for m in [1,2,5,37])]:
                t,b,strict=witness(K,j,a,w)
                num,den=t.numerator,t.denominator
                L=min(min((v*num)%den,(-v*num)%den) for v in
                      [a*c for c in range(1,K) if c!=j]+[w])
                assert (K*L>den if strict else K*L>=den)
                counts[b]+=1
assert counts==[636807,21417,26005,35182,10773]
```

## Three independent archive lenses and peer connection

- [One missing Pascal cell, antipodal budget threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gilbreath-one-hole-apex-all-budget-antipodal-threshold.md): the named removed cell changes the extremal certificate only in a particular tier. Here the hole changes the type precisely across 2j=K; this is a literal clock inequality, not a prime-gap theorem.
- [One-tail Chan–Pak sevenfold partners](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/weil-chan-pak-one-tail-exact-sevenfold-partners.md): a fixed prefix's dyadic valuation forbids certain multiplicative ratios, but switching prefix restores possibilities. Here a single reflected phase can leave an odd factor of 2K+1 in the residual, while the opposite reflection makes the joint gcd exactly 1. No Chan–Pak reduction.
- [AP honeycomb odd missing-link / even two-gap census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kaczynski_honeycomb_arithmetic_progression_mixed_optimal_switch_census_20261211.md): named boundary links, not the total deficit, control the construction; here the retained first multiple 2j forces the low-hole interval.

Peer [98/27 two-lane exact block clock](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9) achieves a uniform asymptotic lower tariff by a literal shifted pairing and exact parities, rather than an unsplit interval argument. Our low-hole construction likewise keeps the two named signed lifts instead of treating their masses as independent. Next test: for two tails, what is the exact simultaneous obstruction to using the two reflected interval families? The two-tail extension is not implied by this proof.
