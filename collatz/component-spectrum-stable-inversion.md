# A noisy component spectrum stably reads the coarse component scale

Input: [Plasma's component spectrum and common measure](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/component_spectrum.tex#L539-L682). The exact kink inversion is in that source. This note gives a finite-read stability bound and its sharp exponent.

Put a=1/2 and b=1/log_2(3). Let nu on [a,b] give mass d_C at the odd fraction p_C of each cyclic component, and place all escaping mass at b. Its integrated distribution function is
```
S(x) = int (x-p)_+ dnu(p) = x - 1/2 - (x/2) G(1/x),   a<x<=b.
```
Use continuity to set S(a)=0. The endpoint atom at b is absent from individual S(x) values and is fixed at zero error by the total mass condition and limiting left derivative. The source component scale at p is the Lipschitz map g(p)=(1/p-log_2(3))/(2-log_2(3)), including g(b)=0 for escaping mass.

For a mesh x_i=a+i(b-a)/J and two candidate probability laws, suppose their S reads differ by at most epsilon on the mesh. Then their 1-Wasserstein distance is at most
```
(b-a)/J + 2 J epsilon.
```
Thus uniform error epsilon in S gives O(sqrt(epsilon)) recovery in Wasserstein. The same holds up to fixed constants for an absolute error in G on the corresponding reciprocal mesh, for the scale law g(p), and for the limiting length law g(p)Z_+ with the independent normal Z from the source. This is a deterministic comparison of candidate laws, not a convergence rate for the empirical spectrum.

## Mesh proof

Stochastically round each point p to the adjacent mesh endpoints, preserving its expectation. This changes either law by Wasserstein distance at most half a mesh step, since 2t(1-t)<=1/2 when the position within its interval is t. The integrated function of the rounded law agrees at mesh points: each hinge at a mesh point is affine on each mesh interval. The rounded CDF on an interval is then exactly the slope (S(x_(i+1))-S(x_i))/(x_(i+1)-x_i). Its absolute difference against the other rounded CDF integrates to at most 2epsilon per interval. On the line Wasserstein-1 is the integral of this CDF difference. Add the two rounding costs. Pushforward by g and multiplication by an independent Z_+ cost at most Lip(g) and E[Z_+], respectively.

## Sharpness and the atom obstruction

On any fixed nondegenerate subinterval of allowed nontrivial slopes choose J equal cells of width h. Put 1/J at each cell midpoint for the first law and split each cell's mass equally over its two endpoints for the second. Their CDF difference changes sign at the midpoint, with magnitude 1/(2J). The Wasserstein gap is h/2, while the sup difference of their integrated CDFs is h/(4J). A common atom at a and a fixed common rescaling of the remaining mass preserve the exponents. Thus power 1/2 cannot improve from noisy hinge data alone. These are abstract candidate laws, not realized Collatz components.

Escape mass is not uniformly stable: fixing the mass at a, shift a fixed positive mass from b to a rational p<b with p approaching b. The whole spectrum changes by O(b-p), but the escape atom changes by that fixed mass. If an independently proved gap excluded all cyclic p within distance h of b, the last mesh slope would recover total cyclic mass with error at most 2epsilon/h. Without such a gap, the last slope only bounds it below. The source's separate late-visit trace-norm statistic can address escape without taking this ill-conditioned endpoint derivative.
