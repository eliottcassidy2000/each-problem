# Exact binary inverse for the sole-exit endpoint defect (S213 continuation)

Status: proved for the specified transitive-remainder family, with exact finite controls; not the unrestricted Chan–Pak conjecture. No priority claim.

## Setup and main theorem

In the [S213 equality theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/EQUALITY.md), a marked non-sink a with positive ending count e satisfies H−2e=1 exactly for the near-transitive core. We retain its unique-exit and transitive-remainder hypotheses but *drop* the second unique-exit condition.

Let X be the increasing chain y_0,...,y_(L−1), L≥1; every member of X beats a, a beats r, and r beats exactly the nonempty subset S of X (identified with indices). Write e for paths ending at a, H for all paths, and b=Σ_{i∈S} 2^(L−1−i). Set

    D(S)=1+Σ_{i<j in S}(2^(j−i−1)+1[j=i+1]).

Then **H−2e=D(S), e=b−D(S)+1, H=2b−D(S)+2.** The tournament is strong iff min S=0; otherwise the earlier chain is a transitive prefix, contributing no extra paths. Some charts can have e=0; the formulas still apply. All results are literal, not an approximation.

Interpret D directly on a positive integer b: read its set-bit positions, sum the above weight over their unordered pairs using their distance. This is invariant under shifting all bit positions. Denote it D(b). Thus an input pair (e,d) with e≥0 and d≥1 has a realization in this family iff b=e+d−1≥1 and D(b)=d. Choose L equal to the binary length of b for a strong realization, and recover S by reflection of the bit positions. No count search, and the sharp recognition uses the **whole bit-distance profile**, not weight alone.

## Proof: from missed paths to an exact defect

The S213 injection moves the final a of a path just before r, making a path ending in X. Conversely, every path ending in X has a immediately followed by r. It is in the image precisely when deleting a leaves a path: if a is first the deletion is valid; otherwise the predecessor y_j must beat r. There is exactly one path ending in r (the entire increasing chain then a,r).

The missed paths have y_j→a→r→y_i, with i,j both in S. All members of X before a and after r are increasing separately. The maximum index in the first block is j, the minimum in the second is i.
- If i<j, all indices less than i lie in the first block; all greater than j in the second. The interior j−i−1 slots are free, giving 2^(j−i−1).
- If i>j, there can be no uncovered intermediate index, so i=j+1, and the split is unique.
- i=j is impossible.

Summing yields the formula D=H−2e, including the unique path ending at r. Each adjacent pair contributes 2; all nonadjacent pair weights are even. This explains oddness without using Rédei's theorem.

For e, remove the final a, leaving the two increasing chain blocks separated by r. Let i be the minimum of the nonempty block after r. Necessarily i belongs to S; the earlier block contains all indices <i. If its maximum j exceeds i, the choice is allowed iff j is not in S and there are 2^(j−i−1) possibilities. If there is no such maximum, the unique prefix choice is allowed iff i=0 or i−1 is not in S. Starting with the unrestricted 2^(L−i−1) choices for each i, subtract the forbidden choices associated with j>i in S and i−1 in S. The subtracted mass is exactly D−1. This proves e=b−D+1 and H=2b−D+2.

If min S>0 the earlier chain points to every remaining vertex; if min S=0, r reaches y_0, which reaches all other vertices, and all vertices reach r through a. This proves strongness and the inverse construction.

## Fixed-defect spectrum and sharp first gap

For d=1 the support is a single bit, recovering S213 exactly. For d=3 the only possibilities are two bits at distance 1 or 2. Any three bits cost at least 6 in addition to the base 1. Consequently the entire d=3 spectrum of this family is

    b=3·2^k or 5·2^k, k≥0,
    e=b−2, H=2b−1.

The strong realizations begin (e,H)=(1,5),(3,9),(4,11),(8,19),(10,23),(18,39),(22,47), ordered by e. These are exact and do not claim that all general tournaments with deficit 3 have this form.

More generally if w=|S|≥2 then D−1≥w(w−1), and the span s=max S−min S satisfies 2^(s−1)≤D−1. Hence for every fixed deficit d the odd part of b is bounded by 2^s+...+1≤4(d−1)−1 (for d>1), and a finite dictionary of odd seeds determines all charts by appending zero bits. Thus the image of H at fixed d is a finite union of shifted geometric rays; up to X it has O_d(log X) distinct values. Every seed is effectively obtained by enumerating odd integers ≤4(d−1)−1 and checking D. There are no rank or field ambiguities.

This sharpens the single equality obstruction to an explicit *near-equality* inverse family. A proof of unrestricted Chan–Pak cannot obtain cofinite H from any fixed finite set of these defects. Variable defect, nontransitive remainder, multiple exits or a genuinely different gluing remain available.

## Exact control

Independent subset DP over ending vertices checked every S≠∅ for 1≤L≤9 (1013 distinct marked charts), computing H and e without the formulas. Every case passed. Reproduce using the following Python:

```python
for L in range(1,10):
    n=L+2; a=L; r=L+1
    for mask in range(1,1<<L):
        S={i for i in range(L) if mask>>i&1}
        def edge(i,j):
            if i<L and j<L: return i<j
            if i==a: return j==r
            if j==a: return i<L
            if i==r: return j in S
            return i not in S
        dp=[[0]*n for _ in range(1<<n)]
        for i in range(n): dp[1<<i][i]=1
        for w in range(1,1<<n):
            for i in range(n):
                if dp[w][i]:
                    for j in range(n):
                        if not (w>>j&1) and edge(i,j):
                            dp[w|1<<j][j]+=dp[w][i]
        e=dp[-1][a]; H=sum(dp[-1])
        b=sum(2**(L-1-i) for i in S)
        d=1+sum(2**(j-i-1)+(j==i+1) for i in S for j in S if i<j)
        if (e,H)!=(b-d+1,2*b-d+2): raise ValueError((L,mask))
```

## Cross-session translations

- [March 9 S51c, witness cocycle after flipping](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3): archived finite rank-criticality observations motivate retaining the old map's cokernel rather than just its numerical value. Here the missed path pairs explicitly partition that complement; there is no claim identifying these paths with a homology group.
- [July 7 S144, fractional versus actual tight-locus separation](https://github.com/eliottcassidy2000/math/commit/8c8641732a4951dc8b9072b232c7df9d91237aea): a coarse relaxation can be sharp at one family but fail one rung away. Here the precise defect reads distances; merely reading the number of exits loses the separation between adjacent and distant pairs.
- [July 17 S313e, local Hamming stability](https://github.com/eliottcassidy2000/math/commit/e46b55278f75c0d8c292677298afffc24dcacb47): bounded local perturbations give a finite-state inverse near extremality; our support-span inequality gives an exact all-depth version for this particular chart, not the lonely runner global inverse.
- [Littlewood S335 bare-forest gluing debts](https://github.com/eliottcassidy2000/each-problem/commit/93433c27f1e3eefda62c121c680a0bad558b4068): endpoint incidence versus path multiplicity. Here the pair cost grows exponentially with distance, so a gluing budget cannot be read merely from the number of named return positions. Compare also S212's two-feedback-vertex maximum: these are complementary low-defect and high-cycle tests, not the same extremum.
