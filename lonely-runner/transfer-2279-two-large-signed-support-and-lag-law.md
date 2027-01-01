# Transfer 2279: exact two-large signed support law and sharp fixed-lag counterexamples to residue/character-only decay

Source [codex June19 S22, HYP-2630/T878 and HYP-2631/T879](https://github.com/eliottcassidy2000/math/commit/2c0803494c57a4a748a3074a35d6d1b6db1f6a33), actual [Euler-copy tail script](https://github.com/eliottcassidy2000/math/blob/2c0803494c57a4a748a3074a35d6d1b6db1f6a33/04-computation/lrc14_euler_copy_coimage_tail_codex_s22.py), [HYP-2630](https://github.com/eliottcassidy2000/math/blob/2c0803494c57a4a748a3074a35d6d1b6db1f6a33/05-knowledge/hypotheses/HYP-2630-lrc14-euler-copy-coimage-tail-profile.md), [HYP-2631](https://github.com/eliottcassidy2000/math/blob/2c0803494c57a4a748a3074a35d6d1b6db1f6a33/05-knowledge/hypotheses/HYP-2631-lrc14-exact-period-ap-drop-repair.md), and [reflection](https://github.com/eliottcassidy2000/math/blob/2c0803494c57a4a748a3074a35d6d1b6db1f6a33/07-reflections/lrc14-euler-copy-coimage-tail-codex-s22.md) read. The structural outsider budgets and all-height one-large address saturation were already independently established in [transfer 2276](https://github.com/eliottcassidy2000/each-problem/commit/f4bfd7e9943f21b0316a2cf90bdebc0526e26443), and all AP-drop exact-period intervals in [transfer 2278](https://github.com/eliottcassidy2000/each-problem/commit/638d6497678a1774e5c7371f40f1bf6f348748a6) (S22 itself correctly records that 315 hits both radical-blind drops). We now address the source's *physical two-large signed-support target* by exact integration and obtain a sharp two-scale separation in a resonant family. It exposes a failure of decay solely from large physical height even with residue, copy multiplicity and quadratic character fixed.

## 1. Exact finite integrand for named support

Use q sectors, anchor0, ambient d positive offsets, named support J of size s≤d. For T⊂{1,...,q−1}, set μ_T=1−|T|/q and
    g_T(x)=|T|/q−1_{floor(qx) mod q in T}.
From inclusion-exclusion for all sectors hit, and the Boolean conditional-expectation decomposition of [transfer 2268](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889), the total signed contribution of this exact named support is
    C_J = ∫_0^1 Σ_T (−1)^|T| μ_T^(d−s) ∏_{i∈J} g_T(e_i t) dt.
Indeed in each conditional term omitted coordinates contribute μ_T, and alternating over subsets of J replaces each included indicator by that indicator minus μ_T. This is rational staircase integration, not a truncated reciprocal sum. It keeps the actual ambient zero-padding power.

Fix a set E of s−2 positive bounded core offsets and two large offsets M,M+δ, δ a fixed positive integer, both distinct from E. Put h=d−s and define the two-clock function
    F_δ(t,y)=Σ_T (−1)^|T| μ_T^h [∏_{e∈E}g_T(e t)] g_T(y) g_T(y+δt).
Then C at actual M is ∫F_δ(t,{Mt})dt. Define R_T(z)=∫_0^1 g_T(y)g_T(y+z)dy, the circular autocorrelation. Its Haar-intercept average gives
    L_δ=∫_0^1 Σ_T (−1)^|T| μ_T^h [∏_{e∈E}g_T(e t)] R_T(δt)dt.

R_T is an even continuous piecewise-affine periodic function with zero mean. If G_T(r)=|T|−q1_{r∈T}, define K_T(j)=Σ_r G_T(r)G_T(r+j mod q). For z=(j+u)/q with 0≤u≤1,
    R_T(z)=[(1−u) K_T(j)+u K_T(j+1)]/q³.
This follows by overlapping equal-width sector intervals over the uniform y. It gives an exact rational midpoint rule for L_δ, partitioning t at h/(q e) for e∈E∪{δ}.

## 2. Exact wall law at every M, not just convergence

On every open slab I=(a,b) in this partition the order of the 2q vertical walls y=j/q and y=j/q−δt (mod1) is fixed. The core labels are also fixed. Let Δ_(e,j)(I) be the signed jump in F across wall y=j/q−e t for e=0 or δ and j=0,...,q−1, in the direction of increasing y, with circular seam included. These jumps are constant on each slab. Their sum is zero because F is periodic.

The centered vertical step function is exactly
    F_δ(t,y)−∫F_δ(t,u)du = −Σ_(e,j) Δ_(e,j)(I) ({y+e t−j/q}−1/2).
The two sides have the same jumps and zero vertical mean. Substitute y=Mt, use the continuous periodic Bernoulli polynomial B2(x)=x²−x+1/6 on [0,1], and integrate each slab. We obtain the exact physical formula
    C(M,δ)=L_δ − Σ_(I,e,j) Δ_(e,j)(I)
       [B2({(M+e)b−j/q})−B2({(M+e)a−j/q})]/[2(M+e)].
This is a two-large extension of the earlier all-height one-stranger primitive and [translation wall law](https://github.com/eliottcassidy2000/each-problem/commit/4a6e1649085ca8c907ce0d8d0b7ba4f1fedc8425). Unlike the translated all-coordinates case, fixed core labels may jump at t boundaries, and the first-order term need not cancel.

Taking J_δ=Σ |Δ|, the range of B2 is1/4, so
    |C(M,δ)−L_δ| ≤ J_δ/(8M).
This proves convergence along all positive M→∞ at fixed lag, with no assumption of dissociation or relation height. With D=q·lcm(E∪{δ}), coefficients in the two fractions are periodic in M mod D. In particular C is exactly L_δ+A(M mod D)/M+B(M mod D)/(M+δ), giving a finite exact all-height description on each residue branch.

## 3. A second exact lag-transfer law, and a genuine two-parameter decoupling regime

Write Q_T(z)=∫_0^z R_T(u)du. Because R_T is periodic, even and mean-zero, Q_T is periodic and odd. Let D0=q·lcm(E), and divide the t circle into the core sector cells I=(a,b). On each cell the weight w_(T,I)=(−1)^|T|μ_T^h∏_{e∈E}g_T(e t) is constant. Therefore
    δ L_δ = Σ_(I,T) w_(T,I)[Q_T({δ b})−Q_T({δ a})].
Consequently the numerator δ L_δ is *exactly periodic in integer δ modulo D0 and odd under δ→D0−δ*. In particular L_δ=0 whenever δ≡0 mod D0 or, when D0 is even, δ≡D0/2 mod D0. One need not enumerate unbounded lags: for every fixed congruence restriction preserved by D0, the signed numerator is fixed inside its congruence class and its magnitude decreases as 1/δ. This is the missing lag register, separate from the source's prime-7, Euler-copy and character coordinates.

A simple quantitative version yields one unconditional decay regime. Put W_h=Σ_T μ_T^h and A_E=Σ_{e∈E} e. By Cauchy, |R_T|≤∫g_T²≤1/4. Since the mean is0, osc(Q_T)≤∫(R_T)_+≤1/8. The core has at most q A_E cells, so |L_δ|≤q A_E W_h/(8δ). At each vertical wall |Δ|≤W_h, because only one factor of the product jumps by at most1, with all other factors bounded by1. The number of slabs is at most q(A_E+δ), with 2q walls per slab. Thus J_δ≤2q² W_h(A_E+δ), and
    |C(M,δ)| ≤ q A_E W_h/(8δ) + q² W_h(A_E+δ)/(4M).
This proves C→0 uniformly for the specified fixed core whenever δ→∞ but δ=o(M), with e.g. O(M^−1/2) when δ is comparable to √M. It does NOT prove decay for fixed δ, or for arbitrary δ of order M (which can have other small rational resonances).

## 4. Fixed repeated-residue packet: all five genuine nonzero limits

Set q=7,d=9,s=6,h=3. Choose a=2,3,4,5,6 and E={1,8,a,a+7}; take M≥15, M≡1 mod7 and δ=7. Both outsiders exceed the archived core ceiling13. Every such support has exactly the repeated four-plus-two residues (1,1,1,1,a,a), with the same two-large demand derived earlier. The five exact Haar-intercept limits are all positive:

|a|χ(a)|L_7|approx.|
|---:|---:|---|---:|
|2|+1|4960523/8538493824|.000580960|
|3|−1|505649/847072800|.000596937|
|4|+1|7580785/12755033984|.000594337|
|5|−1|1003297/1694145600|.000592214|
|6|−1|4621507/17814882176|.000259418|

The named physical limit ranking is NOT the unweighted linear coimage character ranking: a3 (nonresidue) exceeds both a2 and a4, and a2/a4 differ despite identical residue-class coefficient vectors. The five limits alone refute an O(min outsider^−ε) decay claim valid for every genuine two-large repeated-residue support. They are not counterexamples to the desired absolute finite bounds or to Lonely Runner.

We also certify the exact largest absolute signed support contribution among M>13, M≡1 mod7 at the fixed lag7, for each of these five actual small cores. The exact wall formula evaluates every needed M; once |L_7|+J/(8M) is strictly below the incumbent magnitude, all remaining heights are excluded.

|a|unique maximizing M|max absolute C|first excluded M|tested M|
|---:|---:|---|---:|---:|
|2|15|1984291/543538380|1114|157|
|3|15|710023/217415352|1331|188|
|4|22|5011841/2101681736|2010|285|
|5|15|995151/362358920|1751|248|
|6|15|13942961/4710665960|1534|217|

All listed maxima have positive sign. In integer units q^d, the J numerators for the rows are1101661120,1144829728,1158275328,1215196864,1332692200. Direct rational staircase (no Bernoulli formula) gives the exact same support values at M=15,22,29,71,141,701 for all five cores (30 checks). The cutoff proof is monotone in M and requires no assumption about the sign of untested wall corrections. These are full fixed-lag rays, not the entire two-outsider universe.

## 5. Even a FIXED core, mark, residue class and character can change sign

For a2 take E={1,2,8,9}, D0=504. Keep M≡1 mod7 and δ a positive multiple of7. Thus all these rays have the same full six-residue multiset, same geometric outsider budget, same Euler-copy capacity and character signature. Their limiting physical signed contributions differ:

|δ|L_δ|
|---:|---|
|7|4960523/8538493824|
|14|−2678521/4269246912|
|21|6677/26353376|
|28|36419/266827932|
|497|−4960523/606233061504|
|504|0|
|511|4960523/623310049152|

The last three are exact consequences of the lag periodic numerator law and independently checked by rational affine integration. Thus not even the full character class, kept exactly as S22 suggests, determines the sign of the actual two-large limit. The marked lag and core-window correlations are essential.

There is a stronger full-mod210 collision, independently found and audited. For the SAME small core, L_42=9507/52706752. Choose M≡1 mod210 and the three lags1050,1470,2520. Both outsiders then have exact residue1 mod210, so the entire six-point residue multiset modulo210 is fixed and both outsider tracked prime masks are empty. Yet these lags are congruent to42,−42,0 modulo504, respectively, giving L_1050=9507/1317668800>0, L_1470=−9507/1844736320<0, and L_2520=0. Even preserving all four tracked prime residues, not only the prime-7 character, is insufficient.

For completeness, using the periodic numerator law we evaluated the ENTIRE positive-multiple-of-7 lag bank for each of the five fixed cores. For each residue take its least positive representative; the magnitude of its signed numerator is fixed and dividing by a larger lag only decreases it. The exact minimum among all δ>0 divisible by7 occurs uniquely at δ14 for every core. The maximum occurs at δ7 for the first four cores and δ77 for a6:

|a|D0|reps|minimum L_δ at14|maximum lag|max L_δ|
|---:|---:|---:|---|---:|---|
|2|504|72|−2678521/4269246912|7|4960523/8538493824|
|3|840|120|−5678879/11859019200|7|505649/847072800|
|4|616|88|−2417017/6377516992|7|7580785/12755033984|
|5|840|120|−8372033/11859019200|7|1003297/1694145600|
|6|2184|312|−21799777/40083484896|77|59630469/195963703936|

The only zero numerator classes are0 and D0/2 in each bank; all others split equally by sign. This is stronger than a fixed-lag sample, but again concerns the Haar limit for these five cores, not every possible physical support.

An exact primitive replay is inexpensive. With a core endpoint a/D0, put z=δa mod D0 and j=floor(qz/D0), r=qz mod D0. For the integer autocorrelation K_T above, the primitive of the scaled G_T autocorrelation, multiplied by 2 q² D0², equals
    D0² Σ_(0≤i<j)(K_T(i)+K_T(i+1)) + 2D0 r K_T(j) + r²(K_T(j+1)−K_T(j)).
Use the actual autocorrelation by also dividing by q² for G_T=qg_T. Multiply each primitive difference by the integer core products and (q−|T|)^h and the inclusion-exclusion sign; divide by the corresponding common q and D0 factors and by δ. All 712 representative lags are exact integer computations. The independent audit obtained all five original limits, all 712 lag rows and zero/sign counts by a separate primitive implementation, and reproduced all five unbounded M maxima, J values and cutoffs with exact vertical boundary arithmetic. Alternatively integrate affine R_T at core/lag cell midpoints (independent exact check).

## 6. One guardrail on Euler-copy packet uniformity

S22's q=14,210,1260 have v_7=1, so its 7-touch uniform unit counts are correct. For a general grid q with v_p(q)=α>1, a denominator d with v_p(d)=b>0 need not contribute unit numerators modulo p: when b<α, the numerator (q/d)u is divisible by p. Only the top p-exponent b=α gives unit numerators, uniformly (φ(d)/(p−1) in each nonzero residue). Thus the entire full tracked mask, with other-prime copy product W, has (p^{α−1}−1)W zero numerators modulo p, and p^{α−1}W per nonzero residue. For q=p² and the p-touch mask, p−1 of the copies have zero numerator modulo p; each unit residue has p copies. This is a refinement of exact-period copy weights, not a contradiction of the actual S22 cases. It parallels the marked quotient ambiguity in transfer2278.

Connections: [exact support Möbius compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889), [all-height one-large law](https://github.com/eliottcassidy2000/each-problem/commit/82ddf19bbb780e46dc80acc5ac1e7210a3dcadd9), [complete geometric outsider budget and all-dimension character split](https://github.com/eliottcassidy2000/each-problem/commit/f4bfd7e9943f21b0316a2cf90bdebc0526e26443), [exact marked period transport](https://github.com/eliottcassidy2000/each-problem/commit/638d6497678a1774e5c7371f40f1bf6f348748a6). The next genuinely analytic target is a decomposition into near-rational fast pairs, their bounded-lag correlated limits, and a uniform control on the remaining dissociated regime; residue or totient capacity alone does not supply that. No unrestricted multi-large bound or LRC proof follows.
