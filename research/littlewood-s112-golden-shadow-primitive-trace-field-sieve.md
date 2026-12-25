# S112 transfer — Golden-shadow field collisions are an exact odd-power sieve

Source [Kind-Pasteur March 15 S112](https://github.com/eliottcassidy2000/math/commit/bce4958729042035671bf23dfce0477f3591f2a3), pass628 raw365. The closing note proposes a golden shadow f_n=(n−2+sqrt(n²+4))/2 and asks what structure it sees. The actual quadratic-unit map is α_n=f_n+1=(n+sqrt(n²+4))/2. It has norm −1 and trace n. Correct continued fraction: α_n=[n;n,n,…] and f_n=[n−1;n,n,…] (n≥1), not [n−2;n,n,…]. The following exact finite-field-label equivalence, prime test, and counting law refer to these literal real quadratic fields, not to tournament path counts.

## 1. Primitive traces and shared quadratic fields

For m≥1 define polynomials C_r(m) by C_0=2,C_1=m,C_(r+2)=m C_(r+1)+C_r. For odd r, C_r(m)=α_m^r−α_m^(−r), so α_(C_r(m))=α_m^r. In particular
    C_3(m)=m³+3m,
    C_5(m)=m⁵+5m³+5m,
    C_7(m)=m⁷+7m⁵+14m³+7m.
Odd compositions satisfy C_r∘C_s=C_(rs). All C_r for r odd≥1 are strictly increasing on positive integers.

Let K_n=Q(sqrt(n²+4)); it is genuinely quadratic for n≥1, since n²+4 cannot be a square (check n=1 and for n≥2 it lies strictly between n² and (n+1)²). Each field occurring here has a unique minimum trace m≥1, and every trace label in that field is precisely one of C_r(m) for odd positive r.

Proof needs only the elementary real quadratic unit argument. In the full integer ring of such a field K, positive real units of norm ±1 have trace in Z and conjugate ±u⁻¹. There are finitely many such units in any compact real interval bounded away from zero, by the trace bound and quadratic equation. Choose the least positive real unit ε>1. For any other positive unit u>1, divide by a suitable integer power of ε to leave a unit in [1,ε); it must equal1. Thus all positive units are integral powers of ε. As K contains a norm−1 unit α_n, ε must itself have norm−1. Its trace m=ε−ε⁻¹ is a positive integer and ε=α_m. All norm−1 positive units above1 are odd powers, proving the claim.

Consequently label n is nonprimitive (not the smallest label in its field) if and only if n=C_p(m) for some positive integer m and odd prime p. The word prime here indexes the exponent; m itself need not be prime. If C_r(m)=C_s(k) with r,s odd, write α_m=ε^u and α_k=ε^v in the same field. Then ru=sv and their common exponent is divisible by lcm(r,s). Conversely any label in the image of C_lcm(r,s) lies in both images. This gives exact intersection laws for the power-image sets, including their shared marked ancestor; no numerological field matching.

To compute the primitive label of n without factoring n²+4, test C_p(x)=n using binary search for x and odd primes p≤asinh(n/2)/asinh(1/2). Whenever a root x exists, replace n by x and repeat. Each C_p(x) is integer-evaluable by recurrence, all exponents are O(log n), and every replacement strictly lowers n. The process terminates at the minimal field label, independent of the chosen extraction order. This is a polynomial-in-log(n) elementary algorithm for this particular primitive-trace problem, not an algorithm for arbitrary integer factorization.

## 2. Prime labels and the unique exceptional field

For odd r, C_r(m) is divisible by m (by parity of the recurrence, or its polynomial terms). If r≥3 it is strictly greater than m. Therefore a nonprimitive prime label n can only occur when the primitive trace is 1, namely K=Q(sqrt5). In that field ε=φ, and C_r(1) is the ordinary Lucas number L_r for odd r. If r is composite odd, factor r=ab with a,b>1 odd; C_r(1)=C_a(C_b(1)) has a proper divisor C_b(1)>1. Thus a nonprimitive prime label is exactly an odd-index Lucas prime, necessarily of prime index (index prime is not sufficient). Distinct prime labels outside Q(sqrt5) can never share a field. Inside Q(sqrt5) precisely the Lucas primes collide. The first labels 11,29,199,521,3571,9349 are examples. This establishes an exceptional-field classification, not an infinitude assertion about Lucas primes or Fermat primes.

If a primitive trace m>1 is itself composite, its whole field has no prime label; if it is prime, it is the sole prime label of that field. This strengthens the source's 'encodes n' suggestion: the numerical shadow itself is injective, the underlying field forgets exactly an odd unit exponent, and prime labels almost eliminate that ambiguity except on the golden field.

## 3. Exact count of how many field labels collapse

For real X≥1, define
    M_r(X)= floor(2 sinh(asinh(X/2)/r))
for odd r≥1. This is the exact number of positive m for which C_r(m)≤X, because C_r(m)=2 sinh(r asinh(m/2)). The expression can be evaluated without any floating-point floor ambiguity by monotone integer recurrence search.

Let N(X) be the number of nonprimitive labels n≤X. From the intersection law and finite inclusion-exclusion over the odd prime exponents,
    N(X)= Σ_(r≥3 odd) −μ(r) M_r(X).
Here r ranges over squarefree odd products as non-squarefree terms vanish, and the sum stops at r≤asinh(X/2)/asinh(1/2). Each nonprimitive label is counted once (sum over its nonempty odd-prime exponent divisors). The exact number of distinct fields represented through X is floor(X)−N(X), since each represented field has a unique smallest positive label. The three leading correction scales are
    N(X)= X^(1/3)+X^(1/5)+X^(1/7)+O(X^(1/11)log(X+2)).
Indeed 3,5,7 are the first nontrivial odd squarefree indices and every remaining such r is≥11. For fixed r, M_r(X)=X^(1/r)+O(1); uniformly over r the hyperbolic expression is O(X^(1/r)+1). The sum involves only O(log X) terms. In particular nonprimitive labels are sparse with density zero; the leading duplication scale is the literal cubic m³+3m, not an assumption that every squarefree radical is new.

This exact Möbius count has the same structure as the previous repo's primitive-versus-all return counts, but on a quadratic-unit carrier. It does not identify a fixed Pell norm with the Collatz cooling wall.

## 4. Independent finite test

I factored the squarefree part of n²+4 for all 50,000 labels (sieve for primes≤50,000), independently grouped equal fields, and compared the repeated labels with the union of C_p images. Exactly 49,949 distinct fields, 51 nonprimitive labels, and the two sets coincide. The prime-index image counts at p=3,5,7,11,13,17,19 are 36,8,4,2,1,1,1; overlap at C_15(1)=1364 and C_21(1)=24476 accounts for the difference between sum53 and union51. All repeated prime labels below50,000 are the six Lucas values listed above. (The trace label1 is the primitive base of this exceptional field, not a prime.)

```python
from math import isqrt
X=50_000
sieve=bytearray([1])*(X+1);sieve[:2]=b'\0\0'
for p in range(2,isqrt(X)+1):
    if sieve[p]:sieve[p*p::p]=b'\0'*((X-p*p)//p+1)
primes=[p for p in range(2,X+1) if sieve[p]]
def sf(x):
    d=1
    for p in primes:
        if p*p>x:break
        e=0
        while x%p==0:x//=p;e^=1
        if e:d*=p
    return d*x
def C(m,r):
    a,b=2,m
    for i in range(1,r):a,b=b,m*b+a
    return b
seen={};rep={}
for n in range(1,X+1):
    d=sf(n*n+4)
    if d in seen:rep[n]=(seen[d],d)
    else:seen[d]=n
images=set();size={}
for p in primes[1:]:
    if C(1,p)>X:break
    m=1
    while C(m,p)<=X:images.add(C(m,p));m+=1
    size[p]=m-1
assert len(seen)==49949 and set(rep)==images and len(rep)==51
assert [n for n in rep if sieve[n]]==[11,29,199,521,3571,9349]
assert size=={3:36,5:8,7:4,11:2,13:1,17:1,19:1}
```

## Three archive lenses and guards

- [Petersen golden seams, trace vs event register](https://github.com/eliottcassidy2000/math/blob/c77241c9dbcd16e8188f96889ed688aef4fb4857/05-knowledge/results/petersen_golden_seams_20261203/ARITHMETIC.md): the field read does not retain event-local contact structure. Here the precisely forgotten mark is the unit exponent.
- [Cauchy 2047 named-class Pell obstruction](https://github.com/eliottcassidy2000/math/blob/c77241c9dbcd16e8188f96889ed688aef4fb4857/05-knowledge/results/cauchy_2047_named_class_obstruction_infinite_pell_family_20261212.md): keeping the actual norm lattice rather than comparing cardinalities is crucial.
- [Cayley shadow entropy prescribed switch](https://github.com/eliottcassidy2000/math/blob/c77241c9dbcd16e8188f96889ed688aef4fb4857/05-knowledge/results/shadow_entropy_prescribed_switch_20261202/README.md): a numerical hit and its witness remain separate. The primitive-unit algorithm decodes a field equivalence, not a Hamilton realization.

The old S112 handoffs mention OEIS and arXiv submission; this transfer does not submit anything or contribute externally. The prior exact [oblong trace clock](https://github.com/eliottcassidy2000/each-problem/commit/5c95933395db22d144bd919c1549e6c7a8718048) and this odd-power sieve give distinct arithmetic observability laws. Next test: whether a comparably explicit primitive-label sieve exists for the cubic x-tribonacci shadow, where unit rank and norm need not reduce to one odd exponent.
