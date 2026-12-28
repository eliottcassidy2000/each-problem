# The cubic 23-seam has one exceptional lift and then a regular 23-adic ladder

Let f(X)=X^3-X+1 and x_j=10^(3^j), j>=0. In the ternary decimal residue sieve the moduli are powers of 10 and 10^(3^j)±1. The prime 23 is invisible to every such test because ord_23(10)=22 and 22 does not divide 2·3^j. Nevertheless the actual cubic values have an exact nested valuation law.

**Theorem.** There is exactly one class j≡2 mod 5 with 23|f(x_j). For each k>=2 there is exactly one class
j ≡ a_k modulo 55·23^(k-2)
with 23^k|f(x_j). The first classes are a_2=27, a_3=1072, a_4=13722. For k>=2, a_(k+1) is the unique lift of a_k among its 23 adjacent classes.

Proof. Modulo 23 the factorization is (X+10)^2(X+3). The root -10 is 10^12 modulo 23, so cannot be reached by an odd exponent 3^j modulo 22. The simple root -3 equals 10^9; powers of 3 modulo 22 have exact period 5 and hit 9 only at j=2 mod 5.

The order of 10 modulo 23^2 is 22·23 because 10^22≡185 mod529, not 1. Similarly ord_23(3)=11 and 3^11≡461 mod529, not 1. Standard lifting (or the binomial theorem) gives ord_(23^k)(10)=22·23^(k-1) and ord_(23^k)(3)=11·23^(k-1). Consequently, for k>=2 the x_j sequence modulo 23^k has exact period P_k=55·23^(k-2), the least common multiple of 5 and 11·23^(k-2). At k=2 direct replay of 55 residues gives the sole solution j=27.

Assume k>=2 and let P=P_k. Since v_23(3^P-1)=k-1 and 22 divides 3^P-1,
v_23(3^(j+P)-3^j)=k-1.
The exponent difference is divisible by 22, and v_23(10^22-1)=1, hence v_23(x_(j+P)-x_j)=k. More precisely, across j+tP for t=0,...,22, the residue difference divided by 23^k is a fixed nonzero multiple of t modulo 23: use (3^P)^t≡1+t(3^P-1) modulo 23^k and the corresponding binomial expansion of the power of 10. The derivative f'(-3)=26≡3 mod23 is nonzero. Hence f(x_(j+tP))/23^k modulo23 varies affinely and bijectively in t whenever j is the solution class at level k. Exactly one t lifts to k+1. This proves the law for all k.

The natural densities of the valuation tails are therefore
P(v>=1)=1/5, P(v>=k)=1/(55·23^(k-2)) for k>=2.
Thus v=1 has density 2/11, while v=k has density 22/(55·23^(k-1)) for k>=2. In particular valuations of arbitrarily large size occur. The first lifting factor is 11, not 23; after it the regular p-adic ladder begins. This is a precise prime detection failure, not a primality test or any claim about the density of prime cubic values.

## Exact small replay

```python
from math import gcd
def f(x): return x*x*x-x+1
assert pow(10,22,529)==185
assert pow(3,11,529)==461
assert pow(10,9,23)==20 and pow(10,12,23)==13
assert len({pow(10,i,23) for i in range(22)})==22
assert len({pow(3,i,22) for i in range(5)})==5
assert len({pow(3,i,23) for i in range(11)})==11
for k,j in [(1,2),(2,27),(3,1072),(4,13722)]:
    m=23**k
    period=5 if k==1 else 55*23**(k-2)
    order=22*23**(k-1)
    hits=[a for a in range(period) if f(pow(10,pow(3,a,order),m))%m==0]
    assert hits==[j], (k,hits)
    print(k,period,j)
```

Archive bridges: [signed exit-prime chart](https://github.com/eliottcassidy2000/math/commit/56c1f38cfdb8cf49373114a06484b4be42cb084c), [two-sided prime-adic addresses](https://github.com/eliottcassidy2000/math/commit/96eabacf4a5c44b33ba2c8687bc7b4717f593c23), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). A finite prime observer may have a permanent order obstruction even when the hidden prime's valuation is arbitrarily high.
