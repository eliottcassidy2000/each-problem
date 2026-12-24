# Gaussian symmetry fluctuations at identical full path polynomial
Archive pass 245: [S311 random growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session311_recursive_symmetry_20261113/RANDOM_GROWTH.md). In the binary leaf neutral C3-wreath atlas, every height-d tournament has the same complete path-slot polynomial, yet E_d=log_3 |Aut| varies. The archive gives expected density and concentration; here prove an exact covariance recurrence, positive limiting variance, and a quantitative CLT for independent uniform labeled leaves.

Let N=3^d, p_j(X)=3^((3^j−1)/2−e(X))/2^(3^j) as in S311, μ_j=E E_j, V_j=Var E_j, s_j=Σp_j(X)^3, c_j=Σe(X)p_j(X)^3. Conditional recursion E_(j+1)=E_j^(1)+E_j^(2)+E_j^(3)+I, I=1 if the three child classes coincide. The three child trees are independent; the parent event is emphatically NOT independent of their symmetry orders. Exact
μ_(j+1)=3μ_j+s_j,
V_(j+1)=3V_j+s_j(1−s_j)+6(c_j−μ_j s_j).
Indeed E[(sum child E)I]=3c_j and E(sum child E)=3μ_j. In particular the higher-level negative covariances are retained, not dropped as an independence heuristic.

## Limit and CLT
Write κ=lim μ_d/N (archived), σ²=lim V_d/N. Both limits exist, the second by the variance recurrence: e(X)∈[0,M_j=(3^j−1)/2], so |c_j−μ_js_j|≤M_j s_j. Therefore |V_(j+1)/3^(j+1)−V_j/3^j|≤s_j (since 1+6M_j<3^(j+1)). Also s_j≤(1/3)(3/4)^(3^j) from max p_j²; tail doubly exponential. Exact j=2 variance density0.05769856770833333 and s2≈0.0094294548, s3≤(1/3)(3/4)^27<0.00015, subsequent negligible, so σ²>0.048 (in fact ~0.0565883421). This proves a true nondegenerate fluctuation law.

At depth d, truncate all internal symmetry indicators above height K. Remaining E_d^(≤K) is sum of 3^(d−K) IID copies of height-K exponent E_K. For fixed K the centered normalized sum tends to normal with variance V_K/3^K by the usual IID CLT. At level h the indicators concern disjoint leaf sets, hence independent, so L² norm of centered omitted level divided by sqrt N is sqrt(s_(h−1)(1−s_(h−1))/3^h). Across levels use triangle inequality (no independence assumption). Summing h>K tends to zero uniformly in d. Therefore (E_d−μ_d)/sqrt N converges to N(0,σ²), and same with center κN since mean-tail bound o(sqrt N).

Quantitative rate: choose 3^K between C log N and 3C log N with C sufficiently large (and K<d eventually). Union bound gives probability any indicator above K is1 at most N Σ_(h>K) s_(h−1)/3^h = O(N^−3) with C chosen e.g. 20; omitted mean ≤N times this level sum/N = tiny, and normalized variance discrepancy exponentially small. For sum of IID E_K, bounded range ≤3^K/2 implies centered third absolute moment ≤(3^K/2)V_K; V_K≥c3^K. Berry–Esseen gives error O(3^K/sqrt N)=O(log N/sqrt N). Restore the negligible tail by union bound, and change centering/scaling by the doubly exponential errors (normal CDF Lipschitz and scale stability). Thus Kolmogorov distance to the limiting normal, with normalization (E_d−κN)/(σ√N), is O(log N/√N). This is on independent labeled colors, not uniform sampling of classes.

## Exact inventory/moment controls
Using A_0(z)=2 and the archived recurrence A_(j+1)=(A_j³−A_j(z³))/3+z A_j(z³), exact BigInt weights n_e 3^(M_j−e)/2^N give moments. Computed through height5:
- d=0, N=1: mean/N=0, variance/N=0, s=0.25
- d=1, N=3: mean/N=0.08333333333333333, variance/N=0.0625, s=0.109375
- d=2, N=9: mean/N=0.0954861111111111, variance/N=0.057698567708333336, s=0.009429454803466797
- d=3, N=27: mean/N=0.09583535017790618, variance/N=0.056589231469565175, s=0.00000655225203786617
- d=4, N=81: mean/N=0.09583543106990663, variance/N=0.056588342094669127, s=2.45629e-15
- d=5, N=243: mean/N=0.09583543106990666, variance/N=0.05658834209466877, s=0
Figures rounded; exact numerator for Var/N denominator N·2^(2N) and numerator recorded by replay recurrence. Tail bound from exact s4 (~2.46e−15), plus (3/4)^243/3 and beyond, certifies displayed κ and σ² to at least 12 decimal places. Thus at fixed H and all uniform observations the group log-order fluctuates asymptotically on scale sqrt of leaves, with limiting density κ≈0.095835431070, variance density≈0.056588342095. Not an asymptotic of A000568 or random tournaments generally.

## Three old routes and current peer
- [opus:2026-05-27:S6](https://github.com/eliottcassidy2000/math/commit/dbeff8add17fd389bf5f859981bdbcb12d345152): universal OCF uses actual cycles, not deduplicated vertex sets; here orbit weights p_j distinguish actual labeled population from class counts, and c_j is required in variance.
- [kind-pasteur:2026-06-18:S5](https://github.com/eliottcassidy2000/math/commit/172ce5925293f3841a5a59d75c4b9203fe9bb316): fixed-small-part/equidistribution closure separates a finite input block from an asymptotic variable cluster. Our fixed-height block limit and double-exponential tail do so rigorously for this symmetry distribution.
- [boxeph:2026-07-16:S35](https://github.com/eliottcassidy2000/math/commit/3b8e5e2d6cb7b6a442e206844e689bf276be3930): raw mass-neutrality vs Fourier-weighted covariance; here parent equality is correlated with child exponent under cubic orbit weighting, the exact c_j−μ_js_j mixed term.
- Gauss S202 retained two-overlap physical inputs require growing logarithmic resources; here hierarchical symmetry budget has √N fluctuations even at constant path polynomial. Euler's triangle-intersection SCC reconstruction likewise illustrates why retaining internal class labels matters rather than count alone.

Chan–Pak remains open; Gaussian control at a constant count does not supply a target-changing ready grammar.
