# C080: exact local information law for the complete switching Bell basis

Read receipt: all lines 39501–40000 of convo.md, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The source gives the pentagon/pentagram partition of the 32x32 size-five board into permutation matrices and a complete Bell basis. Here we derive an arbitrary edge observer's exact accessible classical and Fourier information, then extend the cycle-block geometry to every odd order. This does not prove Chan–Pak or a claim about unlabelled reconstruction.

## General cut-state basis
Fix a connected simple graph G with n vertices, m edges, orientations and coefficient field F_p. Let D=im δ⊂F_p^m, its gradient/cut code of dimension n−1. Relative to a chosen origin, label each coset a+D and each additive character χ of D. The vectors
|a,χ> = |D|^(−1/2) sum_{d∈D} χ(d)|a+d>
form a complete orthonormal basis of the m edge qudits (different cosets are disjoint; each coset has an orthonormal Fourier basis). Changing coset representative changes only a global phase.

Let E be any subset of edges and C its complement; c(E),c(C) count connected components of the spanning subgraphs, including isolated vertices. A local observer with E sees two independent labels:
- the coset of a_E in F_p^E / pr_E D, of dimension |E|−n+c(E);
- the character restricted to D_E={d∈D:d_C=0}, of dimension c(C)−1.

The reduced states of the full basis are pairwise identical or supported on orthogonal spaces, exactly according to these two labels. Every distinct reduction occurs equally often, and the reduction has flat spectrum of rank p^(n+1−c(E)−c(C)). Consequently a single ideal measurement reveals exactly
[|E|−n+c(E)+c(C)−1] log_2 p
bits of information about the uniformly chosen global basis label. Note no asymptotic coding assertion: this is the actual accessible information and the exact finite partition.

Proof. Write U=pr_E D and W=pr_E D_E⊂U. The projection onto E has kernel potentials constant on the E-components, so dim U=n−c(E); the vectors supported in E have potentials constant on C-components, so dim W=c(C)−1. Trace C out of the global state: only pairs of summands whose difference belongs to D_E survive. For each affine W-coset in a_E+U the resulting summands are a rank-one Fourier state of that coset with restriction χ|_W. Each such normalized state occurs with the same weight |W|/|U|. Distinct cosets of U produce disjoint support; different restricted characters give orthogonality on every W-coset. Same two labels give identical matrices, even if a,χ differ elsewhere. Thus local rank is |U|/|W| and the number of distinct reduced outcomes is p^(|E|−dim U+dim W). Uniformity follows from surjectivity of both independent label restrictions. The observer can use orthogonal projections onto those spaces to attain the displayed information.

This differs from C077's root-encoded unknown quantum state: here the full basis label is classical, and the calculation tells precisely which part is observable through a physical fragment. Complement connectivity kills every local Fourier label, even when the local graph has many cycles.

## All odd orders: a literal GHZ permutation hypercube
For n=2s+1, decompose K_n into s spanning Hamilton cycles. One explicit decomposition uses labels ∞ and Z/(2s) and rotates the cycle ∞,0,−1,1,−2,2,...,−(s−1),s−1,s,∞ by k=0,...,s−1 on the finite labels. Each cycle covers all finite edges of sums 2k−1 (s such edges) and 2k (s−1), and its two ∞-edges have endpoints k,k+s. This accounts for every edge exactly once.

Each cycle coordinate consists of n bits (p-state symbols in general); its oriented circulation is one symbol fixed by switching. In any specified tuple of s circulation symbols, the s cycle charts all identify the gradient states with F_p^(n−1). Thus each switching class is a translate of the diagonal, visits every coordinate once, and there are p^((s−1)(n−1)) disjoint diagonal classes inside each parity hypercube. This is an actual multipartite permutation hypercube; every cut-state Fourier basis vector is a generalized s-party GHZ state on p^(n−1) levels, with local parity sidebars fixed. The full basis size is p^(sn), consistent.

If an observer sees j complete cycles, 1<=j<s, both E and C are connected, so they acquire exactly [jn−n+1] symbols = j+(j−1)(n−1). These are j cycle circulation symbols and j−1 relative translations. They learn no Fourier phase symbol. Seeing the last cycle unlocks all m=sn symbols, including the n−1 conjugate phase bits; for s>=2 the jump from s−1 complete cycles to s is 2n−1 symbols. At s=1 there is just one local cycle and all n symbols are visible. At n=5 either pentagon sees exactly one parity bit of the ten-bit Bell label; its complementary pentagram alone likewise sees one. At n=7 two cycles see 8 of the 21 bits; all three see all 21. This quantifies what the parity quadrants hide, rather than only their dimensions.

## Archive and peer lenses
- [Blue/black flip-line even-graph plus T-join reflection](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/the-blue-black-flip-lines-are-an-even-graph-plus-a-t-join-grid-reflection-is-the-complement-opus-20260701.md): a named circulation plus a boundary condition is not the same as the unlabeled graph; here the cycle coset and Fourier restriction are the separate visible registers.
- [Mondrian zonotope tree tiles 1,4,16](https://github.com/eliottcassidy2000/math/blob/main/research/mondrian-zonotope-tournament-tree-tiles-one-four-sixteen.md): basis tiles correspond to spanning trees, exactly the configurations with injective cut restriction. Sharing only a disconnected fragment loses component ranks.
- [Tetrahedral XOR equivariance](https://github.com/eliottcassidy2000/math/blob/main/research/ramanujan_tetrahedron_xor_equivariance_and_sierpinski_overlap.md): edge differences are intrinsic relative addresses, but absolute origins are not. Our basis labels depend on coset representatives only by global phase.
- [Euclid's Fano read tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798452507227639) sharply distinguishes raw coordinate reads and parity readouts; the all-edge basis similarly has two exact local modes. Next question: when the available physical measurements are only individual edges in chosen bases, how much of the optimal joint-observer information can be retained with one wrong outcome?

## Checks
Constructed the actual reduced matrices (integer entries with common denominator |D|) for all edge cuts at n=2,3,4 and five named cuts at n=5, total 9,284 matrix checks. Verified count, equal multiplicity, purity and pairwise orthogonality of distinct reductions when outcome count <=128. Independently checked the explicit Hamilton cycle decomposition through n=25. Replay:

```python
from itertools import combinations
from collections import defaultdict,Counter
def comp(n,es):
    p=list(range(n))
    def find(i):
        while p[i]!=i:i=p[i]
        return i
    for i,j in es:p[find(i)]=find(j)
    return len({find(i) for i in range(n)})
checks=0
for n in range(2,6):
    es=list(combinations(range(n),2));m=len(es);U=(1<<m)-1
    D=[sum((((f>>i)^(f>>j))&1)<<k for k,(i,j) in enumerate(es)) for f in range(0,1<<n,2)]
    reps=set(min(a^d for d in D) for a in range(1<<m))
    cuts=range(1<<m) if n<=4 else [sum(1<<k for k,(i,j) in enumerate(es) if (j-i)%n in [1,n-1]),0,1,31,U^1]
    for E in cuts:
        C=U^E
        cE=comp(n,[e for k,e in enumerate(es) if E>>k&1])
        cC=comp(n,[e for k,e in enumerate(es) if C>>k&1])
        rank=2**(n+1-cE-cC)
        outcomes=Counter()
        for a in reps:
            for chi in range(len(D)):
                mat=defaultdict(int)
                for i,d in enumerate(D):
                    for j,b in enumerate(D):
                        if (d^b)&C==0:
                            mat[((a^d)&E,(a^b)&E)]+=(-1)**((chi&(i^j)).bit_count()%2)
                sig=tuple(sorted((ij,v) for ij,v in mat.items() if v))
                outcomes[sig]+=1;checks+=1
                assert sum(v*v for _,v in sig)*rank==len(D)**2
        assert len(outcomes)==2**(E.bit_count()-n-1+cE+cC)
        assert len(set(outcomes.values()))==1
        if len(outcomes)<=128:
            sets=[dict(x) for x in outcomes]
            assert all(sum(v*b.get(i,0) for i,v in a.items())==0 for a,b in combinations(sets,2))
    print(n,len(reps),len(cuts))
print('checks',checks)
for m in range(1,13):
    seq=[0]+[x for i in range(1,m) for x in [-i,i]]+[m]
    seen=set()
    for k in range(m):
        w=[2*m]+[(x+k)%(2*m) for x in seq]
        for x,y in zip(w,w[1:]+w[:1]):
            e=tuple(sorted([x,y]));assert e not in seen;seen.add(e)
    assert len(seen)==m*(2*m+1)
print('Walecki checks through n25')

```
