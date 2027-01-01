# What it costs to measure a tournament continuously

A single calibrated tournament on $n$ sites takes exactly $\lfloor n/2\rfloor$ pairs of real readings per site. But the space of **mixtures** takes $n-1$ pairs if the readings have to vary continuously. With every named score fixed at regular odd or nearly regular even values, the continuous cost is exactly $n-2$ pairs ($n\ge3$). Even a family of rank-two forms can force the larger cost.

These are finite-dimensional results. Below they give different consequences of two December 31 source theorems, used as hypotheses: common-time viscous preparation allows continuous realization, whereas an array of asymptotic vacuum exponents allows independent finite snapshots but not continuous tuning through connected basins.

## What the instrument measures

Write $A_{ij}=+1$ if $i$ beats $j$, $-1$ in the reverse case, $A_{ii}=0$. A mixture means the expected matrix. A $d$-pair instrument has $x_i\in\mathbb C^d$ for each site and reads

$$B_{ij}=\omega(x_i,x_j),\qquad \omega(u,v)=\operatorname{Im}\sum_{\ell=1}^d\overline{u_\ell}v_\ell.$$

Thus $B$ is a sum of $d$ real wedges $a b^t-b a^t$. We approximate the **entries**, not just their signs. In the continuous problem, for every compact metric parameter space and continuous target family in the indicated polytope, require continuous readings, uniformly accurate to any prescribed positive tolerance in operator norm. Equivalently test the identity family on the polytope itself.

**One board.** Real skew normal form gives minimum $d=\operatorname{rank}(A)/2$. On a tournament the reduction modulo two is $I+\mathbf1\mathbf1^t$, invertible for even $n$ and of rank $n-1$ for odd $n$. This is a lower bound for real rank and skew parity makes it exact. The same lower bound holds on any finite list containing a tournament, for arbitrarily fine calibrated approximation, since rank-bounded sets are closed. See the [odd cyclic rank argument](https://github.com/eliottcassidy2000/math/commit/9f4218ee9e29abb7cdb2b73656f664a86a8d464f) for the difference made by compulsory ties.

**Polytope.** All skew matrices with entries bounded by one are mixtures (independent edges suffice). When $A\mathbf1=s$ with prescribed feasible net scores, the slice is exactly the convex hull of boards having those very scores, not merely scores in expectation. Indeed $(1+A_{ij})/2$ on each off-diagonal pair is a fractional tail assignment with integer vertex demands $(n-1+s_i)/2$. A nonintegral solution has a cycle of fractional pairs: a vertex incident to a fractional pair cannot have exactly one. Push around this cycle to the first integral endpoint in either direction. Their convex combination is the old solution; induction reduces to integral assignments.

## Upper bounds by continuous formulas

For an unrestricted $r$-dimensional skew matrix write it as $r-1$ wedges by putting the strictly upper part of row $i$ in a vector $b_i$ and using $e_i b_i^t-b_i e_i^t$. All factors are continuous. This gives $n-1$ without constraints. For $s=0$ work in $\mathbf1^\perp$ instead, giving $n-2$.

For $s\ne0$ set $u=\mathbf1/\sqrt n$ and $v=s/\|s\|$; these are orthogonal. We have $Au=c v$ with $c=\|s\|/\sqrt n$. The form
$$ (Av)v^t-v(Av)^t$$
agrees with $A$ on columns $v$ and $u$. The difference lives on $W=\{u,v\}^\perp$, of dimension $n-2$. This costs $1+(n-3)=n-2$ pairs. The formulas are exact.

## Lower bound by oriented planes

For $r\ge2$ let $G$ be the space of oriented real two-planes in $\mathbb R^r$. On the tautological plane $E$ rotate by $+\pi/2$ to get the complex structure $J$. The form $K_E$ equals oriented area on $E$ and is zero on the orthogonal complement (so $K_E(x,Jx)=\|x\|^2$). It varies continuously, with operator norm one.

Here is the only topological fact we need:
$$c_1(E)^{r-2}\ne0.$$
Indeed send an oriented orthonormal frame $(a,b)$ to the line $[a-i b]$ in $\mathbb{CP}^{r-1}$. This identifies $G$ with the smooth quadric $\sum z_j^2=0$: the real and imaginary parts are orthogonal and equally long. The complex line $E$ maps by $x\mapsto x-iJx$ to the tautological line. Intersect the quadric with the $r-2$ coordinate hyperplanes leaving its first two coordinates; there are two transverse complex points $[1:\pm i:0:\cdots:0]$. Thus the hyperplane class to this power evaluates to two, and the sign for the tautological line is immaterial. For $r=2$ one just uses the nonzero degree-zero class. For the standard Chern class rules see [Hatcher, Vector Bundles and K-Theory, chapter 3](https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf).

Suppose $d$ pairs give forms within operator error $<\rho$ of $\rho K_E$, $\rho>0$, on this whole family. The readings define real linear maps $L:\mathbb R^r\to\mathbb C^d$ continuously in the plane, by taking the site readings as columns. Then $\omega(Lx,LJx)>0$ on nonzero $x\in E$. The complex-linear part
$$x\longmapsto Lx-iLJx$$
is injective on $E$: vanishing would give $LJx=-iLx$, of nonpositive symplectic area with $Lx$. Hence $E$ embeds in a trivial complex $d$-bundle. Its complement has rank $d-1$ and total Chern class $1/(1+c_1(E))$. The nonzero component in degree $2(r-2)$ forces $d-1\ge r-2$.

Apply this with $r=n,\rho=1$ to all mixtures, or $r=n-1,\rho=1$ inside $\mathbf1^\perp$ for zero scores. For even nearly regular named scores $s_i=\pm1$ equally often, put
$$A_0=(s\mathbf1^t-\mathbf1s^t)/n.$$
It has entries of magnitude at most $2/n$, $A_0\mathbf1=s$, and is a unit area form on the fixed plane spanned by $u,v$, with the appropriate orientation. Add $\rho K_E$ on $W$ for $\rho=1-2/n$ and $r=n-2$. These are valid mixtures by the polytope argument. Error below $\rho$ forces positivity on the **sum** of the fixed plane and $E$, with their direct-sum complex structure. The same complex-linear part now embeds $\mathbb C\oplus E$ in the trivial $d$-bundle. Its complement has rank $d-2$ and the same inverse Chern class. Hence $d-2\ge r-2$ or $d\ge n-2$ as claimed. This proof uses the actual named shore. The rank of the hard family is only four in the last case.

For instance at six sites the three costs are 3 pairs for a board, 4 for continuous fixed-shore mixtures, and 5 for arbitrary continuous mixtures. At seven sites the costs are 3, 5 and 6 respectively. No claim about sign rank follows.

## Two conditional physical readings

**1. One launch, several inverse viscosities.** Assume [Navier–Stokes V, preparation at a common physical time](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-V-Returning-profiles-and-control-across-viscosities-December-28-2026/build/main.tex#L91-L119). Fix $n$ distinct positive inverse viscosities $c_i$, and $2d$ fixed continuous real linear probes on the solenoidal Sobolev space $H^k_\sigma$, $k\ge4$, jointly onto. Choose a linear right inverse. For a compact parameter family of matrices use the continuous formulas above; apply the right inverse to the site features and interpolate linearly between the $c_i$, including zero target at inverse viscosity zero. This is exactly the continuous family in the source theorem. At every sufficiently small common prescribed time one can therefore use a single smooth compactly supported generator per parameter, continuous in the parameter, for all sites. Projection error tends uniformly to zero with preparation error; bilinearity on a bounded set gives arbitrary uniform matrix accuracy. The lower bounds apply to any such continuous readings. This uses the preparation theorem, **not** the blowup claims. The dependence of the time threshold on the accuracy is essential.

**2. Vacuum alarms.** Assume [vacuum collapse V, stable attractors and opposite-sign thresholds](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Vacuum-gravitational-collapse-V-Stable-attractors-and-curvature-growth-in-vacuum-collapse-December-30-2026/build/main.tex#L227-L339). In a fixed open exponent interval take an interior $\nu_0$. For a finite list of targets choose pointwise skew factors, bounded on that list, and a small common $\lambda>0$ putting $\nu_0+\lambda x$ in the interval for every real coordinate $x$. By density, independently choose one basin exponent near each desired number. Read
$$\lambda^{-1}\left(\frac{\log Y}{\log(1/D(Y))}-\nu_0\right),\qquad D(Y)=|t_+(Y)-t_-(Y)|.$$
Each coordinate approaches its chosen value up to the initial approximation, with further error $O(1/(\lambda\log Y))$. Hence sufficiently high thresholds give arbitrary prescribed calibrated accuracy for the finite list, even with the source's bounded positive gain, bounded offset and bi-Lipschitz clocks. These are separate experiments, not freely selectable exponents in one spacetime.

The same limiting instrument with fixed calibration cannot follow a nonconstant connected curve of targets by continuous choices inside the stated union of open basins. Each exponent is locally constant there, so each is constant on a connected image. Its output matrix then misses at least half the distance between any two target endpoints on one of them. Dense attainability at isolated settings is not continuous preparation. This does not limit other observables, finite-threshold transients, or paths leaving the specified basins.
