# S116h transfer: exact global 23-Hamilton fiber, not merely the binary carry pattern
2027-01-01. Read full [S116h program (439 lines)](https://github.com/eliottcassidy2000/math/blob/e11da966cd2538635e38482ea1370cfc5109e58a/04-computation/depth_width_s116h.py) and [output (332 lines)](https://github.com/eliottcassidy2000/math/blob/e11da966cd2538635e38482ea1370cfc5109e58a/05-knowledge/results/depth_width_s116h.out). The code deduplicates simple cycles by support. Therefore the deficits are from multiple cycles on one support, not from omission of length five (which the code already searches). Nor does an alternating binary expansion impose zero odd-depth coefficients: carries are the issue. Retain multiplicities and disjointness.

## Result
For every N≥6 the number of labelled N-vertex tournaments with exactly 23 directed Hamilton paths is **4(N−5)N!**. There are exactly 4(N−5) unlabelled types. For N<6 there are none. The four rigid strong six-vertex cores have canonical masks 24,28,81,147 (bit k corresponds to kth lex increasing pair i<j, one means i→j; canonical minimum over all 720 permutations). Their full odd-cycle packing profiles (a1,a2) are respectively (11,0),(11,0),(9,1),(9,1). Both profiles give 23. In particular there are exactly two rigid types per genuine carry path, not just one.

Proof: H factors as product over strongly connected components in total order, since a Hamilton path must visit each SCC contiguously. Every nontrivial SCC has at least 3 paths by the odd-cycle formula H=Σ 2^k a_k. As 23 is prime, there is one nontrivial SCC. If its size s≥8, Moon's lower bound [On subtournaments of a tournament, 1966](https://doi.org/10.4153/CMB-1966-038-7) gives at least s−k+1 directed k-cycles for k=3,5,7; hence at least 12 odd cycles and H≥25. So s≤7. The finite proof below rules out every s≠6 and identifies the four types and trivial automorphism groups. Any number of singleton SCCs can be inserted before or after the core; there are N−5 possible positions. For each position and core type the complete tournament has trivial automorphism group (automorphisms preserve the linearly ordered SCCs). This proves the formulas. The same finite proof, combined with component factorization, excludes 7 and 21 at all orders (7 prime, 21=3·7 or a single strong board); it is not a proof that all other odd integers occur.

## Literal exhaustive replay
Normalize vertex 0 by listing its out-neighbors first (d=1,…,s−2). For remaining pairs enumerate all 2^((s−1)(s−2)/2) masks. This covers every strong iso type. Test two reachability directions from 0. Count each directed odd cycle by starting at its least vertex and traversing all possible simple directed continuations, keeping one record per cycle even if the same support recurs. Stop after 12 cycles (already H>23). At s≤7 no three disjoint cycles fit. Count disjoint pairs including all physical occurrences. The number of strong normalized boards checked for s=3,4,5,6,7 is respectively 1,8,116,2960,134812. The entire H≤23 histogram (normalized, strong):
- s=3: 3:1.
- s=4: 5:8.
- s=5: 9:56,11:24,13:24,15:12.
- s=6: 15:240,17:240,19:216,23:408.
- s=7: none.
The 408 H23 boards at s6 split into 96,96,108,108 by the canonical masks above; all 408 direct permutation counts replayed at 23, and each canonical representative had exactly one automorphism.

Executable pseudocode (Python, no external dependencies):
```python
from itertools import permutations
from collections import Counter
def search(n):
    E=[(i,j) for i in range(1,n) for j in range(i+1,n)]
    allbits=(1<<n)-1
    hist=Counter(); classes=Counter(); profiles={}
    for d in range(1,n-1):
        for b in range(1<<len(E)):
            A=[0]*n; A[0]=(1<<(d+1))-2
            for i in range(d+1,n): A[i]=1
            for k,(i,j) in enumerate(E):
                if b>>k&1: A[i]|=1<<j
                else: A[j]|=1<<i
            F=R=1
            for _ in range(n):
                F |= sum(1<<i for i in range(n) if any(F>>j&1 and A[j]>>i&1 for j in range(n)))
                R |= sum(1<<i for i in range(n) if A[i]&R)
            if F!=allbits or R!=allbits: continue
            C=[]
            def dfs(s,v,S,k):
                if len(C)>11:return
                if k>=3 and k%2 and A[v]>>s&1:C.append(S)
                q=A[v]&~S&~((1<<(s+1))-1)
                while q and len(C)<=11:
                    t=q&-q;q-=t;dfs(s,t.bit_length()-1,S|t,k+1)
            for s in range(n):
                dfs(s,s,1<<s,1)
                if len(C)>11:break
            if len(C)>11:continue
            a2=sum(not (c&e) for i,c in enumerate(C) for e in C[i+1:])
            h=1+2*len(C)+4*a2
            if h>23:continue
            hist[h]+=1
            if h==23:
                P=list(permutations(range(n)))
                assert sum(all(A[p[i]]>>p[i+1]&1 for i in range(n-1)) for p in P)==23
                def mask(p):
                    E0=[(i,j) for i in range(n) for j in range(i+1,n)]
                    return sum((1<<k) for k,(i,j) in enumerate(E0) if A[p[i]]>>p[j]&1)
                M=min(map(mask,P));classes[M]+=1;profiles[M]=(len(C),a2)
                assert sum(mask(p)==mask(tuple(range(n))) for p in P)==1
    return hist,classes,profiles
for n in range(3,8):print(n,search(n))
```

The rerun used an equivalent JS bitmask implementation. Compare [S116g5 overlap defect kernel](https://github.com/eliottcassidy2000/each-problem/commit/37837b6834f16e05b45577aeb9dacccec5e7df98), [Hamilton contextual profile](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) and [marked cycle incidence](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The useful bridge is to recover a finite core from a scalar prime target; it neither produces arbitrary count realizations nor uses a numerical coincidence with the constant 23 as evidence.
