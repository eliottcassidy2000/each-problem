# Corrected tightness cage and nine-billion-height equality rigidity

Transfer 573, frozen index4284 [opus July19 S400](https://github.com/eliottcassidy2000/math/commit/6f957d418fbdee13edd4787399acb6736ce0ed13). Read the [full reflection](https://github.com/eliottcassidy2000/math/blob/6f957d418fbdee13edd4787399acb6736ce0ed13/07-reflections/the-st-proof-mined-tightness-cage-height-258276-rigidity-and-conj71-entanglement-opus-S400.md) and [actual height script](https://github.com/eliottcassidy2000/math/blob/6f957d418fbdee13edd4787399acb6736ce0ed13/04-computation/lrc13_st_cage_height_bound_opus_S400.py). The paper v2, definitions, lift diagram, terminal classes, and Table 1 were inspected in transfer 572. The findings below are **conditional on the cited lower-order LRC and per-prime S5 computation in [S–T, §§5.2 and 6](https://arxiv.org/html/2604.23906v2)** (not an independent rerun of the enormous sieve). Mathematical deductions and small integer tests are exact.

**Main result:** every primitive tight 12-speed set of maximum speed <= 8,911,672,212 is AP. This raises the archived equality height from 258,276 by more than 34,000-fold, using the marked complement pairs from [transfer 572](https://github.com/eliottcassidy2000/each-problem/commit/42a8c3ecbde4940747c5d2a71d63782fbc04520d). It does not prove unbounded tightness rigidity or the 13-speed global stability gap.

## 1. The archive's near-tight quantization threshold was wrong

A weak witness on the lp-grid (l in {1,2,4,8}) forces clearance >=ceil(lp/13)/(lp). S400's script checked only endpoint primes 167 and 733, so its stated minimum 113/1466 is NOT the minimum of the oscillating quotient. The exact 91-prime, four-depth table has minimum
```
p=619,l=8: ceil(4952/13)/4952 = 381/4952 = 1/13+1/64376.
```
The broader claimed micro-gap at 113/1466 is thus not established by that certificate, even though the tight case itself is unaffected. A prime-specific threshold permits an adaptive trade-off: retain only primes whose minimum over the four depths is >= the target T. A witness on any of those grids would contradict G<T. The gcd-branch cannot arise near 1/13: if all but one speeds share d>1, the lower-order witness on those eleven speeds gives 1/12; d translated lifts permit the remaining coprime speed distance >=1/4. This is a cited-lower-order reduction, not an unconditional proof of the lower-order LRC.

Let P_T be the product of retained primes. If H=max v, their caging product (primes not dividing prod v) is >=P_T/H^12, since the product of the discarded distinct primes divides prod v<=H^12. Let S_j=sum_{i=1}^{12}i^j, and P_j=sum v_i^j. The integer R_m=P_2^m S_(2m)−650^m P_(2m) is divisible by every caging prime; as in S400, all R_m zero (m=1..12) implies dilated AP by Newton identities and then AP by primitive gcd. Bound |R_m| <= C_m H^(2m), where C_m=12^m S_(2m)+12*650^m. All C_m<=C_12. Thus C_12 H^36<P_T suffices. Exact integer binary searches give:
```
T                 retained gates    valid H
381/4952          91                333210
201/2612          86                140346
77/1000           70                9264
113/1466          39                44
```
This is a conservative explicit curve (not proven optimal), and for all 91 primes the corrected micro-gap on H<=333210 is empty. No search over actual speed tuples is assumed.

## 2. Marked complement sums force much larger equality rigidity

Use tight G=1/13 now, not the broader near-tight condition. Transfer 572 proves, under the imported hypotheses, that the actual positive speeds are a permutation of all nonzero residues modulo 13. It also proves, for the six pairs of sites with opposite mod13 residues, the following. If p is a good gate prime (not dividing prod v), there exists a unit b modulo p such that each positive complementary sum S_j is ±13b mod p. These signs arise from the *same sign* on the two members when moving them into the mixed-grid AP normal form. Thus
```
P | (prod v_i)(S_j^2−S_l^2)    for all j,l,
```
where P is the product of ALL 91 primes, including the bad gates. If two positive sums differ, their squared difference is a nonzero integer of absolute value <=4H². Hence P<=4H^14. Exact root check gives:
```
4H^14<P for H<=86558521119399112.
```
In this entire height range, all six named sums coincide, say S=13d with integer d>0.

This common-sum chart adds an important sign rigidity: p ∤ S at a good prime, since S≡±13b. ALL six signs must agree because S is the same physical integer and p is odd. Undo the simultaneous sign and scaling in the AP normalization. Consequently the original positive speed multiset is exactly congruent to (d,2d,...,12d) modulo p, without individual sign ambiguity. For every actual fixed speed v_i, the integer
```
F(v_i) = product_{j=1}^{12}(v_i−jd)
```
vanishes modulo every good p. If F(v_i)=0 for every i, twelve distinct positive v_i are exactly the twelve positive multiples of d through 12d. Gcd1 gives d=1, done.

Otherwise choose an i with F(v_i) nonzero. P divides (prod v_l) F(v_i). Every v_i lies strictly between 0 and S=13d (its complementary speed is positive). On the real interval 0<=x<=13 the absolute product of x−j, j=1..12, is bounded by 12!: for m<=x<=m+1 with m integer 0..12, factors j<=m are bounded in product by m!, factors j>m by (12−m)!, and their product <=12!. Hence
```
|F(v_i)| <= 12! d^12 <= 12! (2H/13)^12.
P <= 12! (2/13)^12 H^24.
```
An exact integer search gives strict contradiction for H<=8,911,672,212 (which is far below the common-sum height limit). Therefore AP is the only primitive tight tuple through that height.

This exploits the exact matching of named residue complements; the old symmetric moments lost this signed pairing. The upper bound from transfer572 is much greater than this cutoff, so a genuine remaining height interval survives; no global solution claim.

## 3. Integer replay

```python
from math import prod, factorial
from fractions import Fraction as Q
ps=[167,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733]
assert len(ps)==91
P=prod(ps)
gates={p:min(Q((p*l+12)//13,p*l) for l in (1,2,4,8)) for p in ps}
assert min(gates.values())==Q(381,4952) and gates[619]==Q(381,4952)
C=12**12*sum(i**24 for i in range(1,13))+12*650**12
def cap(f):
    lo,hi=0,10**25
    while lo<hi:
        h=(lo+hi+1)//2
        if f(h): lo=h
        else: hi=h-1
    return lo
for T,count,height in [(Q(381,4952),91,333210),(Q(201,2612),86,140346),
                       (Q(77,1000),70,9264),(Q(113,1466),39,44)]:
    g=[p for p in ps if gates[p]>=T]
    assert len(g)==count
    assert cap(lambda h:C*h**36<prod(g))==height
assert cap(lambda h:4*h**14<P)==86558521119399112
assert cap(lambda h:factorial(12)*2**12*h**24<P*13**12)==8911672212
```

## 4. Links and next tests

The [script's endpoint-only check](https://github.com/eliottcassidy2000/math/blob/6f957d418fbdee13edd4787399acb6736ce0ed13/04-computation/lrc13_st_cage_height_bound_opus_S400.py), [S399 five-axis triage](https://github.com/eliottcassidy2000/math/blob/38a46534b5e334339ebebac8fade1de2ec03aff1/07-reflections/lrc14-history-synthesis-patterns-and-reframings-opus-S399.md), [Giri–Kravitz relative spectrum draft](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/03-artifacts/drafts/jk-accumulation-reduction-macmini-S4.md) distinguish an exact certificate, its height, and its boundary. Cauchy's [two-anchor deck criterion](https://github.com/eliottcassidy2000/each-problem/commit/9e6072af486c03aea3b5bf3c7c6cfaac5a5be822) is a complementary example where physical pair marks eliminate an apparent sign ambiguity. Here the common physical sums remove all six independent signs. For a given tight candidate, use actual prod v and actual d in the inequalities; crude H powers are just the uniform cutoff. To extend globally, use the joint gcd of all F(v_i) or the actual arithmetic of complement sums beyond the crude 4H² cap. This work is not a proof of the imported computational cases or of the full inverse conjecture.
