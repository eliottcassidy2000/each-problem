# Mac-mini S75d: exact minimal cyclotomic recurrence of the physical comb column

[Archived S75d](https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173) correctly factors its three stated recurrences, but the analogous characteristic polynomial for the actual cap is speculative. We identify a concrete physical observable where the cyclotomic factorization is exact and minimal for every modulus and fixed speed, including the common-factor strata. This extends [S75b's folded Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/da746a74baf874d07dbbf9ccd9af0fa591187da9) using [the peer's PSD divisor decomposition](https://github.com/eliottcassidy2000/each-problem/commit/e650e73310d1b1d5ebc30ebbfd5415bd380334e2).

Fix rational danger mass r/P in lowest terms, 0<r<P, and one positive speed b. Let K(s,b) be the danger-comb overlap at δ=r/(2P), and define the integer physical scaled covariance column
```
W_b(s)=P² s b [K(s,b)−r²/P²],   s=1,2,...
```
Put h0=gcd(r,2P) (one or two), T=2Pb/h0. **The exact minimal constant-coefficient recurrence polynomial over Q is**
```
(X^T−1)/(X^(T/P)−1).
```
The sequence is periodic with fundamental period T. For the uncentered scaled overlap P² s b K(s,b)=r² sb+W_b(s), the minimal polynomial is the above quotient times (X−1)². The drift degree is exactly one (not the archived inferred moment depth). At threshold 1/14:
- b=1: Φ7Φ14, degree12 (not merely the real de Moivre cubic);
- b=2: Φ7Φ14Φ28, degree24;
- b=7: Φ49Φ98, degree84.
For r=2,P=7,b=1 the covariance polynomial is just Φ7. This is an exact recurrence of a pair observable, not of the full cap.

## Proof via literal harmonic selection

Write H_r(x,y)=ε_x ε_y min(A,B)(P−max(A,B)) using folded r x,r y residues mod2P as in S75b. The convergent sine representation is
```
H_r(x,y)=(2P²/π²) sum_{j>=1} sin(πrjx/P) sin(πrjy/P)/j².
```
Let d=gcd(s,b). Then W_b(s)=d² H_r(s/d,b/d). Möbius regrouping gives exactly
```
W_b(s)=sum_{k|b,k|s} k² sum_{h|k} μ(h)/h² H_r(hs/k,hb/k).
```
To verify rearrange k=h l; the coefficient of l²H_r(s/l,b/l) is sum_{h|d/l} μ(h), which vanishes except l=d. Substituting the sine series in a fixed k block selects exactly j coprime to k (the factor h^-2 cancels harmonic index scaling). Thus the block is zero away from multiples of k, and on s=k t it is
```
(2P²/π²) k² sum_{j>=1,gcd(j,k)=1} sin(πrjt/P) sin(πrj b/(Pk))/j².
```
It has period 2Pb; when r is even the period divides Pb because P is odd. Take the discrete Fourier transform on period N=2Pb. At frequency ℓ, a k block has support only if e=b/k divides ℓ. Put q=ℓ/e. The positive sine exponential contributes only when rj≡q (mod2P); the negative exponential when rj≡−q. In either case the second sine contributes ±sin(πℓ/P), exactly canceling the sign difference between the two sine exponents. Hence the Fourier coefficient is a common purely imaginary scalar proportional to sin(πℓ/P), multiplied by a nonnegative sum of k/j² over the admissible harmonics (the factor k is from k² and the relative support 1/k). Crucially no cancellations among divisor blocks or admissible harmonics are possible.

If P divides ℓ the sine is zero. For h0=2 (r even) odd frequencies also vanish, since every possible q then is odd and cannot equal rj mod2P. Conversely let P∤ℓ and h0|ℓ. If r is odd, choose e=gcd(b,ℓ), k=b/e. Then q is coprime to k and r invertible mod2P. The congruence rj≡q (mod2P) has a residue class with gcd(j,k,2P)=1; choose positive j in it avoiding every remaining prime divisor of k by CRT. If r is even (P odd), choose e the odd part of gcd(b,ℓ), k=b/e. Then q is even, and rj≡q mod2P is equivalent to (r/2)j≡q/2 modP. For all odd primes dividing both k and P, q/2 is a unit by choice of e, and parity is free. Again choose positive j coprime to k by CRT. Hence at least one strictly positive harmonic weight occurs. The Fourier support on period N is **exactly** {ℓ:h0|ℓ, P∤ℓ}.

Reduce to period T=N/h0. Because h0 and P are coprime, precisely the modes u mod T with P∤u survive. The missing roots are the set of T/P-th roots of unity. Every surviving mode is present, including u=1, so the fundamental period is T and the product of the corresponding distinct linear factors is the claimed minimal polynomial. On adding the nonzero linear drift r² b s, the root1 acquires exactly multiplicity two; no periodic mode changes. QED.

## Exact replay

1,134 physical columns for P=2,...,14, coprime r, b=1,...,18 were formed using the actual reduced gcd Green formula. For all 11,449 cyclotomic divisors of the predicted period, exact integer polynomial remainder tests of sum_s W_b(s) X^s agree with the stated support. SymPy replay:
```python
from math import gcd
from sympy import symbols, Poly, cyclotomic_poly, divisors
X=symbols('X')
def H(x,y,P):
    u=x%(2*P);v=y%(2*P)
    A=min(u,2*P-u);B=min(v,2*P-v)
    return (-1 if u>P else 1)*(-1 if v>P else 1)*min(A,B)*(P-max(A,B))
for P in range(2,15):
    for r in range(1,P):
        if gcd(r,P)!=1:continue
        for b in range(1,19):
            T=2*P*b//gcd(r,2*P)
            W=[]
            for s0 in range(T):
                s=s0 or T;d=gcd(s,b)
                W.append(d*d*H(r*s//d,r*b//d,P))
            F=Poly.from_list(W[::-1],X)
            for q in divisors(T):
                assert (not F.rem(Poly(cyclotomic_poly(q,X),X)).is_zero)==((T//P)%q!=0)
```

This assigns a provable minimal cyclotomic polynomial to a physical sequence and explains why the real cubic cannot replace the named phase modes. The factor at 1 measures polynomial degree plus one, not an automatic identification with moment order. The complete cap contains multiway overlap terms and has not been shown to satisfy this recurrence. No unrestricted LRC claim.