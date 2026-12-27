# Transfer 684 — Distinct-integer centered-survivor load and parity cut

Source [S78 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1600-L1630), [THM-1267](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/01-canon/theorems/THM-1267-centered-survivor-protrusion-law.md). Retain its hypotheses: six strict fast combs d=d1<d2<...<d6 cover a complete c-safe gap, c<d. The centered safe component S and endpoint-tail length ℓ satisfy
```
ℓ=max(0,1/2+7ρ/6−d/(2c)),
ρ=distance((c+d)(2k+1)/(2c), Z).
```
The five other closed combs have normalized slopes L_j=6d_j/(7d), one-body weighted envelope P(L_j), and common survivor contained in the one endpoint tail. The density there is 3/4 for the first sixth. THM-1241 as used in THM-1267 supplies d6/d>70/69, and the original consequence is 270d≤563c−1.

## 1. Do not pay five copies of the same one-body bound

For d≥276 let g=floor(d/69)+1 (at least 5). Define
```
C(d)=(7d/36) · [1/(d+1)+1/(d+2)+1/(d+3)+1/(d+4)+1/(d+g)].
```
This is exactly the maximum of the sum of the five *separate* envelope values under integer distinctness and d6/d>70/69. It need not be achievable by a common cover.

Proof. The first branch of the archived P is 1/(6L) on [6/7,68/63]. All other branches have maximum at most 55/288, including the BV tail bound 4/21 for L≥3. For d≥276 we have g≤d/69+1<d/55, so each of d+1,...,d+4,d+g lies in the first branch and has envelope value 7d/[36(d+j)]>55/288. Thus the four smallest ordinary integers and the smallest eligible separated integer attain the maximum: order imposes the separated highest slot and no larger ordinary slot increases its one-body envelope. This derives C(d) exactly from the literal speed labels instead of five identical scalar worst loads.

For 2≤d<276 an upper bound C(d) is obtained by enumerating d+1≤v≤floor(7d/2), using the exact 12 pieces of P(6v/(7d)); append five dummy slots of weight 4/21 for v beyond that band. They are all separated. Sort by weight, take five highest with ≥1 separated slot (if necessary replace the lowest by the highest separated one). This is a valid finite upper bank; the dummy tail is a bound, not an assertion of attainability. Every C(d) is at least 20/21 by the dummy construction or first-branch estimate.

Hence the residual weighted mass is at least 1−C(d). As C(d)≥20/21, the endpoint density converts it to
```
ℓ ≥ (4/3)(1−C(d)).
```
If ℓ≥1/6 the conclusion is immediate; otherwise the exact density is 3/4 throughout the allowed tail. No overlap credit has been used.

In particular at d≥276 the separated fifth term is strictly below 23/120, and ordinary slots give a strictly stronger inequality
```
ℓ > 11/270 + (7/27)Σ_{j=1}^4 j/(d+j)
  ≥ 11/270 + 70/[27(d+4)].
```
With ρ≤1/2 this gives d/c < 563/270−140/[27(d+4)], so
```
563c−270d > 1400c/(d+4) > 378000d/[563(d+4)] ≥ 372600/563.
```
The last quantity is 661.811..., proving the uniform integer improvement **270d≤563c−662** for d≥276. The limiting real ratio is unchanged.

## 2. The exact maximal centered error depends on a parity mark

Let n=2c/gcd(c+d,2c). After dividing by the gcd, multiplication by (c+d)/gcd(c+d,2c) is invertible modulo n. The odd arguments 2k+1 range over all residues if n is odd, and over exactly odd residues if n is even. Hence the maximum possible error is
```
ρmax = floor(n/2)/n        if n odd or n≡2 mod4,
       (n/2−1)/n            if n≡0 mod4.
```
Thus for every candidate (c,d), a necessary condition for a six-comb cover on **any** complete c-gap is
```
max(0,1/2+7ρmax/6−d/(2c)) ≥ (4/3)(1−C(d)).
```
It uses the exact named integer spacing and maximum center displacement together. For a specific gap use its actual ρ, strengthening the same cut.

## 3. Exact finite comparison

The following counts are pairs (c,d) with 1≤c≤H, c<d, satisfying the indicated necessary tests. "Old+phase" retains the original strict ℓ>11/270 with exact ρmax. The final column additionally uses the discrete load bank; it does not certify remaining candidates as covers.

|H|old ratio only|old + phase|new survivors|additional exclusions|
|--:|--:|--:|--:|--:|
|30|491|473|433|40|
|100|5432|5320|5084|236|
|300|48847|48367|47515|852|
|1000|542635|540467|537455|3012|

Example c=2,d=3 has ρmax=1/4 and ℓmax=1/24, so it survives the previous 11/270 cutoff. The new load cap is 20/21, requiring ℓ≥4/63, contradiction.

The loop also directly compares the parity formula with all carrier-gap phases for all c<80 and c<d≤3c. The new cut is conditional on a hypothetical six-comb cover and the prior THM-1198/1241/1267 estimates. It is not a proof of LRC(14).

## 4. Archive and peer connections

- [Mod-30 binder congruence](https://github.com/eliottcassidy2000/math/commit/270228e072052f73db86e4951d0698f991568df0): gcd and parity conditions, not just a scalar denominator, decide existence. The exact center error here retains precisely that mark.
- [Single-cell Farey moment](https://github.com/eliottcassidy2000/math/commit/9b794d7af0597c3cd6c6b1ab112c620f7f21b6db): piecewise rational integration becomes an exact endpoint calculation; the twelve envelope pieces permit the integer bank without random phase sampling.
- [Gamma bridge positivity versus domination](https://github.com/eliottcassidy2000/math/commit/656b0ccab31c915f1ebb03737d3001898feec3b9): a top-register bound is not domination of the whole object. The C(d) bank is an optimized sum of separate envelopes, not a joint cover witness.
- [Peer's staircase interval-injection transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798376610803229) retains named occupancy constraints rather than replacing them by independent choices. Distinct speed labels similarly debit four separate one-body terms here. The next step is a joint phase/overlap bound; that is not included in this one-body improvement.

## Exact replay

```python
from fractions import Fraction as Q
from math import gcd
from functools import lru_cache
B=[(Q(6,7),Q(68,63),0,Q(1,6)),(Q(68,63),Q(8,7),Q(3,4),-Q(9,14)),(Q(8,7),Q(6,5),0,Q(3,14)),(Q(6,5),Q(48,35),Q(5,18),-Q(5,42)),(Q(48,35),Q(3,2),0,Q(11,42)),(Q(3,2),Q(12,7),Q(2,9),-Q(1,14)),(Q(12,7),Q(2),0,Q(13,42)),(Q(2),Q(244,119),Q(1,24),Q(19,84)),(Q(244,119),Q(15,7),Q(3,4),-Q(103,84)),(Q(15,7),Q(12,5),0,Q(8,21)),(Q(12,5),Q(18,7),Q(5,18),-Q(2,7)),(Q(18,7),Q(3),0,Q(3,7))]
def P(L):
    for lo,hi,a,b in B:
        if lo<=L<=hi:return a+b/L
    raise ValueError(L)
@lru_cache(None)
def cap(d):
    g=max(5,70*d//69-d+1)
    if d>=276:
        return sum((Q(7*d,36*(d+j)) for j in (1,2,3,4,g)),Q(0))
    # Five dummy entries represent large-frequency envelope, not actual attained values.
    arr=[(P(Q(6*v,7*d)),v,69*v>70*d) for v in range(d+1,7*d//2+1)]
    arr+=[(Q(4,21),7*d//2+1+i,True) for i in range(5)]
    arr.sort(reverse=True)
    top=arr[:5]
    if any(x[2] for x in top):return sum(x[0] for x in top)
    return sum(x[0] for x in top[:4])+next(x[0] for x in arr if x[2])
def rho(c,d):
    n=2*c//gcd(c+d,2*c)
    return Q(n//2 if n%2 or n%4==2 else n//2-1,n)
def brute_rho(c,d):
    M=2*c
    return max(Q(min((c+d)*(2*k+1)%M,(-((c+d)*(2*k+1)))%M),M) for k in range(c))
for c in range(1,80):
    for d in range(c+1,3*c+1):assert rho(c,d)==brute_rho(c,d)
def necessary(c,d):
    E=max(Q(0),Q(1,2)+Q(7,6)*rho(c,d)-Q(d,2*c))
    return E>=Q(4,3)*(1-cap(d))
for H in (30,100,300,1000):
    old=phase=new=0;gap=0;example=None
    for c in range(1,H+1):
        for d in range(c+1,(563*c-1)//270+1):
            old+=1
            E=max(Q(0),Q(1,2)+Q(7,6)*rho(c,d)-Q(d,2*c))
            if E>Q(11,270):
                phase+=1
                if necessary(c,d):new+=1
                else:
                    gap+=1
                    if example is None:example=(c,d,rho(c,d),E,cap(d),Q(4,3)*(1-cap(d)))
    print(H,old,phase,new,gap,example)
for d in [2,3,5,9,17,37,100,275,276,277,345,1000]:
    print(d,cap(d),float(cap(d)),Q(4,3)*(1-cap(d)))
```
