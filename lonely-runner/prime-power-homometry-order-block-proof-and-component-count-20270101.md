# Prime-power homometry is exactly an order-block component space

Sources [S708](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1018-from-monad-explorer-2026-06-06-monad-explorer-s708-signed-lr.md) leaves the order-block assertion conditional on finite evidence. [S707 compiler](https://github.com/eliottcassidy2000/each-problem/commit/207c44edb6b59a5051d21479577c980e6c73339b) counts arbitrary conductor transforms. For C=p^k, prove the actual order-block assertion and replace its subset-of-transforms enumeration by a component DP.

As in the prior note, f,g are odd sign functions on Z/C, and homometry implies each nested coset detail of g equals mu_l times that of f at level l (subgroup size p^l). Every nonzero conductor is present. 

**Ordinary coset sign lemma.** In any noncentral coset node of odd size p^j, the sum a of f and the sum b of g are odd, hence nonzero. On that node, Parseval for the orthogonal nested mean/detail decomposition gives a²=b²: the leaf vectors have the same squared norm p^j and every internal detail has the same norm because the detail relation is a signed equality at each level. Write b=σ a. Let a_i,b_i be child sums. Again b_i=σ_i a_i, with nonzero a_i. The top detail equation says
b_i-mu_j a_i=(σ-mu_j)a/p.
If σ=mu_j, then all σ_i=σ. If σ≠mu_j, the right side is nonzero, forcing σ_i≠mu_j and again σ_i=σ (also a_i=a/p for all children). Descend to the leaves. Thus g=σ f throughout that whole coset, not just in its sum.

At the central order-p^j node, the odd sums of both f and g vanish. Every off-central child coset has b_i=mu_j a_i; applying the lemma makes g=mu_j f throughout it. The union of these children is exactly the order-p^j shell. Hence **all homometric partners are obtained by whole order-block flips**, proving the prime-power part of S708's conjecture without enumerating cuts.

**Exact legality graph.** Take vertices 1,...,k. Join j to l<j iff some size-p^l coset within the order-p^j shell has a nonzero level-l detail (equivalently, its child sums are not all equal). On the order-p^j shell, g=mu_j f, so the required level-l detail agrees with mu_l f iff mu_j=mu_l on every such edge. The central detail at j is automatically correct, and there are no other constraints. Conversely any componentwise choice satisfies all detail equations. Thus G_f is exactly this graph's component space of sign flips; the graph is quotient-invariant because flipping whole order blocks merely negates their internal details. If G_f has c components, orbit size modulo reversal is 2^(c-1). This proves the previously empirical power-of-two law for every odd prime power.

**Compact exact counting.** Choices on distinct order shells are independent. At shell j, let Z be a subset of levels 1,...,j-1 at which every detail vanishes. For one ordinary coset of size p^(j-1), count labels by total sum using F_0(-1)=F_0(1)=1. At level l not in Z take the p-fold convolution; at l in Z, all child sums must agree, so F_l(pa)=F_(l-1)(a)^p (others zero). The entire shell is (p-1)/2 independent cosets paired with negatives. Therefore its count with all requested zero levels is (sum_a F_(j-1)(a))^((p-1)/2). Boolean Möbius inversion gives the exact zero set counts. Add vertex j and join it to precisely the complement of the zero set. A DP over partitions of {1,..,j} merges components and multiplies counts. Final weight on c components divided by 2^c gives the number of homometry classes modulo reversal with size 2^(c-1).

Exact census at C=243 (previous C=81 independently reproduced):
```
size 1  1329227983074423429685487396114257536
size 2  6355245953937731243357064240
size 4  133835683791972891852
size 8  15251195048892
size 16 1
deficiency 6355246355444889377641082055
```
All 52 partitions of the five conductor vertices occur in the partition DP; C=81 uses 15. This eliminates enumeration over the subsets of possible conductor transforms. It also computed C=729 with only 203 component states. No simple fixed closed formula for arbitrary p,k is asserted. Mixed-prime conductor intersections lack this nested tree structure and remain outside the proof.

Reproducible Python:
```python
from collections import defaultdict
def zeros(p,j,Z):
    F={-1:1,1:1}
    for l in range(1,j):
        if Z>>(l-1)&1:
            F={p*a:w**p for a,w in F.items()}
        else:
            H={0:1}
            for _ in range(p):
                T=defaultdict(int)
                for a,w in H.items():
                    for b,v in F.items(): T[a+b]+=w*v
                H=T
            F=H
    return sum(F.values())**((p-1)//2)
def census(p,k):
    dp={():1}
    for j in range(1,k+1):
        M=1<<(j-1)
        exact=[zeros(p,j,Z) for Z in range(M)]
        for i in range(j-1):
            for s in range(M):
                if not(s>>i&1): exact[s]-=exact[s|1<<i]
        nxt=defaultdict(int)
        for key,w in dp.items():
            for s,z in enumerate(exact):
                if not z: continue
                merge={j-1}|{key[l] for l in range(j-1) if not(s>>l&1)}
                labels={}
                v=tuple(labels.setdefault(x,len(labels))
                        for x in (j-1 if x in merge else x for x in key+(j-1,)))
                nxt[v]+=w*z
        dp=nxt
    h=defaultdict(int)
    for key,w in dp.items(): h[len(set(key))]+=w
    assert all(v%2**c==0 for c,v in h.items())
    classes={2**(c-1):v//2**c for c,v in h.items()}
    return classes,sum(h.values())//2-sum(classes.values())
for p,k in [(3,3),(3,4),(3,5),(3,6),(5,3)]:
    print(p,k,census(p,k))
```
