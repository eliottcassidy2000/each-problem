# S143: composite Farey products, a sharp divisor gap, and the 78557 exception

Logical 2329, lap 47/5413. [Historical S143 reflection](https://github.com/eliottcassidy2000/math/blob/0dfbf9b6cf0896093bdbebfdddb474a6d3bd989e/07-reflections/farey-perfect-product-obstruction-codex-s143.md) records the prime-denominator abundancy formula for a=2^k and q=na−1. Extend it to the *entire* composite-denominator rail, and to the fixed seven-prime Sierpinski cover. The sign is an arithmetic read of a Farey product, not a test of runner maximin.

## Exact divisor-gap identity

Take a=2^k, k>=1, q odd>1, and define signed deficiency D=2aq−sigma(aq). Multiplicativity gives

    D = q − (2a−1)(sigma(q)−q).
    D_prime = q − (2a−1).
    D_prime − D = (2a−1) sum_{1<d<q, d|q} d.

Hence the prime-line deficit is exact iff q is prime. More: a composite square contributes at least sqrt(q) through its middle divisor; any composite nonsquare has a pair d and q/d of distinct nontrivial proper divisors, contributing at least 2sqrt(q). This proves the uniform separation windows

    2a−1 < q <= (2a−1)^2: sign(D) distinguishes prime (+) from composite (−);
    2a−1 < q <= 4(2a−1)^2, q nonsquare: same conclusion.

Strict negativity at the composite endpoints follows from the additional proper divisor 1 in the expression for D, or simply D <= q−(2a−1)(1+sqrt(q)) in the square case and D <= q−(2a−1)(1+2sqrt(q)) in the nonsquare case. This is a constructive gap theorem, not a fast primality algorithm (evaluating sigma can itself require difficult factoring).

For fixed n>=3 and q=na±1, the first window eventually holds, so the sign separates prime and composite on either infinite rail. On nonsquare rungs the second window is four times larger. In particular q=14a−1 is 7 mod 8 whenever k>=2 and hence nonsquare. For a>=2, q <=4(2a−1)^2 (since 16a²−30a+5>0 for a>=2; direct at a=2). At k=1 q=27 is nonsquare also. Thus **on every LRC14 unit-excess dyadic rung, the product is deficient iff the denominator is prime, abundant iff composite**, with no perfect product. Prime case D=12a; first prime rungs k=4,8,16,20 through 22 (trial-factor audit below). Composite normalized gap is at least

    sigma(aq)/(aq)−2 >= (2−1/a)(1/q + 2/sqrt(q)) −1/a − (2−1/a)/q
                     = 2(2−1/a)/sqrt(q) −1/a,

where we used sigma(q)/q>=1+1/q+2/sqrt(q) and dropped the positive 1/q term. Thus the composite side separates at order at least a^{-1/2}, whereas the prime deficiency is exactly 12/(14a−1)=O(a^{-1}). This is a strict two-scale split even when both raw abundancy ratios tend to two in examples.

## 78557 plus rail: exactly one deficient product

The historical [unique seven-prime cover](https://github.com/eliottcassidy2000/math/blob/1c43c7c909e84dfd76f372d555f170e72f78f9f1/research/sierpinski-78557-unique-minimal-cover-and-five-candidate-barriers.md) is reused, not claimed new. Take q=78557*2^k+1. Independent modular replay gives

    3: k=0 mod 2; 5: k=1 mod 4; 7: k=1 mod 3; 13: k=11 mod 12; 19: k=15 mod 18; 37: k=27 mod 36; 73: k=3 mod 9

which covers all 36 residue classes. More generally, an odd q with one proper prime divisor p has sigma(q)/q >=1+1/p, so

    I(aq)−2 >= 2/p − (1+1/p)/a > 0  whenever 2a>p+1.

For any finite fixed-prime covering with maximum P, all rungs k with 2^{k+1}>P+1 are abundant; this bound uses named divisors and does not require factoring the enormous terms. For P=73 it closes every k>=6. Exact small-rung deficiencies are:

    k=1, q=157115, factors=5^1*7^1*67^2, D=-27748
    k=2, q=314229, factors=3^1*104743^1, D=-419000
    k=3, q=628457, factors=73^1*8609^1, D=498212
    k=4, q=1256913, factors=3^2*7^1*71^1*281^1, D=-25238880
    k=5, q=2513825, factors=5^2*193^1*521^1, D=-36891604

Therefore k=3 (q=628457=73*8609) is the **unique deficient product** in the entire 78557 plus rail for k>=1, despite every denominator being composite. Its product is 5027656, with D=498212>0. All other exponents give strict abundance, no perfect product. This exhibits precisely why the sign is not a uniform primality detector before its range threshold. Neither the unique deficient rung nor the validated finite cover settles whether 78557 is smallest.

For each marked exponent phase, retaining *all* cover hits improves the lower envelope: let S(k) be the cover primes dividing q; then I(aq)>= (2−1/a) prod_{p in S(k)}(1+1/p). In 36 phases this is an explicit periodic lower bound, not a proposed asymptotic equality. Small lower-bound margin can occur where just the large prime 73 is forced; the finite anomaly at k=3 is exactly such a sparse phase.

## Exact replay

```python
from math import isqrt, prod, lcm
def factor(n):
    out=[];p=2
    while p*p<=n:
        k=0
        while n%p==0:n//=p;k+=1
        if k:out.append((p,k))
        p+=1
    if n>1:out.append((n,1))
    return out
def sigma(f):return prod((p**(k+1)-1)//(p-1) for p,k in f)
def deficit(a,q):return q-(2*a-1)*(sigma(factor(q))-q)
def phase(p):
    r=1;roots=[];i=0
    while True:
        if (78557*r+1)%p==0:roots.append(i)
        i+=1;r=2*r%p
        if r==1:return i,roots
ps=[3,5,7,13,19,37,73]
c=[phase(p) for p in ps]
assert lcm(*(m for m,_ in c))==36
assert all(any(i%m in R for m,R in c) for i in range(36))
assert [deficit(2**k,78557*2**k+1) for k in range(1,6)]==[-27748,-419000,498212,-25238880,-36891604]
pr=[]
for k in range(1,23):
    a=2**k;q=14*a-1
    d=deficit(a,q)
    assert (d>0)==(factor(q)==[(q,1)]) and d!=0
    if d>0:pr.append(k);assert d==12*a
assert pr==[4,8,16,20]
# independent universal control
for k in range(1,8):
    a=2**k
    for q in range(3,10001,2):
        f=factor(q);d=deficit(a,q)
        prime=f==[(q,1)]
        if 2*a-1<q<=(2*a-1)**2 or (2*a-1<q<=4*(2*a-1)**2 and isqrt(q)**2!=q):
            assert d!=0 and (d>0)==prime
```

The generic proof uses exact divisor pairing; the 17,190 eligible generic integer controls, residue and small-rung checks are replayable without external packages. There is no reliance on conjectured primality in a distant decimal expansion.

## Historical connections

* [Unique 78557 cover and five smaller candidates](https://github.com/eliottcassidy2000/math/blob/1c43c7c909e84dfd76f372d555f170e72f78f9f1/research/sierpinski-78557-unique-minimal-cover-and-five-candidate-barriers.md): here the fixed prime set pays an explicit positive relative abundance margin once the dyadic slot grows, making a new global conclusion from its named cover rather than just confirming compositeness again.
* [Aliquot inner/outer cubic pair compression](https://github.com/eliottcassidy2000/math/blob/afc3efe0ea8b7b03342318b0e166f86f5dc8e8a4/05-knowledge/results/dyadic_module_spectrum_20261026/ALIQUOT_OVERLAP.md): product and pair sum retain a physical proper-divisor witness; exactly the sum d+q/d provides the new nonsquare gap. Do not equate the outer source pair (1,q) with inner divisors.
* [Mersenne mantissas and perfect-number neighbors in marked tournaments](https://github.com/eliottcassidy2000/math/blob/328a48e6ce71af7166f4b17907691d8a80050668/05-knowledge/results/chanpak_perfect_wieferich_seams_20261122/PROOF.md): true strong-tournament faces realize certain nearby perfect-number Hamilton counts. The present prime-line deviation separates a scalar product from its named denominator factorization; it is not an inference that any of these product values is a Hamilton count.
* Peer [S184 multiplicative distinct-slot tariff](https://github.com/eliottcassidy2000/each-problem/commit/0c57be83ad5dd948702cbec2cce2dc9f0617a47b) also has a square-root transition, but here it comes exactly from the AM-GM bound on paired proper divisors and single middle divisors are different from two-slot pairs.

Next: relate actual low-Farey unit-excess rows to these marked deficit registers. Nothing here proves existence of a prime on remaining Riesel/Sierpinski candidate rails or the LRC14 conjecture.
