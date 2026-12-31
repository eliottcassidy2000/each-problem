# S247: the literal source-sink apex flip is never a self-loop

The [pinned S247 broadcast](https://github.com/eliottcassidy2000/math/commit/8db9846f58a19dbe9734abe736fe211d9ed9d7f0) explicitly calls an arc from a global source to a global sink a self-loop and proposes 2((n-3)!)^2. Under that literal interpretation the number is zero at every n>=3. Different uses of “apex” (e.g. endpoints of a chosen Hamilton spine, not global extremal degrees) must use their own coordinates. Here is the exact replacement, including an all-order Hamilton spectrum gap for this narrow family.

## The wrap and its unique inverse

For a nonempty tournament K on m sites put T=s -> K -> t, with s -> t. Both extreme vertices are unique. Reverse only s -> t to produce W(K). Then W(K) is strong: t -> s -> every core vertex -> t. Thus T and W(K) cannot be isomorphic, irrespective of converse merging. In W(K), t has sole outneighbor s and s has sole inneighbor t. This characterizes the image: any named arc u -> v with sole outneighbor v at u and sole inneighbor u at v becomes a source-sink arc on reversal and deletion of the two vertices recovers the core.

For m>=2 this arc is unique. Two distinct tail vertices each with outdegree one must be joined by an arc, hence one is the other's designated head. But a head has indegree one and, at order at least four, cannot also be a tail (outdegree one). Therefore no two such arcs exist. Consequently K -> W(K) is injective on ordinary isomorphism classes; the number of strong wrap types at order n=m+2>=4 is exactly A000568(m). At m=1 the single triangle has three possible return marks, but they belong to one marked orbit. Converse also commutes with the construction after exchanging the names of the ends.

## Exact path count and first two minima

Write H(U) for the count of directed Hamilton paths in a tournament on vertex set U (empty count one), and
Q(K)=sum_{U subseteq K} H(K[U])H(K[complement U]).
Then
```
H(T)=H(K),   H(W(K))=H(K)+Q(K).
```
Indeed any new full path either starts at s and ends at t (the old paths), or contains the adjacent alternate pair t,s. In the latter case its prefix before t and suffix after s are arbitrary directed Hamilton paths on complementary parts of K, including empty parts. These cases are disjoint; there is no third possibility since s has only predecessor t and t only successor s. Conversely each ordered complementary pair produces one new path.

Equivalently, enumerate permutations of K by how many consecutive arcs fail. For a zero-failure core permutation every one of its m+1 cuts is legal; for a one-failure permutation exactly the failed seam is legal; two or more failures are impossible. Hence H(W(K))=(m+2)H(K)+F_1(K), where F_1 counts permutations with exactly one bad adjacency. For ordered SCCs K_i, H(K)=product H(K_i) and Q(K)=product Q(K_i), since each selected and complementary subset splits into the same ordered modules. This makes the wrap law a genuine two-register multiplicative transfer.

Rédei insertion gives H(U)>=1 for every U: insert each extra vertex into a Hamilton path immediately before its first outneighbor, or append if none; deletion of the inserted vertex recovers the original path, so each path on any fixed subset extends injectively. Thus Q>=2^m and the unique ordinary minimizing core is transitive, giving H(W)=2^m+1. A nontransitive core has a cyclic triple C with three paths. Each subset containing C has at least three paths (by insertion); its complement containing C gives a second disjoint bank of subsets. Therefore Q>=2^m+4·2^(m-3)=3·2^(m-1) and H>=3. For m>=3 the second distinct possible count in the wrap family is precisely 3·2^(m-1)+3. Equality holds exactly when there is just one cyclic triple: a second triple produces another subset not containing the first triple or its complement, e.g. the second triple itself unless the two triples are disjoint, in which case choose the complement of one after putting a vertex of each on both shores (see refinement below). More directly, at equality H(K)=3. If there is any other triple D, choose a subset U containing D but not all of C and with complement not containing C: when C,D meet, take U=D; when disjoint, take U=D plus one vertex from C. Its H(U)>=3, and neither side contains C, contradicting equality in Q. One cyclic triple forces every outside vertex uniform to it (a mixed profile makes a new cyclic triangle), and the contracted tournament is transitive, since a new triangle in the quotient would lift to another cyclic triple. Thus the core is an ordered sum of singleton SCCs and one cyclic triangle. For these cores H=3 and Q=12·2^(m-3), giving equality. There are m-2 ordinary equality types (the position of the triple), and m!(m-2)/3 labelled cores.

## Nested literal apex

At recursion depth k strip the unique source/sink pairs from the outside, then flip the source-sink arc of the remaining core of size n-2k>=3. The unchanged outer singleton SCCs fix the region. The flipped inner block becomes one strong SCC and no other SCC changes. Therefore no such move is a loop; these marked ordinary edges are distinguished by the position and size of the unique new nonsingleton SCC, and flipping its unique return mark recovers the original (triangle marks form one orbit). The exact count of these literal marked edges is sum_{0<=k<=(n-3)/2} A000568(n-2k-2). This is not the count of arbitrary endpoint-of-spine edits.

## Replay

All 1+2+8+64+1024=1099 labelled cores of sizes 1..5 were tested with forward subset DP. Counts of minimizing (transitive) cores =1,2,6,24,120; second-minimum counts at m=3,4,5=2,16,120. First minima 3,5,9,17,33; second minima 15,27,51 at m>=3. The unique return test passes every wrapped board at m>=2. Standalone:
```python
def hbank(out):
    n=len(out);N=1<<n
    d=[[0]*n for _ in range(N)];h=[1]+[0]*(N-1)
    for j in range(n):d[1<<j][j]=1
    for s in range(1,N):
      for j,v in enumerate(d[s]):
        h[s]+=v
        t=out[j]&~s
        while t:
          b=t&-t;t-=b
          d[s|b][b.bit_length()-1]+=v
    return h
for m in range(1,6):
    e=[(i,j) for i in range(m) for j in range(i+1,m)];F=(1<<m)-1
    vals={}
    for mask in range(1<<len(e)):
        out=[0]*m
        for p,(i,j) in enumerate(e):
          if mask>>p&1:out[i]|=1<<j
          else:out[j]|=1<<i
        h=hbank(out);Q=sum(h[s]*h[F^s] for s in range(F+1))
        w=[a|(1<<(m+1)) for a in out]+[F,1<<m]
        H=hbank(w)[-1];assert H==h[-1]+Q
        marks=[(i,j) for i in range(m+2) for j in range(m+2)
               if w[i]==1<<j and all(k==i or not(w[k]>>j&1) for k in range(m+2))]
        if m>=2:assert len(marks)==1
        vals[H]=vals.get(H,0)+1
    print(m,sorted(vals.items())[:2])
```

This corrects the literal source definition, not an unexamined alternative implementation of “apex.” The [whole-apex quadratic cut](https://github.com/eliottcassidy2000/each-problem/commit/aed6ff8e4ae117684e380f4f5f647dfb820ba7bc) uses different named ports. The two-register sum gives a new sparse constructive strong family, not all Chan–Pak values.
