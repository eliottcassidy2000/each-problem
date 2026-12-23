# Collatz power marks: Bernoulli tests, binary observers, and a lossless fat-Cantor infinite product

2026-12-23. The proposed implication is indeed in the new Plasma paper, not a consequence of positive natural density alone. Source [Which powers of a number pass through five?](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex) and [polynomial samples theorem and proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/polynomial_samples.tex), pinned revision. We read the theorem, its staged partition, the proof's sparse-word and exponential-sum inputs, and the example's limiting argument. This note proves exact additional consequences **conditional on those source theorems**, not an independent verification of the entire polynomial sampling proof or of Collatz convergence.

## 1. The exact premise and its first-hit law

Let T be the shortcut Collatz map, B={x≥1: x never reaches 1}, and p=d(B). B is invariant. [L13778](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13778_the_law_of_tilted_minima/_index.md) supplies natural density, and [L13795](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13795_explicit_first_visit_bound/_index.md) supplies positive density for any odd target prime to 3. Every nonempty invariant set contains such a target: remove powers of two, and if an odd multiple of three remains, apply one odd step then remove powers of two. Therefore 0≤p<1; p=0 iff the conjecture holds, taking the source premises.

Put b_j(n)=1_B(n^j). In the polynomial sampling theorem, distinct positive degrees j label different terminal blocks of the staged coalescing partition. Hence for every *fixed* r and uniform n≤X as X→∞ the vector (b_1,...,b_r) tends in total variation to independent Bernoulli(p). In particular first miss exponent J(n)=min{j:b_j(n)=1}, with J=∞ if absent, obeys
    lim_{X→∞} Pr_X(J>r)=(1−p)^r.
If p>0, Pr_X(J=∞)≤Pr_X(J>r) for each r, so its upper density ≤(1−p)^r→0. Thus the amplification follows as announced. Similarly every fixed finite binary pattern of length h occurs in the powers for a density-one set of bases (apply disjoint length-h blocks), but a single base with simultaneous all h does not follow from countably many density-one statements. In particular density-one does not commute automatically with taking an infinite intersection; no assertion about a fixed integer base's empirical limit.

Explicit conditional tail: if an ordinary counterexample x exists then its component contains an odd 3-unit z≤2x as above. With H=3750000000, L13795 gives p≥1/(2^H z)≥1/(2^(H+1)x). Consequently the limiting first-miss tail is ≤exp(−r/(2^(H+1)x)). The bound is enormous and supplies no effective threshold of uniformity in X or growing r.

## 2. Binary observer separation

The source theorem allows an observation O_X recording residues modulo q_X=X^{o(1)}, and intervals with X^{o(1)} cuts. In particular it can record any initial o(log X) low binary digits of n, and o(log X) leading digits with the length marked. For every fixed r its joint distribution with the first r power marks approaches the product of the observation law and Bernoulli(p)^r in total variation. Thus among *all* predictors using these observations the limiting optimal exact-word success probability is max(p,1−p)^r; limiting optimal expected Hamming error is r min(p,1−p). Indeed every deterministic decision/event's probability changes by at most the joint TV error. The product law makes the optimal rule a constant most likely word, or bitwise most likely bit. This also holds for randomized predictors by averaging. A subset selected by these observations with density bounded below sees the same finite-word law, since conditioning divides the TV error by its selection probability. This is a resource obstruction, not a claim about reading all binary digits or about unbounded r.

## 3. An infinite product that encodes *all* power marks injectively

Define P(n)=∏_{j≥1}(1−2^(−j)b_j(n)) and A(n)=−ln P(n).
The product is uniformly convergent, lies between P_min=∏_{j≥1}(1−2^(-j)) and 1, and P(n)=1 iff every power visits 1. Truncation after r changes P by at most 2^(-r) for every base and every mark sequence (product telescoping). Thus the fixed-dimensional Bernoulli law suffices to determine a genuine infinite-product limit **in distribution**:
    lim_{X→∞} E_X[P(n)^s] = ∏_{j≥1}(1−p+p(1−2^(-j))^s)
for every real s (including negative, since P_min>0). For A the characteristic function is ∏_{j≥1}(1−p+p exp(it a_j)), with a_j=−ln(1−2^(-j)). Uniform truncation also gives independence in bounded-Lipschitz tests from the admissible binary observations in section 2. Its mean in product coordinates is ∏(1−p2^(-j)), which equals 1 iff p=0. All of these are consequences of the stated sampling premise, not a new method for evaluating p exactly.

A structural refinement of the usual binary series: put R_r=Σ_{j>r}a_j. The positive gap at split r is exactly
    g_r=a_r−R_r
       =Σ_{m≥2} [(2^m−2)/(m(2^m−1))] 2^(−rm).
This follows from the absolutely convergent logarithm series and geometric summation; the m=1 term cancels. In particular (1/3)4^(−r)≤g_r≤4^(−r), and g_r decreases with r. Distinct infinite bit sequences have a first difference at some r, where the gap exceeds zero, so the product is a lossless code (even dyadic binary endpoint pairs no longer collide). Its log coordinate support K consists of the sums of the a_j. At depth r, the 2^r intervals of length R_r are disjoint. They are nested, have widths→0 and every split has a gap. Consequently K is compact, perfect and nowhere dense, with
    |K|=lim_r 2^r R_r=1
because R_r=2^(-r)+O(4^(-r)). Thus K is a fat Cantor set, not the ordinary full binary interval.

Each depth-r cylinder has Lebesgue measure 2^(-r), since its unchosen tail has measure lim_{s→∞}2^(s−r)R_s=2^(-r). Therefore normalized Lebesgue on K is the fair Bernoulli digit measure. The multiplicative carrier exp(−K) has exact Lebesgue measure
    ∫_K exp(−a) da = ∏_{j≥1}(1−2^(-j−1))
                     =2P_min ≈ 0.57757619017.
This extends the archive's critical-half fat-Cantor mechanism to an actual infinite-product power-mark code. If 0<p<1 the support of the limiting mark law is all K (or exp(−K)), but for p≠1/2 the limiting law is singular relative to Lebesgue there: at level r the words with frequency close to p have count exp_2(r(H_2(p)+o(1))) and total Lebesgue at most that count times 2^(-r), tending to zero. The strong law gives full probability to the typical-frequency set. Its Hausdorff dimension (measure dimension, without asserting local dimension at every point) is H_2(p). For the upper bound cover typical sequences by the depth intervals of length O(2^(-r)). For the matching lower bound, mapping the code back to the ordinary binary series is 1-Lipschitz: a_j=2^(-j)+c_j and c_r>Σ_{j>r}c_j by the same gap calculation. Thus two sums differing first at r differ in log-code coordinate by at least their ordinary binary-series difference. The ordinary biased binary Bernoulli measure has dimension H_2(p), by the standard dyadic cylinder entropy argument (or the usual Billingsley lemma). The lower bound follows under a Lipschitz map. The degeneracy p=0 produces the singleton A=0 and P=1; p=1 is excluded by the source positivity of visitors.

Adversarial scalar reading: the smallest gap between distinct r-bit prefix cylinders is g_r, so worst-case absolute error tolerance in log-product is g_r/2 (endpoints of adjacent cylinders meet the ambiguity bound at equality). Thus a fixed scalar precision sufficient for r prefix bits is about 2r binary digits, not r. The smooth exponential preserves this scale with constants bounded away from zero. This statement concerns all possible binary sequences, not a claim that every sequence occurs at some actual Collatz base.

## 4. Exact finite checks

For 1≤r≤12 enumerate all products of the first r factors with common denominator 2^(r(r+1)/2), verifying strict order of each adjacent pair: 8,178 exact comparisons. The analytic gap proof is all-depth.
```js
for(let r=1;r<=12;r++){const P=Array.from({length:1<<r},(_,m)=>{let a=1n;for(let j=1;j<=r;j++){let q=2n**BigInt(j);a*=m>>(r-j)&1?q-1n:q}return a});for(let i=1;i<P.length;i++)if(P[i-1]<=P[i])throw Error("order")}
```

## Archive/peer links and open bridge

[Gauss's critical-half fat/thin density Cantor](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/05-knowledge/results/gauss_erdos25_critical_half_ratio_fat_thin_density_cantor_20261211.md) has exactly the same log-achievement geometry on independent CRT activation bits, but these bits are asymptotic ordinary-base power marks. [Biased Rule210 binary product](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/heraclitus-rule210-biased-vertical-correlation-binary-product-sharp-order-threshold.md) demonstrates that a product's analytic order need not retain its physical address; here the strict tail gap proves address retention at all biases. [Collatz Pell prime-power packet repair](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/collatz-pell-prime-power-repair-exact-coding-reduction.md) prices noisy named bits; here the same worst-case distinction is a scalar gap, rather than Hamming distance.

Next proof test: establish uniform mark-error rates as the power list grows in degree, rather than the current fixed-degree limit. Source polynomial proof uses high-degree differencing and an ineffective Subspace-Theorem threshold. Quantifying that dependence, or finding a deterministic binary invariant contradicting Bernoulli(p) for 0<p<1, would be substantive. The infinite product by itself does neither. No claim that Collatz is proved.
