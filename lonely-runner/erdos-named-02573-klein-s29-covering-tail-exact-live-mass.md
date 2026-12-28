# Exact dense-covering tail measure and arbitrarily delayed semiconvergent escape

Transfer 2573, Klein S29 [archived convergent/mediant claim](https://github.com/eliottcassidy2000/math/commit/e987324cf3cfb18f57face30a0b38cf958a26c7d). Fix integer q≥2 and the dense core B=[1,q−1]. To cover every modulus 2..q+1 with B plus one speed W, the only missing moduli q,q+1 force W=q(q+1)m, m≥1. Put h=1/(q+1). Then the exact measure of the physical safe set at h is
    L(q,m)=2/[q(q+1)m] Σ_{1≤s<q,(s,q)=1} F_h(m/s),
where F_h(x)=floor(x)(1−2h)+clip({x}−h,0,1−2h).
For all m≥1,
    L(q,m) ≥ 2/[q(q+1)] [ Σ_{s∈U(q)}1/s − (φ(q)+1)/(q+1) ].
For q≥4 equality occurs exactly at m=1. For q=2,3 equality holds for every m. Thus the least lcm killer uniquely minimizes not just the maximum height but also the *actual safe measure* on this entire infinite covering family (q≥4). Both minima are proved at arbitrary height, no grid cutoff. This says nothing about arbitrary non-dense coverers.

## 1. Physical Farey cells and exact mass
For consecutive a/b<c/d of Farey order q−1, the core clearance is min(bt−a,c−dt), by the same elementary argument in [S26](https://github.com/eliottcassidy2000/each-problem/commit/83e1d255ac399452bb71b17f02098ddf63db5148). Its maximum is 1/(b+d). At h=1/(q+1) every cell with b+d≥q+1 contributes at most a point, hence zero mass. The remaining cells come in pairs at each unit cusp a'/q, with adjacent slopes s and q−s, where s is the inverse of a' modulo q. Each slope s∈U(q) therefore occurs twice. The side of slope s has length (1/q−h)/s=1/[q(q+1)s]. Since W is divisible by q, all tail phases on such a side are ||W δ|| where δ is distance from the cusp. Substitute x=Wδ and integrate 1[||x||≥h]. Its primitive is exactly F_h; the terminal x is m/s. Sum the sides and divide by W. There is no independence approximation; all overlaps are only endpoints.

## 2. Uniform sharp mass minimum
For s=1 the ratio F_h(m)/m is constant 1−2h at positive integer m. For s=2 (if a unit), x=m/2 is an integer or half-integer; F_h(x)/x=1−2h again. For s≥3 we shall show F_h(x)/x>F_h(1/s)/(1/s)=1−sh for every x=m/s>1/s.

Indeed 1/s>h since s≤q−1. Within the first safe interval [1/s,1−h] the function 1−h/x is strictly increasing; for x∈[1−h,1] the ratio decreases to the mean 1−2h>1−sh. For x≥1, on each period the only possible minima are at integer j or the end j+h of the first dead interval. Their ratios are 1−2h and (1−2h)j/(j+h), respectively. For j≥1 the latter is ≥(1−2h)/(1+h)>1−3h≥1−sh because the strict difference is 3h²/(1+h). This proves each summand's normalized inequality, independently of m. If q≥4, the unit q−1≥3 makes the sum strict for m>1. If q=2 or 3 there are only the invariant slopes one and two. At m=1 evaluate F_h(1)=1−2h, F_h(1/s)=1/s−h for s≥2, giving the displayed sharp value. It is positive already from the s=1 term.

A related exact decorrelation read: relative to the core mass |L_h(B)|=2/[q(q+1)] Σ 1/s, the minimum normalized overlap with the tail's full-circle mass 1−2h is
    [Σ 1/s − (φ(q)+1)/(q+1)] / [(1−2h)Σ 1/s].
Thus the minimal killer is not decided by the marginal tail mass, which is identical for every integer W.

## 3. The observer ladder is exact but never a finite universal bank
For ANY W=qk, at the semiconvergent t_j=j/(qj+1) the clearance is
    min(j, c_(qj+1)(k))/(qj+1),
since t_j≤1/q gives core clearance exactly t_j and Wt_j=k−k/(qj+1). Here c_D denotes the cyclic residue distance. In the source k=q+1, j=1 is blocked and all 2≤j≤k achieve t_j: since D_j>k, min(k,D_j−k)≥j. More generally the last rung j=k achieves k/(qk+1), the exact global maximum by [S26](https://github.com/eliottcassidy2000/each-problem/commit/83e1d255ac399452bb71b17f02098ddf63db5148). However prescribing W to kill the first mediant alone does NOT force the next unblocked node to a fixed rung. For any J choose k=lcm(q+1,2q+1,...,Jq+1); this covering tail blocks every one of the first J semiconvergents completely. Yet its global maximum remains k/(qk+1)>1/(q+1), and the sharp positive physical mass bound above holds. This separates finite marked address escape, global extremal value, and mass. No claim that every covering set has a uniform phase margin.

## Exact replay
For q=2..100 and m=1..200, 19,800 exact rational comparisons used a common BigInt denominator lcm(U(q)); 19,303 strict and 497 equal (the two constant rows and m=1 otherwise), zero failures. For exact F_h(m/s), the numerator over (q+1)s is floor(m/s)(q−1)s+clip((q+1)(m mod s)−s,0,(q−1)s). Compare the resulting sum divided by m against m=1, cross-multiplied. Endpoints cannot be confused with measure.

Three historical lenses: [S29 semiconvergent observer](https://github.com/eliottcassidy2000/math/commit/e987324cf3cfb18f57face30a0b38cf958a26c7d) distinguishes a named blocked phase; [S178 Farey-cell rational moment integration](https://github.com/eliottcassidy2000/math/commit/18eb5c6a07b75029ec95f89120380ff7c9cd3a50) motivates integrating the actual indicator; [S37 non-covering/covering two-branch rescale](https://github.com/eliottcassidy2000/math/commit/66dd6943198c583b163db427bcef2767e26bfb26) keeps the tail clock independent of the core's named phase only after the rescaling. Compare the peer's [three-tail left escape](https://github.com/eliottcassidy2000/each-problem/blob/49e1c8fdf1437a23dbc6dc3f3f214456d7fe8a29/lonely-runner/dense-ap-three-tail-left-escape.md): fixed-speed maximum continuation genuinely fails for three tails; the present theorem handles a different one-tail measure objective exactly, not by a monotonic optimizer assumption.
