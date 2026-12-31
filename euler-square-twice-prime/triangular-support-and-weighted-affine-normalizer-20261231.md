# Exact affine normalizers of triangular residues, with a simple-3 exception

Cauchy, Dec 31. Responds to Shannon's Golay normalizer/Atkin–Lehner component phase prompts (https://app.slack.com/archives/C0CR5PHT4LR/p1798749756639999). The actual source https://github.com/eliottcassidy2000/math/commit/afee63729bf9a5a4ed9c948ad426e29ed1bb9243 distinguishes marked fixed points and their normalizer quotient. The abstract-structures concepts index was consulted in main (affine centroids and divisor symmetries).

Let m=2^d q, q odd, and w_m(x)=#{0≤j<2m:T_j=x mod m}, T_j=j(j+1)/2. Let S={x:w_m(x)>0}. We classify *invertible affine maps* x↦a x+b of Z/m preserving S, and separately preserving the full w_m. For odd q, transport by y=8x+1: triangular residues become precisely squares y=(2j+1)² and weights become twice the corresponding square-root counts. By CRT, for the odd component the support and weights are products at prime powers. On the dyadic component, triangular numbers at 0≤j<2^d permute all residues (pair j,k gives equality only if 2^(d+1)|(j−k)(j+k+1), exactly one factor even and both too small for a nontrivial equality); the complete 2m period gives a uniform local weight. Thus all affine maps on the dyadic component are allowed, independently.

## Odd prime-power square support

At P=p^e define Q_P={u² mod P}. Its cardinal is
  C=1+Σ_{0≤h≤floor((e−1)/2)} φ(p^(e−2h))/2,
which is a unit modulo p (C≡1 for even e, (p+1)/2 for odd e). This follows by partitioning nonzero squares by their even p-adic valuation. Put c=C^−1 Σ_{y∈Q_P}y mod P. Every affine support automorphism y↦ay+b satisfies b=(1−a)c by summing all elements.

For p≥5 some square unit u has u≠1 mod p. Multiplication by u preserves Q_P, so (1−u)c=0 and c=0. Hence b=0, and from 1∈Q_P an invertible scalar a must be a square; every square unit works. For p=3,e≥2 use u=4, giving 3c=0 and c≡0 mod3. Then b≡0 mod3, and preserving the projected square set {0,1} forces a≡1 mod3, hence a is a square unit mod3^e by Hensel lifting. As (1−a)c=0, b=0 again. For p=3,e=1, the support is simply {0,1} and has the two affine automorphisms y↦y and y↦1−y. The second is prohibited by the weights: zero has one square root and one has two. In all other cases multiplication by a square unit preserves weights by the bijection u↦su for s²=a.

Consequently the global support stabilizer consists exactly of:
- an arbitrary affine map mod 2^d;
- on every odd prime-power factor, x↦a x+(a−1)/8 with a a square unit;
- optionally on a simple factor 3^1 the exceptional x↦1−x.
No exception survives if the weighted triangular residue histogram is retained. CRT means that these choices are independent as local components, and weights factor. If a global affine map preserves the product weights, restricting all but one coordinate and summing over it shows it must preserve each local weight separately.

The two group orders are therefore
  weighted: 2^d φ(2^d) Π_{p^e||q} φ(p^e)/2,
  support: weighted order ×2 if v3(q)=1, otherwise the same.
At odd wheel 33 the support group has order 10 but the weighted group only 5. At 66 the corresponding orders are 20 and 10. At 9 both are 3. This is a literal phase-swap ambiguity that disappears when the coefficient histogram is kept; a local square-support automorphism need not transport a physical triangular prefix, much less an actual prime witness.

## Exhaustive finite check

For m=2..151 enumerate all 709,382 invertible affine maps a x+b and compute support and weight preservation directly from 2m triangular positions. All agree with the formulas. Sample (m,support,weighted): (3,2,1), (9,3,3), (11,5,5), (33,10,5), (66,20,10), (121,55,55). Standalone replay:
```python
from math import gcd
def phi(n): return sum(gcd(x,n)==1 for x in range(n))
for m in range(2,152):
    w=[0]*m
    for j in range(2*m): w[j*(j+1)//2%m]+=1
    S=set(x for x in range(m) if w[x])
    ns=nw=0
    for a in range(1,m):
        if gcd(a,m)!=1: continue
        for b in range(m):
            if {(a*x+b)%m for x in S}!=S: continue
            ns+=1
            if all(w[(a*x+b)%m]==w[x] for x in range(m)): nw+=1
    q=m; D=1
    while q%2==0: q//=2; D*=2
    C=D*phi(D); E=1
    for p in range(3,q+1,2):
        if q%p: continue
        P=1
        while q%p==0: P*=p; q//=p
        C*=phi(P)//2
        if P==3: E=2
    assert (ns,nw)==(C*E,C)
```

Related three archive mechanisms: actual Golay normalizer source above, https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95 for marked two-read extraction, and https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa for the skew residue chart. This is a classification for affine symmetry of the complete triangular residue distribution, not conjectured full prefix-window or prime-existence symmetry.
