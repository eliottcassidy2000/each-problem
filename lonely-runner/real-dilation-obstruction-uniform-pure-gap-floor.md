# Transfer 2418 — real dilation obstruction and a uniform pure-gap Fourier floor

Source: [codex S81 actual commit](https://github.com/eliottcassidy2000/math/commit/513b549ad479c5e21ffd15da4056fb81355f088c), [compactness script](https://github.com/eliottcassidy2000/math/blob/513b549ad479c5e21ffd15da4056fb81355f088c/04-computation/lrc_rhoglob_compactness_kpswf10.py), [closed-form script](https://github.com/eliottcassidy2000/math/blob/513b549ad479c5e21ffd15da4056fb81355f088c/04-computation/lrc_rhoglob_closedform_kpswf10.py). Read actual source and build audit; S81's witness route still has sorry-bearing global premises. No Lean rerun.

Let nu(E) be the [0,1]-measure where the largest cyclic gap of {e_i t} is >1/7. The source's suggested real compactness argument assumes the consecutive shape minimizes pure nu and tests only a few expansion examples. This assumption fails even along exact dilations of consecutive shapes with all spacings >=1.

## All-real-dilation envelope

For integer E let f(t) be the periodic good-gap indicator, mu=integral_0^1 f, F(r)=integral_0^r f. For real a=n+r>0 (n integer, 0<=r<1),

    nu(aE) = (n mu+F(r))/(n+r).

The equality is change of variable followed by period decomposition. For fixed r>0 below the period's mean, ratio increases with n; above the mean it decreases to mu. Consequently the all-dilation minimum on a>=1 is attained in [1,2] or at a=1. On each endpoint interval F is affine; its ratio with n+r is monotone or constant, so only literal threshold endpoints (pair differences 0 or ±1/7 mod 1) need be checked. The same reasoning gives the minimum on all a>0 from the first period (including a=1, and limiting endpoint if needed).

Exact integer common grids give:
|k|mu for E=0,...,k−1|min over a>0|attaining a|min over a>=1|attaining a|
|---:|---:|---:|---:|---:|---:|
|8|691/735|6/7|1/7|781/840|8/7|
|9|247/294|3/4|1/7|557/672|8/7|
|10|38/49|2/3|1/7|16/21|8/7|
|11|1381/2205|257/450|15/49|2573/4221|67/35|
|12|13823/24255|5949/11165|29/63|6439/11655|148/77|
|13|477/1078|400/1001|13/14|877/2079|27/14|

In particular at k=13, P empty and E=(27/14)(0,...,12), the actual corrected global witness density 877/2079 is strictly below 477/1078 of the consecutive integer shape. All spacings are >1. This refutes the real-spread minimization step needed in the source's real-domain compactness route. It is not an integer counterexample: integer dilation preserves pure nu, whereas the real rational dilation samples a nonintegral number of periods. On 485 distinct rational dilations in [1,3] with denominator<=28, per k, the source's fixed P for k9 and the simple initial P for other k<13 had no smaller actual overlap; k13 does. These 2,910 reads are finite checks, not a uniform mixed witness proof.

## Uniform positivity of pure nu, including arbitrary real speeds

An unrelated rigorous replacement for the *pure* compactness subproblem needs no shape minimizer. Translate E so e_0=0. Put delta=3/7 and let h_delta(x)=max(1-||x||/delta,0) on R/Z. This is the periodic convolution of two interval indicators divided by delta; its Fourier coefficients are nonnegative, absolutely summable, and its constant coefficient is delta. Define B(t)=prod_{j=1}^{k-1} h_delta(e_j t). Whenever B(t)>0 all phases lie in the open arc (-3/7,3/7), whose complementary gap is strictly >1/7. Hence B<=f pointwise.

For integer speeds, integrate the absolutely convergent Fourier product over one period. All retained zero-frequency products are nonnegative and the all-zero term is delta^(k−1), proving nu(E)>= (3/7)^(k−1). For arbitrary real speeds, integrate on [-1,1] with triangular weight 1−|t|. Its Fourier transform is sinc-squared, nonnegative at every real frequency. The same all-zero term yields integral_{-1}^1 (1−|t|)B(t)dt >= delta^(k−1). Evenness and weight<=1 imply nu(E)>= (3/7)^(k−1)/2 for every real E, including collisions. Thus uniform pure witness positivity actually holds (with potentially small floor), independently of consecutive extremality. In the P-empty case k13 this gives uniform positive corrected density over the full real domain. This does not lower-bound the intersection with arbitrary nonempty G_P; Fourier signs of that restriction can cancel the all-zero contribution.

For completeness, the real-gap indicator's density is globally Lipschitz in a labeled speed vector for fixed k: if sup|e_i−f_i|<=epsilon<=1/28, classification can change only if some oriented pair's phase difference lies within 2epsilon of 1/7 modulo one. Along linear interpolation the largest gap is continuous (moving phases Hausdorff-continuously moves complementary gaps), and any boundary maxgap=1/7 is realized by two distinct endpoints. For an initial pair difference d with |d|<1/14 no such crossing occurs except equality on a null endpoint; otherwise at most |d|+2 candidate threshold translates lie in the swept interval and the total length is <=4epsilon(1+2/|d|)<=116epsilon. Union bound gives |nu(E)-nu(F)|<=116k(k−1)epsilon; for larger epsilon trivial <=1 gives the same bound. The same holds for the actual witness density with a fixed measurable restriction G_P. Continuity is therefore justified, but not the source's unsupported reduction to a compact spread domain.

The real-dilation counterexample, uniform pure floor, and continuity prove distinct claims. Neither proves the universal mixed witness floor or LRC14. 
