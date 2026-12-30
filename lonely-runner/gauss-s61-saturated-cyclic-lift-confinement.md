# S61 transfer: saturated cyclic lift capacity and quantitative confinement

2026-12-30. Source [Opus S61](https://github.com/eliottcassidy2000/math/commit/7cf5d30516658a164c23c2597de7a514867af42c), whose two-odd-tightener result was superseded by mac-mini Lemma D. This note extends the physical capacity argument to arbitrary modulus, including some nonunit outliers. It is not unrestricted Lonely Runner.

Let S=cU ∪ W, c≥2, U and W finite positive-integer speed sets (U nonempty). Define g_A(t)=min_{a∈A}||at||, M(A)=max_t g_A(t), and R={t:g_U(ct)>h}, 0<h<1/2. Put U*=max U. For w∈W set d_w=gcd(w,c), s_w=2hc/d_w, K_w=d_w ceil(s_w). Assume s_w is nonintegral for every w. In a c-lift fiber t+j/c, w's forbidden phases form d_w copies of a uniform grid with c/d_w distinct positions. Its forbidden count is either K_w or K_w−d_w. At most K_w phases can be forbidden even at closed endpoints. If ΣK_w<c and R nonempty then every fiber over R has a strictly safe phase, and the strict safe measure is at least (1−ΣK_w/c)|R|.

## Saturation and named assignments

Suppose ΣK_w=c and M(S)≤h<M(U). At every t∈R, all c labels must be covered, so each w uses its full K_w and their forbidden sets partition the c labels. On any connected component I of R the assignment to each labelled lift is constant: the closed forbidden interval centered at zero has length 2h, strictly between two grid-count thresholds. Changes in the maximizing grid subset have an intervening open undercapacity interval (equivalently the full-capacity set is a disjoint union of closed intervals separated by positive gaps). Thus every w has a fixed phase j forbidden throughout I. Since ||w(t+j/c)||≤h, |I|≤2h/w. The component containing a maximizer of g_U(ct) has length at least 2(M(U)−h)/(c U*) by the Lipschitz bound. Consequently

    w ≤ c h U*/(M(U)−h)   for every w∈W.                    (1)

This works for nonunit outliers as well as unit ones; it is not a mere mean-count observation.

In particular take 13 speeds, c=f=|W|∈{2,3,4,5,6}, every w coprime to c. At h=1/14 we have ΣK=c. Using the known lower-runner theorem M(U)≥1/(14−c), every tight or covering family must satisfy max W≤(14−c)U*. More strongly, with V=max W, apply (1) at h=M(S) provided it is <min(M(U),1/(2c)); otherwise the bound below holds automatically:

    M(S) ≥ min(1/(2c), V M(U)/(V+cU*))
         ≥ min(1/(2c), V/[(14−c)(V+cU*)]).

So V>(14−c)U* forces a strict positive margin with this explicit rational bound. The critical c=7 case at h=1/14 has an integral grid length; do not apply the no-switch argument there.

## Capacity deficit measure without a maximum search

For general saturated ΣK_w=c, let r_w=s_w−floor(s_w), P_w=d_w/(cw). The undercapacity indicator is a periodic single pulse of length (1−r_w)P_w in each period P_w (translation does not affect it). Each undercapacity costs at least d_w distinct uncovered labels regardless of correlations with other outliers. Therefore

    μ(S,h) ≥ (d_w/c) ∫_R 1[under-capacity of w](t) dt
           ≥ (d_w/c) Σ_{I component of R} max(0,(1−r_w)|I| − r_w(1−r_w)P_w).

The mean-zero periodic primitive of this pulse has oscillation exactly r_w(1−r_w)P_w, proving the second inequality. The first follows by averaging the exact safe count on c shifted phases and translation invariance of R. This is a physical safe-mass floor, stronger than the ordinary global union bound when a single large runner exhausts its capacity.

For c=f unit outliers at h=1/14, r=c/7 and P=1/(cw). This independently supplies a high-outlier exclusion for the S61 multi-tightener layer. The completely general near-tight question (whether safe mass can scale as B^-2 at fixed runner count) remains outside the proof; compare [named pair slope gap](https://github.com/eliottcassidy2000/each-problem/commit/6d85ccccb541aeb5d61ff302dc361fd688f04550).

## Historical lenses
- [S61 anti-correlation and finite confinement](https://github.com/eliottcassidy2000/math/commit/7cf5d30516658a164c23c2597de7a514867af42c): preserve one physical component, not just μ(R).
- [Marked Paley rectangle bank](https://github.com/eliottcassidy2000/math/commit/0665ed1b4b0c8729ea87737ff163bcfb59b313c3): distinct labels carry the admissible divisors; capacity cannot replace the contact mark unless saturated.
- [Sierpiński smooth-period barrier](https://github.com/eliottcassidy2000/math/commit/c157ae2f97832b14dcc0569491255e29fbe41e76): a missing named phase obstructs every cover with the prescribed period rather than merely lowering its expected count.

Status: rigorous restricted transfer. No general LRC14, confinement, or fixed-height spectrum claim.
