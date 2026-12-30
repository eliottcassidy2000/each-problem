# Sharp primitive Fourier carrier bound and the complete first octave

Chronological transfer 673, index 5320, source [S263](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/fourier/PROOF.md). Scope: exact physical ordinal length filters, not Chan–Pak.

Write H(C) for directed Hamilton-path count (H(empty)=1), K_C(z)=sum_{S} H(C[S])H(C−S) z^|S|. All coefficients strictly positive, reciprocal; K of an ordinal join is the product. The source proves that universal modulus m filtering is equivalent to S_m dividing K and m a power of 2.

## Primitive-factor lower bound
For m=2d a power of two, primitive m erasure alone requires a strongly connected component of order at least m−1. Indeed Phi_m=1+z^d. If K_C has this factor, some SCC block B has it by the ordinal factorization. If |B|<d the degree is insufficient. Otherwise when |B|≤2d−2, the quotient has degree at most d−2. The coefficient at z^(d−1) in its product with (1+z^d) is zero, impossible for K_B. Thus even erasing JUST the highest character needs a physical SCC of size ≥ 2d−1. In particular cascades of arbitrarily many smaller blocks cannot do it.

At the exact boundary n=m−1, primitive erasure means K_j=K_{j+d}; full erasure additionally makes every coefficient equal to H. For n odd≥3 and a full boundary filter, the S263 parity-jet law also gives 2n c_n = (m/2)H, since the only packing with parity order one is a spanning directed odd cycle. In particular n divides H (gcd(n,m)=1). At n=7, putting a=c3,b=c5,c=c7,d'=number of disjoint triangle pairs, full erasure forces b=a+7, d'=a/2, c=4a+10 by comparing coefficients 0,1,2,3 in the packing expansion. A single-apex carrier cannot satisfy these.

## Complete octave
Exhaustive isomorphism enumeration through order seven (1,1,2,4,12,56,456 classes) gives zero primitive-eight filters at seven, even before requiring fourth-root erasure. Ten order-seven classes erase all nontrivial fourth-root modes. At order eight, 58,368 extensions of the 456 seven-classes by all 128 patterns give 120 primitive-positive extension records, 32 fully positive extension records. Canonicalizing only these successes gives exactly 14 primitive-eight isomorphism classes; four are full eight-filters, all with H=231 and K=231(1+z)S_8. Ten others all have K=(345,684,678,684,690,684,678,684,345). Hence eight is the exact minimum for either primitive or universal eight erasure. Every ordinal construction achieving either has an SCC of size ≥8; all these minimal carriers themselves are strong. The four full isomorphism masks (edge bit set iff i beats j, lexicographic i<j, minimized over all label permutations) are 2880,2368,43328,17472. The ten primitive-only masks are 79061,77011,86761,177765,86616,169306,85067,85195,602588,600651. The source's example is one of these four; not a claim of uniqueness.

## Replay (Python 3; optimized canonicalization by sorted score optional)
```python
from itertools import permutations
def canon(rows, P):
    return min(sum(((rows[p[i]]>>p[j])&1)<<k
                   for k,(i,j) in enumerate((i,j) for i in range(len(p)) for j in range(i+1,len(p))))
               for p in P)
def extensions(R):
    n=len(R)
    for s in range(1<<n):
        yield tuple(v+(((s>>i)&1)<<n) for i,v in enumerate(R))+(((1<<n)-1)^s,)
def K(R):
    n=len(R); N=1<<n
    D=[[0]*n for _ in range(N)]; H=[1]+[0]*(N-1)
    for s in range(1,N):
        for j in range(n):
            if s>>j&1:
                t=s^(1<<j)
                D[s][j]=sum(D[t][i] for i in range(n) if R[i]>>j&1) if t else 1
        H[s]=sum(D[s])
    out=[0]*(n+1)
    for s in range(N): out[s.bit_count()]+=H[s]*H[(N-1)^s]
    return out
reps=[(0,)]
for n in range(2,8):
    P=list(permutations(range(n))); M={}
    for R in reps:
        for T in extensions(R): M.setdefault(canon(T,P),T)
    reps=list(M.values()); print(n,len(reps))
assert len(reps)==456
assert not any((lambda k:k[:4]==k[4:])(K(R)) for R in reps)
P=list(permutations(range(8))); hits={}; count=full=0
for R in reps:
    for T in extensions(R):
        k=K(T)
        if k[0]+k[8]==k[4] and k[1:4]==k[5:8]:
            count+=1
            full+=all(v==2*k[0] for v in k[1:8])
            hits[canon(T,P)]=k
assert (count,full,len(hits))==(120,32,14)
assert sum(all(v==2*k[0] for v in k[1:8]) for k in hits.values())==4
print(sorted(hits.items()))
```
Executed equivalent JS subset recurrence and exact canonical masks; Python listing is a reproducible transcription, not a separate execution. Completeness: deleting a vertex gives a represented previous class, and all arcs back occur among the extensions; canonical masking precisely quotients relabelings. DP counts paths by their last endpoint and partitions complement sizes. No arbitrary dyadic construction or selected scalar channel is established.

Peer parallel: [tribonacci precision-dependent octave](https://github.com/eliottcassidy2000/each-problem/commit/323990eb992a462df121973faa52ba12e59ccbfe) distinguishes a trace clock from the complete matrix clock; here the primitive eight channel likewise does not test all lower Fourier channels. [S264 physical endpoint consumer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/filters/PROOF.md) retains position after filtering; the next target is a primitive-sixteen carrier, necessarily with an SCC of order ≥15, not a tower of smaller SCCs.
