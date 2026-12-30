# Seven-window sublevel: 3/5 two-coordinate selection and sharp infinitesimal law

Follow-up to [restricted seven-window floor](https://github.com/eliottcassidy2000/each-problem/commit/0282096e1b4e2cf46f1e929e605e4b3f4489709b), the peer's [exact trapezoid overlap](https://github.com/eliottcassidy2000/each-problem/commit/45c1131c576b7faff0fcc739d60c7ef4eacd9c60), and the subsequent 2/3 selection improvement. All seven marks are used to choose the pair; no independence assumptions.

For any seven distinct integer offsets U and 0≤t≤1/49,

    measure{x:F_U(x)≤t} ≤ (21/5)t.

This replaces the preceding (14/3)t bound by a uniform smaller constant. It is not asserted sharp. Here F_U is the sum of the positive excesses above 1/7 of the seven cyclic gaps. Let d be the smallest ordinary consecutive gap and let δ=7t. For any positive difference D between two offsets, F_U≤t implies ||7dx||,||7Dx||≤δ.

## Finite ratio elimination

For coprime a=d/g,b=D/g with b≥6a, the exact two-band intersection is

    V=(ab)^−1 sum_{k∈Z} max(0,min(2aδ,(a+b)δ−|k|)).

This is the peer's literal trapezoid count: by the coprimality, every difference of tooth centers modulo 1 occurs once, and the intersection length is the clipped sum of the two half-widths less their separation. Dividing by δ, the ratio changes monotonically between rational breakpoints δ=k/(b±a). For b≥70, integral plus center height bounds V/δ≤4δ+2/b≤4/7+2/70=3/5. For b<70 the exact finite replay of 245 coprime pairs and 3,293 breakpoint tests gives exactly the following exceptional *ratios b/a* for which V/δ>3/5 is possible:

    B={8,9,23/2,15,16,22,23,29,36,43}.

We now show that among seven points with minimum separation d, there is a difference D≥6d with D/d not in B. Normalize d=1. If the diameter R is not exceptional, done. Otherwise suppose every distance ≥6 is exceptional. Normalize endpoints to 0,R. Each interior point x either has both endpoint distances <6 (the open interval (R−6,6)), or at least one endpoint distance lies in B. In the latter case x is a member of the finite candidate set {b,R−b:b∈B} satisfying both endpoint conditions and spacing ≥1 from each endpoint. Two candidates can coexist only if their distance is at least 1 and either less than 6 or in B.

The open central interval has packing capacity max(0,ceil(12−R)). The finite candidate compatibility graph has the following maximum clique size (scale positions by 2 for exact arithmetic). Counting the two classes separately even allows impossible cross-contacts, so this is an upper bound:

    R       8  9  23/2  15  16  22  23  29  36  43
    clique  0  1    3    2   2   0   2   0   0   0
    central 4  3    1    0   0   0   0   0   0   0

Every total is at most four. But five interior points are required. Contradiction. The selected named difference D therefore has V≤(3/5)δ, proving the theorem.

## Joint integration without throwing away core length

For m seven-windows and a measurable E of length λ, the multidimensional layer cake and union bound on bad sublevels give

    ∫_E product F_i ≥ ∫_{[0,T]^m} (λ−CΣt_i)_+ dt
      = Σ_{j=0}^m (−1)^j binom(m,j)(λ−jCT)_+^(m+1)/(C^m(m+1)!),

where T=1/49, C=21/5. The equality follows by coordinatewise inclusion-exclusion on the positive simplex, translating each coordinate constrained to exceed T. Smaller-window factors multiply their fixed lower factors. This keeps the entire core's length, instead of replacing it by min(λ,CT). In particular when |B_core|≤6, λ≥1/7, one seven-window has restricted floor ≥λ/49−C/(2*49²)≥1/490. The formula proves a stronger bound for the stated seven-window branch; larger windows remain open.

## Sharp slope at infinitesimal t (fixed U)

Normalize U by translation and gcd of differences to integer gcd one, minimum 0, width W. Multiplication by that gcd preserves full-circle sublevel mass. If F_U(x)=0 all seven gaps must be 1/7, hence 7ux is integral for every u∈U, so 7x is integral. There are exactly six zeros j/7, j=1,...,6, iff the seven offsets form a full residue system modulo 7; otherwise there are no zeros, and compactness gives a strictly positive minimum for that fixed U.

At j/7 order the offsets by their residues ju mod7. Denote this cyclic order p_0,...,p_6, and S_j=sum_i (p_(i+1)−p_i)^+ (indices cyclic). Near the zero, gap derivatives are exactly these signed differences; positive and negative totals agree. Thus F_U(j/7+ε)=S_j|ε| for sufficiently small ε. Away from the zero neighborhoods F has positive minimum, so for all sufficiently small t (depending on U),

    measure{F_U≤t} = 2t Σ_{j=1}^6 1/S_j.

Every S_j≥W by total variation from minimum to maximum around the cycle. For W≥9 the coefficient is at most 12/9=4/3. W=7 is impossible for a full residue system including both endpoints. W=6 forces U=0,1,...,6, with slopes 6,12,10,10,12,6 and coefficient 7/5. W=8 forces U={0,2,3,4,5,6,8}, with slopes 12,12,10,10,12,12 and coefficient 16/15. Thus the exact maximal infinitesimal coefficient is **7/5**, attained only by translated/dilated consecutive seven-sets. This is a pointwise-in-U asymptotic statement; it does not bound the uniform finite-threshold ratio by 7/5.

## Reproducible finite ratio certificate

```python
from fractions import Fraction as F
from math import gcd,ceil
from itertools import combinations
Bad=set(); pairs=tests=0
for b in range(6,70):
    for a in range(1,b//6+1):
        if gcd(a,b)!=1: continue
        pairs+=1
        fail=F(2,b)>F(3,5)
        for p,q in [(1,7)]+[(p,q) for q in (b+a,b-a) for p in range(1,q//7+1)]:
            tests+=1
            K=((a+b)*p)//q; k=((b-a)*p)//q
            S=2*a*p*(1+2*k)+2*(K-k)*(a+b)*p-q*(K*(K+1)-k*(k+1))
            assert S>=0
            fail|=5*S>3*a*b*p
        if fail: Bad.add(F(b,a))
assert (pairs,tests)==(245,3293)
assert Bad==set(map(F,[8,9,F(23,2),15,16,22,23,29,36,43]))
ok=lambda x:x<6 or x in Bad
for R in sorted(Bad):
    C={x for b in Bad for x in (b,R-b) if 1<=x<=R-1 and ok(x) and ok(R-x)}
    C=sorted(C); size=0
    for r in range(len(C)+1):
        if any(all(y-x>=1 and ok(y-x) for x,y in combinations(A,2)) for A in combinations(C,r)):
            size=r
    assert size+max(0,ceil(12-R))<=4
```

Three archive lenses: [kernel-checked arc trapezoid credit](https://github.com/eliottcassidy2000/math/commit/40bf53e828a6f1a1931252c38013bf6cafb1f16c), [exact gap-race walls](https://github.com/eliottcassidy2000/math/commit/b432c9df5bfea9fa22b8f80a87c0b21303e083b4), [metagraph completeness versus diameter](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). The last analogy is explicitly limited: the diameter alone does not identify the good ratio here; five internal marks eliminate every exceptional diameter by a compatibility graph. This complements the preceding exact two-coordinate and physical seven-window proof; it is not an unrestricted LRC result.
