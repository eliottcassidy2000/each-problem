# Transfer 2160 — prime-power folded collisions counted by a martingale constraint graph

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55456 (S708). Resolve the all-prime-power counting problem, including 81, via an exact finite recursion; no enumeration of all 2^39 signings at 81.

Let C=p^r, p odd. Arrange residues as a rooted p-ary tree, level j being residue mod p^j. The zero branch at every level is central. A skew signing f is zero at the zero leaf, ±1 elsewhere with f(−x)=−f(x). Let A_v be its average over the leaves below node v. All noncentral averages are nonzero (odd number of ±1), central averages zero. The differences between level-j conditional averages and their parents are exactly the Fourier component for characters of order p^j. A homometric g has each component multiplied by a sign ε_j, and conversely if the transformed f is physical. No component is zero because a noncentral child of the central parent has nonzero average.

**Lemma (backward rigidity):** if g is physical, at every noncentral node its average B_v equals σ_v A_v with σ_v∈{±1}, and all its descendants have the same σ. Proof is backward from leaves. For each child's mean B_w=±A_w, with A_w≠0 in an off-center branch. The Fourier sign relation gives B_w−ε_j A_w=B_v−ε_j A_v, a constant over children. If the constant is zero, all child signs are ε_j, hence so is the parent. Otherwise every child has sign −ε_j and every child A_w is the same. Thus the parent has that sign, all children share it, and induction connects the descendants. At the central parent the constant is zero by skewness. Therefore the sign on each off-center subtree born at level i is ε_i. Whenever its level-j detail is nonzero, ε_j must equal ε_i. Conversely those equalities ensure the transformed signing is just multiplication by ε_i on each off-center subtree, hence physical.

Define a graph of r level-names: edge i−j (i<j) iff some off-center subtree born at i has nonzero level-j detail (some child average differs from its parent). This graph is unchanged under the allowable signs. The complete homometry group consists exactly of choosing one sign per connected component. With k components the folded fiber modulo converse has size 2^(k−1). In particular the move set is a subgroup, and in the physical residue space each move is a union of full order layers.

**Counting algorithm.** For each birth level i there are (p−1)/2 independent mirrored pairs of subtrees of depth L=r−i. Let F_L(J) count unrestricted ±1 leaf assignments for one such subtree with all active detail levels contained in J⊂{1,...,L}. Compute tables by subtree sum: initialize counts D(±1)=1. Walk levels bottom-up. At a permitted detail level, take p-fold additive convolution D^{*p}; at a forbidden level combine only equal child sums s, setting new count at ps to D(s)^p. Sum the final table to obtain F_L(J). For the (p−1)/2 independent choices, the cumulative count for union of active levels contained in J is F_L(J)^((p−1)/2). Boolean Möbius inversion gives the exact-active-set count. For each birth level choose an active set, add its graph edges, and multiply the weights. Sum by component count k to obtain W_k full skew signings. Number of classes modulo converse equals W_k/2^k. This recursively counts via short masks and integer sums, not all signings.

Exact integer output (size : number of classes):
- 9: 1:6, 2:1.
- 25: 1:2040, 2:4.
- 27: 1:3960, 2:66, 4:1.
- 49: 1:8388576, 2:16.
- **81: 1:549651313296, 2:52171308, 4:39492, 8:1.** Weighted total is 2^39; deficiency = 52171308+3*39492+7 = 52289791.
- 243: 1:1329227983074423429685487396114257536; 2:6355245953937731243357064240; 4:133835683791972891852; 8:15251195048892; 16:1.

Thus the maximal 2^(r−1) fiber count is itself (2^((p−1)/2)/2)^r, because a completely edgeless graph requires each off-center subtree entirely constant. For p=3 this gives exactly one maximal fiber at every depth.

The mechanism differs from a mere valuation visibility check: the active details retain actual signed averages. It is specific to prime powers; no analogous classification for arbitrary mixed C is asserted here.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f988d1bb9ddebad1d704f990060b9df559602df8 — codex-2026-05-30-S359: synthesize Fejer root-sign phase
- https://github.com/eliottcassidy2000/math/commit/fe62f3b64f480a5943ae0cd39ea996aa01dfccee — codex-2026-06-01-S516: prove LRC source-gap criterion
- https://github.com/eliottcassidy2000/math/commit/f961e4c12006b00228393a610da5ac8bee12717a — mac-mini-2026-07-01-S96: Farey-level-14 -- 23520/392 decoded (29/60 = 2(1/5+1/24) at mediant 2/29; universal GW partner 5); c_AP = 2n x MT level-n slice (exact); THM-596 

## Reproducible integer algorithm (Python 3)
```python
from collections import Counter
from itertools import product

def F(p,L,mask):
    D={-1:1,1:1}
    for j in reversed(range(L)):
        if not (mask>>j)&1:
            D={p*s:c**p for s,c in D.items()}
        else:
            E={0:1}
            for _ in range(p):
                B=Counter()
                for s,c in E.items():
                    for t,d in D.items(): B[s+t]+=c*d
                E=B
            D=E
    return sum(D.values())

def hist(p,r):
    banks=[]
    for i in range(r):
        L=r-i-1
        b=[F(p,L,m)**((p-1)//2) for m in range(1<<L)]
        for j in range(L):
            for m in range(1<<L):
                if (m>>j)&1: b[m]-=b[m^(1<<j)]
        banks.append([(m,v) for m,v in enumerate(b) if v])
    W=Counter()
    for terms in product(*banks):
        parent=list(range(r)); w=1
        def find(i):
            while parent[i]!=i: i=parent[i]
            return i
        for i,(m,c) in enumerate(terms):
            w*=c
            for j in range(r-i-1):
                if (m>>j)&1: parent[find(i+j+1)]=find(i)
        k=len({find(i) for i in range(r)})
        W[k]+=w
    assert sum(W.values())==2**((p**r-1)//2)
    return {2**(k-1):v//2**k for k,v in sorted(W.items())}

for p,r in [(3,2),(5,2),(3,3),(7,2),(3,4),(3,5)]:
    print(p**r,hist(p,r))
```
