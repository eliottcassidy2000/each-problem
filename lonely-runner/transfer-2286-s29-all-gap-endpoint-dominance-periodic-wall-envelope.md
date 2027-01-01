# Transfer 2286: exact all-gap endpoint theorem and minimal residue period for the k=9 binding row

Source [codex June19 S29 HYP-2642/T890](https://github.com/eliottcassidy2000/math/commit/b2ac779dca7682f0ac1cf5bd03605b508f6c5d4d), actual [wall-transfer script](https://github.com/eliottcassidy2000/math/blob/b2ac779dca7682f0ac1cf5bd03605b508f6c5d4d/04-computation/lrc14_k9_single_defect_wall_transfer_codex_s29.py), [output](https://github.com/eliottcassidy2000/math/blob/b2ac779dca7682f0ac1cf5bd03605b508f6c5d4d/05-knowledge/results/lrc14_k9_single_defect_wall_transfer_codex_s29.out), [hypothesis](https://github.com/eliottcassidy2000/math/blob/b2ac779dca7682f0ac1cf5bd03605b508f6c5d4d/05-knowledge/hypotheses/HYP-2642-lrc14-k9-single-defect-wall-transfer.md) read. S29 gives a finite k9 one-gap test through g=30 and proposes endpoint dominance, an all-height envelope |w(L_y(F_w)-limit)|≤1, and maximality of the minimum gap. The prior [two-phase Bernoulli theorem](https://github.com/eliottcassidy2000/each-problem/commit/6dd4610ecc2bcd1fffbbbaab066e99e716153be1) solves all three rigorously when its step is set to1, and yields a sharp strict margin in the endpoint comparison between every pair of actual shapes.

## 1. Complete k9 one-gap theorem

For k=9, 1≤r≤8, integer g≥2 let

    E(r,g)={0,...,r−1} ∪ {r−1+g,...,g+7}.

Write G for the source anchored functional with g_9(N)=−(N−2)(N−3)(N−6)/36 and P for probability none of the six marked nonzero sectors is empty. In the notation of S29, r=L, g=s, and F_g=E(8,g)={0,...,7,7+g}.

**For every g≥2, both G and P are strictly maximized over r by r=8.** In fact the sharp global gaps over comparisons with any r<8 are

    G(E(8,g))−G(E(r,g)) ≥ 335917/11351340;
    P(E(8,g))−P(E(r,g)) ≥ 21521/840840.

Both minima occur only at r=1,g=8. At that pair the respective values for r=8 are 229/540,167/490 and for r=1 are 1119473/2837835,265051/840840. These four fractions are confirmed by an independent physical rational staircase, not just the wall formula.

**For all g≥2, both endpoint functions are uniquely maximized by g=2**, with G(F_2)=38681/79380 and P(F_2)=1181/2940. Thus the one-gap bank at arbitrary height is solved and the source cap gap 39541/5675670 holds uniformly for this entire bank. This does not control arbitrary multiple-gap sets.

The source's AP-to-defect wall arithmetic is also reproduced exactly on denominator 17640: the positive weighted transfer is 9749/158760, the absolute negative weight 2659/39690, and the negative excess 887/158760. Zero-weight transfer mass 4393/5880. This is an exact finite certificate without assuming a pointwise dominance of the missed-sector distributions.

## 2. Fixed endpoint register and the sharp periodic coefficient

In the prior two-clock result the phase inputs are i x for i=0..r−1 and y+jx for j=0..k−r−1. Apply it with primitive step d=1 and b=r−1+g. The wall formula holds without requiring the three pair-sum types to be disjoint: only the actual phase input function and finite wall partition are used. Thus the critical bi-AP theorem's restriction to a particular sumset size is unnecessary for this formula.

For endpoint r=8 there is a single shifted input, j=0. This gives the literal law

    G(F_g)=20698/46305 + A_G(w mod2940)/w,
    P(F_g)=621/1715 + A_P(w mod2940)/w, w=7+g.

A_G and A_P are finite rational coefficient tables. Their minimum positive integer period is exactly 2940 (not just a sufficient period). Exact extremal coefficients, residues represented in [0,2939]:

|functional|min coefficient|all minimizing residues|max coefficient|all maximizing residues|
|---|---|---|---|---|
|G|−12871/15435|384,1854|3427/4410|1659|
|P|−363/343|384,1854|43/49|1659,2835|

G's coefficient has 1499 negative, 1 zero (residue0), 1440 positive values. P has 1440 negative, 2 zero (0,1764), 1498 positive values. Thus the proposed envelope |G(F_g)−20698/46305|≤1/w is true and improves to the sharp constant 12871/15435<1, attained along two exact residue classes. P has a different sharp constant 363/343>1. In particular mod7 alone cannot even decide the sign of either correction: every mod7 fiber contains both signs. Example w=14 and28 are both zero mod7, but G numerators are respectively 151/13230 and −2029/13230; P numerators 23/294 and −116/735. This gives the actual signed conductor the source needed before scalar residue estimates.

The period and all 2940 coefficients are checked via integer endpoint evaluation below. An independent implementation of the same exact integral, with separately accumulated wall jumps, agrees on the extrema, their marked residues, exact period, and the all-gap comparisons.

## 3. General all-gap rational certificate and finite tails

We recall the exact recipe (see [2284](https://github.com/eliottcassidy2000/each-problem/commit/6dd4610ecc2bcd1fffbbbaab066e99e716153be1) for proof). For each k,r, put s=k−r, D=7 lcm(1,...,max(r−1,s−1)). Let H denote the two-dimensional Haar integral of the sector observer over the positions i x and y+j x. Scale G by S=40 for k8 and36 for k9/10, P by S=1, so all step values and jumps are integers. Subdivide x at all a/(7i) with i≤max(r−1,s−1). Inside each slab, vertical walls y=ℓ/7−j x mod1 have fixed order. At slab midpoint all widths in y are affine and the labels are constant, so the Haar integral is an exact midpoint computation.

For an integer endpoint t of the x grid t/D, store W_{j,ℓ,t} by adding +Δ on the right end of each slab and −Δ at the left end, with t=D identified with0. Here Δ is the positive-y cyclic wall jump of the scaled observer. For a residue b mod D set

    z=((b+j)t−ℓD/7) mod D,
    A_j(b)=Σ_{ℓ,t} W_{j,ℓ,t}(z²−Dz).

The constant 1/6 of B2 cancels since the total endpoint weight for each j is zero. Then the exact function at all positive integral b=r−1+g is

    C_F(r,g)=H−(1/(2D² S)) Σ_{j=0}^{s−1} A_j(b)/(b+j).

In particular the rational uniform constant

    K_{k,r,F} = max_{0≤b<D} Σ_j |A_j(b)|/(2D² S)

gives |C_F−H|≤K_{k,r,F}/b for every g. When s=1 this is the sharp absolute numerator register of §2. For general s>1 it is a proved envelope, not asserted sharp in b. This finite residue scan uses exact integer arithmetic and does not take absolute values of individual wall contributions before endpoint grouping.

### Sharp k9 dominance

For each r<8, subtract the upper envelope from the endpoint lower envelope to get

    C_F(8,g)−C_F(r,g) ≥ H_8−H_r−K_8/(g+7)−K_r/(g+r−1).

All H_8−H_r are positive. Using the exact constants (table below), the expression is strictly larger than the claimed sharp margin from the following integer gap cutoffs:

|r|G tail cutoff|P tail cutoff|
|---:|---:|---:|
|1|166|209|
|2|50|60|
|3|26|27|
|4|18|24|
|5|19|29|
|6|21|31|
|7|46|43|

Check integers 2≤g<the indicated cutoff, by the fixed residue formula with rational denominators b+j and exact cross-products. There are 332 G and 409 P comparisons. In each bank the unique minimum is r=1,g=8, with the stated exact margins. The tail inequality monotonically increases in g; a single exact comparison at each cutoff certifies its entire infinite continuation. For endpoint optimality the sharp absolute K_8 guarantees G below its g=2 value from g=14 onward, and P below its g=2 value from g=20 onward; the remaining finite residue comparisons likewise give the unique maxima. No metric endpoint claim is inferred from scalar sumset excess.

## 4. Joint one-gap envelope for k=8,9,10 and the asymmetry that k9 hides

For general k in {8,9,10} use E(r,g) defined with last site g+k−2, same sector functionals as the archive. Applying the identical finite chart and global maxima test to all 24 split sizes gives:

|k|unique maximizing (r,g) for both G,P|G max|P max|
|---:|---|---|---|
|8|(1,2)|297/980|1609/5880|
|9|(8,2)|38681/79380|1181/2940|
|10|(9,2)|3307/5880|121/245|

Each reference value is attained directly on the stated row. The table gives every rational coefficient envelope, and a sufficient tail-start for comparison with the global bound (strict upper bound H+K/(g+r−1) below the candidate from that gap onward). The H values are exactly those of the 24 split table in 2284; they are integrals of the same F and do not depend on d,b.

|k|r|C_G|C_P|global G tail from gap|global P tail from gap|
|---:|---:|---|---|---:|---:|
|8|1|37894/11025|2041/588|38|43|
|8|2|161879/55125|14559/4900|15|16|
|8|3|16991/5880|19031/7056|14|14|
|8|4|94853/35280|4097/1764|14|12|
|8|5|96073/35280|17405/7056|13|12|
|8|6|72073/28000|9346/3675|10|11|
|8|7|227/210|1/1|7|7|
|9|1|45817/14700|340/63|34|57|
|9|2|420113/132300|411371/88200|21|29|
|9|3|815/324|587/168|12|15|
|9|4|3757/2268|2351/882|6|11|
|9|5|12067/7056|14069/4704|6|13|
|9|6|3485/1764|1639/420|7|15|
|9|7|1002649/635040|904741/352800|8|13|
|9|8|12871/15435|363/343|14|20|
|10|1|436397/132300|148433/29400|45|62|
|10|2|7204906/1620675|82711/12600|36|46|
|10|3|1350061/396900|751/147|22|28|
|10|4|3978449/1587600|60733/17640|12|14|
|10|5|38209/21168|7619/2352|8|14|
|10|6|1032599/453600|661669/176400|9|15|
|10|7|110101/52920|3567/980|12|18|
|10|8|1148831/648270|802199/288120|19|27|
|10|9|16673/17640|429/343|17|20|

Each tail check is an exact rational inequality at its listed cutoff. The finite comparison counts for k8 are 97 G and101 P, k9 92 and157, and k10 162 and226, a total of835 comparisons. Every candidate bound holds; equality only at the stated global maximizing r,g. This is a finite certificate for an infinite family, not an assumption of monotonicity in g.

The independent sharp k10 all-gap dominance certificate gives the minimum G and P endpoint gaps 731/114660 and 479/76440, respectively, both uniquely at r=8,g=5. Using those incumbents in the same monotone two-sided inequality gives tail cutoffs for r=1,...,8 of (150,69,41,23,19,22,34,112) for G and (214,85,51,27,30,29,43,125) for P. Independent finite residue comparisons below these cutoffs produce no further ties or violations. Thus the right endpoint really does win at every gap in k10 as well.

The k8 reflected endpoint is NOT equivalent: r=1,g=2 gives the above G and P, but r=7,g=2 gives G=997/4200 and P=5/24. Subtracting yields −1931/29400 and −16/245 for right endpoint minus left endpoint. The right endpoint itself has unique all-gap maxima G=2519/9800 and P=683/2940 at gap8, higher than its gap2 values. Exact tariff upper bounds from gap19 and23 respectively, and the remaining independent finite checks, certify these endpoint maxima. Therefore the k9 all-gap theorem cannot be generalized just by omitting the k dependence of the observer. At k10, the r=8,g=5 vs r=9,g=5 differences are instead +731/114660 and +479/76440 for endpoint minus internal, independently confirmed by direct staircase. These contrasts show why the anchored observer and mark must remain literal. No theorem of endpoint optimality for every k is claimed.

## 5. Replay specification

For each split, the exact integer computation uses common grid D as above. On x slab [u/D,v/D], write t=u+v and sort all wall numerators w=(2Dℓ/7−jt) mod2D. Evaluate first labels floor(7it/(2D)) mod7, and for neighboring y bounds w,w', second labels floor(7(w+w'+2jt)/(4D)) mod7. Sum scaled observer values times (v−u)(w'−w) for Haar numerator H_num, so H=H_num/(2D²S). Form W via cyclic differences of adjacent vertical cell values, then the signed A_j formula in §3. Test every divisor of D for coefficient periodicity in the single-j endpoint case. The G/P periods there have no smaller divisor; periodicity on the cyclic group requires the least positive period divide D. Max/min residue counts are direct sorted integer comparisons. The exact finite C value may be formed as

    U=∏_(j=0)^(s−1)(b+j),
    (H_num U−Σ_j A_j(b) U/(b+j))/(2D²S U),

so all finite comparison numerators are integers and denominators positive. For global upper bounds use the table cutoff and monotone tail, and for sharp differences use the two-sided lower bound and the seven k9 comparison cutoffs in §3. These loops together with the explicit polynomial weights completely specify the computation without an unbounded search or floating-point thresholds.

Connections to the source's [stopped wall currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [marked residue returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), and [sharp rank-dependent height](https://github.com/eliottcassidy2000/each-problem/commit/00a48e190ccae6028a1af200434c7d0dcbc19b2c). The useful vertices here are named moving sector walls and their endpoint jumps; the quotient preserves signed integrals and the physical gap. Treating orientations as a tournament ranking or just reading the residue mod7 loses precisely the signed endpoint coefficient. This closes the exact one-gap target; multiple separated blocks and arbitrary wide non-AP sets still need their own controls.
