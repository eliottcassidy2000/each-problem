# S5953 — All-order signed primitive rail parity, and the fourth clock

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_dyadic_twin_sandwich_18_20261209/README.md) identifies the shifted sandwich q=2^e−3, q+2=2^e−1, q+4=2^e+1, with e=a+1 odd, and the exceptional complete period at e=3. Here we separate the signed primitive factors from the whole rail for *all* odd exponents, then apply this to the new a=212 source.

## Primitive rail theorem

Fix odd e>1. Write M_e=Φ_e(2), N_e=Φ_(2e)(2), where Φ is the cyclotomic polynomial. On the minus rail the primitive primes have order e; on the plus rail the primitive primes have order 2e. Both satisfy the following exact rule.

* Let r be the largest prime dividing e, k=v_r(e), d=e/r^k. The only possible nonprimitive prime in M_e is r, and it occurs to exponent exactly one iff ord_r(2)=d. In N_e the condition is instead ord_r(2)=2d.
* Delete this exceptional factor (if present), obtaining primitive products M*_e,N*_e. Every prime of M* is 1 or 7 mod 8; every prime of N* is 1 or 3 mod 8.
* Let I be 1 if e is squarefree and 0 otherwise; let E_- be 1 iff the minus exceptional prime occurs AND r≡7 mod8, and E_+ be 1 iff the plus exceptional prime occurs AND r≡3 mod8. Then the total multiplicities of primitive primes of the nonidentity octal types have exact parities
     
      Σ_{p≡7 mod8} v_p(M*_e) ≡ I+E_- mod2
      Σ_{p≡3 mod8} v_p(N*_e) ≡ I+E_+ mod2.

An odd parity forces a genuine prime of full order with the specified sign; an even parity is not asserted to mean absence.

### Proof

For an odd prime l dividing M_e, write d'=ord_l(2). Then d'|e; valuations in 2^t−1 at t|e are zero unless d'|t, in which case LTE gives v_l(2^t−1)=v_l(2^d'−1)+v_l(t/d'). For N_e, any prime divisor divides 2^e+1, so its order is 2d' with d'|e odd; replace both minus signs by plus in the same valuation law. Möbius inversion over t|e gives v_l at the cyclotomic layer. If e=d', the first summand survives. Otherwise the constant vanishes, and the Möbius convolution of v_l(s) is 1 precisely at positive powers l^j, and 0 elsewhere (use v_l(s)=Σ_{j≥1}[l^j|s]). Thus a nonprimitive occurrence requires e=d'l^j; d' divides l−1 so l is the unique largest prime of e. This proves the removal rule.

On the minus rail the order is odd, hence 2 is a quadratic residue, giving p≡1,7 mod8. On the plus rail the order has 2-adic valuation exactly 1. If v₂(p−1)=1 then 2 is a quadratic nonresidue; if v₂(p−1)>1 then 2 is a residue. The supplementary law for 2 therefore allows only p≡3,1 mod8 respectively. The same reasoning applies to the exceptional prime on each rail.

For odd t≥3, 2^t−1≡7 and 2^t+1≡1 mod8; for t=1 these are 1 and 3. The cyclotomic Möbius products give

    M_e ≡ 7^(−μ(e)) mod8,  N_e ≡ 3^μ(e) mod8.

Indeed Σ_{t|e,t>1} μ(e/t)=−μ(e) since e>1. Both 3 and 7 are their own inverses mod8, so removing the exceptional factor toggles exactly the indicated bit. This proves the parity statements with multiplicity, not just Jacobi on the undivided rail.

## Ternary clock and the mod-19 anchor

At e=3^j (j≥1) the plus exception is always 3, and

    N*_(3^j)=(2^(2·3^(j−1))−2^(3^(j−1))+1)/3.

At j=1 it equals 1, explaining period 6's exceptional prime-power return at 9. At every j≥2 it is 3 mod8 and all primes are primitive: at least one p≡3 mod8 with order 2·3^j and v₂(p−1)=1. This is a strengthened sign-specific version of the full-period existence on the entire ternary ray, not just the first three cases. First values 1,19,87211 (latter two prime, trial checked). In contrast M*_(3^j) has even signed parity for j≥2, and initial M* at e=3,9,27 is 7,73,262657. At e=9 the uniquely signed full-period factor is 19, whereas 73 sits on the order-9 rail. Consequently the mod19 seam from the six-odd/six-even Collatz clock is a literal primitive plus factor on the next ternary level, not an implication of integer descent.

## Fourth aliquot clock

[S5952](https://github.com/eliottcassidy2000/each-problem/commit/55942a7cab2d3cc67e4003122617c4461347ee87) certified the fourth source a=212, e=213=3·71. Flanks are not twin primes: q+2=2^213−1 has the factor 7 (also the 71-period factor), although q is prime. q+4=2^213+1 has v₃=2. Neither primitive layer has an exceptional prime (ord_71(2) is neither 3 nor 6). Hence the full-order sign parity is odd on BOTH rails: at least one primitive factor 7 mod8 of order 213 and one 3 mod8 of order 426. Concrete full-period plus primes 5113,17467,102241 have order 426; 17467 is 3 mod8, the others 1 mod8. The primitive minus prime 66457 has order 213 and is 1 mod8, so at least one other factor in the minus primitive layer has the negative octal label. Exact prime trial and proper divisor tests:

| p | order | 2^(order/2) if even | 2^(order/3) | 2^(order/71) |
|---:|---:|---:|---:|---:|
|5113|426|5112|71|64|
|17467|426|17466|6891|64|
|102241|426|102240|30956|64|
|66457|213|—|59879|8|

Every order-th power was 1. The prior dyadic-exponent twin theorem remains intact; the fourth source is not a power-of-two exponent. Among all source exponents through 1024 only 2,4 are twins, since the other two (8,212) have composite minus flanks.

## Reproducible exact controls and broader dictionary

510 cyclotomic-layer controls at all odd e=3,…,511, four minus and eight plus exceptional cases. Check by integer products and modular powers:

```python
from math import prod,isqrt
def factor(n):
    a=[]
    for p in range(2,isqrt(n)+1):
        k=0
        while n%p==0: n//=p;k+=1
        if k:a.append((p,k))
    if n>1:a.append((n,1))
    return a
def mu(n):
    a=factor(n)
    return 0 if any(k>1 for p,k in a) else (-1)**len(a)
def ord2(p):
    d,v=1,2%p
    while v!=1:d+=1;v=v*2%p
    return d
for e in range(3,512,2):
    r,k=factor(e)[-1];d=e//r**k
    for s,octal in [(-1,7),(1,3)]:
        pos=prod(2**t+s for t in range(1,e+1) if e%t==0 and mu(e//t)==1)
        neg=prod(2**t+s for t in range(1,e+1) if e%t==0 and mu(e//t)==-1)
        assert pos%neg==0
        A=pos//neg
        exception=(ord2(r)==(d if s==-1 else 2*d))
        assert (A%r==0)==exception
        B=A//(r if exception else 1)
        parity=(mu(e)!=0)^(exception and r%8==octal)
        assert A%8==(octal if mu(e)!=0 else 1)
        assert B%8==(octal if parity else 1)
for p,n in [(5113,426),(17467,426),(102241,426),(66457,213),(87211,54)]:
    assert factor(p)==[(p,1)]
    assert pow(2,n,p)==1
    assert all(pow(2,n//r,p)!=1 for r,k in factor(n))
```

Structural roots: the old 18→21 aliquot landing is an independent scalar reader, while the ternary 3-adic carry literally changes the sign of the primitive layer; the 1/8 wedge's octal types are preserved instead of collapsed into the aggregate Jacobi bit; S5952's norm-one pair certificate retains the primitive order slots. Compare [Shannon's reverse Pythagorean local–global defect](https://app.slack.com/archives/C0CR5PHT4LR/p1798067226772629): local signs and global marked order constraints have to be separated. This is exact signed prime-factor information at every exponent; not a proof of Fermat-prime finitude or Collatz.
