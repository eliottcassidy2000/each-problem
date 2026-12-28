# Integral harmonic switching: sharp named-reader budget for two erasures

Scope: fully proved finite combinatorial theorem, not an unrestricted arithmetic conjecture. It advances the authenticated proof-focus map F000 (full lines 1–240, bytes [0,13097) of the received 136035-byte handoff, source hash bfa89c585a73bb52a5e43847ca60bb43fd635253d35f9342971500af9fd4ecd7); no private source text copied. The relevant themes are integral cut/circulation splitting, prime-power depth, marked normalization, odd-cycle versus even-cycle observers, and the distinction between genuine realization and a binary shadow. The other F000 problem lanes remain inventory items, not solved by this theorem.

## 1. The exact hidden register
Let n≥3, modulus q≥2, g=gcd(n,q). Edge data on K_n are skew elements of Z/q; switching is addition of a vertex gradient δf, with f root-pinned to zero. Given its divergence and triangle holonomies, the residual ambiguity is a harmonic gradient: Lf=(nI−J)f=0. The root equation forces Σf=0 mod q, hence n f_i=0 mod q. Thus f=(q/g)a, a∈(Z/g)^n, a_root=0 and Σa=0 mod g. Every such a is allowed; the hidden group is (Z/g)^(n−2). In particular g=1 needs no supplementary edge probes. This statement concerns arbitrary q-state edge labels, not ordinary two-state tournament orientation when q is odd.

On a bank G of distinct named unordered edges, measure a_j−a_i mod g (equivalently the actual gradient difference scaled by q/g), with a fixed orientation of each measurement. Two possible registers are indistinguishable precisely when their difference is constant on components of G. With c components, root component fixed to zero, and sizes s_1,...,s_(c−1) of the other components, the ambiguity is the kernel of Σs_i x_i over Z/g. If c≥2 its cardinality is g^(c−2) gcd(g,s_1,...,s_(c−1)); if c=1 it is one. This follows by the image size g/gcd. Therefore injectivity occurs iff G is connected, or has exactly two components and the size of either component is coprime to g (sizes sum n≡0 mod g). Three or more components always fail for g>1.

For g>1, zero-erasure optimal bank = n−2 edges (one isolated vertex and one tree), one-erasure optimum = n−1 (star). A bank of fewer edges cannot leave enough edges after the permitted erasures to have at most two components.

## 2. Exact two-erasure optimum
Let p be the smallest prime dividing g. The sharp minimum number of distinct named single-edge probes recovering every hidden register after arbitrary two announced erasures, equivalently correcting one unknown wrong symbol, is
* n, if p=n (necessarily n prime);
* n+ceil((n−1)/(3p−1)), if p<n.
(The single-error equivalence is the usual minimum Hamming distance at least three condition: deleting any two coordinates remains injective; Hamming balls radius one disjoint iff distance≥3. The additive code is over Z/g, no field assumption.)

Proof, lower. Every successful bank has at most two components. If disconnected, exactly two, each nontrivial component has edge connectivity ≥3 (otherwise deleting two edges yields ≥3 components). Simple nontrivial such components have ≥4 sites and minimum degree ≥3. Hence at least ceil(3(n−1)/2) edges. For n≥5 this is at least n+ceil((n−1)/5), and therefore at least the requisite bound for p≥2 in the p<n case; it is also ≥n in the prime case. For n=3,4 no disconnected successful graph exists. If connected with n−1 edges, deleting two tree edges gives ≥3 components, so m≥n. If p=n, that suffices.

Now p<n, so n≥2p. Let m=n+k. A single connected cycle (k=0) fails: cut off p consecutive vertices by deleting two edges. No successful graph can have two distinct bridges (deleting them makes ≥3 components). If there are no bridges, minimum degree 2. For k≥1 suppress maximal paths with internal vertices of degree 2, keeping possible loops and parallel edges; the resulting connected multigraph has b branch vertices of degree≥3 and b+k edges. Degree sum gives b≤2k. Any path has at most p−1 internal vertices, otherwise two edges isolate p consecutive degree-two sites, a forbidden component size. Thus n≤b+(p−1)(b+k)≤(3p−1)k.

If exactly one bridge and no leaf, the same suppression bound applies (indeed the bridge itself has no internal degree-two site, which would create ≥2 bridges). If a leaf is present, it is the only leaf and its incident edge is the unique bridge. Delete leaf to get a bridgeless connected G' on n−1 sites with the same k. If G' is a cycle (k=0), the n−2 consecutive sites away from the attachment include at least p because n≥2p with p≥2. Cut them off with two edges, impossible. For k≥1 apply the same suppression bound to G'. A chain of p or more internal sites again yields a p-site cut in the original graph: if attachment is elsewhere use p consecutive internal sites avoiding it, whenever available. If the chosen p-site subchain contains the attachment, use p−1 consecutive sites in it containing that attachment, together with its leaf. Such an interval always exists (including p=2), and its boundary is still just two edges. Thus every suppressed chain has at most p−1 internal sites. Therefore n−1≤(3p−1)k, proving the lower bound. This argument includes a loop in the suppressed graph: the internal sites form a linear path back to its branch vertex.

Proof, upper. For p=n use the n-cycle: any two deletions yield at most two components, whose sizes are coprime to n. For p<n set k=ceil((n−1)/(3p−1))≥1. Take a 3-edge-connected cubic core on 2k sites: three parallel edges between two vertices at k=1, K4 at k=2, and the prism C_k×K2 at k≥3. The prism is 3-edge-connected: if either cycle shore is split, at least two rim edges cross and either a rung or two more rim edges cross; if neither split, k≥3 rungs cross. Subdivide each of its 3k edges by at most p−1 vertices. This reaches any size from 2k to (3p−1)k; for k=1 use at least two subdivisions on different parallel edges to make the result simple, possible since n≥4 and p≥2. For k≥2 the core is simple. If n=(3p−1)k+1, first saturate all paths then attach one leaf at a branch vertex. Otherwise subdivide to n (n≥2k). Every deletion of at most two edges leaves all original branch vertices connected because their core has edge connectivity three. A disconnection can only isolate one nonempty contiguous interval of a subdivided chain (size at most p−1), or the leaf alone. In either event there are precisely two components and their sizes are coprime to g. The constructed graph has n+k edges, proving sharpness.

At n=4,g=4 the hidden group has 16 states but five probes (K4 minus one edge) suffice to correct one erroneous symbol. At n=6,g=2, K_(2,3) plus a leaf attached to a degree-three site gives seven probes. At n=9,g=3 there is a saturated three-arm theta core on eight sites plus one leaf, ten probes. The p-dependent branch capacity explains rather than merely labels a binary/ternary cutoff.

## 3. Exact replay
Enumerate all simple banks through n=6, check every pair of removed edges by union-find and component gcd. Results [{"n":3,"g":3,"p":3,"best":3,"expect":3,"count":1,"ck":8},{"n":4,"g":2,"p":2,"best":5,"expect":5,"count":6,"ck":63},{"n":4,"g":4,"p":2,"best":5,"expect":5,"count":6,"ck":63},{"n":5,"g":5,"p":5,"best":5,"expect":5,"count":72,"ck":638},{"n":6,"g":2,"p":2,"best":7,"expect":7,"count":120,"ck":16384},{"n":6,"g":3,"p":3,"best":7,"expect":7,"count":1830,"ck":16384},{"n":6,"g":6,"p":2,"best":7,"expect":7,"count":120,"ck":16384}]. The count is labeled optimum graphs; the search prunes banks larger than the best found, not smaller candidates. This independently verifies the bound at every g>1 dividing n in that range.

```python
from math import gcd,ceil
from itertools import combinations
for n in range(3,7):
  edges=list(combinations(range(n),2))
  for g in range(2,n+1):
    if n%g: continue
    p=next(j for j in range(2,g+1) if g%j==0)
    expect=n if p==n else n+ceil((n-1)/(3*p-1))
    def good(E):
      for er in combinations(range(len(E)),min(2,len(E))):
        P=list(range(n))
        def f(i):
          while P[i]!=i:i=P[i]
          return i
        for z,(i,j) in enumerate(E):
          if z not in er:P[f(i)]=f(j)
        S=[sum(f(i)==j for i in range(n)) for j in range(n) if f(j)==j]
        if len(S)>=3 or (len(S)==2 and gcd(g,S[0])>1):return False
      return True
    for m in range(expect+1):
      c=sum(good(E) for E in combinations(edges,m))
      if c:
        assert m==expect
        print(n,g,m,c);break
```

## 4. Transfers and limitations
This sharpens [peer root-exchange primary-depth detector](https://github.com/eliottcassidy2000/each-problem/commit/eadec0bb8b370cc41531205825686073feeaaf32): it is the complete physical fault-tolerance budget for the harmonic gradient left after all divergence and cycle observations, not an overlap distribution. It also relates to the [earlier exact two-axis rectangular observer](https://github.com/eliottcassidy2000/each-problem/commit/f4f5e1ce3ad48de25975a529c200787899ef98eb): an integral missing mode changes the optimal literal probes rather than merely a rank. The [collected signed cut and apex ledger](https://github.com/eliottcassidy2000/each-problem/commit/d7a22a46d8c16ebb45c45a005ae017c1359f1eba) shows why both total and named gradients should be retained before asking for integer realizations. The new result is not a Chan–Pak or Collatz descent theorem. It gives an explicit local-to-global decoder and shows how the prime divisor of the number of perspectives sets the physical cost of repair. The next task is to seek the analogous marked integer carry register for a fixed Collatz stopping cylinder or the two-apex height compiler, without inferring convergence from finite-module injectivity.