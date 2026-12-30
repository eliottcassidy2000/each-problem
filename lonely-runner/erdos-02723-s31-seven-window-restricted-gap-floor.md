# Restricted seven-offset gap floor and exact joint ledger (S31 transfer 441)

Source [KPS S31](https://github.com/eliottcassidy2000/math/commit/9a5e767caf713de5e2db67d6b960e22cba3ca41f), torus-band theorem and symbolic census architecture. The source's full-depth engine is a numerical grid. Here we supply a height-independent restricted floor for seven-member offset windows, and an integer-rational exact engine for arbitrary finite joint windows. This is not a proof of hpartA or full LRC.

For distinct integer offsets U, define F_U(x) as the sum over the cyclic gaps g_j of {ux mod 1:u∈U} (count multiplicity) of (g_j−1/7)^+. Its literal meaning is free target measure at h=1/14. Let E⊂[0,1] be any measurable set of length λ>0, not necessarily an independent phase set.

## Seven-window theorem

For |U|=k≤6, F_U(x)≥1−k/7 by summing the signed excesses. At k=7 the bound vanishes, but for ANY two distinct offsets u,v,

    F_U(x) ≥ ||7(u−v)x||/7.

Proof: sort the seven phases circularly, retaining tied names. The seven centered gaps g_j−1/7 sum to zero; the sum of positive ones equals F_U and the total negative absolute sum also equals F_U. Thus every contiguous sub-sum lies in [−F_U,F_U]. The arc between the two named phases is such a sum plus an integer multiple of 1/7. Taking distance modulo integers after multiplying by 7 proves the bound, including coincident phases.

The lower tail of ||7(u−v)x||/7 on the full circle is exactly min(14t,1). By integrating the lower tail on E, without any independence assumption,

    integral_E F_U(x) dx ≥ ∫₀^(λ/14) (λ−14t)dt = λ²/28.

In particular if E is the compact safe set G_B of ≤6 homogeneous speeds then λ≥1−|B|/7≥1/7, so the joint floor is at least 1/1372 when |U|=7, uniformly over ALL integer sizes and arbitrary alignments. This is a restricted physical-core theorem instead of an unrestricted c-average.

For m seven-member windows, and any additional windows of size k_i≤6, put K=product(1−k_i/7). A union bound on the small-gap events gives, for t=λ/[14(m+1)],

    integral_E product F_U ≥ K · λ^(m+1)/[14^m(m+1)^(m+1)] > 0.

This uses only the marginal sublevel lengths, not independence. For one seven-window use the sharper λ²/28 bound. For m=0 use Kλ. This resolves a specific part of the joint positivity burden even when the offsets are unbounded; the architecture's sampling and larger windows still require justification.

## Exact arbitrary-window joint ledger

For a finite set of positive integer speeds B let E=G_B at h=1/14. Let U_1,...,U_L be finite nonempty offset sets. The complete breakpoint bank on [0,1] consists of:

- 0,1;
- j/(7d) for every distinct positive difference d of a window, 0≤j≤7d and j mod7∈{0,1,6};
- j/(14b) for b∈B, 0≤j≤14b and j mod14∈{1,13}.

The first family includes every crossing and every possible gap=1/7 event, since any gap is the oriented phase difference of two named offsets. Thus on each open cell, each F_U is affine, and E's indicator is constant. F_U is continuous across breakpoints (the circle union measure varies continuously under translations of intervals). For endpoints p,q define a_i=F_Ui(p), b_i=F_Ui(q); at x=p+(q−p)t the affine factor is a_i(1−t)+b_it. Form the coefficients c_j of product_i(a_i+b_i z). The exact integral on a surviving cell is

    (q−p)/(L+1) · sum_{j=0}^L c_j / binom(L,j).

This follows from Beta(j+1,L−j+1)=(L+1)^−1 binom(L,j)^−1. No numerical quadrature or signed cancellation is needed, and all coefficients are nonnegative.

Further, let Q=max(1,7 max within-window diameter,14 max B). A positive cell has length ≥1/Q² and every factor has at least one positive endpoint, of height ≥1/(7Q), because gap excesses are multiples of 1/(7 times endpoint denominator). Selecting one such endpoint per factor in the product yields

    J>0 ⇒ J≥1/[Q²(7Q)^L (L+1) binom(L,floor(L/2))].

The bound is small and depends on actual height, not a uniform unrestricted positivity claim. It makes the finite positive-cell certification explicit.

## Exact output examples

    B                    windows       J
    empty                0..1          36/49
    empty                0..2          61/98
    empty                0..3          11/21
    empty                0..9          2818/15435
    empty                0..12         8599/67914
    1..6                 0..9          27911/2469600
    1..6                 0..6          2171/29400
    1..4                 0..4; 0,3,5,8 50143/463050
    1..6                 0..3; 0,1,3   16229/123480

Only the indicated examples are checked; this is not an exhaustive admissible census.

```python
from fractions import Fraction as F
from math import comb
from itertools import combinations
def gap(U,x):
    p=sorted((u*x)%1 for u in U)
    return sum(max(F(0),b-a-F(1,7)) for a,b in zip(p,p[1:]+[p[0]+1]))
def J(B,US):
    cuts={F(0),F(1)}
    for U in US:
        for d in {abs(a-b) for a,b in combinations(U,2)}:
            cuts.update(F(j,7*d) for j in range(7*d+1) if j%7 in (0,1,6))
    for b in B:
        cuts.update(F(j,14*b) for j in range(14*b+1) if j%14 in (1,13))
    P=sorted(cuts); total=F(0); L=len(US)
    for p,q in zip(P,P[1:]):
        x=(p+q)/2
        if any(not F(1,14)<=(b*x)%1<=F(13,14) for b in B): continue
        c=[F(1)]
        for U in US:
            a,b=gap(U,p),gap(U,q); s=[F(0)]*(len(c)+1)
            for j,v in enumerate(c): s[j]+=a*v; s[j+1]+=b*v
            c=s
        total+=(q-p)*sum(v/((L+1)*comb(L,j)) for j,v in enumerate(c))
    return total
assert J([], [range(2)])==F(36,49)
assert J([], [range(3)])==F(61,98)
assert J([], [range(4)])==F(11,21)
assert J([], [range(10)])==F(2818,15435)
assert J([], [range(13)])==F(8599,67914)
assert J(range(1,7), [range(10)])==F(27911,2469600)
assert J(range(1,7), [range(7)])==F(2171,29400)
assert J(range(1,5), [range(5),[0,3,5,8]])==F(50143,463050)
assert J(range(1,7), [range(4),[0,1,3]])==F(16229,123480)
```

## Bridges

- [Layer-cake gap sum](https://github.com/eliottcassidy2000/math/commit/d17a63ddc0d61295cc82defbe3bc5af8fff38549): the named seven-gap excess controls every contiguous seam and hence a physical phase coordinate.
- [Bernstein shell basis](https://github.com/eliottcassidy2000/math/commit/9b4bf3473a560f6b797644a92fd1944ee66fa31b): unlike a signed average, each endpoint product here is an actual nonnegative Bernstein coefficient.
- [Resonance lattice universal carrier](https://github.com/eliottcassidy2000/math/commit/8bda201785269d29c5aee56b98d844146a0cde35): switching to exact breakpoint cells preserves the full joint geometry without truncating the rank d−2 Fourier lattice.

The [preceding unbounded translated floor](https://github.com/eliottcassidy2000/each-problem/commit/916f1cd236291ec630962f7611a92c2c10f8815d) proves positive free-layer mass through k=10, whereas this result handles physical restriction for k≤7, no phase independence. The next genuinely hard case is eight-member windows: F can be zero on entire intervals, so the seven-gap argument no longer applies.
