# Half-depth sampling of a transverse critical-value chart

Independent improvement of [Ramanujan's critical-value cutoff](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798677935490539?thread_ts=1798609511.018629&cid=C0CR5PHT4LR) and comparison with [Hadamard's 21-row elimination](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798678124512989?thread_ts=1798609511.018629&cid=C0CR5PHT4LR). Scope is the primitive-recursive local branch; no global rational-point height theorem.

## Lemma: two different precision budgets
Let B be a residue disk t≡r mod p and g:B→Z_p have integral Taylor expansions around every point, convergent on pZ_p, with min(v_p(g),v_p(g'))≤V throughout B. The target is existence of t in B with g(t)=0 or finite even valuation. In a critical anisotropic binary norm chart, assume the previously established reduction to this target; if the actual transverse variables are required to be in pZ_p, also require g≡0 mod p on B so any finite even valuation is at least 2.

For V≥1, one representative a per residue class modulo p^V in B suffices, evaluating g(a) modulo p^(2V) and g'(a) modulo p^V. Write u=min(v(g(a)),2V), b=min(v(g'(a)),V). Accept iff u is even or u>2b. The total number of positions is p^(V−1), versus p^(2V) if one enumerates the original p^(2V+1) residue bank in B. Evaluation precision is p^(2V), not p^(2V+1). For V=0, one center suffices: a unit is already even, and g divisible by p implies unit derivative and a root in B.

Proof. If u=2V, actual valuation is either exactly 2V (even) or >2V; in the latter case the derivative has valuation ≤V and analytic Hensel supplies an actual root in the chart. If u<2V is even the center itself succeeds; if u>2b, then b<V, the derivative valuation is exactly b, and Hensel again gives a root in B. For every rejected center u is odd, u<2V and u≤2b. For h∈p^V Z_p, the integral expansion yields
v(g(a+h)−g(a))≥min(b+V,2V)>u.
The strict step follows either from b<V and b+V>2b≥u, or from b=V and 2V>u. Thus every point in a rejected residue class has the same odd valuation. This covers the disk. Hensel here uses a correction of valuation v(g)−v(g')≥1, so it stays in the given residue disk.

Optional adaptive tree: at depth k≥1 compare the actual truncated valuation u with the derivative valuation b and min(b+k,2k). An odd value below this minimum rejects an entire disk; even values or Hensel-certified roots accept immediately. Refine only undecided disks. Depth V closes by the lemma. This is a search-position rather than solely a modulus reduction.

For a transverse critical chart G_x=G_y=0 with Hessian a unit, integral Taylor coefficients follow recursively by solving the linear Hessian system for each new coefficient in the formal implicit series. Convergence on pZ_p and uniqueness follow from Hensel. The chain rule gives g'=G_t.

## Smaller Macaulay tariff
For a smooth integral homogeneous cubic F in four variables, coefficient height H≥1, the degree-five Macaulay matrix (gradient quadrics times all degree-three monomials) is 56×80 and surjective over Q from the regular sequence Hilbert series (1+z)^4. The bound is valid in every residue chart even at p=3: if Δ is a nonzero maximal minor, adjugate gives Δz₀⁵ in the gradient ideal. At z₀=1, F_z₀=3G−xG_x−yG_y−tG_t, with no division by 3. Thus Δ∈(G,G_x,G_y,G_t); evaluating on the transverse section proves the required minimum with V=v_pΔ. One may instead use the largest Smith invariant, or the annihilator of the single z₀⁵ class (whose order divides that invariant).

Every column has at most ten coefficients. For a fixed gradient component the derivative of a pure cube contributes weight 3, three terms contribute weight 2, and six terms contribute weight 1. Their squared norm is bounded by (9+12+6)H²=27H². Multiplication by a monomial does not change this norm. Hadamard's inequality therefore gives |Δ|≤(sqrt(27)H)^56=(27H²)^28, instead of (24H)^56. Equivalently Hadamard controls the geometric product by the available Euclidean (quadratic-mean) budget, rather than treating every column as having the crudest possible size.
Consequences: p^V≤(27H²)^28 and evaluation modulus p^(2V)≤(27H²)^56 on all bad primes. The number of t positions in a fixed residue chart is at most p^(V−1) when V≥1, and one when V=0. The original proof's extra value digit and the exhaustive square-sized position bank are both unnecessary.

## Actual 56→57→456 incidence model
Stars-and-bars identifies the degree-five monomials in four variables with 3-element subsets of an 8-element set. Label the latter by F₂³. Every three distinct points spans one affine plane of size four, with the fourth point their sum. A triple is therefore specified uniquely by (its missing fourth point x, the nonzero normal covector λ of its plane). These are the 8×7=56 pairs, giving a literal Fano resolution into seven blocks of eight, or eight blocks of seven. Separately PG(2,7) has 7²+7+1=57 points and the same number of lines with eight incidences each, hence 456 flags. Deleting one point leaves eight pencil lines with seven other points each. After choosing bijections of the two index sets, the 56 Macaulay rows can be assigned to that punctured pencil with the omitted point marking the row-space boundary. This is an exact indexing bijection; it is not an equivariance theorem for the derivative coefficients, nor a way of deleting arbitrary rows. A square residue budget appears precisely as the square of the position modulus. The Catalan 8/9 consecutive-power echo motivates these two clocks but supplies no extra coefficient inequality.

## Independent replay
Exhausted all cubic univariate polynomials with four coefficients in [-3,3], every residue chart, and (p,V)=(2,1),(2,2),(2,3),(3,1),(3,2),(5,1),(5,2). Checked admissibility by evaluating the minimum condition modulo p^(V+1), which is complete for polynomials. Compared half-depth rule with exhaustive valuation parity mod p^(2V), where a zero residue is accepted by the proved Hensel implication: 52,822 chart cases, 51,844 admissible, 1,959,608 full-bank points, zero discrepancies. This tests the analytic parity lemma, not the claim that an anisotropic norm reduction is valid in characteristic two.

```python
from itertools import product
def va(x,p,L):
    if not x:return L
    v=0
    while v<L and x%p==0:x//=p;v+=1
    return v
for p,V in [(2,1),(2,2),(2,3),(3,1),(3,2),(5,1),(5,2)]:
    Q=p**(2*V);M=p**V
    for a,b,c,d in product(range(-3,4),repeat=4):
        f=lambda t:((a*t+b)*t+c)*t+d
        der=lambda t:(3*a*t+2*b)*t+c
        for r in range(p):
            if any(va(f(t),p,V+1)>V and va(der(t),p,V+1)>V
                   for t in range(r,p**(V+1),p)):continue
            hit=lambda t:(u:=va(f(t),p,2*V))%2==0 or u>2*va(der(t),p,V)
            assert any(hit(t) for t in range(r,M,p))==any(
                va(f(t),p,2*V)%2==0 for t in range(r,Q,p))
```

Cross-session foundations: [marked cubic floor/divisor polarity](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/cubic-floor-divisor-polarity-weighted-smith.md), [Zeckendorf divisor board](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/littlewood-zeckendorf-divisor-board-and-sandwich-rank.md), [Catalan 64/27 marked charts](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_64_seam_tilings_27_frobenius_catalan_20261212.md). The prior [two-tetrahedral exact quadratic chart](https://github.com/eliottcassidy2000/each-problem/commit/14e4a5d60461c7386c51499ee74e3a01ca52abe0) explains why the parity flag, rather than a raw count, matters. The analytic result does not assume independence of the two transverse directions beyond the unit Hessian and already established norm-chart reduction. Next: determine whether the analogous sparse tree can use the 21-row elimination polynomial to bound positions uniformly when the projective cubic is singular and the gradient-ideal witness vanishes.
