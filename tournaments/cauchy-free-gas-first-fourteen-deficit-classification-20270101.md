# Complete first fourteen odd-cycle interaction-deficit levels

Source [mac-mini June 15 S2](https://github.com/eliottcassidy2000/math/commit/dc2888165ea4b5068def5bb2cb65f213b0b196e9), free hard-core gas H_free=3^m and interacting count H=P_T(2). This extends the [sharp 4Δ kernel](https://github.com/eliottcassidy2000/each-problem/commit/762be32396e024cc77f9bca55eb586ab746984be) by classifying every possible occupation polynomial through interaction deficit Δ=14, independently of tournament order.

Let P_T(x)=Σ α_k x^k, m=α₁, Δ=binom(m,2)−α₂. Then for Δ≤14 the complete list is

  P_T=(1+x)^r(1+2x)^a(1+4x)^b(1+5x)^c(1+6x+x²)^e,

where r,a,b,c,e are nonnegative integers,
  Δ=a+6b+10c+14e≤14,
  m=r+2a+4b+5c+6e.

Every such polynomial is attained, with arbitrary extra singleton padding. In particular H=3^r 5^a 9^b 11^c 17^e. The α-vector depends on the whole occupation polynomial, not just H.

## Proof

A strong component on three sites contributes 1+x; a strong four contributes 1+2x. A strong five has all odd-cycle supports mutually overlapping, with at least four odd cycles (at least three triangles plus a Hamilton cycle), so its polynomial is 1+mx and Δ=binom(m,2). For Δ≤14 only m=4 or 5 can occur. Both exist, as the exact finite replay below confirms.

For order six there are exactly 720 labeled strong tournaments at the minimum Δ=14; all have c₃=4,c₅=2 and one disjoint triangle pair, hence P=1+6x+x². None has smaller Δ. The following simple exhaustive code certifies this, and the strong-five claim (bit i<j means arc i→j). Cycle enumeration fixes the least named vertex to avoid rotation multiplicities.

```python
from itertools import combinations,permutations
def data(n):
    pairs=list(combinations(range(n),2)); low=10**9; lowhist={}; allm=set()
    for mask in range(1<<len(pairs)):
        A=[0]*n
        for e,(i,j) in enumerate(pairs):
            if mask>>e&1:A[i]|=1<<j
            else:A[j]|=1<<i
        def strong():
            for v in range(n):
                R=1<<v
                for _ in range(n):
                    R0=R
                    for w in range(n):
                        if R0>>w&1:R|=A[w]
                if R!=(1<<n)-1:return False
            return True
        if not strong():continue
        T=[]; c5=0
        for k in (3,5):
            if k>n:continue
            for vs in combinations(range(n),k):
                for seq in permutations(vs[1:]):
                    w=(vs[0],)+seq
                    if all(A[w[i]]>>w[(i+1)%k]&1 for i in range(k)):
                        if k==3:T.append(sum(1<<u for u in vs))
                        else:c5+=1
        D=sum((a&b)==0 for a,b in combinations(T,2))
        m=len(T)+c5; allm.add(m)
        delta=m*(m-1)//2-D
        if delta<low:low=delta;lowhist={}
        if delta==low:
            key=(len(T),c5,D);lowhist[key]=lowhist.get(key,0)+1
    return low,lowhist,allm
assert data(5)[2]=={4,5,6,7}
assert data(6)[:2]==(14,{(4,2,1):720})
```

For a larger strong component, start from a triangle and enlarge by one mixed added vertex or a two-vertex bridge as in the 4Δ proof. Every enlargement increases the intersection count: each new triangle connects physically to the old cyclic-triangle hypergraph. On first reaching size≥6, the bank has size6, or size7 by adding a pair to size5. The former already has Δ≥14, and any further enlargement makes Δ strictly larger. The latter size7 bank contains the old strong-five K4 overlap clique and five new triangles sharing the added pair, which form a K5. These two disjoint collections provide at least 6+10=16 intersecting pairs, even before any cross edges. Thus no SCC of size≥7 can contribute at Δ≤14. All components add their Δ, add their m, and multiply their occupation polynomials. This proves the classification in both directions.

## A general probability envelope

Under independent Bernoulli-2/3 occupancy of the m cycle labels, H/3^m is the probability of no conflict edge having both ends occupied. Harris/FKG for decreasing events gives H/3^m≥(5/9)^Δ, attained by Δ disjoint K2 components. For arbitrary conflict graphs with Δ positive edges the opposite universal bound is 1/3+(2/3)3^(−Δ), attained by the star. An elementary induction proves the latter: delete a vertex of degree d, let q=1/3, p=2/3, and bound its two occupancy cases by q(q+p q^(Δ−d))+p q^d. This is at most q+p q^Δ because q^d+q^(Δ−d+1)≤q+q^Δ by convexity on d∈[1,Δ]. The tournament gas has stronger restrictions: if Δ<6 it must be a matching up to isolated triangle labels, so the lower probability is actually exact. For Δ=6,…,14 the displayed finite polynomial list gives the full allowed probabilities at any fixed m; no artificial star with a nontrivial large component is required. This is the first bounded-deficit sector, not unrestricted Chan–Pak or a general extremizer classification.
