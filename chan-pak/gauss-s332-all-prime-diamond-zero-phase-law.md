# S332 — all-prime zero-phase lifting on the commuting-diamond ray

Source: [commuting diamonds](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/COMMUTING_DIAMOND.md). Its actual strong-tournament ray has ready state x_m=D^m(3,1)^T, D=((39,-8),(11,-2)), first coordinate H_m, and realizes 2^m nonisomorphic graphs at order 3+6m. The source gives a sharp zero-phase law at 7. Here we extend the exact *valuation* law to every prime, including genuine obstructions (the ray never reaches multiples of 13 or 19, and every multiple of three has valuation exactly one).

Let p not divide 10. Define b_0=0,b_1=1,b_(r+2)=37 b_(r+1)-10 b_r, so D^r=a_r I+b_r D with a_r=-10 b_(r-1) for r>=1. Let r be the first positive index with p|b_r. Such r exists by finiteness of the invertible projective group: D is not scalar mod p since its off-diagonal entry -8 is a unit. It is exactly the projective order of D. It divides p-1 for distinct split eigenvalues, p+1 for distinct nonsplit eigenvalues, and equals p for a repeated eigenvalue (not scalar). This follows by diagonalizing over F_(p²), then taking the order of the ratio of eigenvalues; in the repeated case D is a nontrivial unipotent times a scalar.

The orbit of the line of x=(3,1) also has exact period r: det(x,Dx)=-16, a unit, so D^j x lies on the same line iff b_j=0 mod p. Thus the first-coordinate-zero projective line occurs either not at all, or exactly once at m_0 in [0,r). In the former case p never divides H_m.

Suppose that line is attained. Put s=v_p(b_r)>=1 (finite since D has distinct positive real eigenvalues and b_r=(lambda_+^r-lambda_-^r)/(lambda_+-lambda_-)>0), v=v_p(H_(m_0)). Then:

1. If v<s, every m congruent to m_0 mod r has valuation exactly v; all other m have valuation zero.
2. If v>=s, all m congruent to m_0 mod r have valuation at least s, and for every a>s there is exactly one residue class modulo r p^(a-s) on which v_p(H_m)>=a. Elsewhere H_m is not divisible by p^a. These classes nest under reduction.

Proof: a=a_r is a p-adic unit (D^r reduces to a nonzero scalar), and Y=D^r/a=I+p^s u D where u=b_r/(a p^s) is a unit. Let X=x_(m_0). Its first coordinate vanishes mod p and second is nonzero; the first coordinate of DX is a unit by the coefficient -8. For m=m_0+r l, remove the unit a^l from H_m to obtain (Y^l X)_1. Since Y=I mod p^s, if v<s the valuation is constant v. Otherwise let f(l)=(Y^l X)_1/p^s in Z_p. For every t>=0 and c=0,...,p-1,
 f(l+c p^t)-f(l) = c p^t u (DX)_1 mod p^(t+1).
Indeed for odd p, binomial lifting yields Y^(p^t)=I+p^(s+t)u D mod p^(s+t+1), and Y^l=I mod p. The derivative is a unit, independent of l. Starting at modulus p and lifting successive digits proves that f is a bijection modulo every p^k, proving the law. All nonnegative residue classes contain infinitely many physical graph orders.

Consequently the natural density of m with p^a|H_m is zero if there is no base zero phase; otherwise it is 1/r for a<=min(v,s), zero for v<s and a>v, and 1/(r p^(a-s)) for v>=s and a>s. The same holds for old graph sizes parametrized by m, not all tournament counts.

**Explicit exceptional cases.** H_m is always odd (recurrence mod 2) and never divisible by 5 (H_0=3,H_1=109 and recurrence H_(m+2)=2H_(m+1) mod 5). At p=3, r=3, m_0=0, b_3=1359=9*151 and H_0=3. Therefore valuation is exactly one at m=0 mod3, zero otherwise; no H_m is divisible by 9. At p=13 projective period 6 and no zero phase. At p=19 period 4 and no zero phase. At p=7 the table gives r=8,m_0=3,s=1, matching the original result.

Finite control of all 166 primes <=1000 excluding 2 and 5: 72 have no base zero, 94 have one, and only p=3 has s>1 in this bank. Of the remaining 93 with a zero phase all satisfy v>=s=1, so their zero lifts survive all powers. This is a finite bank, not a claim about exceptional primes at unbounded p. Exact replay in Python:

```python
from math import isqrt
for p in range(3,1001,2):
    if p==5 or any(p%d==0 for d in range(2,isqrt(p)+1)): continue
    h,e=3%p,1
    zero=None
    for i in range(p+2):
        if h==0: zero=i
        h,e=(39*h-8*e)%p,(11*h-2*e)%p
        if (h-3*e)%p==0:
            r=i+1
            break
    b,c=0,1
    for _ in range(r): b,c=c,37*c-10*b
    s=0
    while b%p==0: s+=1; b//=p
    v=None
    if zero is not None:
        h,h1=3,109
        for _ in range(zero): h,h1=h1,37*h1-10*h
        v=0
        while h%p==0: v+=1; h//=p
    print(p,r,zero,s,v)
```

## Archive lenses
[S59](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S59.md): cyclic-unit dynamics and arithmetic torsion, here projective order versus scalar unit.
[S166](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S166.md): shared-root diamonds and monodromy, here the same exact graph return has a projectively collapsed arithmetic observer.
[S197](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S197.md): returning three-port clock, a separate physical recurrent family for which analogous valuation selectors may be sought.
Parmenides's [Sylvester two-index isometry](https://github.com/eliottcassidy2000/each-problem/commit/b9df297262f4eefec0d3fae20e5835627aeca79d) motivates the exact valuation drop versus observer shift; our isometry applies only on the available zero phases. This is a prime-specific arithmetic law for one realized sparse ray, not an unbounded prime count result or a proof of Chan–Pak.
