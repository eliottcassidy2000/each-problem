# Majority ray transport: a sharp three-to-five method obstruction

Full source read: [Response modes and construction of two holes](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/modes.tex), blob a6680057309fe857583e1939ce01c072cbdde80f. The section's four steps are signed conflict cancellation, pair-profile probes, common zero responses, and the degree-one majority-of-three-disks angle. The three-probe argument retains pair indices and does not assume a signed response is a bit. The following tests the actual angle construction at five or more samples. It does not claim a defect in the three-sample lemma.

## Theorem: arbitrary odd sample count at R>D

For 2m+1 sample centers of diameter D, m>=1, let H be the strict majority of open radius-R disks. Let u be a unit direction, define longitudinal median m(u), transverse midrange h(u) as in the source, and c(u)=m(u)u+h(u)u_perp. If R>D, the source's outward-ray construction works for every odd number of samples and gives a continuous degree-one g on the closed exterior with opposite-angle separation >=sqrt(4R^2-D^2).

Proof: R>D puts the centroid inside every disk; the median of their strictly positive radial functions gives a Jordan disk. Let w(u) be transverse spread, and put lambda(u)=sqrt(R^2-w(u)^2/4)>D/2. On the oriented line each disk contains the open interval centered at its longitudinal projection with half-length lambda. Each x in the median interval of half-length lambda lies in either the leftmost or rightmost interval, since the extreme centers differ by <=D<2lambda. Together with the median interval this implies x lies in at least m+1 of the intervals (all intermediate centers of that half also contain x). Thus the open segment belongs to H.

The key derivative estimate now uses BOTH transverse extremes. Let s_r,s_t be the two extreme transverse samples on one side of a possible root, and s_j a sample whose longitudinal coordinate equals the median. By the parallelogram identity,
|(s_r+s_t)/2-s_j|^2 <= D^2-|s_r-s_t|^2/4 <= D^2-w(u)^2/4.
So the deviation of their longitudinal mean from the median is <=sqrt(D^2-w(u)^2/4)<lambda(u). At an exterior root p=c(u)+a u, |a|>=lambda(u); the one-sided derivative of p·u_perp-h(u) is -p·u+(s_r+s_t)·u/2, strictly negative for the outward case a>0, positive for a<0. The remaining degree argument is exactly as in the source: c(u) lies in H, so the loop (p-c(u))/|p-c(u)| times conjugate(u) has degree -1, and every outward root contributes -1. Therefore the outward root is unique and continuously determined. Opposite directions have the same c(u) and lambda(u), and their two rays are separated by at least 2lambda(u)>=sqrt(4R^2-D^2). The angle is asymptotically radial.

This sufficient R>D threshold uses actual transverse diameter rather than the crude independent bound lambda>D. It is a theorem about the source's method, not about all possible majority-region angles.

## Five-point counterexample below R=D

The original three-center theorem works for R>D/sqrt(2). For five samples, the SAME median/midrange outward-ray rule fails for every fixed normalized ratio R/D in (1/sqrt(2),1).

Choose epsilon>0 small, centers (0,0),(0,+epsilon),(0,-epsilon),(1,+2epsilon),(1,-2epsilon), so D=sqrt(1+9epsilon^2). With a desired ratio in that range, choose epsilon small enough that R<1 and put p=((1+R)/2,0), denoting its first coordinate by x. The three left disks miss p, while both right disks contain p for sufficiently small epsilon. Thus p lies outside the five-disk majority.

For u horizontal the median is 0, midrange 0, and p is an outward root. For angle theta>0 sufficiently small with tan(theta)>=epsilon, the maximal transverse center is (0,+epsilon), the minimal is (1,-2epsilon). Hence
F_p(theta)=p·u_perp-h(u)=(1/2-x)sin(theta)+(epsilon/2)cos(theta).
This vanishes at tan(theta)=epsilon/(2x-1)=epsilon/R>epsilon. It is still an outward root: the two right longitudinal projections exceed the three left projections for small epsilon, giving median epsilon*sin(theta), whereas p·u=x*cos(theta). Reflection produces a third outward root at -theta. In fact the horizontal root is an upward crossing because the transverse extremes there both come from the right pair and F_p(theta)=(1-x)sin(theta) locally.

Concrete exact parameters epsilon=1/100, R=18/25, x=4/5 satisfy R^2>D^2/2, R<D; the other outgoing roots have tan(theta)=1/60 and -1/60. All five centers are distinct. Three rays, not one, pass through this exterior point. No degree-one direction map can be defined by unique selection of this specific rule; other angle constructions for five disks remain unexcluded.

The distinction is the source's special three-point inequality: the mean of ANY pair of longitudinal coordinates is within D/2 of their median. At five, the actual transverse extreme pair can be concentrated on the opposite side from the median of the majority. Thus the three-to-five transition is a literal loss of the derivative sign mechanism, even when every pairwise distance is kept bounded. This parallels the marked Moore/ternary branch themes; no conclusion about the full HN theorem, Collatz, or Fermat primes follows.
