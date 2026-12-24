# S271 — exact residue-periodic far-element defect; every 8-small core through 20

**Source:** [Klein S271](https://github.com/eliottcassidy2000/math/commit/d98c27bff65f8c01eb82e28a45ab08bdc70e70d7), chronological index 3698. The source wants J≥432/91 for nine speeds, where N(t) is the number of empty sectors among seven equal sectors, J=∫N(7−N). The claimed far-element monotonicity is false as a literal statement. We replace its approximate O(1/w) step by an **exact periodic signed boundary correction**, and close a genuine unbounded-height slice at the stronger target J≥4465/882.

## 1. Exact correction at every integer w

Let the fixed core E consist of any positive integers (not necessarily coprime). Partition [0,1] at every j/(7e), e∈E. For each open cell I, let N_I be the number of empty sectors and
$$A_{I,s}=(2N_I-8)\,1_{\{s\ {\rm empty}\}},\quad s=0,\dots,6.$$
Adding phase wt changes J-integrand by A_{I,s} exactly if wt lands in s. Put
$$F_s(y)=\max(0,\min(\{y\}-s/7,1/7))-\{y\}/7.$$
It is a continuous 1-periodic primitive of sector indicator minus mean, with F_s(0)=0. Consequently
$$J(E\cup\{w\})=J_\infty(E)+C_E(w)/w,$$
where
$$J_\infty=\sum_I |I|\big[N_I(7-N_I)+\tfrac17\sum_s A_{I,s}\big]
=\tfrac57J(E)+\tfrac67\mu(E),$$
$$C_E(w)=\sum_{x\ {\rm interior\ break}}\sum_s(A_{left,s}-A_{right,s}) F_s(wx).$$
This is exact integration (even when w is small or shares divisors with E); adding a duplicate coordinate leaves N unchanged. The correction is periodic in w with period L=lcm{7e:e∈E}. In each residue class it is exactly constant divided by w, so the sign controls which way that class moves toward the limit. No stochastic approximation.

For a q-sector tiling the same argument holds with 2N−q−1 replacing 2N−8, and the mean operator is ((q−2)/q)J+((q−1)/q)μ. This is a boundary-lift form of the occupation transfer, not a claim that independent insertions model arbitrary finite integer velocities.

## 2. Certified finite crossover without enumerating L residues

At a boundary x, define ΔA=A_left−A_right. The function ψ_x(y)=Σ ΔA_s F_s(y) is continuous piecewise-linear with only seven slopes; hence
$$C_E(w)\ge C_{\rm low}(E):=\sum_x\min_{0\le j\le7}\psi_x(j/7).$$
This is an exact one-sided separation bound (possible congruence correlation among x is ignored, which only weakens the lower bound). For any target R<J∞, every w>−C_low/(J∞−R) has J>R. Thus finitely many small w need exact evaluation, regardless of how large the common period is. The upper analogue uses max instead of min. In contrast to a single O(sum E/w) bound, the charge here is only at actual *changes of the signed empty-sector response*. If there is no change, the boundary is free.

## 3. Complete unbounded-height slice

Use R=4465/882 (stronger than operative 432/91). For every eight-element subset E of {1,...,20}, including nonprimitive cores, and **every integer w>max E**, we obtain
$$J(E\cup\{w\})\ge4465/882.$$
The only equalities in this class are {1,...,9} and 2{1,...,9}. Details:

| Core height H | All cores | Literal finite w checks | Max sufficient cap | Equalities | Failures |
|---:|---:|---:|---:|---:|---:|
| 18 | 43,758 | 331,865 | 84 | 2 | 0 |
| 20 | 125,970 | 974,375 | 102 | 2 | 0 |

The minimum independent-insertion limit in both populations is 19473/3430≈5.677259, the consecutive eight-core limit. Every w beyond its own cap is analytically strict. This includes all ordinary nine-speed sets with penultimate speed at most 20, with no bound on largest speed, and their dilations by invariance under t→gt. More generally it includes E=gE₀ with E₀⊂[1,20] and w a multiple of g. It is not an unrestricted proof: the primitive eight-core can itself be arbitrarily large, and mixed multiple fast scales remain.

### Reproducible integer algorithm

For H≤20 set L=7 lcm(1,...,H), G=L/7. Work on endpoints x in integer units 1/L; all actual endpoints are integers. On a cell [a,b], determine occupied sector mask by setting bit floor(e*(a+b)/(2G)) mod 7 for every e. Compute N and A as above. Accumulate limnum += (b−a)*(7*N*(7−N)+sum(A)). Then J∞=limnum/(7L).

At each interior boundary x, use c=previous A−current A. Construct slopes sl[s]=7*c[s]−sum(c) and base[s]=G*sum_{i<s}sl[i]. The primitive dot product multiplied by 7L at residue y is base[floor(y/G)]+sl[floor(y/G)]*(y mod G). Its minimum is min of base[0],...,base[6],0; total lo is the sum of these minima. Let den=7L, margin=882*limnum−4465*den. Demand margin>0. Set cap=floor(−882*lo/margin)+1. For w=max(E)+1,...,cap compute Cnum by summing the dot product at y=w*x mod L. Demand
882*(limnum*w+Cnum)≥4465*den*w,
counting equality. For larger w the lo bound gives strict inequality. Iterate all bit masks of popcount eight (do NOT omit nonprimitive E; w could destroy their common divisor). All arithmetic here fits signed 64-bit for H≤20 except optional cross-product comparisons between rational minima, which use 128-bit. The exact enumeration used C++17; no floating estimates enter a test. The independent minimum is computed as a comparison of limnum integers since L is common. The two equality cases follow by direct evaluation of AP and 2AP and the count two.

## 4. Actual countercontrol to monotonicity and grid sampling

For E={1,...,8}, exact J∞=19473/3430, period 5880. Some exact signed deviations:
|w|J(E+w)−J∞|
|---:|---:|
|9|−9491/15435|
|15|479/10290|
|97|1189/99813|
|997|−7916/5129565|
|9973|2563/102622170|
|99991|−20641/1028907390|

So both signs occur arbitrarily far by adding multiples of 5880; neither a globally increasing tail nor a one-sided convergence law is true. At w=99991, source sampled J≈5.8125 using 200000 grid points. The exact integral is 417239542/73493385≈5.6772394: a grid clock alias, not mathematical overshoot. All reported bounds above are exact despite this failure of sampling.

## 5. Three fresh archive splices, and collaborative cross-check
* [Singer interval endpoint trade](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/singer-interval-endpoint-trades.md): internal comparisons cancel and only oriented exits matter. Here the telescoping sector primitive is literally the boundary-only response of the empty-sector moment.
* [Numerology 14 S201 double-hole Haar square](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s201-double-hole-haar-square.md): its 210 paired hole inventories distinguish actual gate openings; the A vector retains the actual sector inventory (not just N). The mean forgets named overlap but the correction restores it.
* [S145 Haar boundary variation dictionary](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s145-haar-boundary-variation-dictionary.md): contact signs encode the variation norm; our lo is a finite directed boundary cost, used only one-sided rather than assuming simulated independence.
* Peer [Noether's binary subtree / Paley grammar](https://github.com/eliottcassidy2000/each-problem/commit/e26aa69606434f0033a5642df4e5a7d3ad1cfde2) distinguishes a scalar state from a hidden marked register. Here N gives the independent limit, but the signed sector vector supplies the exact finite correction. The new sector tariff also parallels Klein S326's periodic Gram coefficient, now at order 1/w with explicit all-height crossover.
