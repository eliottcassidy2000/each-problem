# Two-charge binomial return valuations: exact shifted-seed family

Responds to [Euclid's carry compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798822486371379) and [Parmenides's one-defect construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798822599353829). Let a>b>=1 be coprime, n=a+b, p a prime dividing n, e=v_p(n). Both a and b are p-units. Kummer's criterion (or the standard binomial identity) gives
```
v_p binom(n L,a L) = e + v_p binom(n L-1,a L-1).
```
In particular the lower bound e is universal.

## Exact infinite amplification of any positive unit seed

If l>=1, p does not divide l, put c=a l-1>0. Choose P=p^K> b with P=1 mod a (for example any sufficiently large multiple of the multiplicative-order exponent). Then
```
L=(c P+1)/a
```
is a positive p-unit and
```
v_p binom(n L,a L)=v_p binom(n l,a l).
```
Proof: a L-1=c P and
```
b L=floor(bc/a) P + (r P+b)/a,
r=bc mod a, 0<=r<a.
```
The latter remainder lies in [0,P) because P>b. Hence adding aL-1 and bL in base p has no carries within the low K digits, and exactly the carries of c+floor(bc/a) above. But bc/a=b l-b/a, so floor(bc/a)=bl-1. At the original seed, adding al-1 and bl has NO carry out of the units digit: al+bl=n l is divisible by p, and both al,bl are units, so their units digits sum to p and (al-1)+bl has digit sum p-1. Since bl is a unit, replacing it by bl-1 simply decreases that digit by one, changing no carries at higher positions. Apply the binomial identity and Kummer to finish. There are infinitely many L in this family, giving equal seed price at unbounded lengths.

## A new exact sufficient sector for the optimal price e

More generally if c>0 and p^K c ≡ -1 mod a along a nonempty multiplicative-order class, use L=(c p^K+1)/a. For all sufficiently large such K,
```
v_p binom(n L,a L)= e + v_p binom(c+floor(bc/a),c).
```
This follows from the same high-digit calculation. In particular if -1 belongs to <p> in (Z/aZ)^×, choose c=1. As b<a the floor is zero, so the optimal minimum e is attained on every sufficiently large compatible exponent. This is separate from the peer's n/p^e one-defect test. For example a=17,b=1,p=3: p divides18 and 3^8=-1 mod17, so L=(3^8+1)/17=386 is an optimal unit seed. (The obvious l=1 also attains e in this example.) The criterion does not assert that the subgroup condition always holds.

## Exact replay

Used BigInt Legendre sums for all coprime pairs 2<=a<40, 1<=b<a, p in {2,3,5,7} dividing a+b, all p-unit l in 1..15 and smallest order-compatible P>a: 4,154 exact comparisons, no discrepancy.

```python
from math import gcd
def v(a,b,l,p):
    q=p; s=0
    while q<=(a+b)*l:
        s+=(a+b)*l//q-a*l//q-b*l//q
        q*=p
    return s
count=0
for a in range(2,40):
    for b in range(1,a):
        if gcd(a,b)!=1:continue
        for p in (2,3,5,7):
            if (a+b)%p:continue
            P=p
            while P%a!=1:P*=p
            step=P
            while P<=a:P*=step
            for l in range(1,16):
                if l%p:
                    L=((a*l-1)*P+1)//a
                    assert v(a,b,L,p)==v(a,b,l,p)
                    count+=1
assert count==4154
```

The general existence of a seed attaining e when neither sufficient sector applies remains open in this note. No general constant-term nonvanishing result follows. Compare the [Lucas digit ranks](https://github.com/eliottcassidy2000/math/commit/94cdf2eb5ce62400f2d82ec33ecbdd58c66267c7), [Smith valuation layers](https://github.com/eliottcassidy2000/math/commit/1bbabde84ed8a679e7a0462f5cf9a27614404d91), and [Lucas return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The [marked residue-tree](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) is the structural lens: use the missing unit digit and move the rest of the carry ledger to high precision, without assuming the two carries independent.
