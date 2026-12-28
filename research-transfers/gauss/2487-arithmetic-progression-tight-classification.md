# Transfer 2487 — exact arithmetic-progression tight classification

Source https://github.com/eliottcassidy2000/math/commit/e4ad39445968046133630f78d8fef5346c534883 (mac-mini S39). The archive's all-sets exact-coverage uniqueness is not established (the accepted GW example already shows the tight locus extends beyond consecutive multiples). Restricting to literal arithmetic progressions gives a complete classification with an explicit lower measure for every nontrivial step.

Let n≥3, S={a,a+d,...,a+(n−1)d}, a,d positive. Divide by gcd(a,d), which preserves clearance and safe measure by ordinary circle dilation. In the primitive case, threshold h=1/(n+1), there is zero safe measure iff (a,d)=(1,1).

If d=1, t=1/(2a+n−1) places all phases symmetrically about 1/2, with minimum a/(2a+n−1). For a>1 this exceeds h because (a−1)(n−1)>0. For a=1 the usual pigeonhole argument on 0,t,...,nt gives M=h and equality only at reduced unit phases of denominator n+1, hence zero safe measure. If d≥2 choose j such that aj≡floor(d/2) mod d. At t=j/d all speeds have the same phase and clearance floor(d/2)/d≥1/3>h. Each strict point gives a positive interval by continuity. Thus only consecutive multiples are measure-zero *within APs*, without any claim outside this family.

Quantitative reservoir for primitive d≥2: set V=a+(n−1)d. At each grid point t=j/d the margin equals ||aj/d||−h. Lipschitz continuity gives a safe collar of radius (||aj/d||−h)_+/V. These collars do not overlap in positive measure since each radius≤1/(2V)≤1/(2d). As a permutes residues mod d,
  meas safe ≥ (2/V) Σ_(j=0)^(d−1) (||j/d||−h)_+.
For instance d=2 gives ≥(1−2h)/V. The sum may be evaluated exactly by an arithmetic progression: with k=floor(dh)+1 and r=floor((d−1)/2), take 2 Σ_{j=k}^r (j/d−h) and additionally (1/2−h) if d even. At high step it equals d(1/2−h)^2+O(1), by elementary Riemann sums for the Lipschitz tent. For d=1,a>1 the explicit single witness above gives measure at least 2[a/(2a+n−1)−h]/V. These are constructive bounds for one family, not a uniform bound over arbitrary sets or a claim of equality in the lower measure estimate.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/4a18022b6d72dd2adaf70a93c335b1ffac9aa4bc — bounded-search artifact: tightness claims must quantify the correct family
- https://github.com/eliottcassidy2000/math/commit/4485a79f50ab5b875e6788a5f6fa87f544ce45e1 — rational-point margin certificate: a physical strict phase builds a real collar
- https://github.com/eliottcassidy2000/math/commit/97b5c20d5e07311b2e5c23fec42e5f249f325943 — GW trichotomy: non-AP tightness cannot be removed by AP classification
