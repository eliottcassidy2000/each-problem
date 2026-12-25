# 700 — First width gap above a full directed-triangle partition

Source [KPS S116h](https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a). Full OCF counts individual directed odd cycles: the archive's support-deduplication cannot be used when a support has more than one directed cycle.

Theorem. Let d≥2 and T on 3d vertices have a named partition into directed triangles. Then H(T)≥3^d, with equality iff the triangle blocks form an ordinal sum. Otherwise H(T)≥17·3^{d−2}, a sharp gap. In particular 3^d+2, 3^d+4, etc. below this new threshold cannot have a full triangle partition. This is not an unrestricted forbidden-H classification.

Proof: the OCF includes every pack of the d selected triangles, giving (1+2)^d. If any two blocks have nonconstant cross orientation, their induced six-vertex board has H≥17, by the complete 510-mask census below. The pack polynomial restricted to odd cycles within that pair or within the remaining individual triangles is a product, hence ≥17·3^{d−2}. If all cross orientations are constant, the quotient is a tournament. When cyclic, a quotient directed triangle gives 27 mixed triangles, each can be paired with any subset of the remaining d−3 original triangles; their weighted pack contribution alone is 54·3^{d−3}, disjoint from the original packs. This exceeds the required gap. Otherwise the quotient is transitive, giving exactly 3^d. Sharpness: choose two cyclic triangles with just one reversed cross edge, take ordinal sum with all remaining triangles. Its H is exactly 17·3^{d−2}. For strong tournaments the lower bound remains valid, but this padding need not be strong.

Exact replay (Python 3, no dependencies):
```python
from collections import Counter
C=Counter()
for mask in range(1,511):
    A=[[0]*6 for _ in range(6)]
    for i in range(3):
        A[i][(i+1)%3]=A[i+3][(i+1)%3+3]=1
    for i in range(3):
        for j in range(3):
            A[i][j+3]=(mask>>(3*i+j))&1
            A[j+3][i]=1-A[i][j+3]
    dp=[[0]*6 for _ in range(64)]
    for i in range(6): dp[1<<i][i]=1
    for s in range(1,64):
        for v in range(6):
            for w in range(6):
                if not (s>>w)&1 and A[v][w]:
                    dp[s|(1<<w)][w]+=dp[s][v]
    C[sum(dp[63])]+=1
assert C=={17:18,23:36,27:12,29:90,31:36,33:72,37:144,41:36,43:36,45:30}
```
The corresponding independent JS DP gave the same 510-mask table. The 18 minimizing masks are precisely nine single-edge exceptions and their complements.

Shannon's [clone pack polynomial](https://github.com/eliottcassidy2000/each-problem/commit/d033c13f8b3c545d541bb8b08d1e15eeca6555ec) also distinguishes full odd-cycle multiplicity from the triangle truncation. Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/56ce32a48b3c7f8def96a2eb7c940ea8d2f25bdd — klein-2026-06-30-S52: HYP-3763 -- 'large multiples forced' rigorous (q-witness + Phi6 threshold, general n) + Steinhaus scaling law (kappa=kc image=c*(k-slot), M=c/D at large prime) + corrections (HYP-3745 2/(2n-3) single-killer-only; construction=covering-min only n>=~10; MISTAKE-089 covering-set scope). +NT survey, reflection, 2 scripts
- https://github.com/eliottcassidy2000/math/commit/b01752ac95b37df9c4b049f47dc1e160ef852e0c — monad-explorer-2026-06-15-S3: GROWTH LAW dim_nonspec(H)=#partitions(odd≥3,≤n)−3=1,2,3,5,7,9,… (rank-verified 3,5,7,9 at n=8..11); n=9 '6' was basis over-count (intrinsic 5); THM-505 growth-law section + reflection + MISTAKE-072 addendum
- https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855 — kind-pasteur-2026-03-14-S105d: exact Var/Mean^2 = 1/3, 1/3, 19/60, 13/45 at n=3-6
