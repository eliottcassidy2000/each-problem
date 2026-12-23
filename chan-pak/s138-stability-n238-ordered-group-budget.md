# Sharp weighted tournament stability for n=236 and every n≥238

Chronological sweep 28, S138. The independently audited S138 theorem gives the optimal coefficient for n=3,…,9 and n≥1500; its pinned [n≥276 continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/stability_priority_moduli_20261102/STABILITY_N276.md) lowers the large-order threshold. We prove the coefficient at **n=236 and every n≥238**, by retaining the ordered greedy light-group weights and their cross-endpoint wedges. Thus the remaining interval is 10…235 and 237 relative to those pinned results. We do not claim optimal threshold or an independent human audit.

For n≥4 put R=floor(n/2),
κ_n=4/R [1−(3/4)^R−[n even](1/4)^R].
Then H−det(I+A)−|det A|≥κ_n V, where V is the sum of unordered edge variances. In the new orders equality at V>0 is exactly an ordinal sum of R fair pairs and, at odd order, a singleton, as in the archived theorem. The deterministic zero-variance equality classification is inherited.

## 1. Inherited comparisons and the retained state

Adopt B=EΔ(binary rounding), W the sum of weights of all unordered incident edge pairs in the variance graph, and D the discarded mass of descending-weight greedy matching. Use the already established inequalities from the pinned n276 proof:
B≥W≥2D²/n,
Δ≥B+(1−exp(−4V))/4,
Δ≥B+κ(V−D),
Δ≥B+a_h M_h for a nonperfect retained matching of h edges and mass M_h, where a_h=(4/h)(1−(3/4)^h).
These comparisons are not strengthened by any unproved termwise Pfaffian assertion.

Assume V>0, Δ≤κV. As in the source the nonlinear term yields V>3 and κV−B>c₀=24999/100000. Also B≤κD, D≤nκ/2, and the coupled square completion gives
V−D > c₀/κ−nκ/8.
Let η=4/R. Divide the greedy selected edges into heavy (>η) and light (≤η); denote their numbers h,L. If L=0, the inherited assigned-wedge count gives W>ηD whenever D>0, contradicting B≤κD≤ηD. Thus this case gives D=B=0 and the desired sharp matching equality classification.

Suppose L≥1. Put Z=R−h≥L, ε=(3/4)^h. The remaining heavy mass satisfies
M_h≥V−D−ηL > c₀/κ−nκ/8−ηL.
Since h≥4M_h, κ≤4/R, L≤R−h, it follows strictly that
h(1−16/R)> c₀R−2n/R−16.
Define h₀=floor((c₀R−2n/R−16)/(1−16/R))+1 (positive for all tested orders). Thus 1≤Z≤R−h₀ and the retained heavy matching is nonperfect with positive mass.

The retained-matching inequality then gives, exactly as in the source but keeping actual h rather than R−L,
Z(κV−B)≤4εV+4D−RB+4ηL(1−ε).
We also know V≤h/4+ηL+D. Combining these two inequalities cancels the light-mass term in the ε tail:
c₀ < ε(h+4D)/Z + (4ηL+4D−RB)/Z.             (★)
The degree-square bound gives 4D−RB≤2n/R, by maximizing 4D−2RD²/n. This is one of two competing budgets in the final test.

## 2. Exact finite group improvement with cross-endpoint wedges

Consider a light selected edge uv of weight w, and the assigned discarded edges incident with its endpoints. At that moment let M be the number of other vertices still available. Write a_z,b_z∈[0,w] for the two weights to each such vertex (zero if absent). Let S₁=Σa_z,S₂=Σb_z,S=S₁+S₂. The counted wedges within this group, including those sharing the *other* endpoint z, have weight

W_g = wS+(S₁²+S₂²−Σ(a_z²+b_z²))/2+Σ a_z b_z
    ≥ S²/4+wS−(1/2)Σ(a_z−b_z)²
    ≥ S²/4+wS−(w/2)min(S,2Mw−S).

The last inequality follows from |a−b|≤w and |a−b|≤min(a+b,2w−a−b). These groups contain disjoint discarded edges, and no listed wedge is counted between two groups. This is strictly stronger than the archived S²/4-only light-group charge. For example it implies W_g≥(M+2)S²/(4M) for M>0 by treating S/w≤M and ≥M separately; M=0 has S=0.

The new sidecar is the descending order of selected weights. At the first light edge all h heavy pairs have left, so at the jth light edge (j=0,…,L−1) we may take M=n−2h−2j−2 (zero-fill missing incident weights). Normalize x=w/η∈[0,1], y=S/η∈[0,2Mx]. The deficit of that group against the charge ηS is bounded above by η² times

F_M(x,y)=
  y−y²/4−xy/2,                         0≤y≤Mx;
  y−y²/4−3xy/2+Mx²,                    Mx≤y≤2Mx.

This follows directly from the preceding inequality. The light x values are nonincreasing in their actual greedy order.

## 3. A rational, certified upper bound for the ordered light deficit

For each integer M and bin [l/J,(l+1)/J], J=512, maximize F_M exactly on the corresponding two polygons. In the first branch F is decreasing in x for fixed y. In the second it is convex in x for fixed y. Hence the maximum lies on a vertical bin boundary or the lines y=Mx and y=2Mx (the y=0 boundary gives0). On a vertical boundary the optimum y is clipped 2−x or 2−3x to the appropriate interval. On the diagonal lines the optima x are respectively 2/(M+2) and 1/(M+2), clipped to the bin. All candidates are exact rational numbers. Round each maximum **up** to the next multiple of 2^(-40). M=0 contributes0.

Let U(M,l) denote this rounded upper bound in units of 2^(-40). For parity ε₀=n mod2 and integer t≥1, define integer DP
D₀(l)=0,
D_t(l)=max_{0≤j≤l}[U(2t+ε₀−2,j)+D_(t−1)(j)].
The leftmost group (available exterior degree 2t+ε₀−2) must use a bin at most l, and later groups have nonincreasing bin indices. Thus
P_Z=D_Z(J−1)·2^(-40)
is an upper bound on the sum of normalized light group deficits. If L<Z, pad by dummy zero-weight/zero-mass groups at the end; this respects nonincreasing x and can only increase the upper bound. Choosing bins rather than exact continuous variables only relaxes the problem. Inherited heavy groups give W_g≥ηS. Consequently
B≥ηD−η² P_Z,
and at η=4/R,
4D−RB≤(16/R)P_Z.

Putting this into (★), and using both this bound and the degree-square bound as alternatives, gives the single exact necessary inequality for a counterexample with L≥1:

c₀ < (3/4)^h (h+8n/R)/Z
        + min{ (16/R)(1+P_Z/Z), 16/R+2n/(RZ) }.           (†)

It is important that the two upper bounds are MINIMIZED, not added, and that the ε light-mass correction cancels before charging the remaining discarded variance. Both changes retain the same physical budget. The proof of (†) is uniform over all real edge weights.

## 4. Exact rational certificate and all-order conclusion

The [replay](s138-stability-n238-replay.js) computes the bank using rational boundary maxima, rounded upwards with a common integer scale. Every DP addition is exact (at most137 groups times 2^40, below the safe 2^53 integer range); the final comparisons use BigInt rational arithmetic. Across n=236 and n=238,…,275 it checks every integer Z=1,…,R−h₀ and finds the right side of (†) **strictly less** than c₀ in all 4,431 cases. Minimum rational slack occurs at n236,R118,Z35,h83:
13407801451819290591442774399379910411016828423694949/120720035243532581043624367182364977423580028049817600000
(about 0.000111065254, displayed only; the numerator is positive). This is an exhaustive finite check of the analytic scalar parameter bank, not an enumeration of weighted tournaments and not floating optimization.

Therefore L≥1 is impossible at each of those n. As discussed at the first step, L=0 implies D=B=0; the inherited matching-support theorem and H=1 scalar equality theorem now conclude κ-optimality and the exact fair-pair locus. The published n≥276 theorem covers every larger order. Combining both proves the asserted n=236 and all n≥238 range. The intermediate degree-group bound alone yields n=242 and all n≥244, but the descending-weight DP is needed here to reach238 and236. The boxed coefficient test does not yet pass at237; no assertion of failure of the mathematical conjecture at that or any smaller order is made.

## 5. Archive bridges

The source multistar coefficient charges each physical uncertain pair after a specific rounding order; we likewise retain the ordered greedy mark instead of treating each light group independently. The source Pfaffian coefficient hostile demonstrates why a missing complementary square cannot be discarded termwise; the present improvement is a genuine cross-endpoint wedge, not that false claim. The actual-context zero-balance chambers distinguish thin and thick regimes, just as the shared group and degree budgets in (†) are alternative valid constraints, not independently spendable. S137's restricted pair-block calculation is now explicitly credited to the stronger archived S138 theorem. This is progress on the exact stability coefficient, independent of the still-open full H-spectrum and absolute-shtuka existence.

## Subsequent archived source credit
S139's reviewed final checkpoint already reaches all n≥48 using the stronger tensor matching product. Thus this n238 proof is an independent improvement of the older n276 route under its weaker ingredients, not the best archived global range. The ordered light-weight DP is retained as a new ingredient; combining it with S139's product reserve below reaches orders36 and ≥38.
