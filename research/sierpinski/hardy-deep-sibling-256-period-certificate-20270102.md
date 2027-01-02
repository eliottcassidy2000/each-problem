# The deepest sibling for 24737 forces 256 in every finite cover period

This strengthens the exact signed-shell obstruction in [Erdős's pinned proof and replay](https://github.com/eliottcassidy2000/each-problem/commit/9d029d56267e19b4d68f53b919ed7acb57aa1385). It does not prove that 24737 is not Sierpiński.

Set k=24737, B=2^17, P=k+B=155809. The prime P has v2(ord_P(2))=4. In a hypothetical finite prime cover, let E be the lcm of the doubling orders of its primes. Every signed exponent is covered periodically. At n0=-17, only P divides the signed numerator, so P is required. Freeze all odd CRT coordinates of E at n0, and restrict to the deepest sibling v2(n-n0)=3. A guard p meeting this shell must have v=v2(ord_p(2))>3: otherwise it would also divide at n0, hence would be P, which has depth 4. The ratio -B/k modulo a meeting guard has exact order 2^(v-3). Thus p divides the corresponding homogeneous cyclotomic numerator Phi_(2^(v-3))(-B,k), and occupies exactly 1/phi(2^(v-3)) of this shell.

The first three factors and their prime factorizations were established in the linked work; here is an independent replay and the next exact factor:

| v | homogeneous cyclotomic numerator (absolute) | prime factors | v2(ord_p(2)) |
|---|---|---|---|
|4|106335|3², 5, 17, 139|1,2,3,1|
|5|17791788353|8521,2087993|2,2|
|6|295522350248742476417|itself|3|
|7|87112426140870236866847450397510349747457|6961,31121,402119313056382305666355348223297|3,3,4|

None has the required depth. In particular the last factorization is certified, not just probable-prime evidence: the 109-bit factor admits the Pocklington chain below, with base 2 and one known prime q>sqrt(N) at each stage. Therefore every meeting guard has depth v>=8, covers at most 1/16 of the shell, and at least sixteen distinct guards with 256 dividing their orders are necessary. Every hypothetical finite cover has period divisible by 256.

## Exact replay (Python, standard library)

```python
from math import gcd,isqrt,prod
def trial(p):
    return p>=2 and all(p%q for q in range(2,isqrt(p)+1))
def pock(n,qs,wits,F):
    assert (n-1)%F==0 and F*F>n
    for q,a in zip(qs,wits):
        assert pow(a,n-1,n)==1
        assert gcd(pow(a,(n-1)//q,n)-1,n)==1
def depth(p):
    d=p-1
    while d%2==0: d//=2
    w=pow(2,d,p); j=0
    while w!=1:
        w=w*w%p; j+=1
    return j
k=24737;B=2**17;P=k+B
p0=5296737467089
p1=14172225078959655176696897
p2=698123807389552614004089146221
p3=402119313056382305666355348223297
assert all(trial(p) for p in [P,3,5,17,139,8521,2087993,401,11027,67931,6961,31121,p0])
for n,q in [(p1,p0),(p2,p1),(p3,p2)]:
    pock(n,[q],[2],q)
A=B**4+k**4
pock(A,[2,401,11027,67931],[3,2,2,2],2**7*401*11027*67931)
assert depth(P)==4
for v,N,fs,ds in [
    (4,B-k,[3,3,5,17,139],[1,1,2,3,1]),
    (5,B**2+k**2,[8521,2087993],[2,2]),
    (6,A,[A],[3]),
    (7,B**8+k**8,[6961,31121,p3],[3,3,4])]:
    assert prod(fs)==N
    assert [depth(p) for p in fs]==ds
    assert all(d!=v for d in ds)
```

The proof needs certification only of the displayed factors and order depths, not complete factorization of their predecessor orders. More generally a factor-free certificate of depth at most s on all prime divisors of a cyclotomic numerator N is any verified congruence 2^M=1 modulo N with v2(M)<=s (even a nonminimal M suffices). Here one can use the lcm of the odd parts of p-1 multiplied by 16 for the fourth numerator; the replay above establishes the stronger constituent depths directly. That finite depth test has no demonstrated uniform extension to all future cyclotomic factors.
