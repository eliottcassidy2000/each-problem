# Module-inversion distance is a Cartesian product of partially signed reversal metrics

Consider labeled tournaments with the same named cyclic triples. An allowed move reverses the arcs **within** any present module of size at least two, including the whole vertex set. Use the [fiber theorem and decomposition references](https://github.com/eliottcassidy2000/proven-conjectures/commit/9ddbea682a39de4109f9101b390f9268b5eb4306), in particular [Boussaïri–Chergui–Ille–Zaidi](https://cdm.ucalgary.ca/article/view/67935) and the [C₃-structure theorem](https://doi.org/10.1016/S0012-365X(03)00244-9). The common canonical tree has prime nodes with two quotient orientations and linear nodes with arbitrary child orders. Each choice is independent on the fixed labels. At a linear node the children are the strongly connected components, so each child is a leaf or has a prime quotient. These classical structural facts are inputs.

The two-parity recursion for this problem can be diagonalized: the **entire move graph** is a Cartesian product. There is no independent minimization over all signs of nonsingleton children.

* Give a binary edge factor K₂ to every prime node whose parent is not linear (including a prime root).
* For each linear node with q children give one factor of permutations of those q labels with signs on its prime children only. A move reverses any consecutive block, toggling all signs in it. A length-one block is allowed just for a signed label.

In particular distances add across factors. For two fixed endpoints, if the factors have shortest distances d_i with c_i shortest paths, the total number of shortest inversion sequences is

    (Σ d_i)! ∏ c_i/d_i! .

Here vertices are named. The same formula is not asserted on an isomorphism quotient.

## Coordinate proof

Choose one reference orientation per prime quotient. Write b(P)=0 or 1 according to whether the present quotient uses the reference or its converse. Put a fictitious zero bit above the root. For any node X let p(X) be the raw bit of the nearest strictly ancestral prime, zero if absent.

1. Replace each prime bit by u(P)=b(P) XOR p(P). If its parent is linear, store u as the sign on that child label there. Otherwise store it in its own binary factor.
2. At a linear node L record its order as written when p(L)=0 and reversed when p(L)=1.

The map is bijective: work from the top to recover raw bits and orders. There are no cyclic dependencies; in particular each binary choice is stored just once.

For any nonsingleton module take its least containing tree node. It meets at least two children, and contains each child it meets, by strongness. Thus it is the whole node at a prime quotient, or a consecutive child interval at a linear one. Conversely all such moves are available.

* Reversing an entire prime node P complements all raw prime bits in its subtree and reverses all its linear orders. Below P those changes cancel in the relative coordinates. Only u(P) toggles: a K₂ move or a one-letter sign reversal.
* Reversing an interval of at least two children at L reverses the corresponding consecutive interval of its recorded order even in the reflected frame. It complements each included prime child and its subtree, so the only uncanceled signs are precisely those on included prime children of L. All descendant orders in their own frames are unchanged.

This exhausts both sets of moves, proving the graph isomorphism. Each reversal has a different changed set of vertex pairs, so the path-count formula follows from independent interleavings, without a multiplicity for lifts.

## Computational consequence

At a linear factor give every unsigned label an arbitrary initial sign. Minimize ordinary signed reversal distance over the 2^u completions of the **target** signs on the u unsigned labels. Every partially signed path lifts by tracking the spare signs, and projection of a signed path only removes possible null singleton moves. Thus the minimum is exact. Using [Bader–Moret–Yan's signed distance algorithm](https://doi.org/10.1089/106652701753216503), the distance work on a supplied tree and its two encodings is O(Σ_L q_L 2^{u_L} + n). In particular the relevant parameter is the largest number of **leaf children at one linear node**, not its full arity or the total number of leaves.

Without that restriction the threshold decision problem is NP-complete even for **strong** inputs in one common fiber. [Caprara's unsigned reversal problem](https://doi.org/10.1137/S089548019731994X) is precisely the linear all-leaf case. Place that transitive block and two fixed singletons on a directed triangle, the same at both ends. This is strong, the block is a strong module, and the extra root bit agrees, so the distance is unchanged. Membership in NP follows from the linear-length certificate: order each linear quotient with at most q−1 contiguous reversals top down, and fix each prime quotient by at most one whole reversal. The total is at most n−1 since each internal node uses at most its arity minus one. Each block's legality can be verified directly.

## Checks

Two prime triangles as the children of a linear node make an eight-state factor. Swapping their order and reversing both triangles costs one. Swapping while keeping both named triangles unchanged costs three: an odd number of two-letter reversals flips both signs, requiring both singleton repairs. Unsigned order alone would give one for either task.

The following independent literal replay extracts modules from scratch, checks code injectivity within named triple fibers, and compares the entire physical neighbor set to product moves for every labeled tournament up to six vertices. Rows (n, vertices over all fibers, undirected edges) are (2,2,1), (3,8,10), (4,64,112), (5,1024,1792), (6,32768,46848).

```python
from itertools import combinations
def check(n):
    V=range(n); U=(1<<n)-1; edges=list(combinations(V,2));bits=range(1,U+1)
    def least(m): return (m&-m).bit_length()-1
    def Vs(m): return [i for i in V if m>>i&1]
    A={m:Vs(m) for m in bits};A[0]=[]
    flips={m:sum(1<<j for j,(x,y) in enumerate(edges) if (m>>x)&(m>>y)&1) for m in bits}
    codes={}; nbrs={}; seen=set()
    for board in range(1<<len(edges)):
        rows=[0]*n
        for j,(x,y) in enumerate(edges):
            if board>>j&1: x,y=y,x
            rows[x]|=1<<y
        mods=[m for m in bits if all(rows[x]&m in (0,m) for x in A[U^m])]
        strong=[m for m in mods if all(m&t in (0,m,t) for t in mods)]
        def kids(m): return [s for s in strong if s!=m and s&m==s and not any(t!=s and t!=m and t&m==t and s&t==s for t in strong)]
        states={}; moves=[]
        def rec(m,p,par):
            if not m&(m-1):return None
            K=kids(m)
            rank={s:sum((rows[least(s)]>>least(t))&1 for t in K) for s in K}
            if len(set(rank.values()))<len(K):
                b=int((rows[least(K[0])]>>least(K[1]))&1)
                for s in K: rec(s,b,False)
                if not par:states[m]=b^p;moves.append((m,1-(b^p)))
                return b^p
            assert not par
            line=sorted(K,key=rank.get,reverse=not p)
            w=tuple((s,rec(s,p,True)) for s in line)
            states[m]=w
            for i in range(len(line)):
                for j in range(i+1,len(line)+1):
                    if j==i+1 and w[i][1] is None:continue
                    moves.append((m,w[:i]+tuple((s,None if u is None else 1-u) for s,u in reversed(w[i:j]))+w[j:]))
        rec(U,0,False)
        mask=tuple((x,y,z) for x,y,z in combinations(V,3) if (rows[x]>>y&1)==(rows[y]>>z&1)==(rows[z]>>x&1))
        def code(d):return mask,tuple(sorted(d.items()))
        codes[board]=code(states);assert codes[board] not in seen;seen.add(codes[board])
        nbrs[board]=([board^flips[m] for m in mods if flips[m]],{code({**states,m:t}) for m,t in moves})
    for B,(phys,prod) in nbrs.items():assert {codes[b] for b in phys}==prod
    print(n,len(seen),sum(len(v) for u,v in nbrs.values())//2)
for n in range(2,7):check(n)
```
