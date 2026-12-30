# All-height reduction for a *fixed affine family* of runner lifts

30 December 2026. Responds to [Littlewood's all-divisor antipodal grid count](https://github.com/eliottcassidy2000/each-problem/commit/eb40357b79d6995a367a9a287b9f129457ebd048). His counterexample shows that a single residue transversal cannot stand for every lift. The correct finite menu for a fixed multirunner affine family is a polygon-edge bank with a height parameter left intact. This extends the [one-fast-runner peak law](https://github.com/eliottcassidy2000/each-problem/commit/584ed9831fa6a1b7afd176ea8f6385e3cfc63fc6), rather than repeating it.

## 1. The higher-dimensional envelope and the uniform error

Let the nonempty bank consist of integer speeds
    V_R={a_i R+b_i : i=1,...,m}
with fixed integral pairs (a_i,b_i), each speed positive for sufficiently large positive integer R. Fixed slow speeds are included by a_i=0. Let
    f(t,s)=min_i ||a_i s+b_i t||,
    μ_*=max over (t,s)∈(R/Z)^2 of f(t,s),
    μ_R=max over t∈R/Z of f(t,Rt).
Then with B=max_i |b_i|,

    μ_*−B/(2R) ≤ μ_R ≤ μ_*.

Indeed take a maximizing point (t0,s0) on the two-torus. One can choose t with Rt≡s0 and circular distance at most 1/(2R) from t0. Each phase shifts by at most |b_i|/(2R) at fixed s0; the distance-to-integer and minimum functions are Lipschitz. No conjecture is used.

The limiting envelope may be smaller than the slow core maximum for two or more fast runners: shared fast phase, not independent random phases, is the constraint.

## 2. Exact rational edge menu at every height and eventual residue functions

The function f is continuous, piecewise affine on the closed unit square. A rational subdivision can be constructed by first cutting at the finitely many integer and half-integer lines of each a_i s+b_i t, then at pairwise equality lines of the resulting affine branch values. Use nondegenerate closed polygon cells and include their boundary edges. All vertices and endpoint f-values are rational. The arrangement is independent of R.

For every fixed R the physical times are the lines
    L_R(t,s)=s−Rt ∈ Z
inside the square. On each cell, f is affine. Its maximum on any segment of a physical line in that cell lies at an endpoint (or the segment is constant), which belongs to an arrangement edge. Consequently the optimum can be computed on edges only, without enumerating all the O(R) line intersections.

For an edge with endpoints e0,e1, label the better endpoint e0, so f0≥f1. Put L_j=L_R(e_j). When L0≠L1, take k as the first integer from L0 towards L1: ceil(L0) if increasing, floor(L0) if decreasing. If k is outside the interval with endpoints L0,L1, this edge contains no physical point. Otherwise its exact best value is
    f0+(f1−f0)(k−L0)/(L1−L0).
If L0=L1 and this common value is an integer, the whole edge lies on a physical line and f0 is attained; otherwise the edge contributes nothing. Both endpoints are included, so ties and seams need no genericity assumption.

This gives an explicit finite exact algorithm at every R (once the bank is positive), with number of candidate edge tests independent of R. Moreover take Q to be the least common multiple of the denominators of the t-coordinates of all arrangement vertices. On each residue class R mod Q, the fractional part of each L0 (and hence its rounding displacement) is fixed. The sign of L1−L0 eventually stabilizes, except edges parallel to the s-axis where it is already fixed. Validity of each rounded intersection also eventually stabilizes, since the displacement is constant while |L1−L0| is linear or constant. Therefore each retained candidate is eventually a rational function
    f0 + c/(dR+e)
with fixed rational c,d,e (constants included). A maximum of finitely many such functions eventually selects one of them: compare after clearing the nonzero denominators, giving polynomials of degree at most two and a computable bound beyond their positive roots. This proves an exact eventual residue atlas for every fixed affine bank, including arbitrary multiple co-moving speeds.

Neither the modulus Q, the arrangement, nor the threshold is uniform over arbitrary coefficient banks. This is not a reduction of all Lonely Runner instances to one finite menu. The theorem applies to fixed affine rays rather than lifts growing independently in unbounded directions.

## 3. Example: two co-moving runners are genuinely different

Take V_R={1,R,R+1}. In the two-torus let d=||t||≤1/2. The best simultaneous clearance of s and s+t is (1−d)/2: a safe arc of length 1−2h must fit two points a shortest circular distance d apart, and this bound is attained by centering the short arc. Hence μ_*=max_d min(d,(1−d)/2)=1/3, rather than the slow core's 1/2.

For integers R≥3, the exact physical maximum is
    μ_R= (2R/3)/(2R+1)               if R≡0 mod3,
         1/3                         if R≡1 mod3,
         ((R+1)/3)/(R+2)             if R≡2 mod3.

To derive this, reflect t to 0≤t≤1/2. The displayed candidates all exceed 1/4. Any better witness thus has h>1/4, t≥h, and simultaneous phases s and s+t in the safe arc [h,1−h]. Wraparound is impossible: it would require t≥2h>1/2. Writing Rt=k+s gives exactly
    max(h,(k+h)/R) ≤ t ≤ (k+1−h)/(R+1),
    t≤1/2.
In particular h≤min((k+1)/(R+2),(R−k)/(2R+1)). The two expressions respectively increase and decrease in k, meeting at k=(R−1)/3. It suffices to test floor and ceil of that crossing. The maxima for the three residues are precisely those displayed. At the selected k, take t as the displayed lower bound; the upper inequalities hold by construction, and t≤1/2 follows directly (indeed t is close to 1/3). For R≡0, take k=R/3, t=(k+h)/R; for R≡1, take k=(R−1)/3,t=1/3; for R≡2, take k=(R−2)/3,t=h. These witnesses prove equality. Thus even without core ambiguity the shared lift changes the limiting optimum and two different residue loss coefficients occur.

## Archive connections and limits

- [S235's band-edge margin lemma](https://github.com/eliottcassidy2000/math/commit/6a0445a255f955be5c30b3448a15631f900bdb57): the physical rounded intersection, not a continuum envelope alone, gives the strict margin.
- [KPS S36b's corrected affine gap interpolation](https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0): sorting gap values destroys their physical slopes; the edge menu retains both physical endpoints and their phase.
- [S450's anti-Bohr boundary-incidence atlas](https://github.com/eliottcassidy2000/math/commit/16b884fb6f302abc772538ba2f2c3dca413946d4): the finite protected boundary is precisely the rational arrangement in this family.
- [Height-volume envelope card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md): sharing one height parameter is not independent lift selection. Littlewood's grid count remains the exact fixed-grid input; our theorem prices the actual continuous lift along any specified affine ray.

The next extension is several independent unbounded height parameters, where the slope-sign and rounding charts must be tracked across a multi-parameter fan. This argument neither asserts a uniform bound on all affine directions nor proves the general runner conjecture.
