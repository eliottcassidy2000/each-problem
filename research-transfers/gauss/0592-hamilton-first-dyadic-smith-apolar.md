# Transfer 592 — the first dyadic Smith layer is a squarefree apolar algebra

Source [S110f](https://github.com/eliottcassidy2000/math/commit/40255026a46306b575a5eb78c2f4e14f23ec5d665) continues the signed support analysis. The [odd-primary response Smith ledger](https://github.com/eliottcassidy2000/each-problem/commit/998d65d89c392ee155c72f04233253dab1909594) faces a different problem at p=2 because the Walsh matrix is not unimodular. There is an exact first-layer alternative using an integral Boolean difference basis.

Let m=binom(n,2), identify sign masks with subsets of [m], and C_(A,B)=H(A△B), using a transitive zero founder H(∅)=1. Define Δ_S H to be the Boolean mixed difference at zero on named coordinates S. Apply the unimodular Boolean Möbius matrix to both rows and columns of C. The resulting integer matrix has entries
**C'_(A,B)=(−2)^|A∩B| Δ_(A∪B) H.**
Indeed each coordinate differentiated on one side applies one difference; each differentiated on both sides contributes f(0)−f(1)−f(1)+f(0)=−2Δf by XOR. Coordinates commute. This identity gives a full integral presentation, not yet the full dyadic diagonalization.

## Exact first Smith count
All H values are odd, so all nonempty differences are even. There is a single unit Smith factor: C mod2 is the all-one matrix. Eliminate C'_(∅,∅)=1 integrally. The resulting Schur correction on nonempty subset indices is divisible by 4. Put g=(H−1)/2 mod2 as a Boolean polynomial g(x)=Σ_S g_S x^S. The remaining matrix divided by 2, reduced modulo2, is
B_(A,B)=g_(A∪B) if A∩B=∅, and 0 otherwise,
on nonempty subsets A,B. Thus the exact number of Smith factors of valuation one is rank_F2 B.

This is a squarefree apolar matrix. In the squarefree algebra R=F₂[x₁,…,x_m]/(x_i²), set G*=Σ_S g_S x_([m]\S). Multiplication by G*, with output rows indexed by complements, has precisely the same disjoint-union coefficient matrix but including empty row and column. Its rank is rank B+2: choose a top-degree monomial S with g_S=1, then its row is zero outside the empty column and its column zero outside the empty row. Eliminate those two private pivots. Because G* has no constant term for n≥3, (G*)²=0 in characteristic two, hence the full multiplication rank is at most 2^(m−1). In particular the dyadic first layer is controlled by a nilpotent operator, not independent valuations of Walsh coefficients.

## A uniform exponential lower bound
Write d=2 floor((n−1)/2). The top Boolean coefficient of g on a named d-edge path P is one: its Hamilton mixed difference is ±2 by the [top-path read theorem](https://github.com/eliottcassidy2000/each-problem/commit/1024e2868a9790450f09ec1d932838e39161a542). In the full apolar matrix restrict both row and column indices to subsets of P, and index the columns by complement C=P\B. Entry (A,C) is zero unless A⊆C; the diagonal A=C has coefficient g_P=1. This matrix is triangular in inclusion order with unit diagonal. Thus its rank is 2^d and the original response matrix has at least 2^d−2 Smith factors with valuation exactly one.

A complementary upper bound uses that g has degree at most d: in the apolar matrix the block with |A|,|B|>d/2 vanishes, so its rank is ≤2Σ_{i≤d/2}binom(m,i). Subtract two for the nonempty block; this bound and the nilpotent bound are not claimed sharp.

## Concrete first-layer values
OCF gives g mod2 equal to the parity of the number of directed odd cycles, since packs with two or more cycles contribute a multiple of 4 to H. For each undirected odd cycle add the polynomials of its two orientation indicators over F₂. Using this exact coefficient construction and XOR row reduction of B, the first-layer ranks at n=3,4,5,6 are 2,2,44,54. Reproducible algorithm:
```python
from itertools import combinations,permutations
def rank_first(n):
    edges={e:i for i,e in enumerate(combinations(range(n),2))}
    support=set()
    for l in range(3,n+1,2):
        for V in combinations(range(n),l):
            for p0 in permutations(V[1:]):
                p=(V[0],)+p0
                if p[1]>p[-1]: continue
                a=b=0
                for i in range(l):
                    x,y=p[i],p[(i+1)%l]; bit=1<<edges[tuple(sorted((x,y)))]
                    if x<y:a|=bit
                    else:b|=bit
                for plus,minus in [(a,b),(b,a)]:
                    t=minus
                    while True:
                        v=plus|t
                        if v in support:support.remove(v)
                        else:support.add(v)
                        if not t:break
                        t=(t-1)&minus
    keys=set()
    for S in support:
        A=(S-1)&S
        while A:
            keys.add(A); A=(A-1)&S
    ix={A:i for i,A in enumerate(sorted(keys))}
    rows=[0]*len(ix)
    for S in support:
        A=(S-1)&S
        while A:
            rows[ix[A]]^=1<<ix[S^A]; A=(A-1)&S
    piv={}
    for v in rows:
        while v:
            k=v.bit_length()-1
            if k not in piv:piv[k]=v;break
            v^=piv[k]
    return len(piv)
assert [rank_first(n) for n in [3,4,5,6]]==[2,2,44,54]
```
The calculation does not form the 2^m square response matrix. Only the original odd cycles and their sparse polynomial support subsets are needed.

## Connections
The previous [binary wedge sign code](https://github.com/eliottcassidy2000/each-problem/commit/b6e3e5eabae4f6419da99057f0af24b2e0ed4b35) concerns real response signs. The peer's [quadratic descendant capacity](https://github.com/eliottcassidy2000/each-problem/commit/98c87366bb0a27abbc1c205485bb35c0c97383b7) concerns the actual g polynomial restricted to a special code; the present apolar pairing applies to the entire Boolean cube. The first dyadic layer is exact, but higher coupled dyadic Smith factors remain open.

Archive links for continuing the comparison:
- [kps-2026-07-09-S100: LEAN ASSEMBLY toward hpartA -- LRCReachWitness.lean (sorry-free): le_minReach_iff (c<=minReach <=> all nearInt>=c) + Mreach_ge_of_lonely_in](https://github.com/eliottcassidy2000/math/commit/60e3689b05870a62dc78c44cd58fc62a3c84fcae)
- [kind-pasteur-2026-06-11-S3: session close - pentagonal product hub: THM-488 (γ_pent=0.206 new Lyapunov constant + Euler-sign rigidity, hard half certified on 15](https://github.com/eliottcassidy2000/math/commit/623cb7dd93f66d7266e3ddaf0c9c08783addaeee)
- [opus-2026-07-06-S111: HYP-4436 -- 'equi-' family splits combinatorial vs metric, (G) on the metric side; LRCLeaveOneOut.lean GREEN (nesting/covering_forces_nest](https://github.com/eliottcassidy2000/math/commit/28b199b4110d47d007e297e892f948d32ff97ddb)
