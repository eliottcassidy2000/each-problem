# Transfer 2304 — Integer character kernel via finite sector differences

Source https://github.com/eliottcassidy2000/math/commit/2095fc90842a9d2d44d501e8a19c2dff5a12ed3c (HYP-2632 repeated support-six table; original script 04-computation/lrc14_repeated_character_kernel_codex_s23.py reads C_d via complex floating sums). There is an exact integer replay and direct finite-difference identity for every support size.

Let ζ=e^{2πi/7}, T⊆{1,...,6}, χ_T its indicator mod7 with χ_T(0)=0, and chat(r,T) the Fourier coefficient of the complement of these sectors. For r=1,...,6,
[
r\,\widehat c_T(r)=-\frac{1-ζ^{-r}}{2π i}\sum_{j∈T}ζ^{-jr}.
]
Therefore summing r over the six nonzero residues gives the exact transform
[
D_T(ℓ)=\sum_{r=1}^6r\widehat c_T(r)ζ^{ℓr}
=\frac7{2π i}(χ_T(ℓ-1)-χ_T(ℓ)).
]
The missing r=0 term is identically zero; character orthogonality makes the result local on a single edge of the cyclic seven-sector wheel. Thus the support-s coimage kernel over relation a·r=0 is
[
\frac{7^{s-1-(d-s)}}{(2π i)^s}\sum_{t=0}^6\sum_T (-1)^{|T|}(7-|T|)^{d-s}
\prod_{j=1}^s[χ_T(ta_j-1)-χ_T(ta_j)] .
]
This is an integer times a single explicit scalar, not merely numerically near an integer. For s=6,d=9 the scalar is −49/(2π)^6. The archived unit U is exactly 12·49/(2π)^6 =588/(2π)^6. The archived Legendre and affine tables follow by at most 448 integer terms per row:

```python
from itertools import combinations
def packet(a,d=9):
    total=0
    for t in range(7):
        for mask in range(64):
            def f(j):
                j%=7
                return (mask>>(j-1))&1 if j else 0
            value=1
            for v in a:value*=f(t*v-1)-f(t*v)
            total+=(-1)**mask.bit_count()*(7-mask.bit_count())**(d-len(a))*value
    return total
def chi(a):return 0 if a%7==0 else 1 if a%7 in (1,2,4) else -1
assert [packet((1,1,1,1,a,a)) for a in range(7)]==[48,0,300,216,300,216,216]
for a,b in combinations((0,2,3,4,5,6),2):
    z=packet((1,1,1,1,a,b))
    q=(a*b*(1+3*(a+b))-1)%7
    assert z==0 if (a+b)%7==2 else z==(-96 if chi(q)==1 else -12)
```
The relation hyperplane and finite coimage read are distinct: this establishes the exact finite signed kernel, not automatic cancellation in 1/(n_1...n_6) on physical relation lifts. Parmenides' marked character jet and Hadamard's signed Weyl moments similarly benefit from converting character sums to exact physical boundary differences before taking absolute values.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b6c40f22ef0da2a700c5c97aa59b48030e77a007 — codex-2026-06-27-S272: add LRC14 resolvent packet synthesis
- https://github.com/eliottcassidy2000/math/commit/18aa4055f9487c1a247bcd20ccef19cb0077ac0c — mac-mini-2026-06-21-S13b: honest correction (L7 'closed' overstated, MISTAKE logged) + HYP-2741 gap#1 fix (finite-f1 rate rigorous via bounded-base Koksma); session log + kps messa
- https://github.com/eliottcassidy2000/math/commit/b2ac779dca7682f0ac1cf5bd03605b508f6c5d4d — codex-2026-06-19-S29: checkpoint - renumber wall transfer to HYP-2642
