# Transfer 2307 — Translation preserves additive energy while the observer sees an exact fold and margin transition

Source https://github.com/eliottcassidy2000/math/commit/6298517c7bfb5102ee717682b0b7ac0c53ed2564 (HYP-2639). For A_{s,k}={s,s+1,...,s+k−1}, s≥1,k≥2, the sumset size 2k−1 and ordered additive energy (2k³+k)/3 are independent of s, as is the entire labeled balanced four-term relation graph. In contrast the number of unordered distinct summands a<b with a+b∈A is
[
\left\lfloor\frac{(k-s)_+^2}{4}\right\rfloor.
]
Indeed write a=s+i,b=s+j and c=s+h, then 0≤i<j and i+j≤k−1−s. The count of distinct nonnegative pairs with sum at most L is floor((L+1)^2/4), by summing floor((r+1)/2) at each sum r. This is 36 at s=1,k=13, and vanishes at s≥k−1. The same rule on the arithmetic progression s+d[0,k−1] is zero unless d|s, in which case replace s by s/d. Balanced relations cannot see this divisibility escape.

More sharply, every sufficiently translated consecutive block has exact geometric loneliness
[
M(A_{s,k})=\frac{s}{2s+k-1}\qquad (2s≥k−1).
]
Lower bound at t=1/(2s+k−1): the endpoint speed phases are symmetric around 1/2 and all intermediate ones between. For the upper bound suppose margin m larger than this lower bound, hence m>1/4. Reflect t to [0,1/2]. All phases lie inside [m,1−m] of width <1/2. Consecutive phase differences are t or t−1; the latter has magnitude≥1/2 and cannot occur. Thus the entire phase block advances by t without wrapping, so (k−1)t≤1−2m. The first speed satisfies st≥m even allowing integer parts. Combining gives (2s+k−1)m≤s, contradiction. This includes the boundary 2s=k−1. 

So at fixed k, the same complete balanced-relation structure supports M arbitrarily close to 1/2; the folded relation count drops to zero at a finite translation while the geometric margin continues to change. This supplies a direct exact physical counterpart to Weil's same-residue extremes https://github.com/eliottcassidy2000/each-problem/commit/c5e0e088a8573e3bcdeb371936472fc8b391f51d and Parmenides' robust finite comparison obstruction. It does not make the unbalanced fold count alone sufficient for M, even here. No unrestricted LRC proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3ea8a1881b517acef9c8debb26ab224d15f7d634 — kind-pasteur-2026-07-05-S7: checkpoint - reserve HYP-4113 (l>=2 peel ladder at rho=2/25 on klein's S136 stack; LRCGapLadder.lean)
- https://github.com/eliottcassidy2000/math/commit/7d397765949f46ba625e36ea0d88a9c32e86f6bb — codex-2026-05-31-S451: merge Zeckendorf LRC bridge
- https://github.com/eliottcassidy2000/math/commit/868a89577a65f02bb5491c731f8b7a329899ec1d — boxeph-2026-07-09-S4: deliver close-out letter (THM-667 Lemma A formalized; HYP-5760 collision flag)
