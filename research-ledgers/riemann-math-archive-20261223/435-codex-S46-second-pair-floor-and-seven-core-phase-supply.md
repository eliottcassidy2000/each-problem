# Transfer 435 · Codex S46: second-lowest pair overlap supplies a citation-free detuned regime

Archive index 3999. Read [UnitBudgetEndpoint](https://github.com/eliottcassidy2000/math/blob/bc52704008bdf2179beb14ece057ed60f54663d0/04-computation/lean/TournamentH7/TournamentH7/UnitBudgetEndpoint.lean): the compactness proof correctly reaches 1/(2m), including m=7. This transfer improves that elementary mechanism quantitatively by exact pair overlaps, using [transfer 419](https://github.com/eliottcassidy2000/each-problem/commit/72eb0c5f0b9df5a71a5027367ee6e6893dfa124b) and [transfer 432](https://github.com/eliottcassidy2000/each-problem/commit/5f253927b1006d6d0bdac5130c1ba00e5d2881c8). No claim of a new best general loneliness bound or a new Lean build.

## Exact second pair floor for every integral N>=7

For reduced 1<=A<=B, coprime, at danger radius 1/N put F(x)={x}(1-{x}). Exact overlap
    mu=4/N^2+[F((A+B)/N)-F((B-A)/N)]/(AB).
The integer-center tent identity proves this for odd N as well as even. The minimum is 2/[N(N-1)], attained only at (1,N-1). Excluding that one reduced pair, the **second minimum is 2/[N(N-2)]**, attained precisely when B=N-2 and A<=2 (subject to coprimality).

Proof of both bounds. For B<=N-2 the shared central tooth gives >=2/(NB), with equality at B=N-2 when A+B<=N: the only overlap comes from determinant zero (if A+B>N the determinant ±1 contributes positively). At (1,N-1) the shared central tooth is again the entire overlap, giving the unique smaller value. For B>=N-1 and A<=N/2, the periodic tent difference bound |F(x+h)-F(x)|<=h(1-h) for h=2A/N gives
    mu >= (4B-2N+4A)/(N^2 B).
When A>=2 this is at least its value at B=N-1, A=2, namely (2N+4)/(N^2(N-1)), strictly larger than 2/[N(N-2)] because N>4. For A=1, B=N or N+1, direct substitution gives >=4/N^2, strictly larger than the second floor. When B>=N+2 the tent bound at A=1 is at least (2N+12)/(N^2(N+2)), strictly larger since N>6. For A>N/2, B>=N-1 use mu>=4/N^2-1/(4AB)>4/N^2-1/[2N(N-1)]>2/[N(N-2)] for N>=7. All regimes covered, including the potential odd-denominator gap. (The N=5 second floor needs extra equality cases and is not used here.)

## The minimal-pair graph can be avoided, not just charged

On m>=4 distinct positive speeds, mark an edge precisely when the reduced ratio is N-1 (the minimum pair). The marked graph is a collection of paths: degree at most two, with a unique possible smaller and larger neighbor, and no cycles since edge direction is increasing with ratio N-1. Its complement is connected. Otherwise every cross pair of a nontrivial partition would be marked; both sides have size<=2 by the degree cap, which with m>=4 forces a K2,2 cycle. Choose a spanning tree in the complement. Pointwise, sum of bad indicators minus the tree-edge joint indicators dominates the union indicator, since a forest on c active vertices has <=c-1 edges. Integrating yields

    mu(common good set at radius 1/N) >= 1 - 2m/N + 2(m-1)/[N(N-2)].

At N=2m-1 this is 1/[N(N-2)]>0, hence the elementary unit budget has strictly positive phase mass at the larger radius 1/(2m-1) for m>=4. Endpoints are finite; strict margin at some point follows. In particular for m=7 at N=14 the mass floor is **1/14**, larger than the earlier minimum-pair-only floor 6/91. For h<=7 harmonic speeds and h>=4, the same N=14 bound is (83-11h)/84 (duplicates only help); for fewer distinct speeds use the trivial single-union budget. This is unconditional and independent of speed bounds.

## New six-detuned primitive branch, without invoking lower-order LRC

Let a 13-family have h in {5,6,7} harmonic speeds at modulus g, exactly two reduced-denominator-two exceptional rows and r=11-h other detuned rows. For an additional reduced denominator q_i let e_i=q_i/gcd(q_i,2), the effective denominator when restricting to one parity. Assume

    sum_i ceil(e_i/7)/e_i < 1.

Then the family is lonely at threshold 1/14. In a fixed parity sheet, the residues of a row p_i/q_i form an equally spaced grid of effective order e_i, so the strict arc count is at most ceil(e_i/7), not the global row bound. At any phase where the two q2 rows are *not* complementary, there exists a parity untouched by both. On that sheet the condition leaves a branch outside the other r bad rows. It remains to find a harmonic-good phase avoiding the complementary pair. The exact bound from transfer 432 is 4/63 for complementary phases, while the harmonic quotient good set has mass >=(83-11h)/84 >=1/14>4/63. Therefore both requirements hold at a common real phase. This proves the supplier, using only elementary integration and the named parity criterion.

Useful concrete thresholds: at h=7, the four effective denominators may each be 5,6,7 or >=9 (each debt <1/4); at h=6, five effective denominators >=16 suffice; at h=5, six effective denominators >=37 suffice. These are sufficient strata; no promise about all smaller denominators or the remaining dense-core family. Crucially the seven-harmonic case handles two small denominator rows simultaneously with four larger rows, although their raw union costs can exceed one. The larger margin / positive harmonic mass is used at precisely the same phase. No new Lean formalization is claimed.

## Three archive lenses
- [Coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/archive-notes.md), underlying [reassociation pentagon](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/QuarterLaw.tex#L151-L223): a covering can be excluded if named overlaps cannot be avoided; choosing a tree outside the minimum-pair path is a concrete version of that principle.
- [Numerology seven FFT spacing](https://github.com/eliottcassidy2000/math/blob/51a8de535a727c2d43820eba219a653f77ff2e51/01-canon/theorems/THM-1200-two-sevens-parity-extension.md) and [seven-sector AP measure](https://github.com/eliottcassidy2000/math/blob/21e277a9787c4610e9c75451785da44c0b7c22e4/04-computation/lrc14_sector_ap_extremal_codex.py): parity slicing creates genuine effective denominators, rather than treating seven equal sectors as independent.
- [Projective quadratic read cost](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) with [projective completeness theorem](https://github.com/eliottcassidy2000/math/commit/63f175d56341c122b61f302b7c2aa04520f24c4d): the cost of a register depends on which coordinates are available, not only their count. The tree uses a named graph of cheap versus expensive edges; this is a structural analogy, not a GRH argument.
Peer [disjoint and overlapping triangle regression](https://github.com/eliottcassidy2000/each-problem/commit/c836f0e96bce829694e8c09171c51e852d278a5b) similarly preserves incidence before mixing. Next: can weighted higher-order row overlaps enlarge the allowed effective-denominator budget after parity reduction?

## Exact replay
121275 pair comparisons, 600 literal tree/measure cases, 3920 parity-sheet checks.
```python
from fractions import Fraction as F
from math import gcd,ceil
from random import Random
from itertools import combinations
f=lambda x:(x%1)*(1-x%1)
def mu(a,b,N):
    g=gcd(a,b);a//=g;b//=g
    return F(4,N*N)+(f(F(a+b,N))-f(F(b-a,N)))/(a*b)
count=0
for N in range(7,42):
 for a in range(1,71):
  for b in range(a,85):
   g=gcd(a,b);A=a//g;B=b//g
   x=mu(a,b,N)
   z=F(2,N*(N-1));zz=F(2,N*(N-2))
   assert x>=z and (x==z)==(A==1 and B==N-1)
   if x!=z:
    assert x>=zz
    assert (x==zz)==(B==N-2 and A<=2)
   count+=1
print('pair comparisons',count)
R=Random(435);checks=0
for m in range(4,9):
 for _ in range(60):
    V=R.sample(range(1,65),m)
    N=2*m-1
    # maximum spanning tree at second-pair floor actually exists
    edges=[(a,b) for a,b in combinations(V,2) if max(a,b)!=min(a,b)*(N-1)]
    seen={V[0]}
    while True:
        Z=seen|{b for a,b in edges if a in seen}|{a for a,b in edges if b in seen}
        if Z==seen:break
        seen=Z
    assert len(seen)==m
    # direct measure via sorted endpoint cuts
    for radius in (F(1,N),F(1,14)):
        cuts={F(0),F(1)}
        for v in V:
            for k in range(v):
                cuts.add((k+radius)/v);cuts.add((k+1-radius)/v)
        cuts=sorted(cuts)
        good=sum(r-l for l,r in zip(cuts,cuts[1:]) if all(min((v*(l+r)/2)%1,(-v*(l+r)/2)%1)>=radius for v in V))
        if radius==F(1,N): assert good>=F(1,N*(N-2))
        if m==7 and radius==F(1,14):assert good>=F(1,14)
        checks+=1
print('exact tree/measure cases',checks)
from math import lcm
N=14;count=0
for q in range(3,101):
    g=lcm(q,2)
    qeff=q//gcd(q,2)
    for _ in range(20):
        p=R.choice([j for j in range(1,q+1) if gcd(j,q)==1])
        u=F(R.randrange(101),101)
        for s in (0,1):
            hits=sum(min((F(p,q)*(u+c))%1,(-F(p,q)*(u+c))%1)<F(1,14) for c in range(s,g,2))
            assert F(hits,g//2)<=F(ceil(F(qeff,7)),qeff)
            count+=1
print('parity sheet checks',count)

```
