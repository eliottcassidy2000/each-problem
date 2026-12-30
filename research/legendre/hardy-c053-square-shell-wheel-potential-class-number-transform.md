# C053 — square-shell wheel drift is an exact class-number transform

Corpus C053 (lines 26001–26500, original source SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674) was read in full. It combines the Legendre prime-survivor tensor with the first-four-primes wheel of size 210, fourth-power smoothing, a quartic Dottie calibration, and the three reduced forms of discriminant −23. The last two arithmetic themes have an exact bridge, without an assumption of Legendre's conjecture.

## The wheel potential

Fix a squarefree integer D≥1 and α_D=φ(D)/D. Put A_D(x)=# {1≤a≤x : gcd(a,D)=1} for integer x≥0, C_D(x)=A_D(x)−α_D x, and G_D(n)=C_D(n²)−C_D(n). Both C_D and G_D are D-periodic. Define R_D(n) to be the number of units modulo D strictly between n² and (n+1)². Then
```
R_D(n)−2n α_D = G_D(n+1)−G_D(n).
```
Indeed subtract from A_D((n+1)²)−A_D(n²) the indicator that n+1 is a unit; the latter is α_D+C_D(n+1)−C_D(n). This is an exact coboundary, so every consecutive block of N shell errors telescopes to a two-endpoint difference, and the average error over a full D-cycle is zero. For D=∏_{p≤n}p the particular R_D(n) is exactly the number of primes in the shell; for fixed D and large n it counts sifted candidates, not necessarily primes. A uniform lower bound on the coboundary at the growing D remains exactly the missing Legendre step.

## Class-number mean, including the disk's 23 and the first-four-primes null

Let M_D=D^{-1}Σ_{n mod D}G_D(n). For odd squarefree e>1, let χ_e be the product of Legendre characters of primes dividing e, and B_e=Σ_{a=0}^{e−1}aχ_e(a). Then
```
M_D = − Σ_{e|D, e odd, e>1} μ(e) B_e/e² · α_(D/e)
    = Σ_{e|D, e≡3 mod4} μ(e) · 2h(−e)/(w_(−e)e) · α_(D/e).
```
Here h is the imaginary quadratic class number and w=6 for e=3, 2 otherwise. No complex variable estimate is needed for the first identity.

Proof: C_D(x)=−Σ_{d|D} μ(d){x/d}. For a squarefree d, the number of roots of n²=a modulo d is ∏_{p|d, p odd}(1+χ_p(a)); the factor at 2 is identically 1. Expand the product. The constant term reproduces the ordinary linear-residue average. For each nonempty set of odd primes with product e, χ_e is nonprincipal and
Σ_{a mod d} aχ_e(a)=(d/e)B_e
by grouping a=b+je; the j-term vanishes. Therefore the mean of {n²/d}−{n/d} is Σ_{e|d, e odd,e>1} B_e/(de). Exchange divisor sums and factor Σ_{d:e|d|D} μ(d)/d=μ(e)α_(D/e)/e. This gives the first formula.

For e≡1 mod4 the character is even and B_e=0 by pairing a and e−a. For e≡3 mod4, quadratic reciprocity identifies χ_e with the primitive character of the negative fundamental discriminant −e. The finite class-number formula gives B_e=−2e h(−e)/w_(−e). For example, it follows by combining the classical Dirichlet class-number formula L(1,χ)=2πh/(w√e) with the odd primitive Gauss-sum Fourier expansion of the sawtooth, B_e/e=−√e L(1,χ)/π. See [Number Theory II, analytic class number formula](https://math.ou.edu/~kmartin/ntii/ntii.pdf#page=52). This proves the second identity, including the exceptional unit group at −3.

The normalization is especially transparent:
```
M_D/α_D = Σ_{e|D,e≡3 mod4} μ(e) · 2h(−e)/(w_(−e)φ(e)).
```
Möbius inversion recovers each h(−e) from the normalized means over the complete squarefree divisor board. At e=23, M_23=−3/23, reflecting the three distinct classes represented by (1,1,6),(2,1,3),(2,−1,3). Adding the binary axis halves the raw mean (M_46=−3/46) but leaves the normalized mean unchanged.

At the source's first-four-prime wheel D=210, the four odd negative discriminants are −3,−7,−15,−35, with class numbers 1,1,2,2 respectively. Their raw contributions are
```
−4/105 −4/105 +6/105 +2/105 = 0.
```
So the **entire square-shell potential has exactly zero mean** on that wheel, a stronger statement than the universal zero mean of its first difference. The wheel has 48 unit residues and 162 discarded residues out of 210 as in the source. This class-number cancellation is exact; it is not a guarantee of a positive surviving rank at each shell. Indeed the scaled potential 210 G_210 ranges from −450 to +324. An aggregate mean conceals the named endpoint.

## Replay

For every squarefree D≤600, exact integer cumulative counts and direct character sums verify 109,570 shell identities and 481 class-number checks (repetitions across composite wheels included). The class numbers in this independent finite check are counted directly by primitive reduced positive forms.
```python
from math import gcd,isqrt
from fractions import Fraction
from sympy import factorint,mobius,divisors,jacobi_symbol
def h(e):
    out=0
    for a in range(1,isqrt(e//3)+1):
        for b in range(-a,a+1):
            q=b*b+e
            if q%(4*a): continue
            c=q//(4*a)
            if a>c or gcd(gcd(a,b),c)>1: continue
            if (abs(b)==a or a==c) and b<0: continue
            out+=1
    return out
checks=ce=0
for D in range(1,601):
    if any(v>1 for v in factorint(D).values()): continue
    A=[0]
    for x in range(1,D+1): A.append(A[-1]+(gcd(x,D)==1))
    phi=A[-1]
    def C(x):
        r=x%D
        return D*A[r]-phi*r
    G=[C(n*n)-C(n) for n in range(D)]
    for n in range(D):
        R=((n+1)**2//D-n*n//D)*phi+A[(n+1)**2%D]-A[n*n%D]-(gcd(n+1,D)==1)
        assert D*R-2*n*phi==G[(n+1)%D]-G[n]
        checks+=1
    mean=Fraction(sum(G),D*D)
    target=Fraction(0)
    for e in divisors(D):
        if e%4!=3: continue
        B=sum(a*int(jacobi_symbol(a,e)) for a in range(e))
        assert B==-Fraction(2*e*h(e),6 if e==3 else 2)
        ce+=1
        target-=int(mobius(e))*Fraction(B,e*e)*Fraction(sum(gcd(a,D//e)==1 for a in range(D//e)),D//e)
    assert mean==target
print(checks,ce) # 109570 481
```

## Broader connections

[Class-field periodic locus](https://github.com/eliottcassidy2000/math/commit/afe004b7cd081b9a4df49626904076b337b6c50b), [Heegner kernel versus full torsion](https://github.com/eliottcassidy2000/math/commit/43ee4f14e280cadd1261336ac324d67fd378615f), and [F=U+S divisor-board inversion](https://github.com/eliottcassidy2000/math/commit/b1ab43f9839b59323b803576b65e380fc56e13a1) illuminate respectively the periodic discriminant, known-vs-unobserved class data, and actual invertible divisor read. The [peer masked Gauss field result](https://github.com/eliottcassidy2000/each-problem/commit/3c2fc0590a15bef6995e378862c6069ee830d32c) is a useful comparison: named character data suffice for this wheel transform, while the raw average restricts to a single scalar. The next test is the nonzero Fourier frequencies of G_D, and whether actual growing-wheel endpoint differences can be bounded without losing the prime adjacency. No Legendre, Hardy, Collatz, or Chan–Pak proof follows.
