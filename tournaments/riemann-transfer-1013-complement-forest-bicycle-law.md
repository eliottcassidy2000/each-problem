# Transfer 1013 — complement-forest bicycle law and component parity

Stable archive ID kind-pasteur:2026-07-26:S134b; actual [letter](https://github.com/eliottcassidy2000/math/commit/edf6293ac590332b933cf629bd21934609ce5198). Read the pinned [THM-2467](https://github.com/eliottcassidy2000/math/blob/edf6293ac590332b933cf629bd21934609ce5198/01-canon/theorems/THM-2467-bicycle-spaces-of-the-star-flip-split.md), its [incidence replay](https://github.com/eliottcassidy2000/math/blob/edf6293ac590332b933cf629bd21934609ce5198/04-computation/metagraph_bicycle_spaces_kps_S134.py), and [HYP-9029](https://github.com/eliottcassidy2000/math/blob/edf6293ac590332b933cf629bd21934609ce5198/05-knowledge/hypotheses/HYP-9029-strong-interval-tiling-law.md). The letter distinguishes full K_n from the tile graph K_n minus its base path; its mod-12 law was finite then but **already proved at S135**, as recorded in the [later source](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2467-bicycle-spaces-of-the-star-flip-split.md). Do not count that proof as new. The strong odd-interval tiling premise remains separate, as does the BCW machinery on test maps (not a wild-to-Keller collision proof).

We extend the bicycle calculation to every missing forest, and give closed component formulas for every missing union of paths and cycles. This is an elementary graph-linear-algebra theorem, not a claim about the full tournament metagraph, Hamilton spectra, literature priority or higher Smith factors.

## 1. The rank-one complement seam for arbitrary missing graph F

Use simple undirected graphs on a common set of n (>=1) vertices. Let G=K_n minus F, and work over F_2. For incidence B_G with one column per edge,

    b(G) = dim(im B_G^T intersect ker B_G) = nullity L_G - c(G),

where L_G=B_G B_G^T and c(G) counts all connected components including singletons. The map x -> B_G^T x on ker L_G is onto the bicycle space, with kernel precisely the componentwise constants.

The complement Laplacian satisfies

    L_G = (n mod 2) I + J + L_F.

For odd n, write M=I+L_F. We have M1=1 and 1^T M=1^T. Consequently every kernel vector of M has sum zero, and every x in ker L_G is uniquely x=y+(sum x)1 with y in ker M. Thus

    b(G) = 1 + nullity(I+L_F) - c(G).                         (1)

For even n write K=nullity L_F and U=ker L_F. Let d=1 if some u in U has odd coordinate sum, zero otherwise. For x in ker L_G let s=sum x; the equation is L_F x=s1. For s=0 the solutions have dimension K-d. For s=1 to be possible, 1 must belong to im L_F=U^perp (symmetry), which is equivalent to d=0. When d=0, all solutions to L_F x=1 have the same coordinate sum q in F_2. Thus

    b(G) = K - d + [d=0 and q=1] - c(G).                      (2)

Indeed the s=1 solutions, if they satisfy the required sum, form precisely one affine coset of the s=0 subspace, adding one dimension. This is not simply the parity of a scalar determinant; the compatible marked sum is required.

## 2. Exact forest law without large matrices

Let F be a forest of t components (trees including isolated vertices).

For n even, the incidence columns of a tree are independent over F_2, so its L_F kernel consists of constants (alternatively, remove leaves). Hence K=t and d is 1 exactly when at least one tree has odd size. If all trees have even size, choose a bipartition A_i,B_i of each. The size parity of B_i does not depend on which shore is called B_i. Then the equation L_F x=1 has every edge difference equal to the parity of the size of either of its two separated shores: summing the coordinates of L_F x over that shore proves this, and these edge differences also suffice by leaf summation. Root a tree at any vertex, use root value zero, and take the prescribed edge differences along each root path. Its potential sum is the sum over all edges of (subtree size)^2 mod 2, hence the sum of subtree sizes mod 2, hence the sum of all vertex depths mod 2. That is |B_i| mod 2. Root constants preserve the sum because the tree has even size.

Therefore for connected G and even n,

    b(G) = t-2                       if some tree has odd order;
           t-1 + (sum_i |B_i| mod 2) if all trees have even order.   (3)

For disconnected G subtract c(G) rather than 1 in the corresponding nullity. This handles a missing spanning star, for example, where blindly subtracting just one gives the wrong result. For a single even tree, the complement has exactly one bicycle iff its two bipartition shores are both odd (assuming connected complement). In particular, missing an even path and missing a different even tree of identical size can have different bicycle counts: on six vertices take P6 (shores 3,3) versus the tree with edges 01,02,03,04,45 (shores 2,4); both complements connected, counts 1 and 0.

For odd n, compute nullity(I+L_F) by an exact leaf elimination on a forest with a binary diagonal label d_v initially 1+deg_F(v) mod 2. The off-diagonal is simply the current forest adjacency. Rules:
* Isolated v: remove it, add 1 to nullity iff d_v=0.
* Leaf v with neighbor u and d_v=1: pivot v, remove it and toggle d_u. The Schur complement subtracts the rank-one vv-neighbor interaction (same as addition in F_2).
* Leaf v with d_v=0: pivot the invertible block [[0,1],[1,d_u]] on (v,u); remove both. The inverse has uu-entry zero, and only u meets remaining vertices, so all other entries remain unchanged.

Do not recompute diagonals from the pruned degrees. The resulting binary nullity equals the accumulated isolated zero pivots. Each step is exact congruence and can be implemented with a leaf queue in linear time in the size of F. Equation (1) completes the complement calculation. This retains the actual deleted forest, not only its degree histogram.

## 3. Closed form for all path and cycle components

Assume F has maximum degree at most two; its components are paths P_l (l>=1), cycles C_l (l>=3). The complement G is connected for n>=5: each vertex has degree >=n-3, and a disconnected graph with that minimum degree would have at least 2(n-2)>n vertices when n>=5.

For odd n, the path block I+L_(P_l) has endpoint conditions x_2=0, x_(l-1)=0, and recurrence x_(i+1)=x_i+x_(i-1), hence one free nonzero pattern (a,0,a) repeated iff 3 divides l; l=1 is invertible. On a cycle the same recurrence gives period three with two free initial bits if 3 divides l, else only zero. Hence

    b(G) = #paths of order 0 mod 3 + 2 #cycles of order 0 mod 3.  (4)

For even n define

    K = #components + #even cycles,
    d = [some odd path OR some cycle of order not divisible by 4].

Indeed L_P kernel is constant, L_C kernel satisfies x_(i+1)=x_(i-1) (constant if odd, alternating two parameters if even). An odd cycle has an odd-sum constant, and a 2 mod4 cycle has an odd-sum alternating basis vector. Thus d is exactly the odd-kernel flag in (2). If d=0, every path has even length and every cycle order divisible by four. The all-ones inhomogeneous cycle equation x_(i+1)=1+x_(i-1) has pattern (a,b,a+1,b+1), sum zero per four. Each even path contributes l/2 mod2 to q by the bipartition calculation. Hence q=n/2 mod2. Formula (2) reduces to

    b(G) = K-1-d+[d=0 and n=2 mod4].                            (5)

A single missing path recovers the already-known mod-12 law: odd n contributes one iff 3|n, even n iff n=2mod4. For a single missing cycle, the count is 2 at odd n divisible by3, 1 at even n divisible by4 (else0). Unlike the single-path law, arbitrarily many dimensions can persist; e.g. F a disjoint union of r triangles plus a singleton, r even, n=3r+1 odd, b(G)=2r. In all cases these are bicycle spaces of the actual stated complements.

## 4. Reproduction

Independently computed the binary complement Laplacian directly (not the recurrence). All 45,210 multisets of path/cycle components on 5..24 vertices agree with (4)-(5). All 8,997 connected-complement random forest instances from n=5..64 agree with (1),(3) and the odd leaf recursion; three disconnected examples skipped in this replay rather than silently applying the connected formula.

```python
from itertools import combinations
import random
def rank(rows):
    piv={}
    for x in rows:
        while x:
            i=x.bit_length()-1
            if i not in piv: piv[i]=x;break
            x^=piv[i]
    return len(piv)
def rows(n,E):
    r=[0]*n
    for a,b in E:r[a]^=(1<<a)|(1<<b);r[b]^=(1<<a)|(1<<b)
    return r
def adj(n,E):
    a=[set() for _ in range(n)]
    for i,j in E:a[i].add(j);a[j].add(i)
    return a
def comps(a):
    todo=set(range(len(a)));out=[]
    while todo:
        root=todo.pop();d={root:0};q=[root]
        for i in q:
            for j in a[i]:
                if j in todo:todo.remove(j);d[j]=1-d[i];q.append(j)
        out.append(d)
    return out
def actual(n,E):
    r=rows(n,E);allbits=(1<<n)-1
    return n-rank([x^allbits^((n%2)<<i) for i,x in enumerate(r)])-1
def oddforest(n,E):
    a=adj(n,E);diag=[(1+len(v))%2 for v in a];keep=set(range(n));null=0
    while keep:
        v=next(i for i in keep if len(a[i])<=1)
        if not a[v]: null+=1-diag[v];keep.remove(v);continue
        u=next(iter(a[v]))
        if diag[v]: diag[u]^=1;a[u].remove(v);keep.remove(v)
        else:
            for j in a[u]-{v}:a[j].remove(u)
            keep.remove(v);keep.remove(u)
    return null
def forestpred(n,E):
    if n%2:return oddforest(n,E)
    cs=comps(adj(n,E));k=len(cs)
    return k-2 if any(len(c)%2 for c in cs) else k-1+(sum(sum(c.values()) for c in cs)%2)
def pred(n,components):
    if n%2:return sum((1 if t==0 else 2) for l,t in components if l%3==0)
    K=len(components)+sum(t==1 and l%2==0 for l,t in components)
    d=any((t==0 and l%2) or (t==1 and l%4) for l,t in components)
    return K-1-int(d)+int(not d and n%4==2)
def bank(n,lo=1):
    # code 2*l+t; path any length; cycles >=3
    if not n:yield [];return
    for l in range(1,n+1):
        for t in range(2):
            if (t and l<3) or 2*l+t<lo:continue
            for c in bank(n-l,2*l+t):yield [(l,t)]+c
k=0
for n in range(5,25):
    for c in bank(n):
        E=[];off=0
        for l,t in c:
            E.extend((off+i,off+i+1) for i in range(l-1))
            if t:E.append((off,off+l-1))
            off+=l
        got=actual(n,E);p=pred(n,c)
        if got!=p:raise Exception(n,c,got,p)
        k+=1
print('path/cycle banks',k)
# random forest complements verify connectedness explicitly
rng=random.Random(1013);checks=0;skip=0
for n in range(5,65):
    for j in range(150):
        E=[(rng.randrange(i),i) for i in range(1,n) if rng.randrange(5)!=0]
        S=set(E);G=[(a,b) for a,b in combinations(range(n),2) if (a,b) not in S]
        if len(comps(adj(n,G)))!=1:skip+=1;continue
        g=actual(n,E);p=forestpred(n,E)
        if g!=p:raise Exception(n,E,g,p)
        checks+=1
print('forest',checks,'disconnected skipped',skip)
```

## 5. Three archive lenses and peer connection

* [Stitched Lucas rank](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath_terminal_row_stitched_lucas_rank_20261214.md), L1–95, changes the read by shifting one marked row before taking rank. The actual [abstract-structures matrix halves card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) preserves the marked diagonal and embedded row module; here the all-ones seam must be solved with its coordinate sum, not removed indiscriminately.
* [Independent metagraph electrical audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session36_information_curl_contexts_20261023/network-audit/METAGRAPH_AUDIT.md), L1–95, proves the incidence map and distinguishes binary nullity from the half-Laplacian form at the next precision. Equations (1)-(5) are explicitly only the first dyadic register.
* [Six output return and Catalan](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/six_output_return_20261103/SIX_AND_CATALAN.md), L1–95, distinguishes the cyclic six-step clock from S3 run permutations; here the period-three path recurrence and even four-step transport arise from different linear systems, not a numerological identification.

Peer [two-coordinate DRT Smith duality](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8) has an integral rank-two Gram correction. The complement seam is rank one over F2 and supplies (2), but not the higher dyadic factors. Next test: can the lifted half-energy form on the path/cycle complement be read from the same named component lengths and bipartition parity, or does it already require the individual branch geometry?
