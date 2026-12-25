# Transfer 368 — S128c35: generic Bonferroni certification is a theorem, with a short-relation rank obstruction

Source [kind-pasteur S128c35, THM-930/932](https://github.com/eliottcassidy2000/math/commit/794568c236755af1ee899a307337c61f524f8710). Chronological index3932, 368/5047. The archived 200/200 random sample at [300,4000] is evidence, not by itself a density theorem. This transfer proves one, with a stronger structural requirement for failure. The previous transfer's exact anti-Lee–Yang example is consistent with the archive's own retraction of HYP-7140.

## 1. Actual asymptotic genericity with uniform interval translation

Let A be any interval of M positive consecutive integers (M≥13); draw 13 distinct speeds uniformly. Set p=1/7, f(t)=1_{||t||<1/14}, S_k=Σ_{|I|=k} ∫∏_{i∈I} f(v_i t) dt, B5=Σ_{k=0}^5(−1)^k S_k.
The exact independent baseline is b=Σ_{k=0}^5 C(13,k)(−1/7)^k=2052/16807≈.1220919855. In particular the archive's .0821 equidistribution reference is not this literal fifth truncation (its named .08205 packet is correct).

**Theorem:** E|B5−b|=O((log M)^5/M), uniformly in the interval origin. More strongly, Pr(B5≤0)=O(M^(-3)). The constants here are absolute but the proved finite cutoff in the second bound is deliberately very large. No claim that the bound is already useful at sampled scales.

For integer N≥2, put f_N=f convolved with the nonnegative Fejér kernel with frequencies |h|<N. Then 0≤f_N≤1, mean p, and ε_N=||f−f_N||_1 ≤ (log N+1/2)/N. Indeed F_N(t)≤min(N,1/(4Nt²)) for 0<|t|≤1/2, and translation of the interval indicator costs at most 2|t| in L1. Split the integral of 2|t|F_N at 1/(2N). Each product of k factors is changed in integral by ≤kε_N by telescoping and measure preservation of t↦v_it. The Fourier l1 norm of f_N is bounded by p+2H_(N−1)/π=:L_N.

For any nonzero integer coefficient vector (h_i) on k chosen speeds, conditioning on all but a nonzero coordinate leaves at most one admissible value among M−k+1. The expectation of the absolute sum over nonzero resonant Fourier modes is at most (L_N^k−p^k)/(M−k+1). Sum over k≤5 (k=1 in fact exact), add approximation error, choose N=M². This proves the mean assertion without treating the actual arcs as independent at each time.

## 2. Rank-two obstruction to failure

Fix N=2^24 and W the rational linear span of all true relations h·v=0 having support at most 5 and each |h_i|<N. Let T_W be the connected subtorus of (R/Z)^13 whose annihilator is W∩Z^13 (saturated). All coordinates remain uniform because W⊂v^⊥ and v_i>0. Fourier integration for the truncated products up to degree 5 agrees **exactly** between the runner orbit and Haar on T_W: every true mode in that bank belongs to W, and every mode in W is true. Remove f_N in both models; their literal B5 differ by at most 2ε_N Σ_{k≤5} k C(13,k)=20644ε_N.

We show that a connected torus model with dim W≤2 and no singleton relation has B5≥108/2401≈.0449813. The remaining approximation error at our N is <20644·17.5/2^24<.022. Thus if actual B5≤0 there must be **three linearly independent short sparse relations**. This is a deterministic obstruction, not a statistical diagnostic.

*Rank zero.* Independent, B5=b.

*Rank one.* A primitive relation has support C, size j≥2. If j>5 no moment changes. Otherwise proper coordinate subsets in C are independent; outside coordinates independent of C. Let δ=∫∏_{i∈C}f_i−p^j. Then −p^j≤δ≤p^(j−1)−p^j. Its entire contribution to B5−b is δ(−1)^j Σ_{l≤5−j} C(13−j,l)(−p)^l. For j=2,3,4,5 these coefficient magnitudes are 24/343,24/49,2/7,1. Each correction has absolute value ≤144/16807, so B5≥1908/16807.

*Rank two.* Choose a two-vector basis h,g of W and let U be the active coordinates, u=|U|. Partition U by proportionality of the nonzero 2-vectors (h_i,g_i); their class sizes are a partition of u with at least two parts. The support of each special relation line is exactly the complement in U of one such class. Every other line has full support U. A singleton support is impossible, so each class size ≤u−2.

For u≥6, a size≤5 Fourier moment can contain at most one distinct special-line support: the union of any two supports is U. On such a projection the only relation is precisely that primitive line; extra projected coordinates are jointly independent of its support. Thus its entire fifth-order correction is bounded by the rank-one bound above, and these corrections add without overlap. The number of eligible classes is ≤floor(u/(u−5))≤6, so B5≥(2052−6·144)/16807=1188/16807.

For u=3,4,5, keep the entire active block and integrate the 13−u independent coordinates. For each internal subset S of size j, its coefficient is c_j=(−1)^j Σ_{l≤5−j} C(13−u,l)(−p)^l. Its independent baseline moment is p^j. The projection rank r(S)=j−2 for S=U, j−1 for proper S containing the complement of a class, and j otherwise. Independent coordinate projection of size r(S) bounds the actual intersection by p^r(S) from above; the lower bound 0 suffices. For each dependent subset add c_j(0−p^j) if c_j≥0 and c_j(p^r(S)−p^j) otherwise. This purely finite bound uses every literal named class partition, not just the number of relations.

| u | class sizes | rigorous lower bound (numerator over 2401) |
|---|---|---|
|3|1,1,1|108|
|4|1,1,1,1 / 1,1,2 / 2,2|204 / 194 / 184|
|5|1,1,1,1,1 / 1,1,1,2 / 1,1,3 / 1,2,2 / 2,3|282 / 264 / 215 / 246 / 197|

The rank projection statement follows from the character annihilator: independent coordinate functionals have no nonzero relation, so their joint projection is the full product torus with uniform Haar. This proves the minimum cited. There is no rank-two exception.

Count all independent triples of short vectors in the finite bank. For each triple, choose three distinct pivot coordinates in the corresponding rank-three rational matrix; after fixing the other ten speeds, the pivots are determined uniquely, with at most one tuple satisfying interval/distinctness conditions. Thus at most M^10 ordered tuples per triple out of (M)_13. The finite union gives O(M^−3). This is stronger than the mean estimate for the failure event, although its explicit constant is huge.

## 3. The failure density cannot be identically zero: a structured lower bound

If a physical cluster of m speeds (1,…,m) times a common integer is placed in product-Haar independence with 13−m other uniform coordinates, the depth law is its exact cluster histogram convolved with Bin(13−m,1/7). The resulting B5:
```
m=1  2052/16807
m=2  2112/16807
m=3  276/2401
m=4  619/7203
m=5  124/36015
m=6  -20719/144060
m=7  -4271/9604
m=8  -1878491/2016840
m=9  -3432827/2016840
m=10 -3435793/1210104
m=11 -2842123/633864
m=12 -9139301/1358280
m=13 -4905749/504504
```
The first sign change is at six. For uniform 13-subsets of [1,M], choose a≤floor(M/6), keep a,…,6a and choose the other seven distinct from the remaining interval. For fixed N, each bank relation involving a nonzero exterior coefficient has probability O(1/M), uniformly in a, by conditioning on that exterior coordinate. The union is finite. On the complement, all Fourier products of degree≤5 agree with those of the product model on T^8, mapped into the 13 coordinates by (t,2t,…,6t,y_1,…,y_7). Approximation error <.022 as above, whereas the product-model B5 is −.143822. Thus a 1−O(1/M) fraction of these choices have B5<0. The packet itself includes a, so at most 13 different a choices can describe one packet. Therefore **Pr(B5≤0)=Ω(M^−5)** on [1,M]. Together with the rank-two proof: Ω(M^−5) and O(M^−3); closing the exponent gap is the next task. This is a failure of a sufficient certificate, not a lonely runner counterexample.

Finite normalized primitive cluster census through height35 (other slots independent), exact rational minima:
|m|count|negative|min|attainer|
|--:|--:|--:|--:|--|
|2|383|0|26532/218491|1,13|
|3|5665|0|1368/12005|1,4,5|
|4|49615|0|1175/14406|1,3,4,5|
|5|317961|0|124/36015|1,2,3,4,5|
373624 exact cluster tests. No all-height minimum claim for m=5.

## 4. Actual scale census, independent seed368

For 13 distinct speeds sampled uniformly (MT19937, seed368) with exact endpoint ledger, not sampled t:
| interval | packets | B5>0 | mean B5 | min B5 | max B5 |
|---|---:|---:|---:|---:|---:|
|[30,400]|200|0|−.221762658|−.403630385|−.166639841|
|[300,4000]|200|200|.087337703|.070040134|.096880565|
|[3000,40000]|100|100|.118615384|.113512273|.123911028|

The common origin alone contributes leverage 792/(7 v_max), since all thirteen bad sets contain |t|<1/(14v_max). This explains a systematic finite-scale expense even for otherwise unstructured selections. Sample proportions do not determine rates at other scales. The source's literal packet (307,425,541,671,800,944,1087,1413,1943,2147,2570,3056,3310) has rational B5=11882280671749727299498652729985/144812363687055259298722873214576≈.0820529433345, independently replayed.

### Replay instructions

Rank-two table computation (exact):
```python
from fractions import Fraction as Q
from math import comb
p=Q(1,7); b=sum(comb(13,i)*(-p)**i for i in range(6))
def partitions(n,lo=1):
    if n==0: yield ()
    for a in range(lo,n+1):
        for tail in partitions(n-a,a): yield (a,)+tail
for u in range(3,6):
    for sizes in partitions(u):
        if len(sizes)<2 or max(sizes)>u-2: continue
        masks=[]; i=0
        for a in sizes:
            masks.append(((1<<a)-1)<<i); i+=a
        c=[(-1)**j*sum(comb(13-u,l)*(-p)**l for l in range(6-j)) for j in range(u+1)]
        D=b
        for s in range(1,1<<u):
            j=s.bit_count()
            r=j-(2 if s==(1<<u)-1 else int(any(s|m==(1<<u)-1 for m in masks)))
            if r<j: D+=c[j]*((0 if c[j]>=0 else p**r)-p**j)
        print(u,sizes,D)
        assert D>=Q(108,2401)
```
Endpoint computation: initialize d=m (all bad at t=0), enumerate for each v the −1 endpoint 1/(14v), +1 endpoint (14v−1)/(14v), and for 1≤j<v the +1 endpoint (14j−1)/(14v) and −1 endpoint (14j+1)/(14v). Sort by rational cross-product. In the actual runner census m=13, f(d)=1 if d=0, 0 if 1≤d≤5, −C(d−1,5) if d≥6. For each endpoint x=num/(14v) update integer W_v by num[f(d)−f(d+δ)]; then update d by δ. B5=f(d_final)+Σ_v W_v/(14v). Coincident endpoints telescope regardless of sort ties. This uses integers until final sum of 13 fractions (C++ 64-bit accumulators for the specified ranges, Python Fraction final). For the core census replace f(d) by Σ_j C(13−m,j)6^(13−m−j)f(d+j)/7^(13−m), sort with denominator 14 lcm(core) and sum lengths times numerator. Enumerate lexicographic m-subsets of [1,35] with gcd1, compare rational minima by signed 128-bit cross-products. For samples insert random integers from std::uniform_int_distribution<int>(lo,hi) into a set up to size13, in row order with no seed reset. All sign counts exact; decimal means only presentation.

## Cross-archive transfer

- [Two-map root-lattice ear extremality HYP-3113](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/hypotheses/HYP-3113-lrc14-two-map-root-lattice-ear-extremality.md): the rational span of short vectors now has a rigorous rank-two universal safe boundary, but higher ranks need actual circuit geometry.
- [Mixed Prouhet erasure occupancy](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/prouhet-mixed-fault-minimum-marks-two-histograms.md): preserving slot occupancy vs parity witnesses motivates the rank-two named class table. Can a rank-three relation matroid be reduced using comparable quota inequalities?
- [Erdős additive-seam signed rectangle cascade](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/erdos_additive_seam_signed_rectangle_gap_cascade_20261213.md): the high directions form a subspace only after a quantitative gap; here the finite truncated frequency span is defined before estimating. Can rank3 failing circuit banks be isolated by a forbidden configuration?
- Peer [balanced occupancy quota](https://github.com/eliottcassidy2000/each-problem/commit/cda937eefaa8000b67f3dfa1cbee417c3614a8d2) counts exact subset occupancy with equal quotas; the rank-two projection has unequal class sizes, so the actual subset complement structure is required, not balancing by assumption.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). Exact translation preserves low-degree Fourier characters by using the saturated annihilator; approximation error is bounded explicitly before the rank test. The six-core threshold is tied to the fifth truncation, not a proof by coincidence with any other occurrence of six.

The unrestricted Lonely Runner conjecture, exhaustion of structured strata, and optimal failure exponent are open here.
