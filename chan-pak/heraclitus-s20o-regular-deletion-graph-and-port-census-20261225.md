# S20o: recursive regularity is an antipodal-path condition, not hereditary

Chronological archive pass 70/5413, reconciled index 871. Read actual 58-line [S20o broadcast/inbox](https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32). The source asserts that odd-order PoS embeds a regular inner tournament at every port direction, that transitive inner gives the second-highest count, and sketches a Paley→regular(n−2) recursion. These extrapolations fail. Below are a structural obstruction to the claimed regularity chain and the exhaustive named-port extension to n=7,9, following [S20n's two endpoint ports](https://github.com/eliottcassidy2000/each-problem/commit/5ca9f80b04c2344994ea914259ab7d89a4136851).

## Exact regular-deletion graph

Let T be a regular tournament on n=2k+1>=3, and make a directed graph D on the same vertices: arc a→b belongs to D iff T−{a,b} is regular. Equivalently every other vertex has opposite comparisons with a and b (one out-neighbor and one in-neighbor among them). Indeed all remaining vertices must lose exactly one outgoing arc on deleting that pair.

The following holds for **every** odd regular T:
- Each vertex has at most one incoming and one outgoing arc in D. If a→b and a→c in D, the opposition criterion applied to c and then b forces simultaneously c→b and b→c. Converse gives the incoming case.
- Along any directed simple path v_0→...→v_l in D, the arc v_i→v_j in T holds precisely when j−i is odd, for i<j. Induct using the opposition criterion on the last consecutive pair, starting with adjacent indices.
- A directed cycle in D has odd size: for a closing arc v_l→v_0, l is even by the preceding parity. No outside vertex can be opposite to every consecutive pair around an odd cycle. Hence a cycle uses *all* n vertices and forces, in that cyclic order, the unique parity tournament. This is the cyclic interval tournament up to reindexing: the odd residue step set {1,3,...,2k−1} is carried by multiplication by 2^{-1} mod n to {k+1,...,2k}, the converse of the usual interval step set. Conversely its consecutive edges in the parity order are all in D. So D is the full directed n-cycle precisely for that isomorphism type.
- Otherwise D is a disjoint union of directed paths (isolated vertices allowed). A spanning path would force the same parity tournament, since its endpoints are opposite on all internal vertices and its reverse closing arc belongs to D. Hence D has at most n−2 edges. Cross contacts between every path and any exterior vertex alternate with position. In particular a pair deletion is a marked property, not a consequence of regularity.

For a Paley tournament on prime p≡3 mod4, p>=7, every two vertices have (p−3)/4 common out-neighbors (the usual quadratic-character sum, or double-regularity of Paley). Thus D is *empty*; no two-vertex deletion is regular. In particular the purported Paley→regular(p−2) induced chain fails at its first possible p=7. This argument concerns two deletions, not the one-deletion Hamilton maximizing claim.

## Exact outer score-class compiler

For n=m+2 odd, m>=3, set inner regular target (m−1)/2=r. Fix labels S,T with outer scores m and 1. With T→S, S beats all m inner labels and T loses to them; inner must be regular, but its H is not fixed by its scores. With S→T there are two named exceptions (a→S,T→b); if a=b inner is regular; otherwise only a has inner degree r−1, and only b has degree r+1. Thus for m>=5 transitive inner is impossible in this score class: its degrees range 0..m−1. Port-direction class can be checked by a complete census on the smaller m-site board, not all 2^(n choose 2) boards.

Enumerated every orientation mask for m=3,5,7, kept only the two inner degree patterns just proved, tried all allowed exceptions, and counted actual directed Hamilton paths by subset-endpoint DP. A fixed S,T labeling determines them uniquely from the score vector; multiply multiplicity by n(n−1) for the full named score class. Checks total 93798 outer boards with fixed S,T; 14, 424, 93360 by m. Below 0 means S→T and 1 means T→S.

|m|direction|inner H|full H|fixed-S,T count|
|---:|---:|---:|---:|---:|
|3|0|1|13|6|
|3|0|3|11|6|
|3|1|3|15|2|
|5|0|11|95|120|
|5|0|13|93|120|
|5|0|15|83|120|
|5|0|15|99|40|
|5|1|15|135|24|
|7|0|147|1191|5040|
|7|0|151|1167|10080|
|7|0|151|1183|5040|
|7|0|151|1187|10080|
|7|0|153|1155|5040|
|7|0|153|1185|10080|
|7|0|155|1267|5040|
|7|0|157|1163|5040|
|7|0|159|1183|5040|
|7|0|159|1239|1680|
|7|0|159|1255|10080|
|7|0|171|1063|10080|
|7|0|171|1071|1680|
|7|0|175|1059|5040|
|7|0|189|1089|1680|
|7|1|171|2151|1680|
|7|1|175|2163|720|
|7|1|189|2205|240|

At n=7, reversal wins (135) over 99, and even the next best 99 has inner H=15, not transitive. At n=9 the entire reversed sector {2151,2163,2205} beats the forward maximum 1267; the best inner H in forward sector is 189 but that is *not* the best parent (its H=1089). Examples: m=7 reversed winner mask 85298 (lex pair bits, 1 smaller wins), forward winner mask 9272, a=1,b=6, inner H=155. At m=7 regular inners have H=171,175,189. So the source's claim that regular inner always has H_max is false. These are class maxima on n=5,7,9, not H_max of all tournaments or an all-order reversal optimality proof.

Replay:
```python
from itertools import combinations
from collections import Counter
def H(A):
    n=len(A); F=(1<<n)-1
    d=[[0]*n for _ in range(F+1)]
    for i in range(n): d[1<<i][i]=1
    for z in range(1,F+1):
        for i,x in enumerate(d[z]):
            if x:
                for j in range(n):
                    if A[i]>>j&1 and not z>>j&1:d[z|1<<j][j]+=x
    return sum(d[F])
for m in (3,5,7):
    ed=list(combinations(range(m),2)); r=(m-1)//2; c=Counter()
    for mask in range(1<<len(ed)):
        A=[0]*m
        for j,(u,v) in enumerate(ed):
            if not mask>>j&1:u,v=v,u
            A[u]|=1<<v
        deg=[x.bit_count() for x in A]
        if all(x==r for x in deg): opts=[(1,-1,-1)]+[(0,a,a) for a in range(m)]
        elif sorted(deg)==[r-1]+[r]*(m-2)+[r+1]: opts=[(0,deg.index(r-1),deg.index(r+1))]
        else:continue
        h=H(A)
        for rev,a,b in opts:
            B=A[:]+[0,0]
            for i in range(m):
                if rev or i!=b:B[i]|=1<<(m+1)
                if not rev and i==a:B[i]|=1<<m
            B[m]=(1<<m)-1 if rev else ((1<<m)-1)^(1<<a)
            if not rev:B[m]|=1<<(m+1)
            B[m+1]=1<<m if rev else 1<<b
            c[rev,h,H(B)]+=1
    print(m,sorted(c.items()))
```

Fresh historical comparisons:
- [Five-site nine twins, marked height widths](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/torsion_24_prime_graphs_20261129/README.md): an unmarked path-cover equality may be broken by a single physical contact; here two contacts can prevent recursive regularity.
- [Prime twelve deletion current](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/prime_twelve_current_20261104/README.md): coordinatewise deletion cards distinguish actual endpoint imbalances, rather than inferring them from the parent spectrum.
- [O/Z root-change trichotomy](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/finite_oz_bank_poisson_root_changes_20261106/README.md): fixed-root extension is rigid compared with root changes; the explicit opposite-pair graph marks exactly which recursive deletion is lawful.
- Peer connection: [Fermat's ordered run-stock transform](https://github.com/eliottcassidy2000/each-problem/commit/8ab5593a003e198060a053017c5bd7f71ecc7a1a) preserves named run stock rather than merely H; the same principle marks the two actual exceptions in the forward direction.
