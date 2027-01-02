# Exact deeper-sibling cyclotomic obstruction for 24737

This is a new refinement of the named source-shell method, complementary to the five-candidate [Kummer phase compiler](https://github.com/eliottcassidy2000/each-problem/commit/1bb6fe83e4065b399000c3cc9de8f562dc562b84) and [finite coprime packing clock](https://github.com/eliottcassidy2000/each-problem/commit/eb402a145419289e42a40cda115787f3dde1ad51). The five unresolved multipliers remain unresolved; no prime of k*2^n+1 is claimed.

## Distinguish every depth of the forced axis

Suppose a finite prime covering system exists for odd k. Its period E is the lcm of the doubling orders of its primes; periodic coverage of all positive exponents covers all signed exponents modulo E. Let k+B=P be prime, B=2^m, and q^a exactly divide ord_P(2). At coordinate n0=−m only P divides the signed term (k+B)/B, so P must occur. Freeze all other CRT coordinates at n0. For any j<a, consider the normalized q-shell v_q(n−n0)=j, with the other coordinates still frozen. No guard p of q-depth v≤j can meet it: such a guard would also hit n0, but only P does, and P has depth a>j.

A guard of depth v>j hits the shell only if the element 2^(n−n0)=−B/k mod p has exact order q^(v−j): all its non-q order coordinates vanish, while the q-coordinate has valuation j. Consequently p divides the homogeneous cyclotomic integer Phi_(q^(v−j))(−B,k) and p≡1 mod q^v. Each such guard covers exactly 1/phi(q^(v−j)) of this frozen shell. In particular a prime factor of that cyclotomic integer with v_q(ord_p 2) different from j+(v−j) cannot supply the shell. A given prime supplies at most one j, since the order of −B/k is fixed and v is fixed.

This keeps the j depth that is lost by looking only at the nonzero first digit. It requires no bound on the non-q CRT components.

## Literal new 2-adic constraint for 24737

Take k=24737, B=2^17=131072, P=155809. P is prime by trial division, with v2(ord_P 2)=4. Thus the deepest forced sibling has j=3. A hypothetical guard with total depth v=4,5,6 must respectively divide one of the EXACT integers below (absolute values), whose complete factorizations are:

- d=1: B−k=106335=3²·5·17·139.
- d=2: B²+k²=17791788353=8521·2087993.
- d=3: B⁴+k⁴=295522350248742476417, itself prime.

The respective 2-depths of doubling orders are (1,2,3,1), (2,2), and 3. None can serve the j=3 shell. Thus all covering guards on that shell have v≥7, so each covers at most 1/φ(2^(7−3))=1/8 of it. A finite cover MUST have at least eight distinct guards whose orders are divisible by 128, in fact they lie on this specific deepest sibling. Its period must be divisible by 128, stronger than the anchor's forced 16. This can be combined with the separate 541-axis period/height constraints, but it does not rule out arbitrary cover periods.

## Exact replay, primality included

The 69-bit cyclotomic numerator N has a Pocklington certificate using only F=2^7*401*11027*67931=38448528631936 > sqrt(N). The witnesses for q=2,401,11027,67931 are 3,2,2,2 respectively. As F divides N−1 and the four factors are verified prime by trial division, Pocklington's elementary order criterion proves N prime. The elementary quotient proof: for every prime divisor of N the stated power/gcd tests force its multiplicative group order divisible by each full prime-power part of F. Hence each prime divisor is >F>sqrt(N).

```python
from math import gcd,isqrt
def trial(n):
    return n>=2 and all(n%j for j in range(2,isqrt(n)+1))
assert all(trial(p) for p in [155809,3,5,17,139,8521,2087993,401,11027,67931])
k=24737; B=2**17
N=B**4+k**4
assert N==295522350248742476417
assert B-k==3**2*5*17*139
assert B*B+k*k==8521*2087993
F=2**7*401*11027*67931
assert (N-1)%F==0 and F*F>N
for p,a in [(2,3),(401,2),(11027,2),(67931,2)]:
    assert pow(a,N-1,N)==1
    assert gcd(pow(a,(N-1)//p,N)-1,N)==1
def v2ord(p):
    d=p-1
    while d%2==0: d//=2
    w=pow(2,d,p); j=0
    while w!=1:
        w=w*w%p; j+=1
    return j
assert [v2ord(p) for p in [155809,3,5,17,139,8521,2087993,N]]==[4,1,2,3,1,2,2,3]
```

Further depth may be forced by factoring the next homogeneous cyclotomic integers or by a factor-free test for all prime constituents of the required order. This is an actual finite-cover obstruction with verified prime factors, not prime discovery. The archived [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/residue-tree-precision), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3) and [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) all suggest the same retained depth parameter.
