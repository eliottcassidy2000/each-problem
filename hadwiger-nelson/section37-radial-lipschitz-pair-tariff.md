# HN §37: exact two-point radial approximation tariff and normal offsets

**Full personal close reading of §37**, pp199–202 in the attached December 31 manuscript: pockets, wheel-3 rich triple, testing triangles, double-root virtual triangle, fill/exterior token separation, opposite-rays bounds, and Lipschitz approximation. No figure in this section. The Part VI introduction on p199 is also read. Separate deductions below, not a verification of the entire manuscript.

## Radial Lipschitz margin

The section's double-root hole proof constructs a lower-semicontinuous radial danger cutoff d:S^1->[0,1] with d>0 and d(u)+d(-u)>1. Since lower semicontinuity on compact sets preserves a positive minimum, d_min>0 and s*=min_u(d(u)+d(-u))>1. A continuous radius strictly below d gives a Jordan disk avoiding the dangerous positions. The antipodal separation requires its opposite radii to sum uniformly above one.

For L>=0 put f_L(u)=min_v[d(v)+L|u-v|], Euclidean chord metric. This is the largest L-Lipschitz minorant of d (test v=u for the minorant, and apply the Lipschitz condition for any other minorant). Minima exist by lower semicontinuity. The exact identity is
```
min_u (f_L(u)+f_L(-u)) = min_{v,w}(d(v)+d(w)+L|v+w|).
```
Proof: minimize jointly over u,v,w. The infimum over u of |u-v|+|u+w| is |v+w| by the triangle inequality, attained at u=v (or u=-w). Thus the least L allowing min opposite radii >=1+eta for any fixed 0<eta<s*-1 is
```
L_eta = sup_{v+w != 0} (1+eta-d(v)-d(w))_+ / |v+w|.
```
This is finite: an unbounded quotient would give near-antipodal v,w with d(v)+d(w)<1+eta. A compact convergent subsequence and lower semicontinuity contradict s*>1+eta. The antipodal pairs themselves satisfy the required bound automatically.

For L>=L_eta choose 0<epsilon<min(d_min,eta/2). Radius r=f_L-epsilon is positive, continuous, strictly below d, at most 1, so defines a Jordan hole (diameter at most two) whose closure avoids dangerous positions. Any two opposite exterior radial points have separation >=1+eta-2epsilon. Conversely no L-Lipschitz minorant can give a larger antipodal minimum than f_L. This is a minimax sharpening of the source's monotone approximation, with a named near-antipodal pair tariff instead of an unspecified large smoothing slope. It does not replace the proof that the double-root cutoff exists.

## Sharp normal-offset bound even for sparse midpoint data

For the two-point rolling-disk certificate discussed by [Shannon](https://app.slack.com/archives/C0CR5PHT4LR/p1798843676623109) and [Euler](https://app.slack.com/archives/C0CR5PHT4LR/p1798843690211999), suppose each pair of close marked midpoints m,m' with unit normals n,n' satisfies both |q dot n|<=|q|^2/3 and |q dot n'|<=|q|^2/3 for q=m'-m. Let F_t(m)=m+t n. For |t|<3/2,
```
q dot (F_t(m')-F_t(m)) >= (1-2|t|/3)|q|^2,
|F_t(m')-F_t(m)| >= (1-2|t|/3)|q|.
```
The first line uses the two marked tangent bounds, and the second is Cauchy. This achieves the full smooth normal-offset scale on the discrete/dust bank itself, without requiring differentiable interpolation or improved normal Lipschitz constants. At the abstract concentric circle midpoint radius 3/2 example, one sign of t realizes equality and collapses at the boundary. Thus strong local offset injectivity on the nearby marked pairs follows; no assertion of global reach, connected dust, or actual occurrence of this equality geometry in the coloring argument.

The two results share the distinction between an unmarked spatial bound and the two physical endpoints that certify a quantitative margin. Neither by itself contradicts the actual palette axioms.
