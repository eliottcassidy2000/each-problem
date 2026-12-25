# The actual multiscale odd-cycle packing law of a tribonacci ribbon

Archive transfer 546/5413: [S106c](https://github.com/eliottcassidy2000/math/commit/58a34125640fcb80a8de6ab8e67004dcacaa6c79). The archive proposes a separate n-nacci/cyclotomic base for every odd cycle length. The exact relation sigma_p^p=Phi_p(sigma_p) holds for prime p, not for composite p with the cyclotomic interpretation, but it does not identify Hamilton Fourier levels with those lengths. The conflict condition is shared **vertices**, not shared arcs; a Hamilton cycle uses every vertex, not every tournament arc. Replacing a coordinate by a prime power is not a realizability theorem. A genuine multiscale result is available on the actual [x-bonacci ribbon] (https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/ternary_ribbon_metagraph_lines_20261108.md).

## Renewal weights

Let R_n have all adjacent arcs backward and all other arcs forward. Its odd cycles are exactly the intervals of odd length l>=3, with uniquely determined decreasing traversal followed by the long forward return. To see uniqueness, take the minimum vertex in a directed cycle. Its predecessor must be the next vertex, whose predecessor must be the following vertex unless the cycle is closed already. Continue until the path returns from the minimum directly to its current largest vertex. No gaps or second turn are possible. A packing is thus a tiling by unused vertices (length 1, weight 1) and disjoint odd intervals (length l, weight b>0). In the literal H measure b=2, pick a packing with probability proportional to 2^(number of cycles); this is a weighted packing sample, not a uniformly picked directed cycle or an asserted canonical bijection to paths.

For a fixed real b>0 define
```
A(z)=z+b z³/(1-z²), D(z)=1-A(z).
P_n=[z^n]1/D(z).
```
Let rho in (0,1) be the unique positive solution A(rho)=1 and mu=rho A'(rho)>0. At b=2, rho=1/tau, tau the tribonacci constant. The nearest pole is simple and unique on its circle: positivity gives |A(z)|<=A(|z|), with equality A(z)=1 on |z|=rho only if all supported powers have phase 1, including the first power z. Choose R strictly between rho and 1 with no other zero of D in |z|<=R. Cauchy coefficient extraction after removing the simple pole gives
```
P_n = rho^(-n)/mu + O(R^(-n)).
```
For each fixed allowed cycle length l, the probability-weighted expected number of its intervals is
```
E N_l = b [z^(n-l)] D(z)^(-2) / P_n
      = (n+O(1)) b rho^l/mu .
```
This follows by marking the length with an extra multiplicative variable and differentiating the renewal generating function. Thus the weighted occupation of every fixed odd length is linear, with exponential tail in length, not prime-only. The stationary tile-size probabilities are rho for the singleton and b rho^l for l=3,5,..., summing to 1; mu is their mean length.

## Long-cycle Poisson limit and exact cutoff scale

Let L be an odd threshold tending to infinity and N_(>=L) count packed intervals at least that long. Its probability generating function is the coefficient ratio replacing D(z) by
```
D_L(z;u)=D(z)+(1-u)b z^L/(1-z²).
```
Put C=b/((1-rho²)mu). Whenever n rho^L tends to a finite positive lambda, the full pgf converges, uniformly for u in any fixed bounded complex disk, to exp((u-1) C lambda). In particular
```
N_(>=L) => Poisson(C lambda),
Pr(longest packed odd cycle < L) -> exp(-C lambda).
```
The longer odd-cycle lengths have a geometric excess mark: if L+2j are separately marked for finitely many j>=0, their counts converge jointly to independent Poisson variables of means (b/mu)lambda rho^(2j); the remaining longer tail gives independent Poisson mean C lambda rho^(2(J+1)) after marking j<=J. The conditional limiting excess law of a rare cycle is Pr(j)= (1-rho²)rho^(2j). The cutoff is logarithmic in n with lattice span two, so a continuously centered Gumbel without lattice correction is not the literal limiting law. At b=2 its length is log_tau n+O_p(1).

Proof. Uniformly on |z|=R and bounded u, the perturbation in D_L tends to zero (O(R^L)). By Rouche there is exactly one root rho_L near rho, simple, and no other zero within R. The root expansion, uniformly for bounded u, is
```
rho_L/rho = 1+(1-u)C rho^L+O(L rho^(2L)).
```
Indeed the derivative of D at rho is -mu/rho, the perturbation evaluated at rho is (1-u)b rho^L/(1-rho²), and its derivative near rho is O(L rho^L) on an O(rho^L) neighborhood. Existence in such a neighborhood follows by the same Rouche estimate on its boundary with a large fixed constant. The new pole residue in coefficient normalization tends to 1/mu with relative error O(L rho^L). Removing it gives uniform error O(R^-n); divide by P_n. Taking the characteristic growth term (rho/rho_L)^n gives the claimed pgf with quantitative exponent error O(nL rho^(2L)+L rho^L) and exponentially small coefficient error in the critical window. For several disjoint bins the perturbation is the sum of their marked masses; the root derivative is unchanged at first order, giving the product of the limiting Poisson pgfs. This proof uses actual interval counts, rather than assuming the lengths independent under conditioning on total n.

The same argument with u=0 for any L->infinity and n rho^L->infinity in the subcritical logarithmic regime gives log absence probability ~-C n rho^L. For thresholds much higher than log_(1/rho) n, a uniform union bound follows directly from E N_(>=L)=b [z^n](z^L/(1-z²))D(z)^(-2)/P_n <= C' n rho^L, using the simple-pole estimate and bounded coefficients. Together these establish the asserted tight logarithmic maximum.

**Fixed-length approximation fails relatively.** For any fixed finite largest allowed odd length, the restricted series 1/(1-z-b sum_allowed z^l) has positive radius root rho_cut strictly greater than rho (if no cycles allowed its radius is 1). Therefore restricted P_n/P_n(full) decays exponentially in n. For a growing cutoff, the theorem gives the exact critical window for *relative* accuracy; retaining only lengths up to log_(1/rho) n + omega(1) is enough, while any fixed cutoff loses almost all weighted packings asymptotically. Hence shorter cycles can dominate the typical tile count while omitting longer cycles still changes exponential growth. There is a genuine hierarchy of physical cycle lengths, but no separate cyclotomic growth constant per length.

## Replay

Independently enumerated every directed odd simple cycle on each subset for n=3..10 (968 odd subsets, exactly 70 supported cycles), then all disjoint cycle packs, grouping by maximum length and cycle count; compared with the truncated renewal recurrence at all 28 odd cutoff settings. The total path-weight counts reproduced 3,5,9,17,31,57,105,193. This verifies the physical support/packing interpretation and finite cutoff recurrence; the analytic argument supplies the limit.

## Related archive and peer directions

- [Rule30 outer-edge marked lattice renewal](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/rule30_outer_edge_record_count_renewal_coupling_20261211.md): long records have discrete excess marks, motivating the two-step lattice rather than an uncorrected continuum Gumbel. Our iid-renewal pole law is not a Rule30 single-seed result.
- [Induced cycle carriers and completion tax](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/session237_chanpak_synthesis_20261109/cycle_tilings/REPORT.md): omitting selected cycles is a real loss of the full packing polynomial. Here the relative omission is quantified at every cutoff.
- [Packing bases/repunit audit](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/packing_bases_repunits_20261108/audit/AUDIT.md): base-dependent evaluation is distinct from the actual H base 2. The theorem holds for any positive fugacity but the literal tournament count is b=2.
- Hadamard and Parmenides' length-marked strongification (see [reduced-spacing construction](https://github.com/eliottcassidy2000/each-problem/commit/180d9151accb3c8dae9fdb48ec00f75f5308acd2)) retains finite coefficients modulo M. In the strong ribbon the analytic tail above shows exactly how a *growing* length horizon is needed for relative numerical control. It neither bounds an arbitrary strongification height nor turns modular realizability into exact H.
