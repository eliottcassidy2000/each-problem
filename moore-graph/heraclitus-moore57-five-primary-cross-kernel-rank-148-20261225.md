# Conditional Moore-57: cross-kernel support raises the five-primary branch rank from 138 to 148

2026-12-25. This joins [Cauchy's exact one-parameter primary ledger](https://github.com/eliottcassidy2000/each-problem/commit/860dc3767485255fef9747d7f708fd42cdfcd715), [Gauss's exact mod-five triple holonomy rank](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/gauss-cycle-025-moore57-branch-lattice-discriminant-holonomy.md) and [closed-neighborhood code rank](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/moore_mod5_laplacian_shell_and_holonomy_rank_20261210.md) with the [global Petersen defect identity](https://github.com/eliottcassidy2000/each-problem/commit/3dbd33ecc92497f232714d138d4554e64a91e534). All statements are conditional on a Moore57 graph. No Latin completion or independence assumption.

Let b be the rank mod5 of the leaf adjacency P+8I on the direct sum of 57 zero-sum branch spaces A_55, each with 56 slots. The earlier exact equitable split gives rank_F5(A−2I)=58+b. Its rational eigenlattice split gives b<=1463 (rank of smaller rational eigenspace). Cauchy's Smith parameter is t=b+56. We prove

    148<=b<=1463, hence 204<=t<=1519;

and if b=148, every triple-branch return at every root has only 2-cycles. Therefore the Petersen deck is maximal. If the Petersen deck is nonmaximal, b>=149 and t>=205. The old lower bound was b>=138, t>=194.

## 1. Exact cross-kernel block

Gauge all branch permutations from branch 0 to the others to I. Write Q_i=P_{1i} (rows branch1, columns branch i, i>=2). Every Q_i is fixed-point-free (otherwise a triangle through branch0), and the 55 matrices Q_i partition the off-diagonal slot pairs: each row and each column of the sum is J-I, because every off-diagonal pair between branch0 and 1 has its unique common neighbor in another leaf branch. Thus all Q_i have disjoint entries.

On the zero-sum branches use 2I−P mod5, same rank as P+8I. Eliminate branches 0,1; their 110-dimensional block [[2I,-I],[-I,2I]] is invertible with inverse [[4I,2I],[2I,4I]] in F5. In the Schur complement S, for j>=2

    S_jj=3(Q_j+Q_j^T−2I).
    S_ij=−P_ij−4I−2Q_j−2Q_i^T−4Q_i^T Q_j   (i≠j).

The kernel of the former is ker((Q_j−I)^2), restricted to the zero-sum branch. If Q_j has cycle lengths ℓ, write c=#cycles, f=#lengths divisible by5, c2=#2-cycles, δ=28−c−f. The exact rank S_jj=28+δ was proved by Gauss; δ>=0 and δ=0 iff all cycles have length 2. We need the extra cross rows: whenever Q_j v=v,

    S_ij v=−P_ij v−v−Q_i^T v.

For generalized fixed vectors with Q_j v≠v, there is an additional contribution −(2I+4Q_i^T)(Q_j−I)v. This is important for the length-5 selection below.

## 2. Two ways to find independent cross-kernel directions

First take the c2 two-cycles of Q_j. For each i≠0,1,j, put a conflict edge between two such pairs if Q_i maps any slot of either pair into the other. No self-contact is possible. Across 54 choices of i, the total number of directed contacts between these pairs is exactly 4c2(c2−1), since each allowed ordered slot pair occurs exactly once. Hence some i has at most E=floor(4c2(c2−1)/54) conflict edges. Caro–Wei (or average over random orders, choosing vertices preceding all neighbors, then Cauchy) gives an independent set of size at least ceil(c2²/(c2+2E)). On that union U, Q_i^T U is disjoint from U. The zero-sum pair-constant subspace has dimension h−1. For any nonzero vector there, v+Q_i^T v has support exactly twice that of v, whereas P_ij v has the same support as v. Thus S_ij is injective on that subspace.

Second, select any union U of cycles of Q_j of total length L<=11. By the same Latin partition, some i has |U ∩ Q_i^T U|<=floor(L(L−2)/54)<=1. On the selected cycles the dimension of ker((Q_j−I)^2) before the sum-zero restriction is the sum of 1 for ordinary cycles, 2 for 5-divisible cycles. A nondivisible cycle has constant vectors; a 5-divisible cycle has affine progressions around its slots, both of zero sum in F5 (length multiple of5). Subtract one constraint exactly when at least one ordinary cycle is present. Denote this dimension by h_U.

For a vector v in that kernel, simplify the exact S_ij formula by putting w=(Q_j−I)v:
    S_ij v=−P_ij v−(v+2w)−Q_i^T(v+4w).

On each ordinary cycle w=0. On each 5-divisible cycle w is constant, and v+2w, v+4w are cyclic translates of the affine vector v; both have exactly the same number of nonzero entries as v and support in U. This holds in F5 even for 5^a factors, since the kernel of (Q_j−I)^2 consists exactly of affine progressions along the cycle. Therefore the two translated vectors have combined support at least 2|supp v|−2, because U and Q_i^T U intersect at at most one slot. A nonzero zero-sum kernel vector has support >=4: if it has a nonzero affine component in a 5-divisible cycle then at least 4 entries are nonzero; otherwise a single ordinary nonzero cycle cannot be zero-sum, so at least two cycles of total length >=4 are needed. Thus 2|supp v|−2>|supp v|=|supp P_ij v|. No cancellation to zero is possible. This proves injectivity on h_U directions, even for generalized 5-cycle vectors, not just actual fixed vectors.

## 3. Symmetric rank charge and finite partition audit

A symmetric block matrix with one diagonal block of rank r and with its kernel coupling injectively on h independent directions to another shore has total rank >=r+2h. Split the r-dimensional nondegenerate part off by symmetric elimination; the remaining zero diagonal block on its kernel has cross rank at least h, yielding a nonsingular 2h square minor. This applies on zero-sum spaces over F5 since 56 is a unit and their dot form is nondegenerate.

Consequently for every triple return type λ,

    b >= 110 + (28+δ) + 2 max(ceil(c2²/(c2+2E))−1, max_{U total<=11} h_U, 0),

omitting the first term inside max when c2=0. The two methods may choose different fourth branches, which is fine for a global rank lower bound. We do NOT sum over overlapping selected slot groups.

All 75,547 partitions of 56 into parts >=2 were checked by exact integer JS; δ>=11 requires no cross test. The minimum right side by δ=0..10 is
    148,149,150,149,150,151,152,153,154,153,152.
Unique equality at the global minimum is the 2^28 partition. A reproducible exact integer recursion follows (Python equivalent of executed JS).
```python
def parts(n,m=2):
    if not n:yield ();return
    for j in range(m,n+1):
        for a in parts(n-j,j):yield (j,)+a
best={}
for a in parts(56):
    d=28-len(a)-sum(l%5==0 for l in a)
    if d>10:continue
    c2=a.count(2);E=4*c2*(c2-1)//54
    den=c2+2*E
    h=(c2*c2+den-1)//den-1 if c2 else 0
    dp={(0,False):0}
    for l in a:
        for (s,hasOrd),v in list(dp.items()):
            if s+l<=11:
                key=(s+l,hasOrd or l%5!=0)
                dp[key]=max(dp.get(key,-999),v+(2 if l%5==0 else 1))
    h=max(h,max(v-int(ord) for (s,ord),v in dp.items()))
    best[d]=min(best.get(d,999),138+d+2*h)
assert [best[d] for d in range(11)]==[148,149,150,149,150,151,152,153,154,153,152]
```
Thus b>=148, and b=148 requires all triples all 2-cycles. The global Petersen-centered 6-cycle identity then forces maximal deck P=266,266,000. This implication does not prove or exclude maximality.

Three archive lenses: [root branch eigenlattice](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/gauss-cycle-025-moore57-branch-lattice-discriminant-holonomy.md) gives the exact diagonal holonomy rank; [mod-five minimum shell](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/moore_mod5_laplacian_shell_and_holonomy_rank_20261210.md) isolates neighborhood words by support; [double Gewirtz marked stabilizer rank](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/moore57-double-gewirtz-stabilizer-orbits-rank-157.md) retains the actual orbit structure. The [exact same-quarter contact split](https://github.com/eliottcassidy2000/each-problem/commit/8804ee4b3fdb33ddbf96ae5608a47854cfadadf6) has a complementary named support-vs-summary distinction. Nothing here gives an unrestricted Moore57 proof.
