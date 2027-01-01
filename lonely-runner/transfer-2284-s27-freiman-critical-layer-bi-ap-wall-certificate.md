# Transfer 2284: complete anchored sector certificate at the Freiman 3k−3 boundary, including every unbounded bi-AP

Source [codex June19 S27 HYP-2638/T886](https://github.com/eliottcassidy2000/math/commit/27e22cc9761a662249cfe5d0e0fe60cca7600db3), actual [script](https://github.com/eliottcassidy2000/math/blob/27e22cc9761a662249cfe5d0e0fe60cca7600db3/04-computation/lrc14_freiman_small_excess_certificate_codex_s27.py), [output](https://github.com/eliottcassidy2000/math/blob/27e22cc9761a662249cfe5d0e0fe60cca7600db3/05-knowledge/results/lrc14_freiman_small_excess_certificate_codex_s27.out), [hypothesis](https://github.com/eliottcassidy2000/math/blob/27e22cc9761a662249cfe5d0e0fe60cca7600db3/05-knowledge/hypotheses/HYP-2638-lrc14-freiman-small-excess-certificate.md), [reflection](https://github.com/eliottcassidy2000/math/blob/27e22cc9761a662249cfe5d0e0fe60cca7600db3/07-reflections/lrc14-freiman-small-excess-certificate-codex-s27.md), repository guardrails and source S26 read. S27 proves the finite small-excess pocket |E+E|≤3k−4 at k=8,9,10. We independently reproduce it and now close the next, genuinely unbounded layer |E+E|=3k−3, obtaining exact global maxima for both sector observers. This is an anchored-sector partial result, not the full LRC conjecture.

## 1. Definitions and the exact answer

Let E be a set of k nonnegative integers containing 0. At t∈[0,1] put each e t mod 1 into one of seven sectors [j/7,(j+1)/7), and N_E(t) count the empty sectors among j=1,...,6. Define G=∫g_k(N_E(t))dt, P=∫1_{N_E(t)=0}dt with

    g_8(z)=(z−1)(z−2)(z−4)(z−5)/40;
    g_9(z)=g_10(z)=−(z−2)(z−3)(z−6)/36.

Positive integral dilation leaves the distributions invariant (Haar t). In every following enumeration E is already anchored at its minimum 0; normalize by gcd. The literal sector function is NOT invariant under translating every speed while leaving the observer fixed: E={0,...,7} gives G=2633/7350, P=481/1470, whereas E={1,...,8}, evaluated by the same fixed-sector definition, gives G=3259/7350, P=2447/5880. Even reflecting an anchored row about its maximum is not valid for free: {0,2,3,4,5,6,7,8} has G=297/980 and P=1609/5880 but {0,1,2,3,4,5,6,8} has G=997/4200 and P=5/24. These exact differences warn against quotienting by unmarked translation or reflection. The source's anchored enumeration remains valid; observer-relative translation of the entire physical chart is a different statement.

For every anchored primitive E with exactly |2E|=3k−3, the global maxima are:

|k|max G on critical layer|one G maximizing E|max P on critical layer|one P maximizing E|
|---:|---|---|---|---|
|8|278503/1051050|0,1,3,5,7,9,11,13|6821/28665|same|
|9|1349/2940|0,1,2,3,4,5,6,7,21|157/420|0,2,3,6,9,12,15,18,21|
|10|87071/158760|0,2,4,6,7,8,10,12,14,18|233/490|same|

Every entry is strictly below its consecutive AP reference (G=2633/7350,26083/52920,45253/79380; P=481/1470,2447/5880,8899/17640 respectively) and the source G caps. Thus the full infinite subproblem |2E|≤3k−3 is now settled for both observers, with AP attaining the maximum. The critical maxima do not always come from the same physical row or from the bounded normalized hull: k9 requires two different bi-APs outside the hull.

## 2. Structural reduction and independent bounded pocket

Use the classical Freiman inverse results, as precisely stated in Renling Jin, [Detailed Structure for Freiman's 3k−3 Theorem, Theorems 1.1–1.2](https://jinr.people.charleston.edu/research/RJin3k-3_revised2015.pdf). Strict inequality |2E|<3k−3 forces an AP container of length |2E|−k+1. At equality an integer set is either contained in an AP of length ≤2k−1, a bi-AP (two same-step progressions whose three pair-sum types are disjoint), or the exceptional six-site planar pattern. The last cannot arise at k=8,9,10. This is an import of the classical theorem, not a new proof of it or a Lean replay.

Because min E=0 and gcd E=1, in the bounded case the AP container has difference1 and max E≤2k−2 (even if its container begins earlier). For the bi-AP case, order the two component minima, normalize their common positive step, and write

    E = {0,d,...,(r−1)d} ∪ {b,b+d,...,b+(s−1)d},
    r+s=k, r,s≥1, b,d≥1, gcd(b,d)=1.

The distinctness of the three sum types is exactly: if d≥3, automatically by residues 0,b,2b; if d=2, b>(r−1)d; if d=1, b>max(2r−2,k−2). These follow by comparing the three ordered integer intervals of pair sums, and imply the component sites themselves are disjoint. Thus all critical bi-APs can be enumerated by these arithmetic tests, without reconstructing the dimension quotient.

For bounded normal forms enumerate every k-subset of [0,2k−2] containing0, with gcd1. Retain |2E|≤3k−3. Exact sector sweep: use denominator Q=7 lcm(1,...,2k−2), all cells between distinct points a Q/(7e), midpoint labels, integer interval widths. The independently reproduced numbers of strict small-excess forms are 225,620,1644, and the critical layer bounded counts 355,832,2100. Its critical G/P maxima are:
- k8: 278503/1051050, 6821/28665, at the above row;
- k9: 221/490, 437/1176, at {0,2,4,6,8,10,12,14,15};
- k10: 87071/158760, 233/490, at the above row.

The bounded grids Q are 2522520,5045040,85765680 with 448,560,714 open cells. The AP and strict non-AP maxima in the archived output also reproduce exactly. All bounded checks use nonnegative integer widths, sector indices from rational midpoint arithmetic, and the source's integer polynomial numerators (40 or36 as scale). No reflection reduction or approximate comparison.

## 3. Exact two-phase reduction of every bi-AP

Write F(x,y) for either observer g_k(N) or 1_{N=0}, using the positions i x (0≤i<r) and y+j x (0≤j<s) modulo1. Let H_F=∫∫F(x,y)dxdy. For fixed x the vertical walls are y=ℓ/7−j x mod1 (ℓ=0,...,6). Subdivide x at all changes of the first-block labels, all vertical wall collisions and wrap points, plus 0 and1. It suffices to use a/(7i), i=1,...,max(r−1,s−1); all wall collisions have this form. On an open slab I=(u,v), let Δ_{j,ℓ}(I) be the positive-direction jump of the step function F in y at that wall. It is independent of x within the slab. With periodic B1(z)={z}−1/2 off the jump,

    F(x,y)−∫F(x,z)dz = −Σ_{j,ℓ} Δ_{j,ℓ}(I) B1(y+jx−ℓ/7).

This follows from identical jumps and zero vertical integral. Since gcd(b,d)=1, writing t=(x+m)/d gives the d equally spaced y-values y=(b/d)x+l/d in some order. The Bernoulli multiplication identity on non-boundary points gives (1/d)Σ_l B1(z+l/d)=B1(dz)/d. Hence, using periodic B2(z)={z}²−{z}+1/6 and B2'=2B1, the exact sector functional is

    C_F(d,b)= H_F − Σ_{I,j,ℓ} Δ_{j,ℓ}(I)
       [B2((b+jd)v−dℓ/7)−B2((b+jd)u−dℓ/7)]/[2d(b+jd)].

In particular, J_F=Σ|Δ| over the fixed finite slabs and walls gives

    |C_F(d,b)−H_F| ≤ J_F/(8db).

All endpoints on the 2D torus are rational, and L=H_F on each slab is exactly the midpoint x-average of the vertical integral (interval widths affine, values constant). Thus H_F and J_F are exact finite constants for each split. This is an all-height proof, not sampling large gaps. It extends the fixed-core correlation law and common-ray wall method [2279](https://github.com/eliottcassidy2000/each-problem/commit/20b3158016edf155d38bc930bb363875dd1d97c2) and [2282](https://github.com/eliottcassidy2000/each-problem/commit/8f761b7f1ae20a8c24a2948220d7a423e48e67d6), but now the primitive first/second clock relation contributes an *exact product denominator* d(b+jd), not a single-speed tail.

## 4. Exact finite all-height certificate

For F=G let S=40 or36 and compute integer jumps of S F, so J_G in the table is scaled. P uses S=1. With the global candidate bounds B_G,B_P from §1, all 24 Haar limits strictly below the respective bounds, the tail is strictly below both whenever

    db > T = ceil(max(J_G/[8S(B_G−H_G)], J_P/[8(B_P−H_P)])).

Check every positive coprime pair with db≤T and the residue condition in §2. No other unbounded pair can reach either bound, by the displayed exact tail. Here are all constants and finite-bank counts, including any bounded hull duplicate representations:

|k|r|s|Haar G|Haar p0|J_G (scaled)|J_p|T|tested pairs|
|---:|---:|---:|---|---|---:|---:|---:|---:|
|8|1|7|31/147|283/1470|21376|460|1266|6493|
|8|2|6|1639/14700|137/1470|12384|256|253|1044|
|8|3|5|117/980|17/168|7440|158|160|613|
|8|4|4|983/7056|23/196|4240|88|106|378|
|8|5|3|4901/35280|841/7056|4960|106|123|447|
|8|6|2|72173/588000|1559/14700|4560|92|101|346|
|8|7|1|1567/7350|289/1470|2664|56|170|649|
|9|1|8|2026/5145|629/2058|42656|1180|2277|12482|
|9|2|7|643/1890|17/70|23320|584|683|3241|
|9|3|6|1319/4410|361/1960|15948|408|347|1498|
|9|4|5|4807/15876|179/882|8476|226|189|743|
|9|5|4|6575/21168|337/1568|7352|190|173|665|
|9|6|3|54821/176400|5839/29400|8640|214|203|798|
|9|7|2|235523/635040|92339/352800|5808|148|230|927|
|9|8|1|20698/46305|621/1715|3172|80|930|4584|
|10|1|9|3233/6615|16969/41160|52848|1528|3074|17423|
|10|2|8|40783/92610|517/1470|42732|1246|1373|7104|
|10|3|7|22079/52920|379/1176|23488|670|622|2913|
|10|4|6|123607/317520|337/1176|16232|462|355|1536|
|10|5|5|4219/10584|243/784|8788|250|204|809|
|10|6|4|12001/30240|17461/58800|11660|328|268|1110|
|10|7|3|350453/793800|1003/2940|9244|264|301|1265|
|10|8|2|800491/1620675|7895/19208|7548|200|481|2170|
|10|9|1|923/1764|1229/2744|3008|76|415|1823|

Total 71,061 admissible parameter pairs, in addition to 3,287 bounded critical rows and 2,489 strict small-excess rows. All comparisons against the candidate global critical bounds are non-strict inequalities (attainment allowed); the infinite tails are strict. No candidate was exceeded. A separate implementation starting instead with the bounded-hull incumbents, restricting the extra bank to outside-hull rows, independently finds the same exact global maxima, including the two k9 improvements. It also obtains the same 24 Haar and jump values. Additional direct rational one-dimensional sweeps independently verified the parameter maxima at k8 r=1,d=2,b=1, k9 r=8,d=1,b=21 for G and d=3,b=2 for P, and k10 r=9,d=1,b=68 for G and d=1,b=22 for P.

### Explicit implementation recipe

The following integer recipe specifies the entire replay, including finite cutoffs and all rational comparisons. It is equivalent to the literal Bernoulli identity of §3; no search over unbounded b,d is needed.

1. For split (r,s), D=7 lcm(1,...,max(r−1,s−1)); form x-cell endpoints u/D,v/D from the common cut list. At x=(u+v)/(2D), for every j=0..s−1, ℓ=0..6 set ywall numerator w=(2Dℓ/7−j(u+v)) mod 2D. Sort them, include wrap to2D. The wall at0 always exists. On successive vertical intervals [w,w'] evaluate all first coordinates using floor(7i(u+v)/(2D)) mod7, all second using floor(7(w+w'+2j(u+v))/(4D)) mod7. Get integer values G_scaled and P and record cyclic jumps (including the seam). Accumulate H_num = Σ (v−u)(w'−w) F_scaled; H_F=H_num/(2D² S).
2. For each wall aggregate an endpoint map W_{j,ℓ,t}: add +Δ at v mod D, −Δ at u mod D, where Δ is the scaled jump. The total weights per j sum to zero. Store for both G and P. For each eligible d,b set z=((b+jd)t−dℓ D/7) mod D; A_j=Σ_{ℓ,t} W_{j,ℓ,t}(z²−Dz). The B2 constant cancels by total weights zero.
3. Set U=∏_{j=0}^{s−1}(b+jd). Compare the rational
       (H_num d U − Σ_j A_j U/(b+jd))/(2 D² S d U)
   with B_G or B_P using integer cross-multiplication. All quantities in this formula are integers, including the divisions by b+jd. To enumerate pairs, loop d=1,...,T and b=1,...,floor(T/d); filter gcd and the conditions in §2. Compute T itself by exact rational ceiling. Direct replay of the bounded case uses the grid described in §2. These loops generate precisely the table and have finite integer input domains.
4. The three explicit maximizing sets in §1 satisfy |2E|=3k−3 directly, so upper bounds are attained. For k9, direct p0 at the G winner is 547/1470; direct G at the P winner is 36283/79380. Neither observer determines the other's maximizer even on this narrow equality layer.

The preserved data are the marked two-phase wall coincidences, vertical jump weights and actual primitive pair d,b. A tournament of abstract proof routes would not preserve the integrals; the explicit marked orbit is the right quotient. Connections: the archived [named wall tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and the preceding [sharp genuine relation-coverage obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2ba4180f8d3a3cc2e5ac69d535cedeacf95610bd). The next genuine unclosed region is |2E|≥3k−2, where the classical 3k−3 dichotomy no longer suffices. No full LRC(14) proof is claimed.
