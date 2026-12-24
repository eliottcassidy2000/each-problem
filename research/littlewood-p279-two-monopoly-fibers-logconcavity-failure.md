# Two monopoly fibers break even ordinary odd-cycle packing log-concavity

Archive pass 279/5413, actual index 15: [KPS S15](https://github.com/eliottcassidy2000/math/commit/f271d234a98de3a458bfcc72b88ea04feea8d0fd). The original ULC conjecture normalized by the number of cycle vertices, not the polynomial degree. [THM-025](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/01-canon/theorems/THM-025-real-roots-disproved.md) already refutes real-rootedness and Newton's degree-normalized inequality, but its [1,94,10,1] actually satisfies ordinary log-concavity. Its claimed implication from Newton failure to ordinary LC failure is invalid. The [breakthrough map](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/07-reflections/breakthrough-candidate-map.md) still proposes the k=2 ULC direction. Here is an exact strong family that breaks the weaker ordinary LC inequality at every order >=10.

## Board and theorem

Reverse just edge (3,2) in the archived THM-025 nine-site witness. Out-neighbor lists in vertex order 0..8:

    1,3,6,7
    3
    0,1,3,4,5,6,7
    5,7
    0,1,3,7
    0,1,4,6,7,8
    1,3,4,7
    1
    0,1,2,3,4,6,7

Replace 2 and 7 by transitive fibers of sizes t,s >=1, preserving all inter-fiber orientations. Write x=2^(t-1), y=2^(s-1). The entire odd-cycle packing polynomial is

    P(z)=1+(20xy+11x+11y+7)z+(3xy+2x+2y)z^2+xy z^3.

These boards are strong: the original cycle 0,6,4,7,1,3,5,8,2,0 lifts to a spanning cycle through both transitive fibers in their increasing order.

At t=s=1, P=[1,49,7,1], with equality in ordinary second LC. At t=2,s=1, P=[1,80,12,2], so 144<160. For arbitrary t,s,

    (a1*a3-a2^2)/(x^2*y^2)
       =11-1/x-1/y-1/(xy)-4/x^2-4/y^2.

The right side is zero at (1,1), strictly increasing in either variable, so strictly positive when either fiber grows. This proves failure at every n>=10, without relying on asymptotic estimates. The ratio a2^2/(a1*a3) tends to 9/20 when both arms grow. Both rank-normalized and cycle-count-normalized ULC also fail. The base satisfies ordinary equality but violates ULC because 49>3. This is the full Omega (all directed odd simple cycles), not triangle-only Omega_3.

## Why four evaluations give an all-order certificate

Vertex 2 has exactly one incoming neighbor, 8; vertex 7 exactly one outgoing neighbor, 1. Thus in every simple cycle in a blown-up board, visits to either clone fiber form one increasing run. Moreover at most one cycle in a disjoint packing can use each fiber: the mandatory outside vertex 8 or 1 is monopolized. Contract each nonempty run. The resulting disjoint base cycles are simple, and any even base cycle must contain at least one mark. The run is uniquely specified by its nonempty subset. Odd-sized runs on the first fiber number x, even-sized nonempty runs x-1, likewise y and y-1. If both marks are in one odd cycle, the parity weight is xy+(x-1)(y-1); if both are in one even cycle it is x(y-1)+(x-1)y. For separate cycles multiply the respective one-mark weights. This makes every coefficient bilinear in x,y. A packing has at most three cycles, because the contracted cycles have length >=3, are vertex-disjoint, and live on nine sites. In particular this is a genuine signed parity transfer, not independent scaling of cycles.

At (x,y)=(1,1),(2,1),(1,2),(2,2), the exact cycle-mask enumeration yields respectively [1,49,7,1], [1,80,12,2], [1,80,12,2], [1,131,20,4]. Interpolation gives the formula. The replay below independently checks all 16 pairs of t,s in 1..4. At (3,3) [1,415,64,16] gives a2^2/(a1*a3)=4096/6640, already well below 1.

## Replay (plain Python)

```python
from functools import lru_cache
rows=[[1,3,6,7],[3],[0,1,3,4,5,6,7],[5,7],[0,1,3,7],
      [0,1,4,6,7,8],[1,3,4,7],[1],[0,1,2,3,4,6,7]]
A=[[int(j in rows[i]) for j in range(9)] for i in range(9)]
def board(t,s):
    ids=list(range(9))
    ids[7:8]=[7]*s
    ids[2:3]=[2]*t
    return [[int(i<j) if u==v else A[u][v]
             for j,v in enumerate(ids)] for i,u in enumerate(ids)]
def count(B):
    n=len(B)
    C={}
    for a in range(n):
        def walk(u,mask,k):
            if k>=3 and k%2 and B[u][a]:
                C[mask]=C.get(mask,0)+1
            for v in range(a+1,n):
                if B[u][v] and not (mask>>v&1):
                    walk(v,mask|(1<<v),k+1)
        walk(a,1<<a,1)
    @lru_cache(None)
    def P(S):
        if not S: return (1,0,0,0)
        b=S&-S
        p=list(P(S^b))
        for c,w in C.items():
            if c&b and c&S==c:
                q=P(S^c)
                assert q[3]==0
                for k in range(1,4): p[k]+=w*q[k-1]
        return tuple(p)
    return P((1<<n)-1)
for t in range(1,5):
    for s in range(1,5):
        x,y=2**(t-1),2**(s-1)
        assert count(board(t,s))==(1,20*x*y+11*x+11*y+7,
                                    3*x*y+2*x+2*y,x*y)
```

The replay was executed equivalently in JavaScript using exact integer cycle-mask dynamic programming (16 pairs). The independent finite checks are auxiliary; the monopoly-run argument and four small exact evaluations prove all t,s. The original archive's early ULC sample missed this sparse bottleneck.

## Connections and next direction

* The [near-kill residue / feedback loop](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/07-reflections/residue-feedback-loop.md) distinguishes named disjoint residues from the many mutually conflicting cycles. Here the surviving triple is precisely multiplied by xy, while a1's xy coefficient is 20 and a2's only 3.
* The [full-tiling far-edge law](https://github.com/eliottcassidy2000/each-problem/commit/558831c113e1dd4c382c5067065d594462db16c9) demonstrates where a real-rooted subfamily does not extend: those interval rods cannot independently multiply two monopoles.
* [Germain's exact second packing-base classification](https://github.com/eliottcassidy2000/each-problem/commit/fa93bd3aabf420ad9e1f6060c47fe27f4825342b) emphasizes named return-edge occupancy. The complementary question is whether a fixed number of monopoly fibers can make ordinary LC ratios tend to zero at a prescribed grade, rather than only below 1.

No general Chan–Pak/Hamilton maximum, pure triangle-packing ULC, or all-rank LC threshold is asserted.
