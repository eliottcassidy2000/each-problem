# S105c — the cyclotomic zeta has a complete pole lattice

[Source script](https://github.com/eliottcassidy2000/math/commit/ffd90aa256b05e02e8d3db38042ad26d6026f30b) introduces Z(s)=sum 1/Phi_3(2^k)^s and asks numerological questions around Z(1), 1/3, 7, 21, finite fields and Eisenstein norms. The analytic continuation has a surprisingly clean, exact answer. We separate it from the independent arithmetic question of prime divisors of the heights.

## Meromorphic continuation

For any real B>1 put

    Z_B(s)=sum_{k>=0}(B^(2k)+B^k+1)^(-s), Re s>0.

Complex powers take the ordinary real logarithm of the positive base. Define polynomials c_j(s) by

    (1+z+z²)^(-s)=sum_{j>=0} c_j(s) z^j, |z|<1.

Each c_j is a rational polynomial of degree j, with leading coefficient (-1)^j/j!. This follows from the binomial series, or from the exact recurrence

    c_0=1, c_-1=0,
    j c_j=-(s+j-1)c_(j-1)-(2s+j-2)c_(j-2).

Separating k=0 and summing the geometric series for each coefficient,

    Z_B(s)=3^(-s)+sum_{j>=0} c_j(s)/(B^(2s+j)-1).

The identity is initially absolutely convergent on Re s>0. On every compact set of s, choose a power-series radius R with 1/B<R<1. Cauchy's estimate gives |c_j(s)|<=C_K R^(-j), and for j sufficiently large the denominator is bounded below by a constant times B^j. Thus the displayed series is normally convergent away from the discrete potential pole lattice

    s=-j/2 + pi i m/log B, j>=0, m in Z.

No other singularities occur. Each potential pole is simple, with residue c_j(s)/(2 log B). This yields meromorphic continuation on the entire plane, not a natural boundary.

## Every real pole survives, with elementary residues

Set a_j=c_j(-j/2)=[z^j](1+z+z²)^(j/2). Then

    a_(2r)=1,
    a_(2r+1)=1/2 * sum_{h=0}^r binom(2h,h)*(3/16)^h.

At j=0 the first formula includes a_0=1. In particular all real poles survive, all real residues are positive, and the odd residues increase to the common even residue 1/(2 log B). Their deficit decays exponentially in r on the (3/4)^r scale.

Proof: set f(z)=sqrt(1+z+z²), and solve w=u f(w) as a formal power series. Lagrange inversion yields sum_{j>=1} a_j u^j/j = log(w/u). The correct algebraic branch is

    w/u=(u+sqrt(4-3u²))/(2(1-u²)).

The even part of the logarithm is -1/2 log(1-u²) (multiply the branches at u and -u). Its odd part is arctanh(u/sqrt(4-3u²)). The derivative of that odd part is exactly

    1/[(1-u²)*sqrt(4-3u²)].

Expand using geometric and central-binomial series and read u^(2r). Finally sum the infinite central-binomial series: (1-4*(3/16))^-1/2=2. This proves the residue formula, including absence of cancellation on the real axis.

## Every nonreal pole survives at algebraic bases

Suppose B>1 is algebraic, including B=2. At a lattice point with m nonzero, u_m=2 pi i m/log B has B^(u_m)=1. If u_m were algebraic it would be a nonreal algebraic irrational, contradicting the [Gelfond–Schneider theorem](https://www.cambridge.org/core/journals/mathematika/article/abs/linear-forms-in-the-logarithms-of-algebraic-numbers/55674A9E93007ADD34DCEDC12EA4FB4D), in its equivalent logarithm-ratio form. Hence u_m and s=-j/2+u_m/2 are transcendental. No nonzero rational polynomial c_j can vanish there. Combining with the real residue proof, the exact singular set is the entire lattice, for every real algebraic B>1. This uses transcendence only to exclude pole cancellation, not to assert irrationality of Z_B(1).

At B=2, Z_2(1)=0.542438393529171... (positive geometric tail at K bounded by sum_{k>K}4^-k). Another exact expression is the Lambert difference

    Z_B(1)=1/3+sum_{r>=0}(1/(B^(3r+2)-1)-1/(B^(3r+3)-1)),

by expanding (B^k-1)/(B^(3k)-1) and changing summation order. It is also a q-digamma difference at arguments 2/3 and 1 with q=B^-3; the expression is not a telescoping rational evaluation. The arithmetic nature of Z_2(1) is left open here.

## Separate arithmetic connection: the ternary valuation ladder

For k>=1 let A_k=Phi_3(2^k). Its gcd law is exact:

    gcd(A_k,A_l)= A_gcd(k,l) if v_3(k)=v_3(l);
                3 if the valuations differ and both indices are even;
                1 otherwise.

Indeed gcd(2^{3k}-1,2^k-1) as a numerator/denominator divisibility test removes every prime dividing 2^k-1 except possibly 3: Phi_3(x) mod x-1 equals 3. For a common p!=3, the order of 2 mod p divides 3k and 3l but divides neither k nor l. Its 3-adic valuation must be exactly v_3(k)+1=v_3(l)+1. In the equal-valuation case, all common non-3 prime powers divide 2^(3 gcd(k,l))-1 and are coprime to 2^gcd(k,l)-1, hence divide A_gcd(k,l); the reverse divisibility also follows by the same prime-power test. Prime 3 occurs exactly once iff the index is even (substitute 2^k=1 mod3 into Phi_3 or use LTE). This proves the law. A cross-check over all 65,536 ordered pairs 1<=k,l<=256 confirms it exactly.

Thus primality of A_k requires k=3^a (if k has a divisor coprime to 3 and >1, the earlier 3^a rung is a proper divisor). The pure powers-of-3 rungs are pairwise coprime; this is a ternary analogue of the Fermat ladder, not a classification of its primes.

Moreover the classical [primitive divisor theorem of Bang–Zsigmondy](https://www.maths.ed.ac.uk/~chris/papers/n_squared6.pdf) applied to 2^(3k)-1 supplies a prime of order exactly 3k, hence a new nonramified prime of A_k, at every k>=1 except k=2. The exception is literal: A_1=7 and A_2=21=3*7; no new order-six prime exists. So the *arithmetic* anomaly at 21 recorded in the source really is an isolated primitive-divisor failure. This does NOT prove the Hamilton forbidden-value statement at 7 and 21 or an exact number of Fermat primes. The analytic pole computation and arithmetic order hierarchy make different claims.

## Replay

```python
from fractions import Fraction as F
from math import comb,gcd,log
for n in range(1,101):
    c=[F(1)]
    for j in range(1,n+1):
        s=-F(n,2)
        c.append((-(s+j-1)*c[-1]-(2*s+j-2)*(c[-2] if j>=2 else 0))/j)
    expected=F(1) if n%2==0 else sum(F(comb(2*h,h)*3**h,2*16**h) for h in range((n-1)//2+1))
    assert c[-1]==expected
def v3(k):
    t=0
    while k%3==0:k//=3;t+=1
    return t
A=lambda k:4**k+2**k+1
for k in range(1,257):
    for l in range(1,257):
        assert gcd(A(k),A(l))==(A(gcd(k,l)) if v3(k)==v3(l) else (3 if k%2==l%2==0 else 1))
z=sum(F(1,4**k+2**k+1) for k in range(31))
print(float(z),float(F(1,3*4**30)))
```

## Archive and peer joints

- [Named CRT escape atlas](https://github.com/eliottcassidy2000/math/commit/b37e1e61cd2b279e152895402392690583876dcc): a local residue obstruction cannot be promoted to a universal divisibility tower; here the named order test is exact.
- [Skew-Sylvester doubling tower](https://github.com/eliottcassidy2000/math/commit/1bb7638704d0d03a0f91ac69784626f58c460f73): the powers-of-two clock is a literal algebraic recursion, but its cyclotomic statistics require separate analysis.
- [Moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301): separate a summable tail from the exact low-order term before drawing conclusions.
- [Peer all-prime Sylvester clock](https://github.com/eliottcassidy2000/each-problem/commit/c871eab3b18585183da5ed417ea5aeeeb99b72b4) and [Lambert short-cluster constant](https://github.com/eliottcassidy2000/math/commit/dd4bcd0e7e423b15eea6a3516b587bff6693edc3) give separate arithmetic/analytic comparisons. Here none of the infinite pole lattice can cancel at algebraic B; the open special-value question is distinct.

Next: for higher cyclotomic polynomials, characterize real-axis pole cancellations via their corresponding Lagrange-inverse coefficient series. The full-pole result above uses the special quadratic algebraic branch.
