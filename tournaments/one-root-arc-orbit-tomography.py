"""One-root Hamilton decoder, using exactly one arithmetic probe per arc orbit
in addition to the base H (given orbit representatives), or at most one
singleton in addition to all pair probes. Python 3.10+, no -O.

This is a probe bound for known T, not a claim that mere orbit counts
encode T. It combines the positive cut theorem
https://github.com/eliottcassidy2000/math/commit/ffa16042c08e0ab94546efb23ff70010e442b42f
with the rooted degree inventory
https://github.com/eliottcassidy2000/each-problem/commit/d244c17c065ef76bfc661d2686e0323c5080e5f3
and signed gap decoder
https://github.com/eliottcassidy2000/each-problem/commit/468a7d0fe795e93f36b1158c1cff5609bc90f800

Let F(Y) count Hamilton paths after adding a new vertex beating Y and
losing to its complement, H=F(empty). The positive insertion identity
gives F(Y)-H as the total capacity on arcs from Y to its complement,
where the capacity on i->j equals the sum of the two ordered path-cover
counts K(i,j)+K(j,i). Here K(i,j) counts spanning ordered pairs of
nonempty paths with first ending i and second beginning j. Briefly,
inserting into an old path contributes one plus its number of Y-to-
complement transitions by telescoping the allowed slots. The extensions
not coming from old paths split at the root into the reverse K term.

Write s_i=F({i})-H and p_ij=F({i,j})-H. For either orientation the
capacity is c_ij=s_i+s_j-p_ij. With A adjacency and d the outdegrees,
summing over the arcs leaving i gives

   (diag(d-1)+A) s = (sum_{i->j} p_ij)_i.

For d_i=0, s_i=0. A d_i=1 row, whose unique target is j, specifies
s_j=p_ij. Among vertices of degree one, all but at most one are thus
known: two untargeted vertices would still have an arc between them.
One singleton read suffices to fix the remainder. On indices d_i>=2
the principal matrix B has

    2 B_sym = diag(2d_i-3) + all-ones,

positive definite even if all lower-degree rows are discarded. Solve
there and recover c. In particular no singleton is needed when the
minimum outdegree is at least two. The full matrix has corank at most
one: a free coordinate in row reduction is also a valid probe. This
is not an arbitrary compatible-marginals assumption.

Orbit version: work over rationals on capacities constant on arc orbits
under any known subgroup of Aut(T). Unordered pair orbits are arc
orbits. Pair gains and singleton gains are constant on their own orbits.
Thus with a arc orbits the map to the a pair gains has rank >= a-1.
If deficient, keep a-1 independent rows and take one singleton row
restoring rank, selected by elimination on T alone before making any
queries. Otherwise keep all a pair rows. No fewer than a scalar linear
rows suffice on this ambient vector space; no lower bound is asserted
for the narrower family of actual Hamilton kernels. The transitive
three-vertex capacity example (1,2,1) vs (1,1,2), in order 01,02,12,
shows pair-only failure for general positive capacities (not two
different Hamilton kernels). The correction is zero when a=0.

For full Aut(T) the unmarked degree inventory of extensions of T
counts the a possible pair rows but doesn't supply their values.
Example with vertices 0 to 4, transitive increasing except for
reversals {02,03} or {01,04}. Both bases are rigid with H=5 and
orbit polynomial (1+z)^5, yet pair insertion counts have distinct
maxima 33 and 37. The replay checks this directly.

Cost: append each probe as a last vertex. At most two old ordinary
vertices and the root enter the backward endpoint set. Thus all one-
root queries on an ordered base with k backward endpoints have a
common O*(4^k) preprocessing bound, using the signed decoder once per
selected probe and for H, followed by polynomial arithmetic. No
automorphism computation is required: take the trivial subgroup unless
a group action is available. This does not shrink the base's k.
It avoids having to charge all neighbors of the new vertex to k.

For a fixed number t of new vertices, internal arcs prescribed, every
Hamilton monomial uses at most two core contacts at each root. The
multilinear response therefore lies in the tensor product of t
degree-at-most-two spaces in disjoint variables. Probe the downward
closed bank of singleton/pair/empty choices at each root, invert by
ordinary Boolean differences, and pay k+3t endpoints at most. This
uses simultaneous probes, NOT composition of single-root tables.

The replay checks every extension through five old vertices via
independent ordinary subset DP (using all pair queries for convenience).
"""
from itertools import combinations,permutations
from functools import lru_cache
from fractions import Fraction as Q
from collections import Counter

@lru_cache(None)
def ham(rows):
    if len(rows)==1:return 1
    n=len(rows)
    @lru_cache(None)
    def go(i,m):
        if not m:return 1
        return sum(go(j,m^(1<<j)) for j in range(n) if (m&rows[i])>>j&1)
    return sum(go(i,(1<<n)-1-(1<<i)) for i in range(n))

def fst(T,Y):
    k=len(T)
    return ham(tuple(row+(0 if Y>>i&1 else 1<<k) for i,row in enumerate(T))+(Y,))

def tom(T,H):
    n=len(T)
    E=[(u,v) for u in range(n) for v in range(n) if T[u]>>v&1]
    D=[r.bit_count()for r in T]
    p={(u,v):fst(T,(1<<u)+(1<<v))-H for u,v in E}
    mat=[[Q((D[i]-1)*(i==j)+((T[i]>>j)&1))for j in range(n)]+
         [Q(sum(p[u,v] for u,v in E if u==i))] for i in range(n)]
    rank=0
    for j in range(n):
        for i in range(rank,n):
            if mat[i][j]:
                row=mat.pop(i);z=row[j]
                row=[w/z for w in row]
                mat.insert(rank,row)
                for b in range(n):
                    if b!=rank and mat[b][j]:
                        mat[b]=[a-mat[b][j]*w for a,w in zip(mat[b],row)]
                rank+=1
                break
    pivots=[next(j for j in range(n) if v[j])for v in mat[:rank]]
    s=[0]*n
    extra=None
    if rank<n:
        assert rank==n-1
        extra,=set(range(n))-set(pivots)
        s[extra]=fst(T,1<<extra)-H
    for i,j in enumerate(pivots):
        s[j]=mat[i][-1]-(mat[i][extra]*s[extra] if extra!=None else 0)
    w={(i,j):int(s[i]+s[j]-p[i,j])for i,j in E}
    assert all(a>0 and a%2==0 for a in w.values())
    return extra,w

def alltests(n):
    pairs=list(combinations(range(n),2))
    num=hits=0
    cache={}
    for b in range(1<<len(pairs)):
        T=[0]*n
        for k,(i,j) in enumerate(pairs):
            if b>>k&1:i,j=j,i
            T[i]|=1<<j
        T=tuple(T); H=ham(T)
        extra,w=tom(T,H)
        if extra!=None:hits+=1
        for Y in range(1<<n):
            assert fst(T,Y)==H+sum(t for (i,j),t in w.items() if Y>>i&1 and not Y>>j&1)
            num+=1
        if n==5 and b in (6,9):
            assert all(any(((T[i]>>j)&1)!=((T[p[i]]>>p[j])&1)for i,j in pairs)
                   for p in permutations(range(n)) if p!=tuple(range(n)))
            assert H==5
            dual=sorted(fst(T,(1<<i)+(1<<j))for i,j in pairs)
            assert max(dual)=={6:33,9:37}[b]
            print("mask and pairs",b,dual)
    print(n,1<<len(pairs),hits,num)
for n in range(1,6): alltests(n)
