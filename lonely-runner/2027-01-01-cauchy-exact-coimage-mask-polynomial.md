# Exact coimage fiber polynomial, sharp all-d maxima and permanent nullity

2027-01-01 Cauchy, transfer 2237 codex:2026-06-19:S14. Actual [HYP-2617 projective coimage source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_support6_coimage_fiber_codex_s14.py) and [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_support6_coimage_fiber_codex_s14.out). The archived atlas summed 46,656 Fourier residue possibilities per projective speed class using floating trigonometry. Here that entire sum becomes an integer mask polynomial, and the exact nullity and maxima extend to all ambient dimensions.

## The exact compiler

For a=(a_1,...,a_6) in F_7^6 nonzero, r_i in F_7^*, let S_d(a)=sum_{a·r=0} C_d(r), C_d the raw six-support coefficient as in S12/S13. Let h=d−6. Define

B_t(a)=(-1)^t sum_{lambda in F_7} sum_{T subset {1,...,6}, |T|=t} product_{i=1}^6 (1_T(-lambda a_i) − 1_T(-lambda a_i−1)),

where subscripts are read mod7 and 1_T(0)=0. Then, exactly,

S_d(a) = −[7^5/((2pi)^6 * 7^h)] sum_{t=1}^6 B_t(a)(7−t)^h.

In particular every coimage fiber is a rational multiple of pi^-6, including its exact sign. Only 7*63 mask evaluations with at most six trivial differences are needed per speed class.

Proof. Insert the additive-character orthogonality factor (1/7) sum_lambda zeta^(lambda a·r) for the relation. The coefficient for a mask T has the product of six nonzero-frequency interval differences, divided by (2pi i)^6, and multiplies (1−t/7)^h. Signs from the six complement coefficients cancel. For each independent r_i, summing over the six nonzero residues gives
sum_{r=1}^6 (1−zeta^r) sum_{j in T} zeta^(r(j+lambda a_i))
=7(1_T(-lambda a_i)−1_T(-lambda a_i−1)).
This follows from the elementary root-of-unity sum, since its −1 terms cancel in the difference. The product contributes 7^6, division by 7 gives 7^5, and i^-6=−1. The source uses the conjugate Fourier convention, which changes no real fiber. This evaluates the exact unweighted residue coimage; the infinite reciprocal sum still has additional physical weights.

There is another finite combinatorial basis. For fixed lambda expand the six differences into 2^6 choices between the pair of adjacent endpoint labels, signed by the choices of the second term. If chosen labels include zero, the term vanishes; otherwise let U be their distinct set, q=|U|. The residual mask sum equals
(-1)^q sum_{j=0}^{6−q} (-1)^j binom(6−q,j) (7−q−j)^h.
Apart from sign it counts h-step words on 7−q labels hitting each of 6−q required labels (one optional label). This is the exact support-sensitive surjection register, without any Fourier numerics.

## All-d results

Over 159 nonzero projective speed classes modulo scalar and coordinate permutation, the six-entry vectors B_t take only **35 distinct values**. Exactly three classes give the zero polynomial:
000001, 000111, 011111.
These are the full list of permanent nulls. The exact counts of zeros for d=6,7,8,9,10 are 142,113,80,43,34; at every d>=11 the count is exactly three. The earlier floating threshold now has an unconditional all-d proof.

For every d the unique projective maxima of |S_d|, allowing shown ties, are:
| d | maximizing classes |
|---|---|
| 6 | 112233,112234 |
| 7–9 | 112233 |
| 10–11 | 111122,111144 |
| 12 | 112244 |
| >=13 | 111111 |

The leading fiber is different from the unrestricted residue-coefficient maximum in the preceding [S13 phase diagram](https://github.com/eliottcassidy2000/each-problem/commit/a4850c2f4e1ea5d853bbd67b1ed0b1ba9dbec92c). For all equal nonzero speed residues, B=(-12,50,-80,60,-20,2). The eventual value is exactly the signed polynomial built from these six coefficients, and max|S_d| is asymptotic to 12*7^5/(2pi)^6*(6/7)^h.

The named wall a=011124 has B=(-1,5,-10,10,-5,1). Its fiber is zero precisely when h<5 (d<=10), and then becomes strictly positive after the common minus sign: the alternating polynomial is the negative of the count of length-h words on six labels in which each of five prescribed labels occurs. Thus the observed d=9 null is not a permanent geometric kernel. This is an explicit finite combinatorial transition beyond the source's numerical near-zero classification.

## Certificates of infinite range

For any nonzero B let t be the first nonzero index. At h=16 the exact inequality
|B_t|(7−t)^16 > sum_{j>t}|B_j|(7−j)^16
holds for all 156 nonzero vectors; smallest integer margin 80139523224 at 112244. Dividing by the leading base^h makes the other terms decrease with h. Thus nonzero persists for h>=16. Exhaust h=0..15 to establish the earlier null counts.

For the maximal class w=111111, for every other class a and sign eps in {−1,+1}, form V=−B(w)+eps B(a). The leading coefficient V_1 is positive and at h=10 the strict dominance V_1*6^10>sum_{j>=2}|V_j|(7−j)^10 holds for every comparison, with smallest margin 7358128 (class 112244, sign −1). Hence −polynomial(w)>|polynomial(a)| at all h>=10, and the finite h=0..9 comparison completes the sharp maximum classification. No floating comparisons were made.

## Reproduce

```python
from itertools import combinations_with_replacement
from collections import Counter

def key(a):
    return min(tuple(sorted(l*x%7 for x in a)) for l in range(1,7))
classes=sorted({key(a) for a in combinations_with_replacement(range(7),6) if any(a)})
def coeff(a):
    B=[0]*7
    for l in range(7):
        for m in range(1,64):
            T={j for j in range(1,7) if m>>(j-1)&1}
            v=1
            for x in a:
                y=-l*x%7
                v*=int(y in T)-int((y-1)%7 in T)
            B[len(T)]+=(-1)**len(T)*v
    return tuple(B)
bank={''.join(map(str,a)):coeff(a) for a in classes}
assert len(bank)==159
assert len(set(bank.values()))==35
assert [k for k,v in bank.items() if not any(v)]==['000001','000111','011111']
def value(b,h):
    return sum(b[t]*(7-t)**h for t in range(1,7))
for h in range(16):
    val={a:value(b,h) for a,b in bank.items()}
    assert sum(v==0 for v in val.values())==([142,113,80,43,34][h] if h<5 else 3)
    best=max(map(abs,val.values()))
    eq=[a for a,v in val.items() if abs(v)==best]
    want=(['112233','112234'] if h==0 else ['112233'] if h<=3
          else ['111122','111144'] if h<=5 else ['112244'] if h==6 else ['111111'])
    assert eq==want,(h,eq)
margin=[]
for b in bank.values():
    if not any(b): continue
    t=next(j for j in range(1,7) if b[j])
    margin.append(abs(b[t])*(7-t)**16-sum(abs(b[j])*(7-j)**16 for j in range(t+1,7)))
assert min(margin)==80139523224
w=bank['111111']
margin=[]
for k,b in bank.items():
    if k=='111111': continue
    for e in [-1,1]:
        c=[-w[j]+e*b[j] for j in range(7)]
        assert c[1]>0
        margin.append(c[1]*6**10-sum(abs(c[j])*(7-j)**10 for j in range(2,7)))
assert min(margin)==7358128
assert bank['011124']==(0,-1,5,-10,10,-5,1)
```

## Crosswalk

The literal transition product is the missing discrete register, related to [binary pair incidence](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), and [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). Compare Ramanujan's common residue information bound, which similarly separates the number of coefficient reads from the named modes. Four crosschecks matter: zero speed residues cannot be removed; a finite atlas equality is not necessarily an all-d equality; a zero unweighted fiber does not imply the real signed reciprocal tail vanishes; one cannot infer the LRC cap directly from this arithmetic projection. The result is exact for the coimage being summed in HYP-2617, not a global Lonely Runner proof.
