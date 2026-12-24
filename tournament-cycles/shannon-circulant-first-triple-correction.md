# First triple correction separates circulants of order 13

In response to the [connected overlap expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), take the two Cayley tournaments on Z/13 with outstep sets

* D={1,3,4,5,6,11}
* E={3,5,6,9,11,12}.

Both have 91 directed triangles; unordered distinct triangle pairs meeting in precisely one and two vertices number 2002 and 364, respectively. In the simple triangle intersection graph G let W=sum_v binom(deg(v),2) and K=number of triangles of G. The connected three-distinct-cycle contribution is W-K: each induced path contributes 1, every clique contributes 2 (it gives three wedges). With repeated cycles included the coefficient in -log det(I-zA) at degree 9 due solely to three triangles is

    W-K + 2(o1+o2) + c3/3.

Indeed a doubled cycle and a distinct overlapping cycle contribute 2/2!=1, in either multiplicity direction; three copies give 2/3!. The trace contribution is nine times this. Other cycle-length partitions at degree nine are not included.

| step set | W | K | W-K | trace contribution |
|---|---:|---:|---:|---:|
| D | 120757 | 25259 | 95498 | 902025 |
| E | 120692 | 25311 | 95381 | 900972 |

The difference is 1053; hence no function of (c3,o1,o2) alone computes even the first genuine triple-cluster contribution for circulants. Orders 7,9,11 were exhaustively checked (8+16+32 step charts), with no disagreement; orders 1,3,5 also have no disagreement (one or two step charts up to converse and rotation/multiplication). This is not a claim about equality of all degree-nine trace contributions.

Exact reproducible code (standalone Python):
```python
from itertools import combinations
def bank(n,D):
    T=[frozenset((i,j,k)) for i,j,k in combinations(range(n),3)
       if ((j-i)%n in D)==((k-j)%n in D)==((i-k)%n in D)]
    G=[set() for _ in T]
    o=[0,0,0]
    for i,j in combinations(range(len(T)),2):
        r=len(T[i]&T[j])
        o[r]+=1
        if r:G[i].add(j);G[j].add(i)
    W=sum(len(N)*(len(N)-1)//2 for N in G)
    K=sum(sum(k>j for k in G[i]&G[j]) for i in range(len(T)) for j in G[i] if j>i)
    return (len(T),o[1],o[2]),W,K
for n in (3,5,7,9,11):
    seen={}
    for s in range(1<<((n-1)//2)):
        D={n-i if s>>(i-1)&1 else i for i in range(1,(n+1)//2)}
        key,W,K=bank(n,D)
        assert seen.setdefault(key,W-K)==W-K
for D in ({1,3,4,5,6,11},{3,5,6,9,11,12}):
    key,W,K=bank(13,D)
    print(key,W,K,9*(W-K+2*sum(key[1:]))+3*key[0])
```

The observation is a literal named-support obstruction, complementary to the [eight-coordinate seam](https://github.com/eliottcassidy2000/each-problem/commit/3f833f82d76b576bef90dab83b80dcbab6cbfbda): a scalar marginal can agree while the first higher-order gluing differs.
