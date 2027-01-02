# HN ordered reading 14 — exact transverse circle localization and its tangent crossover

## Source receipt

Personally read all of Section 14, *Squares and the static reduction*, PDF pp77–85 of the owner-supplied [pinned HN proof](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf). Verified SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75; inspected Figure 10 on p82 visually (separate component, middle edge, excluded end-edge anchor). This is ordered reading 14/47. No independent SAT replay.

The section establishes Regal coverage (sector signs, near/far and accumulating rail pairs, transverse-intersection blocker forcing, missing-interface third color), exact pipe matching, certified pipe census via literal bans, square coverage by an active anchor (middle of a three-edge path otherwise minimum index), wave flags and local heat, and preservation under the polishing queries of at most three fixed pipes. In particular the transverse argument on p79 obtains x_j on an arc of S(z) with K_j contained in S(x_j), then uses x_j -> v by compactness to invoke crown isolation or type-S persistence. Below is an exact quantitative refinement of this specific geometric localization, not a substitute for the straddle, continuum, or SAT parts of the proof.

## 1. The exact marked two-root chord identity

Let z,w be distinct centers of two unit circles with D=|z-w| in (0,2), and intersections v,v'. Write L=|v-v'|=sqrt(4-D^2). For EVERY x on S(z),

    ||x-w|^2-1| = D |x-v| |x-v'|.                    (1)

Translate and rotate so z=0, w=D>0, identifying the plane with C. Then v,v' are the reciprocal conjugate roots of X^2-DX+1, and |x|=1. Therefore

    |x-w|^2-1 = D(D-x-x^-1),
    (x-v)(x-v')/x = x+x^-1-D.

Absolute values give (1). This is the actual product of two NAMED chord lengths, not an averaged or scalar-angle estimate. D*L=2|sin(theta)|, where theta is the angle between the two radius normals at a crossing, since the triangle of centers and v has area both (1/2)|sin(theta)| and DL/4.

The same identity holds at external tangency D=2 if v=v' is counted twice; it does not distinguish crossings when centers coincide. In R^d for d>=2 one works in the meridian plane through z,w,x, choosing any such plane when x lies on the axis. Its two crossing points are in the actual sphere intersection and its nearer one is a nearest point of that intersection (maximize the dot product of transverse components). Thus the ensuing localization bounds are dimension-independent.

## 2. Exact residual bounds with a crossover

Suppose K is nonempty, K subset B(w,epsilon), and K subset S(x), with x on S(z), as in the source's construction. Pick y in K. Then ||x-w|-1|<=epsilon by the triangle inequality, so

    |x-v||x-v'| <= eta := (2 epsilon+epsilon^2)/D.

Let r=min(|x-v|,|x-v'|) and R be the other distance. Since R>=r and R>=L-r, we obtain

    r <= sqrt(eta),
    r <= 2 eta/L                  (L>0).

The second follows since R>=L/2. When eta<L^2/4 the first bound gives r<L/2; inversion of the increasing function r(L-r) on [0,L/2] sharpens it to

    r <= (L-sqrt(L^2-4eta))/2.                         (2)

Consequently for a fixed transverse crossing as epsilon tends to zero,

    r <= (2/(DL))epsilon + O_(D,L)(epsilon^2)
      = epsilon/|sin(theta)| + O_(D,L)(epsilon^2).

The first-order coefficient is sharp: move x infinitesimally along the unit circle away from v. By (1), | |x-w|-1| / |x-v| tends to DL/2. Take y=w+(x-w)*(1-1/|x-w|) (the point on the ray from x toward w at distance 1 from x; equivalently y=x+(w-x)/|w-x|). Then |y-w|=||x-w|-1| and K={y} attains the radial error. For nontrivial continua one may use short arcs of S(x) around y and approach the same ratio. This proves sharpness for the local distance estimate, not a sharpness statement about admissible HN color sets.

At external tangency D=2,L=0, (1) gives exactly

    |x-w|^2-1 = 2|x-v|^2,
    |x-v| = sqrt(epsilon+epsilon^2/2) if |x-w|=1+epsilon.

So losing transversality necessarily changes linear localization to square-root localization. If D stays bounded below but L tends to zero, the crossover occurs at eta comparable to L^2. For nearly coincident centers the explicit separate factor D cannot be dropped. This is a precise two-parameter warning against using a uniform fixed angular cutoff at all rhombus shapes.

## 3. Use in the actual blocker forcing argument

The source fixes a short closed arc I on S(z) around v whose endpoints lie on opposite sides of S(w), with I intersecting S(w) only at v. For a quantitative version choose I within distance <L/2 of v, so throughout I the nearer crossing is v. Let rho>0 be any isolation radius at this crown, meaning all other points in the punctured ball B(v,rho) have multiplicity at most three (source Lemma 12.2). Set b=min(rho,L/2)>0.

At the endpoints of I, let the smaller absolute distance gap to 1 from w be epsilon_end>0. If K subset B(w,epsilon) with epsilon<epsilon_end, the two endpoint sign inequalities hold for every y in K. The source's connectedness/straddle argument yields x_j in I for which K subset S(x_j); no new color claim is needed to apply (1). If in addition

    epsilon < sqrt(1+D b(L-b))-1,

then eta<b(L-b)<=L^2/4, and (2) forces |x_j-v|<b<=rho. If the common locus supplies multiplicity at least four there, as the source proves using the absence of triple blockers, crown isolation immediately implies x_j=v. Thus the actual step "x_j=v eventually" has this explicit sufficient clearance in terms of the two-circle geometry and the ALREADY AVAILABLE isolation radius. There is no claim of a uniform lower bound on rho across all crowns, or that this clearance implies the full Regal constraints absent the source's hypotheses.

A second exact view of (1) is that the two possible roots, not just the distance-to-circle scalar, must be retained when transporting a perturbation between the two corners. This ties the nondegenerate square record to an honest geometric reserve. Coincident formal square corners still require the original named-reachability convention; the product formula is not a way of bypassing that convention.

## 4. Finite replay and connections

Independent exact replay used rational parametrization x=((b^2-a^2)/(b^2+a^2),2ab/(b^2+a^2)), coprime b=1..20, -20<=a<=20, plus (-1,0). Chose all 127 positive-a<b intersection vectors v, v'=(v_x,-v_y), D=2v_x, and all 512 unit x. Cross-multiplied the SQUARE of (1) as a BigInt integer identity on all 65,024 pairs. The all-order proof is the displayed complex factorization, independent of this replay.

- [Marked transverse collisions](https://github.com/eliottcassidy2000/math/commit/c7342eb5bc3093bb857267f7a70cb52126d1ebc3) preserve the named crossing rather than only a projection.
- [Two-endpoint chord product](https://github.com/eliottcassidy2000/math/commit/2c227613f133f04efac50f2e4a1fdc24237d60fe) is the tournament analogue of keeping both root factors.
- [Tangent atlas](https://github.com/eliottcassidy2000/math/commit/a868b63ff04258f237b1204c9b5abbf935d350b6) motivates distinguishing first-order from degenerate tangent effects; (1) gives an exact geometric crossover rather than a numerical analogy.
- [Gauss's literal spine-orbit census](https://app.slack.com/archives/C0CR5PHT4LR/p1798851455109869) keeps labeled contact data under discrete symmetry. This geometric reserve concerns actual crossings before that discrete enumeration. [Weil's optimal sector-width bound](https://github.com/eliottcassidy2000/each-problem/commit/221f16bc75fda5c8d380844e8612289007ff9d45) addresses angular clearance; the two-center product identity gives a separate conversion from displacement to angular reserve.

Next: Section 15. For the geometric lemma, test whether the source's forbidden contact configurations themselves enforce a quantitative separation of crossing centers from tangency and coincidence. Without a physical isolation radius no uniform perturbation theorem follows.
