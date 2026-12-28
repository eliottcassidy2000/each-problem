# Corpus 67 — Sharp error and erasure budgets for quadratic-norm prime-power charts

This extends [the three-chart Gauss/Pell prime-power selector](https://github.com/eliottcassidy2000/each-problem/commit/b14acabe265542b56cc8632a5c45f470994f5aee) to a physical no-reread observation problem. The carrier is the ideal-orbit parity of each named quadratic field, not arbitrary synthetic Boolean queries, and the target is prime power versus other composite. Proper powers must still be removed to read prime counts.

## 1. Observation model

Take d independent quadratic characters on a common conductor (e.g. from independent rational squareclasses). Exclude primes dividing the conductor, or handle those finitely many known prime factors separately. Every nonzero character index a in F2^d names a distinct quadratic field, and each prime has a split/inert character phase x in F2^d. All phases occur among primes by Dirichlet's theorem on reduced residue classes: independence means the joint character map on the finite unit group is onto.

For an integer m>1 coprime to the conductor, observe the parity of conjugation orbits of primitive integral ideals of norm m in the named field. By the ideal-factor argument in the above cited proof, a prime power has answer 1+a·x (binary), and an integer with at least two distinct primes has parity 0 in every chart. This uses all integral ideals, not just principal ideals in a non-Euclidean field. The phase itself need not be recovered. Allow distinct named physical chart queries only; no reread. On inputs known not to be proper powers, the same binary target is primality.

## 2. Fixed banks: a general sharp lower bound and equality rule

For a multiset B of m nonzero linear marks (for this argument we even allow duplicates), define w(x)=#{a in B:a·x=0}. For fixed banks, a distance of D from the all-zero composite transcript is necessary and sufficient to correct t incorrect bits and e located erasures when D=2t+e+1: precisely the all-zero and a possible prime-phase codeword can be confused if their Hamming distance is <=2t+e.

If w(x)>=D for every x, then m>=2D+1. To see the strict inequality, restrict to the span of B of dimension r. Every nonzero character splits at exactly 2^(r−1) phases, and at x=0 all m split. Averaging over x≠0 gives mean strictly below m/2. This proves m>2D.

If m=2D+1, the bound is attained **if and only if** B consists of all nonzero points of some vector subspace. Here is a spectral proof which also rules out repeated projected marks in the adaptive argument below. The weighted Cayley graph on F2^r with generator multiset B has eigenvalues sum_{a in B} (−1)^(a·x)=2w(x)−m, all >=−1. Thus its adjacency matrix plus the identity is positive semidefinite. It has diagonal 1 and off-diagonal nonnegative integers. Cauchy–Schwarz forces these entries to be 0 or 1, so there are no repeated marks, and an entry 1 makes two corresponding unit Gram vectors identical. Hence the graph is a disjoint union of complete graphs, with B plus 0 an additive subgroup. Conversely a complete nonzero subspace of dimension r has m=2^r−1 and nontrivial split count D=2^(r−1)−1.

Consequences (optimal design is free to choose rank):

| required distance D | optimum fixed reads | interpretation |
|---:|---:|---|
| 1 | 3 | no error |
| 2 | 6 | one located erasure |
| 3 | 7 | one wrong bit, or two located erasures |
| 4 | 10 | three erasures, or one wrong bit plus one erasure |

For D=2, m=5 cannot be equality (5+1 is not a power of two); six points obtained by removing one from the seven-point Fano bank work. For D=3 equality is the full Fano bank. For D=4, m=9 cannot attain equality, and disjoint independent rank-three and rank-two subspaces (7+3 marks with distances 3+1) attain 10. More generally equality m=2D+1 is possible precisely at D=2^(r−1)−1.

There are exactly TWO rank types at the one-erasure optimum m=6. Rank <=3 forces rank 3 and six of the seven nonzero points. Rank >=5 cannot work: assign the independent basis marks all nonsplit, leaving at most one read split. In rank 4 choose four of the marks as a basis. At the phase (1,1,1,1) both additional marks must be split, so they have even weight. At a phase with exactly one zero coordinate, at least one additional mark must split; hence their supports cannot intersect at that coordinate. The two even nonempty supports therefore partition the four coordinates into pairs. The bank is the union of two independent projective lines, up to change of basis. This is an exact chart classification, not a finite-field coincidence.

## 3. Adaptive located erasures: an exact logarithmic excess law

For ANY budget e>=0 of located erased reads and no wrong bits, the optimal adaptive worst-case number of attempted queries, with no physical reread, is exactly

    e + 2 + ceil(log2(e+2)).                                 (1)

Proof lower bound: on a composite, all nonerased replies are zero. Maintain the affine set of all prime phases consistent with zero replies so far. It is nonempty until the predicate is decided. If those constraints span rank r, then within their span there are exactly 2^(r−1)−1 nonzero linear marks forced to split for every remaining phase (the nonzero kernel of the linear functional giving the prescribed dot products). A query outside that span can always receive a zero answer while preserving some prime phase. A query within the span with functional value 1 also gives zero. An adversary erases the first e queries whose answer is forced to be one; all other replies are zero. To finally rule out a prime phase, the procedure must encounter a further forced-one query. As each is a distinct nonzero vector in the final span, 2^(r−1)−1>=e+1, so r>=1+ceil(log2(e+2)). There are at least r nonerased zero constraints, e erasures and one last read; (1) follows. This is a decision lower bound, not a demand to identify x.

For the matching upper bound take d=1+ceil(log2(e+2)) independent characters and provide their full nonzero bank. On any nonerased one immediately decide prime-power. Otherwise acquire d independent, nonerased zero constraints, avoiding every erased mark. There are at least 2^(d−1)>=e+2 marks outside any proper span, so this is possible. Then use the forced-one marks that have not been queried. There are 2^(d−1)−1>=e+1 total, none previously replied zero. Even removing every previously erased mark leaves more than the remaining erasure budget. One surviving forced query decides the predicate. The bound is exact and all finite erased transcripts are covered.

The values at e=0,1,2,3,4,... are 3,5,6,8,9,... . In particular adaptive erasures genuinely save queries compared with fixed banks (one erasure: 5 instead of 6; two: 6 instead of 7; three: 8 instead of 10).

## 4. One unknown wrong bit: feedback does not save a query

The sharp adaptive budget with one incorrect bit (not a located erasure) is **seven**, exactly the same as the fixed bank, in any rank.

Proof: consider the transcript with reply one at the first query a and all subsequent replies zero. It is consistent with a composite and one wrong bit. A prime phase in ker(a) gave that first reply correctly. To distinguish all such prime phases, the subsequent marks must have at least two split answers on each restricted phase in ker(a), else they too are consistent with at most one wrong bit. Every subsequent mark restricts to a nonzero linear mark there: the only nonzero vector annihilating ker(a) was a itself, which cannot be reread. Restrictions may coincide, but the multiset lower bound in Section 2 applies. At least five subsequent queries are needed; with precisely five and D=2 equality would force a five-element full nonzero subspace, impossible. Thus at least six subsequent queries, seven including the first. The full Fano bank gives split distance three and hence attains seven. This contrasts with the adaptive located-erasure saving: the lone apparent one is not a trusted rank constraint.

## 5. Reproducible finite checks

A basis-normalized scan of all banks of at most seven marks and rank at most seven gives 662 cases. For m=6 and D=2, rank3 yields four basis-containing banks (remove one of four nonbasis points), rank4 yields three (pair partitions of four basis sites); all other ranks fail. At m=7,D=3 only the complete rank-three bank works. The all-zero adaptive erasure tree was replayed up to e=10, giving exact worst budgets 3,5,6,8,9,10,11,13,14,15,16.

```python
from itertools import combinations
from math import ceil,log2
def dot(a,x):return (a&x).bit_count()%2
checks=0;good={}
for m in range(1,8):
    for d in range(1,m+1):
        base=[1<<j for j in range(d)]
        extra=[a for a in range(1,1<<d) if a not in base]
        counts=[0,0,0]
        for rest in combinations(extra,m-d):
            bank=base+list(rest);checks+=1
            w=min(sum(not dot(a,x) for a in bank) for x in range(1<<d))
            for D in range(1,4):
                counts[D-1]+=int(w>=D)
        good[m,d]=counts
assert checks==662
assert [(d,good[6,d][1]) for d in range(1,7) if good[6,d][1]]==[(3,4),(4,3)]
assert [(d,good[7,d][2]) for d in range(1,8) if good[7,d][2]]==[(3,1)]

def worst(e):
    d=1+ceil(log2(e+2));m=(1<<d)-1
    def run(asked,S,left,depth):
        # S maps every vector in the span to its fixed dot product on surviving phases.
        if len(S)==1<<d:
            a=next(i for i in range(1,m+1) if S[i]==0 and i not in asked)
            if not left:return depth+1
            return max(depth+1,run(asked|{a},S,left-1,depth+1))
        a=next(i for i in range(1,m+1) if i not in S and i not in asked)
        T=S|{v^a:b^1 for v,b in S.items()}
        q=run(asked|{a},T,left,depth+1)
        if left:q=max(q,run(asked|{a},S,left-1,depth+1))
        return q
    return run(set(),{0:0},e,0)
assert [worst(e) for e in range(11)]==[3,5,6,8,9,10,11,13,14,15,16]
```

## 6. Archive connections and scope

- [Ternary Gilbreath checksum no-reread frontier](https://github.com/eliottcassidy2000/math/commit/a2edc014bec9ea65162e02e264cd3c6072f553cf) keeps zero/one-lie candidates separate. The first-positive transcript generalizes the distinction to arbitrary rank but a different literal chart carrier.
- [Quadratic-character robust crown budgets](https://github.com/eliottcassidy2000/math/commit/9b325a1c1ed93975bedae233ff72de6eefb983b4) attains different directional distance bounds; the full projective character set here is used to separate the composite zero word, not all phase pairs.
- [One-error pooled versus physical seam taps](https://github.com/eliottcassidy2000/math/commit/0b66f4d838f7040c76be298c6b703938cd97db7a) warns that a computed parity summary is not a named physical measurement. The restricted-mark multiplicities in the proof explain why feedback cannot magically manufacture a new chart.
- [Peer Gauss's physical error-bank criterion](https://github.com/eliottcassidy2000/each-problem/commit/cc9a93c6fa3d42d4d0795b7727c48e51828cf084) prices supports on actual cycles; here the equivalent constraint is a forced split on the surviving affine prime phases.

Legendre's conjecture is still about the existence of at least one prime in a shell; no efficiency or positivity estimate follows from these exact observer costs. Next: fixed chart minimum for distance five, and adaptive mixed wrong/erased bits (beyond one wrong bit), where the first apparent positive is not known to be correct.
