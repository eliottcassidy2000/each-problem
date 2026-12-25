# Two k-ary matrix orbit banks, with a quantitative asymptotic comparison

Source [Opus S51](https://github.com/eliottcassidy2000/math/commit/df9f69a7a0b1ba69a35168d840dea11aac29e729). A242095 counts square k-color matrices up to independent row, column AND symbol permutations ([OEIS definition](https://oeis.org/A242095)). The other archived bank keeps symbols named. Call the counts A(n,k), B(n,k) respectively.

For cycle-type multiplicities r_i,s_j,u_d, the cell permutation has g_l=Σ_{lcm(i,j)=l} gcd(i,j)r_i s_j cycles of length l. A symbol permutation contributes f_l=Σ_{d|l}d u_d compatible initial choices per cell cycle. Burnside gives A as the average of Π_l f_l^{g_l}; B is the average of k^{Σg_l} over just row and column permutations. Exact integer weights are n!/Π i^{r_i}r_i! (similarly for columns and colors).

## New estimate (fixed k≥2)
Both B and k!A, normalized by k^{n²}/(n!)², equal

    1+n(n−1)k^{−n}+O_k(n⁴ k^{−2n}).

Moreover k!A/B=1+O_k(exp(−c_k n²)) for some c_k>0.

Proof: the identity action contributes 1; a single row or column transposition loses exactly n cell-cycle degrees of freedom; there are 2 binom(n,2) such actions. Let a,b be the counts of moved row and column indices, s=a+b. The number of moved cells is M=n(a+b)−ab; the cycle deficit is at least M/2≥ns/4. For s=3 the permutation is a single 3-cycle and loses 2n; for s=4 the deficit is at least 2n−2. For 5≤s≤8 the bound ns/2−s²/8 suffices. For s≥9, summing at most (s+1)n^s choices against k^{−ns/4} is O_k(n⁹k^{−9n/4}), absorbed in the claimed remainder. These bounds apply to B.

For a nonidentity symbol permutation and s<n/2, at least n²/2 fixed cells each have at most k−2 choices (zero for k=2). For s≥n/2, the cell-cycle deficit is at least n²/8. Thus relative to the identity term, all such symbol terms together are bounded by (k!−1)(n!)² times max((1−2/k)^{n²/2},k^{−n²/8}), exponentially small on n² scale. Since the normalized B≥1 this proves the ratio. In particular dividing a large named-color bank by k! approximates, but does not equal, the unnamed bank.

## Independent exact replay
Cycle-type sums at n=0..8 and k=2..10 (81 A counts), including the nine stored k=7 values and all nine k=9 B values. The archived file b_kary9_omp.txt **is B, not A**: already n=1 is 9 versus 1. Likewise b_A242095_k7_omp.txt agrees with A. The first nine B(.,9) values: 1, 9, 1701, 10865205, 3223155968811, 49871029909245781491, 43460016875695276108491159279, 2254372634250117773973027448098778962279, 7252372830439610560387220475713321003653570924839924.

A rows:
2: 1, 1, 5, 18, 173, 2812, 126446, 16821330, 7343033248
3: 1, 1, 8, 139, 15412, 10805764, 50459685390, 1601741458883376, 355089431048672347272
4: 1, 1, 9, 408, 332034, 3327329224, 382430372929443, 521184164586987473279, 8728898357751671813141271503
5: 1, 1, 9, 649, 2283123, 173636442196, 234378355489344704, 5830719097591168695360621, 2779203181367458204944451774688032
6: 1, 1, 9, 749, 7103351, 2751303005866, 27652322898323351716, 7366869213307610923597063972, 54115411507106367816317351865506779820
7: 1, 1, 9, 773, 12872565, 18591188894392, 1015303397880332132695, 2006943506669869627232430791792, 148870004307406359229098552180494085417700
8: 1, 1, 9, 776, 16641494, 66554437475947, 15541527380770094702979, 174199002489061828535455911128279, 95763314593596534914617136274432901605313744
9: 1, 1, 9, 777, 18093088, 147696354159600, 120281515483611806096331, 6213452807971612556736028733196419, 19985669779698663662722527807833218991804567911
10: 1, 1, 9, 777, 18440339, 231280499976758, 539715253083968402103527, 108574780652301782853133061629130295, 1695151209057921251767407650132588390723525400990

The full distant hundred-digit extensions are not independently verified here. This is not an asymptotic statement for k growing with n. Contrast [Littlewood's composite conductor collision](https://github.com/eliottcassidy2000/each-problem/commit/5f646d2b9ac33f2f62ae79544e189656439c3623): a global quotient may permit a hidden permutation action, but cycle types here retain the literal color-return requirement; independent conductor-wise permutation is not a permitted row/column/symbol action.
