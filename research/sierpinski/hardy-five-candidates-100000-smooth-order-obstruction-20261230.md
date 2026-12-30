# Strengthening to 100,000-smooth orders

Independent Python modular power replay strengthens the [10,000-smooth result](https://github.com/eliottcassidy2000/each-problem/commit/414d7a7a099a1f74b879dc70f1d0a47efe8054c7) to B=100000 for all five k. The prior witness n=487 for 24737 fails at this threshold (gcd 45317); changing it to 607 restores gcd 1. No factoring or primality assertion is used. All joint periods of a hypothetical finite cover must have a prime >100000; no infinite bank consisting only of 100000-smooth orders can cover the fixed witness.

Exact replay:

```python
from math import gcd,isqrt
B=100000
s=bytearray(b'\1')*(B+1);s[:2]=b'\0\0'
for p in range(2,isqrt(B)+1):
    if s[p]: s[p*p::p]=b'\0'*((B-p*p)//p+1)
ps=[p for p in range(2,B+1) if s[p]]
assert len(ps)==9592
rows=[
    (21181,68,2403730332499681648424532),
    (22699,190,8629288029050002594964719748577640250795704112350426171467120),
    (24737,607,5263881292455542016135042494899558789084562871696162369288266761722203609893269760822945942377173787416455303801176826911558410598546285312464904330155039513084907722507064802777068932532),
    (55459,130,26675459013095212074083753095605953629960703),
    (67607,531,303363876108600546039023494293690983495479290896656901348750000021795457937131262620193400297483480330784507089779918046623493688378981507160843101609610455045711147),
]
for k,n,expected in rows:
    N=k*(1<<n)+1
    r=2
    for p in ps:
        v=p
        while p*v<N: v*=p
        r=pow(r,v,N)
    assert r==expected
    assert gcd(r-1,N)==1
```

This proves a necessary covering-period criterion only. The five prime witnesses needed to establish minimality of 78557 are still missing.
