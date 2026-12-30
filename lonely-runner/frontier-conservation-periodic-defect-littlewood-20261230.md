# Exact frontier conservation and periodic boundary defect on composite gate scales (S562)

Transfer 1861, [Codex S562](https://github.com/eliottcassidy2000/math/commit/315f56f05dbec5b3533afe1c62cb7e88b735daab). The historical audit sees gap*boundary preserved on three dyadic chains. In fact the conserved quantity has an exact general scale law and a bounded *periodic* correction on arbitrary primitive breakers.

Take n≥5, δ=1/n, W={1,…,n−1} minus {s}, q≥7, 1≤r<n with gcd(r,q)=1, V_q={r}∪qW. Let B be the finite set of core boundary witnesses τ: all v∈W satisfy ||vτ||≥δ and one has equality. This includes isolated witnesses, not just endpoints of positive gaps. Let g denote the core maximum strict-safe gap. Let C(q) count the analogous boundary witnesses of V_q. The [all-scale gap law](https://github.com/eliottcassidy2000/proven-conjectures/commit/622be4429b352153714a408c77037290e6c44a69) gives maximum gap g/q.

## 1. Exact boundary disintegration

For a boundary time of V_q, either its projection τ=qt mod1 belongs to B, or the core is strictly safe and the breaker is exactly at clearance δ. The two alternatives are disjoint. In the first case each τ has q lifts t=(k+τ)/q; the breaker phases are (j+rτ)/q mod1 for j=0,…,q−1. Count the unsafe lifts by counting integers in the open interval
    (-q/n-rτ, q/n-rτ).
Every such integer is a distinct residue modulo q since the interval length 2q/n<q; all and only the strict danger phases occur. Therefore
    C(q)=Σ_{τ∈B}[q-#(Z ∩ (-q/n-rτ,q/n-rτ))]+E(q),
where
    E(q)=# { (a,ε): 0≤a<r, ε∈{-1,+1},
                    for every v∈W, ||vq(a+εδ)/r||>δ }.
The 2r breaker endpoints are all distinct modulo1 (since 2δ∉Z). The strict condition in E prevents double-counting core boundaries.

For fixed n,s,r, increasing q by nr preserves coprimality and advances each endpoint of the integer interval outwards by r, increasing its integer count by 2r exactly. Also E(q+nr)=E(q) because q t modulo1 is unchanged at every breaker endpoint. Hence
    C(q)=(1−2/n)|B| q + c(q),   c(q+nr)=c(q).
The count in any open interval differs from its length by at most 1, so |c(q)|≤|B|+2r. This gives a literal Presburger-type affine arithmetic progression law without solving an unrestricted sieve.

The normalized frontier product, using the archive's gap/th, is
    n G(V_q) C(q)
       = (n−2)|B| g + n g c(q)/q.
It converges to (n−2)|B|g with a quantitative 1/q error, and is exactly constant on each primitive scale that has c(q)=0. The full correction keeps the boundary address of every core witness and the strict breaker endpoint term; multiplying just two scalar reads misses their periodic phase.

## 2. Exact all-scale conservation for the historical r=1 chains

If r=1 and n|2q, the integer interval has integral length 2q/n. The sole exception to its count equaling its length is exactly when both endpoints are integers, i.e. τ≡q/n mod1, so τ is 0 or 1/2. Neither can be core-safe: there is an even speed remaining (2 or4) and vτ is integral there. Thus no such τ lies in B. Likewise both breaker endpoints project to 0 or1/2 and E(q)=0. Hence c(q)=0 for every q≥7 divisible by n/gcd(n,2), not just repeated powers of2. In particular *any* integer scale multiplier preserves the frontier product on these families.

Exact core counts by scanning all endpoints (nk±1)/(nv) and testing ||uτ||≥δ for every u∈W, with strict gap from the closed bad-interval union:

| n | omitted s | boundary count | core maximum gap | product (n−2)|B|g |
|---:|---:|---:|---:|---:|
| 14 | 6 | 14 | 5/1848 | 5/11 |
| 17 | 8 | 30 | 1/272 | 225/136 |
| 18 | 8 | 22 | 1/352 | 1 |

This exactly explains all three archived lift chains. In particular the n17 dyadic layer is not an arithmetic factor of n: scales multiply in the lift covering, while the endpoint count is linear in covering degree. The scalar product invariant is therefore topological/phase-accounting, not a new CRT descent theorem.

## 3. Replay

```python
from fractions import Fraction as F
def clearance(x): 
    x=x%1
    return min(x,1-x)
def core(n,s):
    W=[v for v in range(1,n) if v!=s]; d=F(1,n)
    points={F(n*k+e,n*v)%1 for v in W for k in range(v) for e in [-1,1]}
    B={t for t in points if all(clearance(v*t)>=d for v in W)}
    ints=sorted((max(F(0),F(n*k-1,n*v)),min(F(1),F(n*k+1,n*v))) for v in W for k in range(v+1))
    end=F(0); g=F(0)
    for a,b in ints: 
        g=max(g,a-end);end=max(end,b)
    return len(B),g
assert core(14,6)==(14,F(5,1848))
assert core(17,8)==(30,F(1,272))
assert core(18,8)==(22,F(1,352))
```

Connections: [skip-half exact width](https://github.com/eliottcassidy2000/proven-conjectures/commit/97623201911df48a4838684222068558522d6470); [composite gate mass](https://github.com/eliottcassidy2000/abstract-structures/commit/3e0eed42b1a5ccc00080b3d3b3aeef7f01f9e7fd); [forward chain compression](https://github.com/eliottcassidy2000/each-problem/commit/2c522bab62ee4bcba0a9144168e63913f7862686). Exact boundary points are a larger register than the support of positive components. In particular no unrestricted Lonely Runner conjecture, and no general multi-tier descent follows.
