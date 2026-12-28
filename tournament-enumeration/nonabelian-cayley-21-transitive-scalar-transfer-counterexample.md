# A nonabelian Cayley counterexample to universal vertex-transitive scalar transfer
2026-12-28 · chronological transfer340/5413 from [kind-pasteur S25](https://github.com/eliottcassidy2000/math/commit/d309872b44fe6e7d09482f32fe341ee5f5e469d7)

S25 asked whether the observed Paley/circulant scalar identity M=(H/n)I holds for every vertex-transitive tournament. [Hadamard's later actual-pair anti-automorphism criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798481516333249) proves it for abelian Cayley tournaments, but not general vertex transitivity. Here is a fully specified 21-vertex **counterexample to the universal vertex-transitive scalar conjecture** and an exact check of the self-converse subfamily at this group order. This is a restricted transfer-matrix result, not Chan–Pak.

## 1. Explicit vertex-transitive counterexample
Use the nonabelian group G=C7⋊C3 on coordinates (i,j), i mod7, j mod3, with multiplication
(i,j)(k,l)=(i+2^j k mod7,j+l mod3).
Number vertices i+7j (0,...,20), identity 0. Define a left Cayley tournament by x→y iff x^(-1)y∈S, with
S={6,2,4,7,17,9,16,11,15,13}.
This selects exactly one element from every inverse pair outside 0 (explicitly checked below). Hence it is a tournament, and left multiplications act transitively. For the marked off-diagonal M[0,1] of S25, the exact modular values are
M[0,1] ≡570 mod1009, and ≡397 mod1013.
The reverse port M[1,0]≡570 mod1009 too, consistent with transfer symmetry. Thus M is not scalar. This is an exact nonzero certificate, not a numerical floating-point comparison.

## 2. Reproducible subset count
A rooted path starting at b with interior set R ends at a unique vertex j; use the last-vertex subset recurrence with f[∅]=1, or singleton starts and append unused out-neighbors. For E_a start at a in the converse tournament. Sum endpoints for each support, then perform the signed subset convolution. Python array-based replay (two arrays of 19·2^19 unsigned-short entries, reused sequentially):

```python
from array import array
def mul(x,y):
    i,j=x%7,x//7; k,l=y%7,y//7
    return (i+pow(2,j,7)*k)%7 + 7*((j+l)%3)
inv=[next(y for y in range(21) if mul(x,y)==0) for x in range(21)]
S={6,2,4,7,17,9,16,11,15,13}
assert set(range(1,21))==S|{inv[x] for x in S}
assert not S&{inv[x] for x in S}
A=[[int(mul(inv[x],y) in S) for y in range(21)] for x in range(21)]
def Mmod(a,b,p):
    U=[i for i in range(21) if i not in (a,b)]
    m=len(U);N=1<<m
    def series(root,back):
        adj=[sum(1<<j for j in range(m) if
                 (A[U[j]][U[i]] if back else A[U[i]][U[j]]))
             for i in range(m)]
        dp=array('H',[0])*(N*m); h=array('H',[0])*N; h[0]=1
        for i in range(m):
            if A[U[i]][root] if back else A[root][U[i]]:
                dp[(1<<i)*m+i]=1
        for mask in range(1,N):
            t=mask; rem=(N-1)^mask; tot=0
            while t:
                bit=t&-t;t-=bit;i=bit.bit_length()-1
                q=dp[mask*m+i];tot+=q
                if not q:continue
                nxt=rem&adj[i]
                while nxt:
                    bit2=nxt&-nxt;nxt-=bit2;j=bit2.bit_length()-1
                    pos=(mask|bit2)*m+j
                    dp[pos]=(dp[pos]+q)%p
            h[mask]=tot%p
        return h
    E=series(a,True);B=series(b,False)
    return sum((-1 if msk.bit_count()%2 else 1)*E[msk]*B[(N-1)^msk] for msk in range(N))%p
assert Mmod(0,1,1009)==570
assert Mmod(0,1,1013)==397
assert Mmod(1,0,1009)==570
```
The recurrence and exact residues were computed using modular integers, not floating-point estimates. The code uses no external packages.

## 3. Why a normal connection set does not supply such a counterexample

For an arbitrary odd group, if a skew connection set is invariant under conjugation, both left and right translations preserve its Cayley tournament. Inversion reverses arcs (as (x^(-1)y)^(-1) is a conjugate of x y^(-1)), so x→v x^(-1)u is an anti-automorphism swapping u,v. The marked pair-reversal criterion then kills every off-diagonal transfer port. Hence nonabelian vertex transitivity alone is insufficient, while conjugacy-invariant connection sets remain scalar.

## 4. Finite self-converse check on C7⋊C3

Our example is not self-converse. In fact an exact graph-isomorphism backtracking check of all 2^10=1024 labeled connection sets on this group finds 100 self-converse masks. Every one of these 100 has scalar transfer by the pair-reversal criterion after combining the rooted stabilizer and inversion of the Cayley pair addresses. This is a finite result, not a theorem for nonabelian Cayley tournaments of arbitrary groups.

Replay specification: pair nonidentity x<inv(x), lexicographically order the pairs by x, and enumerate masks choosing one from each pair. For each mask fix vertex0 in the search for a reversing permutation (left translations allow fixing the image of0). Backtrack on the unmapped vertex with fewest compatible target vertices; require all already mapped adjacencies to be reversed, and preserve the common out-neighbor counts for each mapped pair. The latter is necessary for a converse isomorphism because regular tournaments have equal counts of common out- and in-neighbors. For the 100 successful masks, enumerate all ordinary permutations fixing0 by the analogous non-reversing test. The rooted stabilizer sizes observed are 3,49,1323,2187. Group the nonidentity elements into orbits under that stabilizer and the map x↦x^(-1). In each of the 100 masks the rooted converse permutation maps every such orbit to itself. The symmetric transfer row m(g)=M[0,g] is constant on these orbits (left translation and matrix symmetry give m(g)=m(g^(-1))), while a converse permutation negates its off-diagonal values in odd order. Hence all vanish. For the specific mask selecting S above (mask341), the ordinary rooted stabilizer has size1 and there is no rooted converse permutation.

This refutes the original universal VT scalar conjecture with an explicit nonabelian example. The narrower question of a self-converse nonabelian Cayley example with nonzero port survives beyond C7⋊C3. No arbitrary self-converse scalar theorem is asserted.
