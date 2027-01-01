# From star families to every exterior degree: nonsplitting even when all involutions miss it

Extend the [KG(n,2) independence calculation](https://github.com/eliottcassidy2000/each-problem/commit/12cc954db9d453d2f9523f0a72153621f9a5ec49). This is an explicit change of allowed families, **not** the independence complex of KG(n,d) at higher d. Compare the [binary critical modules](https://github.com/eliottcassidy2000/math/commit/68dfa2349202ab17ac480eb12ee0311caa8f637a): the module here comes from ordinary simplicial homology, not a graph Laplacian.

## Geometric carrier

For n≥3, 2≤d≤n let X(n,d) have the edges of the complete graph as vertices. Permit a family if it lies in a star or uses at most d labels in total. At d=3 this is exactly the independence complex above. The following natural map induces a homotopy equivalence of spaces and an S_n-isomorphism on homology with the (d−1)-skeleton of the (n−1)-simplex.

On barycentric subdivisions send a nonempty star family to the intersection of its edges (both ends for a singleton) and a nonstar family to the union. A chain first gives decreasing intersections, then increasing unions. Every former set lies inside every latter set. Thus we get a simplicial map, commuting with permutations.

At d=2 the star simplices map onto the graph's half-edge stars for n≥3. Each piece is contractible and two pieces meet only at their shared edge point, sent to its midpoint. The map is a homotopy equivalence by gluing along these subcomplexes. For two labels the point maps to the midpoint of the segment, also an equivalence. For the induction attach, for every d-label set A, the simplex on all pairs in A. Its intersection with the old complex is exactly X(d,d−1) on A, and distinct added simplices intersect inside the old complex. The corresponding attachment in the target is the simplex on A along its whole boundary. On boundaries the map is the induction equivalence and on each new piece both spaces are contractible. The gluing lemma for subcomplex inclusions gives the claim.

With W the augmentation kernel in the natural permutation module over Z or a field, the only possible nonzero reduced homology is

    H̃_(d−1)(X(n,d)) ≅ Λ^d W.

Indeed, the top chains of the skeleton are the dth exterior power of the permutation module, with boundary contraction by the sum covector. Splitting off any one coordinate vector from W shows the kernel is precisely Λ^d W. Lower homology agrees with the full simplex.

## All modular characteristics dividing n

Over a field of characteristic p dividing n put u=Σ e_i and J=W/⟨u⟩. For **every 1≤d≤n−2** the canonical exact sequence

    0 → Λ^(d−1)J → Λ^d W → Λ^d J → 0

is nonsplit under S_n. The first map wedges lifts with u. Exactness follows by taking any basis beginning with u. The assertion concerns this sequence, not indecomposability of the middle module.

Set m=n−1 and f_i=e_i−e_n for i≤m. These form a basis permuted by S_m, and u=Σ f_i. A splitting would give an S_n-equivariant projection P onto u∧Λ^(d−1)W.

**Binary case.** In the d-subset basis the P entries from S to A depend only on |A∩S|. Write a for the diagonal and b for overlap d−1. Since u∧P=0, reading the coefficient of any (d+1)-superset of S gives a+d b=0. Since P fixes u∧f_B for every (d−1)-set B, reading any d-superset gives a+(m−d)b=1. Thus b=1.

Put z=m and D=(z,n)−1. In characteristic two D kills subsets containing z, and otherwise sends S to the sum of all single replacements of an element by z. If d is even, take S containing z. The S coefficient in DP f_S is (m−d)b=1, whereas PD f_S=0. If d is odd, choose two d-sets S,A avoiding z with overlap d−1 (possible since d≤m−2 for odd d). The A coefficient of DP f_S is zero, whereas that of PD f_S is b plus d−1 identical terms, hence 1. Both contradict commutation.

**Odd characteristic.** In the oriented basis, any entry with |S∖A|≥2 vanishes by transposing two labels in S∖A. The diagonal and signed single-replacement entries each form one orbit. Hence P=aI+bE where E=u∧ι_λ, λ(f_i)=1: E has nonzero signed entries on all single replacements. The projection is neither zero nor identity, so b≠0. But τ=(m,n) sends λ to the functional zero on f_i for i<m and −1 on f_m. Thus μ=τλ−λ≠0 and μ(u)=0. The operator u∧ι_μ is nonzero: wedge a vector of μ-value 1 with d−1 elements in ker μ independent modulo u, possible since d≤m−1. Hence τEτ⁻¹≠E, a contradiction.

## What one involution detects in characteristic two

Write n=2h. A fixed-point-free involution g has h−1 free two-blocks and one trivial block on W: its difference image consists of the even sums of paired differences. For h even that image contains u, so J has h−2 free blocks and two trivial blocks. For h odd the line splits off, and J has h−1 free blocks. Any involution fixing a label also splits the line (that coordinate functional takes u to 1).

The rank of g−1 on the middle term minus the two outside ranks is exactly

    binom(h−2, floor((d−1)/2))  if h is even and g is fixed-point-free,
    0                          otherwise.

Indeed for r free pairs and s fixed basis elements, the trivial direct summands in the exterior algebra have polynomial (1+t²)^r(1+t)^s: these are precisely the fixed subsets in the permuted basis. Rank is half the dimension less half the trivial count. Subtracting therefore gives the coefficient of t^d in

    ((1+t)^3(1+t²)^(h−2) − (1+t)(1+t²)^(h−1))/2
       = t(1+t)(1+t²)^(h−2)

when h is even. At n=8 the gaps are 1,1,2,2,1,1. At n=6 **every involution misses every nonsplit sequence above**. The all-permutation obstruction is strictly stronger than the involution test.

Direct binary rank checks through n=14 (Python 3):

```python
from itertools import combinations
from math import comb
def rank(vec):
    piv={}
    for v in vec:
        while v:
            a=v.bit_length()-1
            if a not in piv:piv[a]=v;break
            v^=piv[a]
    return len(piv)
def reg(d,s,r):
    # r free pairs, s fixed, basis permuted
    if d<0 or d>2*r+s:return 0
    A=list(combinations(range(2*r+s),d));I={x:i for i,x in enumerate(A)}
    y=lambda x:tuple(sorted(i^1 if i<2*r else i for i in x))
    return rank((1<<i)^(1<<I[y(x)]) for i,x in enumerate(A))
for n in range(4,15,2):
    m=n//2
    extra=[]
    for d in range(1,n-1):
        s,r=(2,m-2) if m%2==0 else (0,m-1)
        a=reg(d,1,m-1)-reg(d-1,s,r)-reg(d,s,r)
        assert a==(comb(m-2,(d-1)//2) if m%2==0 else 0)
        extra.append(a)
    print(n,extra)
```
