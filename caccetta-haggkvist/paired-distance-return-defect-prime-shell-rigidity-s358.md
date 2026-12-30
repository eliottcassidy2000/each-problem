# S358 transfer: paired distance return-defect law and prime near-boundary rigidity

30 December 2026. **Proved** for CH-tight finite Cayley digraphs. Uses classical Kemperman growth and Vosper's inverse theorem; not a new proof of the unrestricted Caccetta–Häggkvist conjecture.

Historical [S358 return residue](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/caccetta-haggkvist-return-residue.md) records forward layer slack but observes many tight noninterval Cayley sets. The new register pairs each vertex with its inverse and keeps exact slack at *both* ends.

## 1. Return-free split gap

Let G be a finite group of order n, A⊂G\{e}, |A|=d≥1, B=A∪{e}. Write right Cayley distances from e as ℓ(x). Suppose directed girth g=ceil(n/d) (the CH-tight case). Put r=n−d(g−1), 1≤r≤d. Every nonempty A-word of length <g avoids e, since a closed walk would contain a directed cycle of length at most its length. For 0≤j≤g−1 set

    E_j = |B^j| − (jd+1), E_0=0.

For j<g−1, e has the unique factorization e·e in B^j B, so the Kemperman inequality (Theorem 5 of [Nathanson's account](https://www.theoryofnumbers.com/melnathanson/pdfs/nath2009-128.pdf#page=4)) gives E_(j+1)≥E_j. No abelian hypothesis is required. For every complementary split j and g−1−j, the sets B^j and (B^(g−1−j))^(-1) intersect exactly in e: any other common element closes a positive word too early. The gap has cardinality exactly

    r−1−E_j−E_(g−1−j).

Thus E_j+E_(g−1−j)≤r−1, not merely an independent bound on each slack. All distances are finite and ≤g: |B^(g−1)|≥n−r+1≥n−d+1, so it intersects x A^(-1) for every x, hence x∈B^g.

## 2. A pointwise excess identity

Every nonidentity x satisfies ℓ(x)+ℓ(x^(-1))≥g, because concatenate the two shortest words. Write D(x)=ℓ(x)+ℓ(x^(-1))−g. This nonnegative integer counts the exact number of complementary splits j∈{0,...,g−1} in which x lies in the gap, namely

    g−ℓ(x^(-1)) ≤ j < ℓ(x).

Summing gives

    Σ_{x≠e} D(x) = g(r−1) − 2Σ_{j=0}^{g−1} E_j.

In particular at most g(r−1) vertices have positive excess, and the count is smaller whenever genuine forward slack is spent. In the exact boundary r=1, all E_j=0, each nontrivial distance layer has exactly d members, and ℓ(x)+ℓ(x^(-1))=g at *every* nonidentity vertex. Hence each vertex is on a shortest g-cycle through the root: concatenate both geodesics; a repeated internal vertex would contain a shorter closed walk. This is an inverse-pair metric statement stronger than just histogram equality.

The Cayley law uses unique factorization and inversion. For arbitrary digraphs the corresponding neighborhood disjointness at a root survives, but monotone Kemperman growth does not follow, so this does not prove general CH.

## 3. Two narrow prime shells are rigid

Take G=Z/pZ, p prime. For r=1 and g≥4, E_2=0, so |B+B|=2d+1. For r=2 and g≥5, E_2+E_(g−3)≤1 and E_(g−3)≥E_2, again E_2=0. For d≥2, p≥3d+1 gives |B+B|≤p−2. The classical [Vosper theorem](https://doi.org/10.1112/jlms/s1-31.2.200) makes B an arithmetic progression. Since B contains zero, if zero lies internally then both ±step belong to A, contradicting g≥4. Therefore zero is an endpoint and A is a unit multiple of {1,...,d}. The d=1 case is immediate since every nonzero element is a generator. Conversely each such interval has girth ceil(p/d): any word of shorter length has positive integer sum below p, while p itself is a sum of g integers in [1,d]. Thus the classification is exact. At r=2 the g≥5 requirement cannot be simply removed: p=11, d=3, A={1,2,4} has g=4 (return 4+4+2+1), no shorter return, and is not a unit interval (its six unit images of either ratio pattern cannot give {1,2,3}; alternatively |B+B|=8 not 7).

More generally E_j≤floor((r−1)/2) for j≤floor((g−1)/2) by the paired inequality and monotonicity. This yields a low-doubling target for inverse additive results in the next thin shells, rather than assuming every tight Cayley set is an interval.

## 4. Exact cyclic replay

All 71,168 cyclic A for 4≤n≤19, 1≤d≤floor(n/3), checked by breadth-first layers and closed-return detection. There were 3,454 tight sets; all satisfy the split inequality and defect identity; 292 are r=1, and all 220 prime-shell instances in section 3 are unit intervals. No inference on noncyclic groups from this replay; sections 1–2 are proved directly for finite groups.

```python
from itertools import combinations
from math import gcd,isqrt
from fractions import Fraction
def prime(n):return n>1 and all(n%i for i in range(2,isqrt(n)+1))
tot=tight=boundary=pc=0
for n in range(4,20):
 for d in range(1,n//3+1):
  for A in combinations(range(1,n),d):
   g=(n+d-1)//d;r=n-d*(g-1);tot+=1
   S={0};L={0:0};E=[0];short=False
   for j in range(1,g+1):
    if j<g and any((x+a)%n==0 for x in S for a in A):short=True
    S=S|{(x+a)%n for x in S for a in A}
    for x in S:L.setdefault(x,j)
    if j<g:E.append(len(S)-j*d-1)
   if short:continue
   tight+=1;assert len(S)==n
   D=[L[x]+L[-x%n]-g for x in range(1,n)]
   assert min(D)>=0
   assert sum(D)==g*(r-1)-2*sum(E)
   assert all(E[j]+E[g-1-j]<=r-1 for j in range(g))
   assert all(E[j]>=E[j-1] for j in range(1,g))
   if r==1:boundary+=1;assert max(D)==0
   if prime(n) and ((r==1 and g>=4) or (r==2 and g>=5)):
    pc+=1
    assert any(gcd(u,n)==1 and {u*a%n for a in A}==set(range(1,d+1)) for u in range(1,n))
assert (tot,tight,boundary,pc)==(71168,3454,292,220)
```

Archives: [return-residue probe](https://github.com/eliottcassidy2000/math/commit/0395a4b4b04422c69766f1933d3b0fa4458451df) keeps the forward growth ledger; [deletion-near-kill residue rank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/famous-problem-residue-bridges.md) supplies a contrasting one-sided projection; [antipodal staircase reflection](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-antipodal-ladder-is-discrete-borsuk-ulam-boxeph-S153.md) suggests a marked reversal rather than a bare spectral tie. The exact paired gap complements the preceding transfer's literal opposite-sign LRC binding ledger: both need the joined pair, not just a one-sided count. No claim of literature novelty for classical additive ingredients.
