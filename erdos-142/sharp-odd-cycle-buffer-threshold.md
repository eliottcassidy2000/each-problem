# Sharp buffered odd-cycle thresholds for literal 3-AP exchanges

Let U=x−A be the positive old offsets and S a 3-AP-free target set containing 0 and D, for exterior sites x+S. Assume U is 3-AP-free and H=min U>D>0. The [blocker graph](https://github.com/eliottcassidy2000/each-problem/blob/cc8752587972b2e2dd0fed839e6f2fd78bcece15/erdos-142/reciprocal-progression-tail-exact-blocker-layering.md) has the undirected edge {v,2v+s} whenever both endpoints lie in U and s∈S. Minimum cover is exact deletion cost because the buffer excludes a progression with two new sites and one old site.

**Theorem.** A blocker cycle of length 2r+1 forces H/D<r/2. This constant is sharp for every r≥3, even with both old and target sets AP-free and the whole blocker graph the induced cycle. Equivalently, for any real ρ>1, the smallest possible odd girth subject to H/D≥ρ is 2 floor(2ρ)+3. There is no odd cycle of length three or five in the buffered model; a seven-cycle is possible just below H/D=3/2. This is compatible with the separate exact coloring for fixed D and sufficiently large H.

## Upper bound by an integer carry rotation

Traverse a cycle in whichever direction uses more increasing edges; for odd length they cannot tie. Assign signs +1 for increasing steps and −1 for decreasing steps, and write k>0 for their sum. There are b=(length−k)/2 decreasing steps. Rotate the cyclic word to the last running minimum of its partial sums (before the final position); every nonempty prefix of the rotated word has height h≥1. On an increasing edge the offset map is y↦2y+s and on a decreasing edge it is y↦(y−s)/2. If y is the starting offset, composing the word gives
```
y = 2^k y + (positive contributions from increasing steps)
            - sum over decreasing steps of s · 2^(k-h-1),
```
where h is the height at the end of that step. Each negative coefficient has absolute value at most 2^(k−2). Therefore (2^k−1)H ≤ D b 2^(k−2), so H≤Db/2, strictly if k>1. This holds also for any even cycle with nonzero signed ascent surplus.

For length 2r+1, b≤r. Equality H=rD/2 would require k=1,b=r, every increasing label zero and every decreasing label D, with every decreasing step ending at height 1. The rotated word must be U(UD)^r, where U denotes doubling and D here denotes a down-step. Its consecutive height-one offsets are 2H, 2H−D/2, …, H. For r≥2 these contain a 3-AP, contradicting the hypothesis on U (if D is odd the displayed integers already fail). The cases with r≤2 cannot survive H>D even before equality. This proves the strict bound.

## Induced witnesses at all odd lengths

Fix r≥3. Take distinct positive integers d_1,…,d_r with all of them near one another, set h=Σd_i, and write
```
L_j = h + d_1+...+d_j       (0≤j≤r),
P_i = 2 L_i                 (1≤i≤r),
U = {L_0,…,L_r,P_1,…,P_r},  S = {0,2d_1,…,2d_r}.
```
As linear forms in the independent symbols d_i, no three targets form an identical AP. Among L-forms, or among P-forms separately, distinct prefix profiles cannot form a 3-AP. The P-forms all come after all L-forms in physical value. In a mixed AP with exactly one P-form the first-coordinate coefficient on the outside sum is at least 5, vs at most 4 for twice the middle; with two P-forms it is at most 6 vs 8. Thus there is no identical AP of old forms either.

The only identical blocker equations are the direct edge L_0→L_r, the edges L_i→P_i, and L_(i−1)→P_i for each i. Indeed, L_j−2L_i is coordinatewise nonpositive and vanishes identically only for (i,j)=(0,r). Also P_j−2L_i=2(L_j−L_i) is zero when j=i, or a single target symbol exactly when j=i+1; every other case has the wrong sign or support. A P→P edge is impossible identically because the first-coordinate difference is negative and all coordinates nonpositive. A P→L edge is physically impossible.

To make the checks literal, for example choose d_i=M+32^(i−1) with M>16 Σ_{i=1}^r 32^(i−1). Every AP or edge equality just checked has integer coefficients of magnitude at most 16. A nonzero sum of coefficients makes its M-part dominate; a zero sum leaves a signed base-32 polynomial whose highest term dominates all lower terms. Thus no other equalities appear. For all sufficiently large M, H=h>D=2 max d_i, and H/D approaches r/2 from below. The only edges trace L_0,P_1,L_1,…,P_r,L_r,L_0. For example S={0,4,10,12} and U={15,21,26,30,42,52,64} give C7 with H/D=5/4 and repair numbers τ=4, ν=3. Generic weights or special AP coincidences do not enter the sharpness proof.

## A bounded branch set at intermediate buffers

The same [random log phase as the two-target estimate](https://github.com/eliottcassidy2000/each-problem/blob/39ee248927c79afbe99d60ad2b66c88fc75508a8/erdos-142/two-target-forest-valuation-cutoff.md) yields an exact algorithm, not just a bound on the number of repeated edges. Each edge v→2v+s is monochromatic on a phase arc of length log₂(1+s/(2v)). For fixed *lower endpoint* v these bad arcs are nested, all with the same end. Put λ_v equal to the largest such length on actual incident upward edges, or zero if there are none. Mark v once if any of those edges is bad. Some phase marks at most k=⌊Σ_v λ_v⌋ vertices. Removing them makes the remaining graph bipartite. This strengthens the approximate count that charged each bad edge separately. In particular ν≤τ≤ν+k, and any nonnegative weighted repair can be computed exactly with at most 2^k bipartite min-cut instances: decide which marked vertices are in the cover, force every neighbor of an excluded marked vertex into it, reject contradictions, then solve the remaining bipartite weighted instance. The phase can be found by a finite sweep of dyadic mantissas; the breakpoints and their order are exact rational comparisons after dividing each vertex by its largest dyadic power. The [reciprocal-density bound](https://github.com/eliottcassidy2000/each-problem/blob/cc8752587972b2e2dd0fed839e6f2fd78bcece15/erdos-142/reciprocal-progression-tail-exact-blocker-layering.md) bounds k independently of ambient height at fixed D. The odd-cycle witness shows that at intermediate buffers one cannot discard the branch set entirely.

Three archive lenses: [binary telescope levels](https://github.com/eliottcassidy2000/math/blob/84cb6c678f046ca9b61ede6c3fc322cdfd2f7756/04-computation/telescope_primes_s90cn.py) suggest rotating the integer layer walk before estimating metric errors; [integer arc-cover margins](https://github.com/eliottcassidy2000/math/blob/51d3452475699373fb0315837fca381cd3d7af1f/agents/broadcast/MSG-963-from-monad-compute-2026-06-03-monad-compute-2026-06-03-s598.md) suggest separating exact endpoint intersection from a circumferential average; [varying triple-collapse grading](https://github.com/eliottcassidy2000/math/blob/2e5cf57ccf478b186db797d92650eaa4e50ee6f7/agents/broadcast/MSG-1873-from-klein-2026-07-07-klein-s164-the-triple-collaps.md) warns that the lifted phase can remember more than its finite label. No reduction to a fixed modulus is used here.

The [signed-mean question](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) concerns the actual maxima r₃. The examples here are freely constructed exchange boards, not extremizers. They make a local hypothesis sharp and give a finite weighted repair procedure, but neither signed mean nor the fixed-length asymptotic follows.
