# Klein S13: all-order blue spine and a half-order multiplicity transfer

[Archived S13](https://github.com/eliottcassidy2000/math/commit/6fe3cc730ce8e331ed3212c5ea83d12aee66880b) checks blue=SC through n=6 and conjectures persistence of odd multiplicities. We prove both for every n and give the exact classwise divisor and subset transfer.

A tiling is a tournament with named descending Hamilton path, represented by its nonconsecutive edge-flip bits. The anti-diagonal involution is reverse relabeling followed by converse. Denote the tiling involution by g, the automorphism group of a tournament T by A, and its set of Hamilton paths by P. The total tiling count of T is |P|/|A| because the action of A on ordered Hamilton paths is free. Classical Rédei's parity theorem (1934, Ein kombinatorischer Satz, Acta Litteraria Szeged 7, 39–43) says |P| is odd.

## All-order theorem and exact multiplicity

A blue tiling gives a reversing involution tau of T. Conversely suppose T is self-converse (SC). The extended group of automorphisms and anti-automorphisms has order 2|A|. A has odd order: an involution swapping any vertex pair would reverse its edge, impossible, so Cauchy's theorem excludes even order. By Sylow there is an anti-involution tau; all anti-involutions are conjugate under A (a conjugator in the other coset can be multiplied by the source involution). Such an involution has at most one fixed point, since two fixed vertices have an arc whose reversal is impossible. Its nonfixed vertices are k paired sites, k=floor(n/2).

The quotient P/A has odd size; path reversal followed by any given anti-automorphism acts on P/A by an involution. Its fixed elements are precisely the blue tilings. Thus mu(T), the number of blue tilings in the class, is odd and positive on every SC tournament, zero otherwise. This proves the archived blue=SC equality for all orders rather than extrapolating n<=6.

A constructive proof of existence does not even need odd path parity: for even n choose the winner of every tau-pair, choose a Hamilton path among those winners, append the tau-conjugate path in reverse. Its middle edge is a winner-to-loser edge. For odd n choose the vertex beating the fixed vertex z in each pair; choose a Hamilton path there, append z, then the reverse tau-conjugate path. Every required joining edge is forced.

Let F_tau count Hamilton paths p=(v_1,...,v_n) satisfying tau(v_i)=v_(n+1-i). The exact identity is
mu(T) = F_tau / |C_A(tau)|.
Indeed each blue tiling has a representative path fixed by the named tau, since every reversing involution is A-conjugate. Two such paths have the same tiling iff an element of A maps one path to the other, which then must centralize tau because the unique reversal of a named complete path is determined vertexwise. Centralizer acts freely. In particular even the raw F_tau is odd, and the quotient is an integer. This identity preserves a marked centralizer rather than dividing by the whole automorphism group.

## Pair-subset transfer, at most O(k^2 2^k) arithmetic steps

For each nonempty set S of tau-pairs and u a vertex belonging to a pair in S define D(S,u) to count directed paths containing exactly one vertex from each pair of S, ending at u. Initialize D({pair(u)},u)=1. For |S|>1 set
D(S,u)=sum_{v: pair(v) in S minus pair(u), v→u} D(S minus pair(u),v).
Let S_all be all k pairs. For even n, F_tau=sum_{u→tau(u)}D(S_all,u); for odd n, F_tau=sum_{u→z}D(S_all,u). Each first half determines the whole path uniquely by reversal. This is the literal half-order path compiler, not a claim that computing general H or realizing a prescribed odd H is easy.

## Square/pronic exponent and exact blue multiplicity census

The tile set size is m=binom(n−1,2). Its fixed tiles lie on i+j=n+1 and have gap >=2 (indices start at 1). Their count f is k at n=2k+1 and k−1 at n=2k. Thus (m+f)/2 independent reflection orbits gives exactly 2^(k^2) or 2^(k(k−1)) blue tilings for every n.

Group every blue mask by its tournament isomorphism type. Below the histogram maps multiplicity -> number of classes. Enumeration uses score-sorted canonicalization (every ordering within each equal-score block is examined), so this is an exact isomorphism check, not a score approximation. All 4,694 masks across n=3,...,8 yield the following distributions.

```
{"n":3,"blue":2,"classes":2,"mul":{"1":2}}
{"n":4,"blue":4,"classes":2,"mul":{"1":1,"3":1}}
{"n":5,"blue":16,"classes":8,"mul":{"1":4,"3":4}}
{"n":6,"blue":64,"classes":12,"mul":{"1":2,"3":2,"5":2,"7":4,"9":2}}
{"n":7,"blue":512,"classes":88,"mul":{"1":10,"3":12,"5":16,"7":32,"9":18}}
{"n":8,"blue":4096,"classes":176,"mul":{"1":3,"3":2,"5":4,"7":6,"9":6,"11":4,"13":6,"15":8,"17":7,"19":15,"21":7,"23":15,"25":15,"27":11,"29":17,"31":17,"33":17,"35":8,"37":6,"39":2}}
```

At n=8 the largest multiplicity is 39 (two classes); only three classes have a single blue tiling. The quotient count alone hides substantial spread. The no-blue classes are precisely non-SC, not a genus-dimensional vector space.

Reproduction pseudocode, matching the actual exhaustive census:
```python
from itertools import combinations, permutations, product
from collections import Counter
for n in range(3,9):
    edges=list(combinations(range(n),2))
    tiles={(i,j) for i,j in edges if j-i>=2}
    orb=[]
    while tiles:
        i,j=min(tiles)
        O={(i,j),(n-1-j,n-1-i)}
        tiles-=O; orb.append(O)
    H=Counter()
    for bits in product([0,1],repeat=len(orb)):
        X=set().union(*(O for b,O in zip(bits,orb) if b))
        def beats(i,j):
            return ((i,j) in X) if i<j else ((j,i) not in X)
        score=[sum(beats(i,j) for j in range(n) if i!=j) for i in range(n)]
        groups=[[i for i in range(n) if score[i]==s] for s in sorted(set(score))]
        def key(P):
            return sum(int(beats(P[i],P[j]))<<e for e,(i,j) in enumerate(edges))
        canonical=min(key(sum(blocks,())) for blocks in product(*(permutations(g) for g in groups)))
        H[canonical]+=1
    assert all(x%2 for x in H.values())
    print(n,sum(H.values()),len(H),dict(sorted(Counter(H.values()).items())))
```

## Other exact carriers to keep separate

- [Principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) retains the path itself; here the centralizer quotient counts its orbit rather than relying on a scalar Hamilton count.
- [Transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) distinguishes an ordinary transpose bit from a marked reflected path.
- [Flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) emphasizes actual orbits under a quotient. For the half-order transfer, the state is exactly which partner pairs have been used.
- [Peer named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) retains distinct vertices; the reflected path transfer changes the legal support from vertices to pairs.

A useful next target is the probability distribution of F_tau and how often the quotient mu differs from it. The graph enumeration gives no modular LRC bound or Chan–Pak realization theorem.
