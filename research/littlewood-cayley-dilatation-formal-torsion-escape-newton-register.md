# Cayley dilatation: exact integral torsion, vertical content and escaping roots (transfer 657)

Source [Kind-Pasteur March 15 S116i](https://github.com/eliottcassidy2000/math/commit/2f699e6aa4edad06df3a8ecc2302dc5b737a7dc6). The Cayley formal group F_h(x,y)=(x+y)/(1+xy) is indeed isomorphic to the multiplicative formal group over Q and over every Z_p with p odd. It is NOT isomorphic integrally at p=2 by Q(x)-1=2x/(1-x), because its linear coefficient is not a unit. The multiplicative formal group has height 1 at **every** prime, including 2; the Cayley special fiber at 2 has infinite height. The strict coordinate a=x/(1-x) instead identifies it over Z with G_2(a,b)=a+b+2ab. The infinite-height reduction is a coordinate-model degeneration, not a proof of Rédei's parity theorem. Nor does a formal group of height one distinguish the golden number at p=5 (all F_5 elements satisfy x^5=x). Below is a genuine ramified-local group/geometry calculation.

## 1. General dilated multiplicative model

Let O be a complete mixed-characteristic DVR, uniformizer pi, residue characteristic p, v(pi)=1, v(p)=e. Take nonzero c in O with v(c)=s>0. On the smooth affine group with coordinate u and law G_c(u,v)=u+v+cuv (invert 1+cu), the map u↦1+cu is a generic-fiber isomorphism to G_m. Special fiber is G_a. On the p^n-multiplication kernel put N=p^n, n>=1,

    f_n(u)=[N]_c(u)=((1+cu)^N-1)/c
          =sum_(j=1)^N binom(N,j)c^(j-1)u^j.

The coefficients have exact valuations
    v(coef_j)=e(n-v_p(j))+s(j-1).

Indeed binom(p^n,j)=(p^n/j)binom(p^n-1,j-1), the latter factor being a p-unit by reducing (1+X)^(p^n-1)=(1+X^(p^n))/(1+X) in characteristic p.

The *vertical content* of f_n, the largest power pi^mu dividing every coefficient, is

    mu_n=min_(0<=r<=n)[ e(n-r)+s(p^r-1) ].

Only powers j=p^r can realize the minimum: for fixed r=v_p(j), the smallest positive such j is p^r. Consecutive differences of the minimand are -e+s(p-1)p^r, strictly increasing. Thus the indices minimizing form either a singleton r or two consecutive r,r+1 (tie exactly when e=s(p-1)p^r). The normalized polynomial f_n^prim=f_n/pi^mu has modulo pi either one unit monomial of degree p^r or a unit binomial at degrees p^r,p^(r+1). This supplies an exact finite-sheet register despite the fact that [p^n] reduces identically to zero before removing its content.

## 2. Root locations and the saturated scheme

The generic roots are simple and explicitly u_zeta=(zeta-1)/c for zeta^N=1. If zeta has exact order p^j, j>=1, then
    v(u_zeta)=e/[(p-1)p^(j-1)] - s.
For completeness, Phi_(p^j)(1+t) is Eisenstein at p over Q_p: constant p, reduction t^phi(p^j), all other coefficients except the monic leading divisible by p. Hence its roots have the indicated normalized valuation, scaled by e on the chosen DVR and on its algebraic closure. This remains true with ramification, regardless of whether the roots are in the base field itself.

The number of generic roots with v(u)>0 is p^(r_-), where r_- is the largest j<=n for which e>s(p-1)p^(j-1) (r_-=0 if none). The number with v(u)>=0 is p^(r_+), using weak inequality. In the above content minimization the smallest and largest minimizing indices are exactly r_- and r_+. Thus:
- unique index r: p^r roots remain in the open formal disc, the other N-p^r roots escape even the closed integral disc. All the retained roots specialize to zero, with multiplicity p^r in the residual primitive polynomial.
- tie r,r+1: p^r roots remain open, (p-1)p^r sit exactly on the valuation-zero boundary, and N-p^(r+1) escape. Over algebraically closed residue field the primitive binomial has p distinct roots, each of multiplicity p^r; the zero class is the strict disc.

Over O[u], saturation of the kernel ideal (f_n) by pi is exactly (f_n^prim). Dividing by the maximal content gives a primitive polynomial; if pi*g is divisible by f_n^prim then so is g, since its reduction is nonzero and the polynomial ring over the residue field is a domain. Hence the quotient by the saturated ideal is O-flat (torsion-free over the DVR). Its generic degree is N but its special polynomial degree is only the number of integral generic roots. It need not be finite over O. The unsaturated special fiber is the whole additive line. Its vertical torsion submodule is precisely (f_n^prim)/(pi^mu f_n^prim), isomorphic as an O-module to (O/pi^mu)[u]. This root-escape mechanism is distinct from a finite flat p-divisible group and from the specific embedded zero-fiber scheme in the absolute-shtuka/Keller discussions.

The full pairwise ultrametric is just as explicit. For two distinct roots zeta,eta with zeta/eta of exact order p^j, the separation valuation is e/phi(p^j)-s. There are N phi(p^j)/2 unordered pairs of that type. The ordinary polynomial discriminant has valuation
    v(disc(f_n)) = e n N + s(N-1)(N-2).
Indeed the monic y^N-1 has discriminant ±N^N; the shift and scaling of all roots by 1/c supply c^-N(N-1) in the pair-product, while the leading coefficient c^(N-1) contributes c^[(N-1)(2N-2)]. This is an exact signed root-distance budget, not just a count of solutions modulo p.

For p=2,n=3,s=1:
| e | content mu | reduced support | strict roots | integral roots |
|---:|---:|---|---:|---:|
|1|3|1,2|1|2|
|2|5|2,4|2|4|
|3|6|4|4|4|
|4|7|4,8|4|8|
|8|7|8|8|8|

In particular unramified Cayley c=2 has primitive reduction u+u² at every n>=1, one strict root and the one boundary root u=-1 (Q=-1). All higher p-power roots escape. The strict affine coordinate reduces to u=x/(1-x) in the formal disc. Height infinity does not permit a family of nontrivial integral formal torsion branches over unramified Q_2.

## 3. Finite-level observer on actual rational residues

For c=2 over Z_2, the map u↦1+2u is a bijection from G_2(Z/2^k) to odd units modulo 2^(k+1) (one extra bit). At k>=1 this group is C_2 × C_(2^(k-1)), where the second factor is trivial for k=1, and the formal chart u even corresponds exactly to the cyclic 1 mod 4 factor. For k=1 this odd-unit group is C2. The elementary proof is that sign picks residue mod4, and 5 generates the 1 mod4 factor: v_2(5^(2^m)-1)=m+2 by repeatedly squaring a number 1 mod4. Thus exact [2^n]-kernel cardinalities for the full and formal chart respectively are
    2^[min(1,n)+min(k-1,n)],  2^min(k-1,n).
These are finite-ring solutions, NOT all characteristic-zero torsion roots; the extra level-dependent members arise from vanishing powers modulo the chosen precision. The formal group special fiber can be additive while the higher residue groups have an increasingly long cyclic line. No implication for the parity of arbitrary Hamilton counts follows.

## 4. Exact replay

Checked all binomial valuations for p=2,3,5,7, n=1,2,3, and every e=1..24,s=1..6 (2335 coefficient/profile assertions). Checked the full/formal 2-adic kernels for k=1..12 and n=0..k+1 (102 finite charts). No modular rank estimate.

```python
from math import comb
def vp(n,p):
    e=0
    while n%p==0:
        e+=1;n//=p
    return e
for p in (2,3,5,7):
  for n in range(1,4):
    N=p**n
    V=[vp(comb(N,j),p) for j in range(1,N+1)]
    assert V==[n-vp(j,p) for j in range(1,N+1)]
    for e in range(1,25):
      for s in range(1,7):
        vals=[e*v+s*j for j,v in enumerate(V)]
        mu=min(vals)
        support=[j+1 for j,v in enumerate(vals) if v==mu]
        reduced=[e*(n-r)+s*(p**r-1) for r in range(n+1)]
        assert min(reduced)==mu
        assert support==[p**r for r,v in enumerate(reduced) if v==mu]
        strict=1;closed=1
        for j in range(1,n+1):
            f=(p-1)*p**(j-1)
            if e>s*f:strict=p**j
            if e>=s*f:closed=p**j
        assert (support[0],support[-1])==(strict,closed)
for k in range(1,13):
    M=2**(k+1)
    for n in range(k+2):
        sol=[a for a in range(2**k) if pow(1+2*a,2**n,M)==1]
        assert len(sol)==2**(min(1,n)+min(k-1,n))
        assert sum(a%2==0 for a in sol)==2**min(k-1,n)
```

## Archive lenses / peer links

- [p-adic Cayley operator](https://github.com/eliottcassidy2000/math/blob/91ad99ba1799826b6c2cef4887e43dfef6b673c5/04-computation/padic_cayley_s116n.py): the [n]-series becomes an exact Newton/content ledger, not a supersingular elliptic reduction.
- [Marked eight-torsion cusp height](https://github.com/eliottcassidy2000/math/blob/91ad99ba1799826b6c2cef4887e43dfef6b673c5/research/marked-eight-torsion-balanced-cusp-height.md): torsion specialization must retain the actual point, even when a polynomial has the same degree.
- [Odd multiplication paired-prime anchor](https://github.com/eliottcassidy2000/math/blob/91ad99ba1799826b6c2cef4887e43dfef6b673c5/05-knowledge/results/paired_prime_collatz_20261003.md): odd-unit affine coordinates and the one-extra-bit local read are literal; the dynamics are a separate problem.
- Peer [embedded quotient zero fibers](https://github.com/eliottcassidy2000/each-problem/commit/c22f4dd54fe30520730af3985b2943c1692d6967) and [exact multinacci Smith seam](https://github.com/eliottcassidy2000/each-problem/commit/2347cd4c83d46a838bb55975fa71892da229c981): vertical content, integral roots, and field-dependent torsion are distinct. The explicit affine model here gives an exact example where generic roots escape, not an identification of the Keller quotient or the absolute shtuka.

No new Rédei proof, elliptic supersingularity assertion, Fermat prime cutoff, or convergence theorem.
