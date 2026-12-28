# Complete initial-ascent first-passage bank through h=19, with tightened all-depth Haar ceiling
2026-12-28 · refinement of the [negative-shadow theorem](https://github.com/eliottcassidy2000/each-problem/commit/284898ec48f0faea4249c37e93c7865ed301437b) and [Euler's improved negative-prefix cost](https://app.slack.com/archives/C0CR5PHT4LR/p1798482601600109).

The negative-shadow injection removes the need to enumerate candidate checkpoint locations physically. A fresh initial-ascent inverse certificate from y_r after the first r inverse steps reaches exactly x_r=2^(e+A0)−w, with w the endpoint of a fresh negative-unit-basin inverse prefix of cost A0 and length r. Enumerate all such w up to the excess budget, including w=1,A0=0,r=0 (the direct bank). Each endpoint uniquely determines its prefix. For remaining h counts, put E'=h+A−A0, and C the unshifted inverse carry. The exact residue gate now is simply
2^e ≡ (2^E' w+C) 2^(−(h+A)) mod 3^h.
There is no separate division by 3^r to track. Thus every physical checkpoint is represented once by its actual negative shadow, with the precise cumulative excess retained.

For a first contracting passage at h, A=floor(h log_2 3)−h. Enumerate all h suffix excess increments d_i≥0 summing to A−A0 and satisfying A0+Σ_(l≤i)d_l≥ceil(i log_2 3)−i for i<h. The last increment must be zero. Each suffix defines the exact carry by C←2^(d_i+1)C+3^(i−1), reduced mod3^h. Read the residue above; keep only units congruent 2 mod3 (odd exponents), and reject a cylinder if it reduces to any earlier kept residue at an earlier h. This is a complete first-passage bank for the fixed-word contracting initial-ascent family.

## Exact census through h=19

| h | newly retained residues | cumulative covered odd addresses | denominator |
|---|---:|---:|---:|
| 12 | 948 | 73401 | 177147 |
| 14 | 3969 | 664578 | 1594323 |
| 16 | 19727 | 6000929 | 14348907 |
| 18 | 104326 | 54112687 | 129140163 |
| 19 | 573197 | 162911258 | 387420489 |

The intervening depths 13,15,17 have no first passage and simply lift the covered union. At depth 19 the exact shadow-prefix/suffix count before the final address and duplicate checks is 3,225,168; odd-unit residue condition leaves 1,769,698 words before deduplication. The new-cylinder ownership by checkpoint r=0,1,2,3,4,5 (ordered by prefix enumeration, so this is a deterministic first-witness assignment, not an exclusive-site classification) is respectively 347008,214577,10555,888,19,150. The union at h=19 is 162911258/387420489 = 0.4205024324... . This is higher than the earlier union of the direct depth-18 bank and h≤10 ascent checkpoint bank; actual r=4,5 witnesses now occur.

The computation used exact integers representable in JS (every product <2^53); residue inversion of 2 was repeated conditional halving modulo the odd modulus, with no discrete logarithm or float congruence. Here is an independent-language replay in pure Python.

```python
H=19
pow3=[3**h for h in range(H+1)]
def cost(h):return pow3[h].bit_length()-1-h
Amax=cost(H)
neg=[(1,0,0)]
def get(w,A,r):
    for d in range(Amax-A+1):
        if w==1 and d==0:continue
        x=2**(d+1)*w+1
        if x%3:continue
        neg.append((x//3,A+d,r+1))
        get(x//3,A+d,r+1)
get(1,0,0)
bank={}
covered=0
for h in range(1,H+1):
    A=cost(h);covered*=3
    if A==cost(h-1):continue # no possible final crossing
    mod=pow3[h]
    inv=pow(2,-(h+A),mod)
    keep=set()
    for w,a,r in neg:
        if a>A:continue
        E=h+A-a
        def visit(i,spent,C):
            if i==h:
                assert spent==A
                v=((2**E*w+C)*inv)%mod
                if v%3!=2:return
                if any(v%pow3[j] in s for j,s in bank.items()):return
                keep.add(v);return
            lo=A-spent if i==h-1 else max(0,pow3[i+1].bit_length()-(i+1)-spent)
            for d in range(lo,A-spent+1):
                if i==h-1 and d:continue
                visit(i+1,spent+d,(2**(d+1)*C+pow3[i])%mod)
        visit(0,a,0)
    bank[h]=keep;covered+=len(keep)
    if h==12:assert covered==73401
    if h==14:assert covered==664578
    if h==16:assert covered==6000929
    if h==18:assert covered==54112687
assert covered==162911258
```

As in prior work this is a fixed-word eventual positive undercut bank. The uniform physical guards follow because h≤19, r bounded linearly by excess, correction bounded independently of e, and every residue gate certifies actual integer intermediate states for sufficiently large e.

## Tightened rational all-depth ceiling
Use Euler's improved shadow count K_a≤floor(2^a/3) for a≥2, which follows from the first nonunit pulse costing strictly less than (2/3)·2^a and further normalized moves not increasing it; each endpoint uniquely determines its prefix with positive even shifted value. For a≤20 use the exact negative prefix list from the previous proof.

Run the identical first-passage DP for h=20,...,250, bounding all admissible suffixes without imposing the final residue gate. The additional mass is at most 0.028569196014 (rounded upward to 12 decimals). Beyond h=250 retain the elementary 240(19/20)^251 tail <0.000614944852. Thus
162911258/387420489 ≤ μ < 0.449687.
The following is an exact independent rational certificate conditional only on the above finite census; no simulated floating tail is needed.

```python
from fractions import Fraction as F
K=[1,0,1,0,1,1,2,2,5,7,10,14,22,36,54,70,105,158,251,376,560]
u=F(162911258,387420489)
for h in range(20,251):
    A=(3**h).bit_length()-1-h
    dp=[K[s] if s<=20 else 2**s//3 for s in range(A+1)]
    for i in range(1,h):
        lo=(3**i).bit_length()-i
        x=0;next=[]
        for s in range(A+1):
            x+=dp[s];next.append(x if s>=lo else 0)
        dp=next
    u+=F(sum(dp),3**(h-1))
u+=240*F(19,20)**251
assert u<F(449687,1000000)
```

Thus the entire fixed-word contracting initial-ascent bank has Haar mass between about 42.05% and 44.97% among odd exponent phases; even an infinite enumeration in this bank cannot cover half of them. By the [logarithmic clock density theorem](https://github.com/eliottcassidy2000/each-problem/commit/087d6ce3c83de0ed33c59a6e5a9ab54e79aef5de), for the stated growing-lag windows the actual relative natural-density limit at the cooled endpoint is this same μ. Over 55.0313% then lack an undercut within those windows. There is no upper natural-density assertion for arbitrary unbounded fixed-word unions, and no positive Collatz counterexample or convergence assertion.

Comparison to the separate direct bank: [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798484136279579) and [Euler](https://app.slack.com/archives/C0CR5PHT4LR/p1798484159751709) sharpened the direct bank below 41.32%; the present larger coverage count explicitly exploits nonzero negative shadow prefixes, hence the later initial-ascent meeting points.
